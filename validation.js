/* Kiné PGA — Quiz de validation par module.
   Saisie libre, sauvegarde locale puis synchronisation via save() existant.
   Note automatique indicative à partir des concepts clés ; aucun corrigé affiché. */
(function(){
"use strict";
const criteria=window.PGA_VALIDATION_CRITERIA||{};
const norm=v=>String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[–—−]/g,"-").replace(/[’']/g," ").replace(/[^a-z0-9,.\- ]+/g," ").replace(/\s+/g," ").trim().replace(/(\d),(\d)/g,"$1.$2");
const valData=()=>{if(!store.__validation||typeof store.__validation!=="object")store.__validation={};return store.__validation};
const getRec=n=>{const base=valData();if(!base[n])base[n]={answers:{},submittedAt:null};if(!base[n].answers)base[n].answers={};return base[n]};
const qsFor=n=>questions.filter(q=>q.mod===Number(n)).sort((a,b)=>a.n-b.n);
function mark(q,text){
 const patterns=criteria[q.n]||[];
 if(!patterns.length)return {score:null,passed:0,total:0};
 const answer=norm(text),matched=patterns.map(p=>p.split("|").some(k=>answer.includes(norm(k))));
 return {score:matched.filter(Boolean).length/patterns.length,passed:matched.filter(Boolean).length,total:patterns.length};
}
function calculate(n,answers){
 const q=qsFor(n),items=q.map(x=>({id:x.n,...mark(x,answers[x.n])}));
 const valid=items.filter(x=>x.score!==null),total=valid.length?valid.reduce((s,x)=>s+x.score,0)/valid.length:0;
 return {score20:Math.round(total*200)/10,percent:Math.round(total*100),questions:q.length,graded:valid.length,items};
}
function answered(rec,q){return typeof rec.answers[q.n]==="string" && rec.answers[q.n].trim().length>=2}
function view(n){
 const host=document.getElementById("validation-content");if(!host)return;
 const q=qsFor(n),rec=getRec(n),done=!!rec.submittedAt,complete=q.filter(x=>answered(rec,x)).length;
 const summary=done?'<div class="card"><h3>Validation terminée</h3><div style="font-size:30px;font-weight:800">'+esc(String(rec.score20).replace(".",","))+' / 20</div><p>'+esc(String(rec.percent))+' % · '+q.length+' questions rendues</p><p class="muted">Note automatique indicative, calculée sur la présence des notions clés. Les formulations équivalentes et le raisonnement peuvent nécessiter une relecture du coach.</p><p>Les réponses enregistrées ne sont plus modifiables. Aucun corrigé n’est affiché dans ce quiz.</p></div>':
 '<div class="card"><p><b class="validation-completion">'+complete+' / '+q.length+' réponses saisies</b></p><p class="muted">Réponds avec tes propres mots. Chaque question doit être complétée avant validation ; la note est révélée à la fin. Le collage et le glisser-déposer de texte sont bloqués dans les champs, mais cela ne garantit pas l’absence d’aides extérieures.</p></div>';
 const fields=q.map((item,i)=>{
  const response=String(rec.answers[item.n]||"");
  return '<article class="card"><span class="tag">Question '+(i+1)+' / '+q.length+' — syllabus p. '+esc(item.page)+'</span><h3>'+esc(item.question)+'</h3>'+
  '<textarea data-validation-q="'+item.n+'" autocomplete="off" autocapitalize="sentences" spellcheck="true" rows="4" '+(done?'readonly':'')+' placeholder="Rédige ta réponse avec tes propres mots…">'+esc(response)+'</textarea></article>';
 }).join("");
 host.innerHTML=summary+fields+(done?'':'<div class="card"><button id="submit-validation" '+(complete!==q.length?'disabled':'')+'>Valider toutes mes réponses</button><p class="muted">La validation est définitive pour ce module. Pense à vérifier les réponses avant de cliquer.</p></div>');
 if(!done){
  host.querySelectorAll("textarea[data-validation-q]").forEach(el=>{
   const id=el.getAttribute("data-validation-q");
   el.addEventListener("paste",ev=>{ev.preventDefault();notice("Le collage est désactivé : rédige ta réponse au clavier.");});
   el.addEventListener("drop",ev=>{ev.preventDefault();notice("Le glisser-déposer est désactivé.");});
   el.addEventListener("beforeinput",ev=>{if(ev.inputType==="insertFromPaste"||ev.inputType==="insertFromDrop"){ev.preventDefault();notice("Merci de saisir ta réponse manuellement.");}});
   el.addEventListener("input",()=>{
     rec.answers[id]=el.value;save();
     const cnt=q.filter(item=>answered(rec,item)).length;
     const count=host.querySelector(".validation-completion");if(count)count.textContent=cnt+" / "+q.length+" réponses saisies";
     const btn=document.getElementById("submit-validation");if(btn)btn.disabled=cnt!==q.length;
   });
  });
  const button=document.getElementById("submit-validation");
  if(button)button.onclick=()=>{
   if(q.some(item=>!answered(rec,item))){notice("Réponds d’abord à toutes les questions.");return;}
   if(!confirm("Valider définitivement ce quiz ? La note sera révélée après enregistrement de toutes tes réponses."))return;
   const result=calculate(n,rec.answers);
   rec.submittedAt=new Date().toISOString();
   rec.score20=result.score20;rec.percent=result.percent;rec.questions=result.questions;rec.grades=result.items;
   save();renderOverview();view(n);document.getElementById("validation").scrollIntoView({behavior:"smooth",block:"start"});
  };
 }
}
function notice(msg){let e=document.getElementById("validation-notice");if(e){e.textContent=msg;}}
function renderOverview(){
 const select=document.getElementById("validation-module");
 if(!select)return;
 const choice=Number(select.value)||1;
 select.innerHTML=modules.map(m=>'<option value="'+m.n+'">Module '+m.n+' — '+esc(m.title)+'</option>').join("");
 select.value=String(modules.some(m=>m.n===choice)?choice:1);
 const table=document.getElementById("validation-overview");
 table.innerHTML=modules.map(m=>{
  const rec=valData()[m.n];
  const q=qsFor(m.n);
  const completed=q.filter(item=>rec?.answers?.[item.n]?.trim()).length;
  return '<div class="card" style="padding:14px"><b>Module '+m.n+'</b> · '+esc(m.title)+'<p class="muted">'+(rec?.submittedAt?'Validé · '+esc(String(rec.score20).replace(".",","))+'/20':completed+' / '+q.length+' réponses rédigées')+'</p><button class="secondary" data-open-validation="'+m.n+'">'+(rec?.submittedAt?'Consulter la note':'Ouvrir le quiz')+'</button></div>';
 }).join("");
 table.querySelectorAll("[data-open-validation]").forEach(b=>b.onclick=()=>open(Number(b.dataset.openValidation)));
}
function open(n){
 const select=document.getElementById("validation-module");if(!select)return;
 select.value=String(n);
 showTab("validation");
 renderOverview();select.value=String(n);
 view(n);
}
const originalRenderStats=renderStats;
renderStats=function(){
 originalRenderStats();
 const host=document.getElementById("stats");
 if(!host)return;
 const results=modules.map(m=>{
  const rec=valData()[m.n];
  if(!rec?.submittedAt)return '<p><b>Module '+m.n+' — validation :</b> non terminée</p>';
  return '<p><b>Module '+m.n+' — validation :</b> '+esc(String(rec.score20).replace(".",","))+' / 20 (note automatique indicative)</p>';
 }).join("");
 host.insertAdjacentHTML("beforeend",'<hr><h3>Quiz de validation — résultats</h3>'+results);
};
window.openValidation=open;
const select=document.getElementById("validation-module");
if(select){select.addEventListener("change",()=>view(Number(select.value)));renderOverview();view(1);}
})();