import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";

const key = process.env.AZURE_SPEECH_KEY;
const region = process.env.AZURE_SPEECH_REGION;
if (!key || !region) throw new Error("Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION.");
const context = { window: {} };
const source = fs.readFileSync("lessons.js", "utf8") + "\nwindow.__ADRI_DATA__ = { lessons: window.AFRIKAANS_LESSONS, letters: window.AFRIKAANS_LETTER_SEQUENCE };";
vm.runInNewContext(source, context);
const lessons = context.window.__ADRI_DATA__?.lessons || [];
const letters = context.window.__ADRI_DATA__?.letters || [];
if (!lessons.length || !letters.length) throw new Error("Could not read Afrikaans lessons or alphabet data; refusing to publish an empty voice manifest.");

const escapeXml = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

const phrases = new Map();
const exampleWordRate = "-14.2%";
const add = (value, ssmlBody = null) => {
  if (typeof value === "string" && value.trim() && !phrases.has(value.trim())) {
    const phrase = value.trim();
    let body = ssmlBody;
    if (!body && /^[A-Za-z]$/u.test(phrase)) {
      body = "<say-as interpret-as=\"characters\">" + escapeXml(phrase) +
        "</say-as><break time=\"500ms\"/>";
    } else if (!body && /^[A-Za-z](?: [A-Za-z])+$/u.test(phrase)) {
      body = phrase.split(" ").map(letter =>
        "<say-as interpret-as=\"characters\">" + escapeXml(letter) + "</say-as>"
      ).join("<break time=\"500ms\"/>");
    }
    phrases.set(phrase, body);
  }
};
for (const letter of letters) {
  add(letter.letter);
  add(letter.nameAudio);
  add(letter.sound);
  add(letter.note);
  for (const word of letter.words || []) add(word);

  const words = letter.words || [];
  // Keep the alphabet name distinct from the phonics sound. Ask Azure to
  // pronounce the capital as a letter name, then pause before the sound.
  const phrase = "Die letter se naam is " + letter.nameAudio + ". Die klank is " + letter.sound +
    ". Voorbeeldwoorde: " + words.join(", ") + ".";
  const safeName = escapeXml(letter.nameAudio);
  const safeSound = escapeXml(letter.sound);
  const safeExampleWords = words
    .map(word => '<prosody rate="' + exampleWordRate + '">' + escapeXml(word) + '</prosody><break time="850ms"/>')
    .join("");
  add(phrase,
    "Die letter se naam is " + safeName +
    ".<break time=\"800ms\"/>Die klank is <prosody rate=\"-35%\">" + safeSound +
    "</prosody><break time=\"900ms\"/>Luister na die voorbeeldwoorde: " +
    "<break time=\"500ms\"/>" + safeExampleWords);
}
for (const lesson of lessons) {
  add(lesson.title);
  add(lesson.intro);
  for (const q of lesson.questions || []) {
    add(q.prompt);
    add(q.answer);
    add(q.explain);
    for (const option of q.options || []) add(option);
  }
}
if (!phrases.size) throw new Error("No Afrikaans phrases were found; refusing to publish an empty voice manifest.");

const outputDir = "audio/adri";
fs.mkdirSync(outputDir, { recursive: true });
const manifest = {};
const endpoint = "https://" + region + ".tts.speech.microsoft.com/cognitiveservices/v1";
const speechRate = "-30%";

async function synthesize(ssml, phrase, attempts = 6) {
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": key,
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3",
          "User-Agent": "Afrikaanse-Leermeester"
        },
        body: ssml,
        signal: AbortSignal.timeout(120_000)
      });
      if (!response.ok) {
        const retryable = response.status === 429 || response.status >= 500;
        if (retryable && attempt < attempts) {
          const retryAfter = Number(response.headers.get("retry-after"));
          const delay = Number.isFinite(retryAfter)
            ? Math.max(retryAfter * 1000, 1000)
            : 1000 * 2 ** (attempt - 1);
          console.warn("Azure returned " + response.status + "; retrying " + phrase + " in " + delay + "ms.");
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        throw new Error("Azure TTS failed (" + response.status + ") for: " + phrase);
      }
      const audio = Buffer.from(await response.arrayBuffer());
      if (audio.length === 0) throw new Error("Azure returned an empty recording for: " + phrase);
      return audio;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("Azure TTS failed")) throw error;
      if (attempt === attempts) throw error;
      const delay = 1000 * 2 ** (attempt - 1);
      console.warn("Azure connection failed for " + phrase + "; retrying in " + delay + "ms.");
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

let count = 0;
for (const [phrase, customBody] of phrases) {
  const cacheKey = [phrase, customBody || "", speechRate].join("\n");
  const filename = crypto.createHash("sha256").update(cacheKey, "utf8").digest("hex") + ".mp3";
  const target = path.join(outputDir, filename);
  if (!fs.existsSync(target)) {
    const body = customBody || escapeXml(phrase);
    const ssml = '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="af-ZA"><voice name="af-ZA-AdriNeural"><prosody rate="' + speechRate + '">' + body + '</prosody></voice></speak>';
    const audio = await synthesize(ssml, phrase);
    fs.writeFileSync(target, audio);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  manifest[phrase] = filename;
  count++;
  if (count % 25 === 0) console.log("Generated or checked " + count + "/" + phrases.size + " phrases");
}
fs.writeFileSync(path.join(outputDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
const currentAudio = new Set(Object.values(manifest));
for (const filename of fs.readdirSync(outputDir)) {
  if (filename.endsWith(".mp3") && !currentAudio.has(filename)) {
    fs.unlinkSync(path.join(outputDir, filename));
  }
}
console.log("Adri audio ready: " + count + " Afrikaans phrases.");