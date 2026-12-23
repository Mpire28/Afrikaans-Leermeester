/* CAPS-aligned progression guide for Afrikaans Home Language, Foundation Phase.
   Use the school's current ATP and learner assessment to sequence/revise term content. */
const GRADE_PROGRAMME = {
  R: {
    title: 'Graad R',
    subtitle: 'Bou die fondament: luister, praat, speel met klanke en ontdek boeke.',
    goal: 'Teen die einde van Graad R behoort leerders met belangstelling na stories te luister, rym en lettergrepe te herken, mondelinge klanke raak te hoor en basiese boek- en drukbewustheid te toon.',
    terms: [
      ['Luister en praat', 'Luister na stories, instruksies en gesprekke; beskryf prente; vertel eie ervarings; leer nuwe woordeskat.'],
      ['Klankbewustheid', 'Herken omgewingsklanke; klap woorde in lettergrepe; hoor rym; onderskei woorde in ’n sin; luister vir aanvanklike klanke.'],
      ['Letters en druk', 'Herken eie naam en bekende letters; koppel ’n paar bekende letters aan hul klanke; onderskei letters, woorde en prente.'],
      ['Ontluikende lees en skryf', 'Blaai ’n boek korrek; voorspel uit prente; vertel ’n storie oor; teken en maak betekenisvolle krabbels/letters.']
    ],
    skills: ['Rym en ritme', 'Lettergrepe klap', 'Aanvangsklanke hoor', 'Woordeskat en mondelinge taal', 'Boek- en drukbewustheid', 'Fynmotoriese voorbereiding']
  },
  1: {
    title: 'Graad 1',
    subtitle: 'Leer die klank-letter-verbindings en begin woorde selfstandig lees en spel.',
    goal: 'Leerders herken die enkelletterklanke, meng klanke om eenvoudige woorde te lees, segmenteer woorde om te spel en lees eenvoudige sinne met begrip.',
    terms: [
      ['Klank-letterkennis', 'Leer enkelkonsonante en kort vokale a, e, i, o, u; oefen klankherkenning, lettervorming en klankposisie in woorde.'],
      ['Meng en segmenteer', 'Meng foneme van links na regs; bou eenvoudige konsonant-vokaal-konsonant-woorde waar toepaslik; verdeel kort woorde in individuele klanke.'],
      ['Woordfamilies en patrone', 'Lees en spel bekende rym-/woordfamilies; oefen eenvoudige konsonantgroepe en algemene dubbelklanke volgens onderrigvolgorde.'],
      ['Sinne en vroeë begrip', 'Lees kort, gedekodeerde sinne; herken algemene sigwoorde; gebruik hoofletters en punte; beantwoord wie/wat/waar-vrae.']
    ],
    skills: ['Enkelletter-klanke', 'Kort vokale', 'Klanke saamsmelt', 'Klanke uitmekaar haal', 'Woordfamilies', 'Eenvoudige sinne en begrip']
  },
  2: {
    title: 'Graad 2',
    subtitle: 'Versterk dekodering en brei spelling, woordbou en leesvlotheid uit.',
    goal: 'Leerders pas bekende klankkennis buigsaam toe, lees langer en meer komplekse woorde, herken lettergreeppatrone en ontwikkel akkuraatheid, tempo en begrip.',
    terms: [
      ['Vaslegging en uitbreiding', 'Hersien enkelklanke en kort vokale; bou langer woorde; oefen begin- en eindkonsonantgroepe soos bl-, br-, kl-, kr-, -nd en -mp.'],
      ['Dubbelklanke en tweeklanke', 'Leer algemene Afrikaanse vokaalpatrone sistematies, onder meer aa, ee, oo, uu, ie, oe, eu, ui, ou en ei/ y in bekende woorde.'],
      ['Lettergrepe en spelling', 'Verdeel meerlettergrepige woorde; onderskei oop en geslote lettergrepe; pas aangeleerde spelpatrone toe in diktee en eie skryfwerk.'],
      ['Vlotheid en begrip', 'Lees bekende tekste herhaaldelik met akkuraatheid en uitdrukking; vertel die volgorde; vind hoofgedagtes en maak eenvoudige afleidings.']
    ],
    skills: ['Konsonantgroepe', 'Afrikaanse dubbelklanke', 'Tweeklanke', 'Lettergreepverdeling', 'Spelpatrone', 'Vlotlees en begrip']
  },
  3: {
    title: 'Graad 3',
    subtitle: 'Lees langer tekste onafhanklik en gebruik spellingkennis doelbewus.',
    goal: 'Leerders lees ’n verskeidenheid tekste akkuraat en toenemend vlot, dekodeer onbekende woorde, spel met aangeleerde patrone en toon letterlike, afleidende en evaluerende begrip.',
    terms: [
      ['Gevorderde klank- en spelpatrone', 'Konsolideer klankgroepe en dubbelklanke; bestudeer moeiliker konsonantgroepe, meerlettergrepige woorde en algemene uitsonderings.'],
      ['Woordbou en woordfamilies', 'Oefen voor- en agtervoegsels, meervoude, verkleinwoorde en betekenisverwante woordfamilies; gebruik ’n woordeboek of woordelys.'],
      ['Vlotheid en tekssoorte', 'Lees stories, inligtingstekste, gedigte en instruksies; oefen tempo, akkuraatheid, frasering en gepaste stemgebruik.'],
      ['Diep leesbegrip en skryf', 'Identifiseer hoofgedagte en besonderhede; maak afleidings; voorspel en motiveer; som op; skryf samehangende sinne en kort tekste.']
    ],
    skills: ['Gevorderde spellingpatrone', 'Voor- en agtervoegsels', 'Meervoude en verkleinwoorde', 'Meerlettergrepige woorde', 'Vlot en ekspressief lees', 'Afleidende begrip']
  }
};

const gradeTabs = document.getElementById('gradeTabs');
const gradeContent = document.getElementById('gradeContent');
function showGrade(grade) {
  const data = GRADE_PROGRAMME[grade];
  if (!data || !gradeTabs || !gradeContent) return;
  gradeTabs.querySelectorAll('button').forEach(button => {
    const selected = button.dataset.grade === grade;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  gradeContent.innerHTML = `
    <div class="grade-intro"><p class="eyebrow">${data.title.toUpperCase()} · LEERDOEL</p><h3>${data.subtitle}</h3><p>${data.goal}</p></div>
    <div class="term-grid">${data.terms.map((term, index) => `
      <article class="term-card"><span class="term-number">KWARTAAL ${index + 1}</span><h4>${term[0]}</h4><p>${term[1]}</p></article>
    `).join('')}</div>
    <div class="skills-row"><strong>Kernvaardighede:</strong><div>${data.skills.map(skill => `<span>${skill}</span>`).join('')}</div></div>`;
}
if (gradeTabs) {
  gradeTabs.addEventListener('click', event => {
    const button = event.target.closest('button[data-grade]');
    if (button) showGrade(button.dataset.grade);
  });
  showGrade('R');
}
