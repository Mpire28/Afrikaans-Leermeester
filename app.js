const STORAGE_KEY='afrikaans-leermeester-progress-v1';
const readProgress=()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{completed:[]}}catch{return{completed:[]}}};
let progress=readProgress();
if(!Array.isArray(progress.completed))progress.completed=[];
let currentLesson=null;
let questionIndex=0;
let selectedAnswer=false;

const library=document.getElementById('lessonLibrary');
const workspace=document.getElementById('lessonWorkspace');
function saveProgress(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));}catch(error){console.warn('Vordering kon nie gestoor word nie.',error);}
  updateProgress();
}
function updateProgress(){
  const lessons=window.AFRIKAANS_LESSONS||[];
  const completed=lessons.filter(lesson=>progress.completed.includes(lesson.id)).length;
  const percent=lessons.length?Math.round(completed/lessons.length*100):0;
  const text=document.getElementById('progressText');
  const bar=document.getElementById('progressBar');
  const message=document.getElementById('progressMessage');
  if(text)text.textContent=percent+'% voltooi';
  if(bar)bar.style.width=percent+'%';
  if(message)message.textContent=completed?completed+' van '+lessons.length+' lesse voltooi. Hou aan oefen!':'Voltooi ’n les om jou leesreis te begin.';
}
function renderLibrary(){
  if(!library)return;
  const lessons=window.AFRIKAANS_LESSONS;
  const nextIndex=lessons.findIndex(lesson=>!progress.completed.includes(lesson.id));
  let lastGroup='';
  library.innerHTML=lessons.map((lesson,index)=>{
    const done=progress.completed.includes(lesson.id);
    const isAlphabetLetter=lesson.id.startsWith('letter-');
    const locked=!isAlphabetLetter && !done && nextIndex!==-1 && index>nextIndex;
    const heading=lesson.group!==lastGroup?'<h3 class="lesson-group-heading">'+lesson.group+'</h3>':'';
    lastGroup=lesson.group;
    const status=done?'Les voltooi ✓':locked?'Voltooi die vorige les eers':lesson.questions.length+' oefenvrae';
    return heading+`<button class="lesson-tile ${done?'done':''} ${locked?'locked':''}" type="button" data-lesson="${lesson.id}" ${locked?'disabled':''}>
      <span class="tile-symbol">${locked?'🔒':lesson.symbol}</span><span class="tile-copy"><small>${lesson.grade} · ${lesson.stage}</small><strong>${lesson.title}</strong><em>${status}</em></span><span class="tile-arrow">${done?'✓':locked?'·':'→'}</span>
    </button>`;
  }).join('');
}
let adriManifestPromise=null;
let adriAudio=null;
function getAdriVoice(){
  if(!('speechSynthesis' in window))return null;
  const voices=window.speechSynthesis.getVoices();
  return voices.find(voice=>/adri/i.test(voice.name))
    || voices.find(voice=>/^af([-_]ZA)?$/i.test(voice.lang))
    || voices.find(voice=>/^af/i.test(voice.lang))
    || null;
}
function speakWithBrowser(text){
  if(!('speechSynthesis' in window))throw new Error('Hierdie blaaier ondersteun nie spraak nie.');
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='af-ZA';
  utterance.rate=0.88;
  const voice=getAdriVoice();
  if(voice)utterance.voice=voice;
  window.speechSynthesis.speak(utterance);
}
async function speak(text){
  const feedback=document.getElementById('questionFeedback');
  try{
    if(!adriManifestPromise)adriManifestPromise=fetch('./audio/adri/manifest.json',{cache:'no-store'}).then(response=>{
      if(!response.ok)throw new Error('Adri se stem is nog nie gepubliseer nie.');
      return response.json();
    });
    const manifest=await adriManifestPromise;
    const audioPath=manifest[text]||manifest[text.trim()];
    if(!audioPath)throw new Error('Hierdie opname is nog nie beskikbaar nie.');
    if(adriAudio){adriAudio.pause();adriAudio.currentTime=0;}
    adriAudio=new Audio('./audio/adri/'+audioPath);
    await adriAudio.play();
  }catch(error){
    try{
      speakWithBrowser(text);
    }catch(fallbackError){
      if(feedback)feedback.textContent='Adri se Afrikaanse stem word nog opgestel. Probeer weer sodra die stemopname gepubliseer is.';
      console.warn('Adri voice:',error,fallbackError);
    }
  }
}
function openLesson(id){
  currentLesson=window.AFRIKAANS_LESSONS.find(item=>item.id===id);
  if(!currentLesson)return;
  questionIndex=0;
  selectedAnswer=false;
  renderLibrary();
  renderQuestion();
  workspace.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function renderQuestion(){
  const q=currentLesson.questions[questionIndex];
  const completed=progress.completed.includes(currentLesson.id);
  workspace.innerHTML=`
    <div class="workspace-head"><div><p class="eyebrow">${currentLesson.grade} · ${currentLesson.stage}</p><h3>${currentLesson.title}</h3><p>${currentLesson.intro}</p></div><button type="button" class="listen-word" id="listenPrompt">🔊 Luister</button></div>
    <div class="question-progress"><span>Vraag ${questionIndex+1} van ${currentLesson.questions.length}</span><div><i style="width:${(questionIndex/currentLesson.questions.length)*100}%"></i></div></div>
    <div class="question-card"><span class="question-label">DINK EN KIES</span><h4>${q.prompt}</h4><div class="question-options">${q.options.map((option,index)=>`<button type="button" class="question-option" data-option="${index}"><span>${String.fromCharCode(65+index)}</span>${option}</button>`).join('')}</div><p class="question-feedback" id="questionFeedback" role="status">Kies die beste antwoord.</p><div class="question-actions"><button type="button" class="next-btn" id="checkAnswer" disabled>Kontroleer antwoord</button></div></div>
    <p class="completed-note">${completed?'Jy het hierdie les reeds voltooi. Jy kan dit weer oefen.':''}</p>`;
  document.getElementById('listenPrompt').addEventListener('click',()=>speak(q.prompt));
  let choice=null;
  const options=[...workspace.querySelectorAll('.question-option')];
  options.forEach(button=>button.addEventListener('click',()=>{
    if(selectedAnswer)return;
    choice=Number(button.dataset.option);
    options.forEach(item=>item.classList.toggle('chosen',item===button));
    document.getElementById('checkAnswer').disabled=false;
  }));
  document.getElementById('checkAnswer').addEventListener('click',()=>{
    if(choice===null||selectedAnswer)return;
    const correct=q.options[choice]===q.answer;
    const feedback=document.getElementById('questionFeedback');
    if(correct){
      selectedAnswer=true;
      options[choice].classList.add('right');
      options.forEach(item=>item.disabled=true);
      feedback.textContent='Goed gedoen! '+q.explain;
      feedback.classList.add('positive');
      const action=document.getElementById('checkAnswer');
      action.textContent=questionIndex===currentLesson.questions.length-1?'Voltooi les':'Volgende vraag';
      action.disabled=false;
      action.onclick=()=>{
        if(questionIndex<currentLesson.questions.length-1){questionIndex++;renderQuestion();}
        else finishLesson();
      };
    }else{
      options[choice].classList.add('wrong');
      feedback.textContent='Nie heeltemal nie. Probeer weer. Wenk: '+q.explain;
      options[choice].disabled=true;
      choice=null;
    }
  });
}
function finishLesson(){
  if(!progress.completed.includes(currentLesson.id))progress.completed.push(currentLesson.id);
  saveProgress();
  renderLibrary();
  const next=window.AFRIKAANS_LESSONS.find(lesson=>!progress.completed.includes(lesson.id));
  workspace.innerHTML=`<div class="lesson-finished"><span>🌟</span><p class="eyebrow">BAIE GOED!</p><h3>${currentLesson.title} voltooi</h3><p>Jy het al die vrae in hierdie les reg beantwoord. Gereelde oefening help jou leesvaardigheid groei.</p>${next?`<button type="button" class="next-btn" id="nextLesson">Volgende les: ${next.title} →</button>`:'<p class="all-done">Jy het al die beskikbare oefenlesse voltooi. Puik werk!</p>'}</div>`;
  const button=document.getElementById('nextLesson');
  if(button)button.addEventListener('click',()=>openLesson(next.id));
}
if(library){
  library.addEventListener('click',event=>{
    const button=event.target.closest('[data-lesson]');
    if(button)openLesson(button.dataset.lesson);
  });
  renderLibrary();
  const first=window.AFRIKAANS_LESSONS.find(lesson=>!progress.completed.includes(lesson.id))||window.AFRIKAANS_LESSONS[0];
  if(first)openLesson(first.id);
}
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
updateProgress();
