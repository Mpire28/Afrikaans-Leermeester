const STORAGE_KEY='afrikaans-leermeester-progress-v1';
const readProgress=()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{completed:[]}}catch{return{completed:[]}}};
let progress=readProgress();
const feedback=document.getElementById('feedback');
const nextButton=document.getElementById('nextButton');
const answers=[...document.querySelectorAll('.answer')];
let answered=false;
answers.forEach(button=>button.addEventListener('click',()=>{
 if(answered)return;
 answered=true;
 const correct=button.dataset.answer==='correct';
 button.classList.add(correct?'correct':'incorrect');
 if(!correct){feedback.textContent='Probeer weer. Luister na die begin-klank: mmmm-maan.';answered=false;button.disabled=true;return;}
 feedback.textContent='Mooi so! “Maan” begin met die m-klank. 🌟';
 answers.forEach(item=>{item.disabled=true;});
 nextButton.disabled=false;
}));
nextButton.addEventListener('click',()=>{
 if(!progress.completed.includes('letter-m'))progress.completed.push('letter-m');
 localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));
 feedback.textContent='Les voltooi! Jy het die m-klank bemeester.';
 nextButton.textContent='Les voltooi ✓';
 updateProgress();
});
function updateProgress(){
 const percent=progress.completed.includes('letter-m')?Math.round(100/6):0;
 document.getElementById('progressText').textContent=percent+'% voltooi';
 document.getElementById('progressBar').style.width=percent+'%';
 document.getElementById('progressMessage').textContent=percent?'Jou eerste les is voltooi. Hou so aan!':'Voltooi jou eerste les om jou reis te begin.';
}
document.getElementById('soundButton').addEventListener('click',()=>{
 if(!('speechSynthesis'in window)){feedback.textContent='Klankvoorlesing word nie op hierdie toestel ondersteun nie.';return;}
 speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance('mmmm');
 utterance.lang='af-ZA';utterance.rate=.65;speechSynthesis.speak(utterance);
});
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
updateProgress();