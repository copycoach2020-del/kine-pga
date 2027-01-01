/* Examens blancs PGA : saisie, sauvegarde, correction indicative après remise. */
(function(){
"use strict";
const subjects=window.PGA_MOCK_EXAMS||{};
const chosen=()=>document.getElementById("examMode")?.value||"A";
const examRec=(id)=>{store.__mockExams=store.__mockExams||{};return store.__mockExams[id]||(store.__mockExams[id]={answers:{},attempts:[]});};
const clean=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g," ").replace(/[^a-z0-9% ]/g," ").replace(/\s+/g," ").trim();
function matchVariant(hay,alt){
 const term=clean(alt);if(!term)return false;
 if(/^\d+$/.test(term))return new RegExp("(^|\\D)"+term+"(\\D|$)").test(hay);
 return hay.includes(term);
}
function score(q,response){
 const ans=clean(response);
 const groups=q.criteria||[];
 const points=groups.filter(g=>String(g).split("|").some(alt=>matchVariant(ans,alt))).length;
 const ratio=groups.length?points/groups.length:0;
 const grade=ratio>=0.8?2:ratio>=0.4?1:0;
 return {id:q.id,score:ratio,grade,matched:points,total:groups.length};
}
const tag=e=>'<span class="tag">'+esc(e)+'</span>';
function feedback(id,q,g,a){
 const points=Number.isFinite(g.score)?g.score:score(q,a).score;
 const noted=(Math.round(points*100)/100).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2});
 const correct=(q.criteria||[]).map(group=>({label:String(group).split("|")[0],found:String(group).split("|").some(alt=>matchVariant(clean(a),alt))}));
 return '<div class="answer" style="margin-top:12px" aria-label="Résultat et corrigé de la question '+q.id+'">'+
 '<p style="font-size:18px;margin:0 0 10px"><strong>Points obtenus : '+noted+' / 1</strong> <small>(correction automatique indicative)</small></p>'+
 '<h4 style="margin:10px 0 6px">Réponse attendue</h4><p>'+esc(q.answer)+'</p>'+
 '<p><strong>Notions repérées :</strong> '+g.matched+' / '+g.total+' critères détectés.</p>'+
 '<ul style="padding-left:22px">'+correct.map(item=>'<li>'+(item.found?'✓ ':'○ ')+esc(item.label)+(item.found?' — repéré':' — non repéré automatiquement')+'</li>').join("")+'</ul>'+
 '<p><small>Les mots-clés ne permettent pas de juger entièrement une réponse rédigée. Une correction humaine peut modifier les points, notamment si les concepts sont correctement expliqués avec d’autres termes.</small></p></div>';
}
const count=(rec,qs)=>qs.filter(q=>String(rec.answers[q.id]||"").trim().length>=10).length;
const header=(id,qs,rec)=>{
 const done=count(rec,qs), n=qs.length;
 const submitted=!!rec.submittedAt;
 return '<div class="card"><h3>Sujet '+id+' — '+n+' questions</h3>'+
 '<div class="actions">'+tag(qs.filter(x=>x.type==="Théorie").length+" théoriques")+tag(qs.filter(x=>x.type==="Mise en situation").length+" pratiques")+tag(done+"/"+n+" réponses rédigées")+'</div>'+
 '<p class="muted">Réponses libres ; vocabulaire technique attendu. Les corrigés et la note ne sont révélés qu’après remise complète. Chaque question vaut 1 point, soit un total de 25 points converti sur 20.</p>'+
 (submitted?'<p class="status"><strong>Examen remis — '+Number(rec.score20).toFixed(1)+'/20 (indicatif).</strong> Le résultat n’est pas une correction humaine.</p>':
 '<p class="status">Examen en cours. Les réponses se sauvegardent automatiquement et se synchronisent après connexion au compte.</p>')+
 '</div>';
};
function render(){
 const id=chosen(),qs=subjects[id]||[],rec=examRec(id),submitted=!!rec.submittedAt;
 const holder=document.getElementById("exam-list");if(!holder)return;
 if(!qs.length){holder.innerHTML='<div class="card">Le sujet demandé est indisponible.</div>';return;}
 let html=header(id,qs,rec);
 qs.forEach((q,i)=>{
   const response=String(rec.answers[q.id]||"");
   const grade=submitted?(rec.grades||[]).find(g=>g.id===q.id):null;
   html+='<article class="card" id="mock-'+id+'-'+q.id+'">'+tag(q.type)+' <small>Question '+(i+1)+'/'+qs.length+'</small>'+
      '<p class="question">'+(i+1)+'. '+esc(q.question)+'</p>'+
      '<textarea aria-label="Sujet '+id+', réponse '+q.id+'" data-mock-id="'+q.id+'" placeholder="Rédige une réponse complète en utilisant les termes techniques…" '+(submitted?"disabled":"")+'>'+esc(response)+'</textarea>'+
      (submitted?feedback(id,q,grade||score(q,response),response):'')+'</article>';
 });
 html+='<div class="card" id="mock-bottom">'+(submitted?
 '<p><strong>Note indicative : '+Number(rec.score20).toFixed(1)+'/20</strong> · '+(rec.grades||[]).reduce((sum,g)=>sum+(Number(g.score)||0),0).toFixed(2)+'/25 points. '+(rec.attempts?.length||1)+' tentative(s) conservée(s).</p>'+
 '<button type="button" id="mock-new">Recommencer un nouvel examen</button>':
 '<p>'+count(rec,qs)+' / '+qs.length+' réponses suffisamment renseignées (au moins 10 caractères par question).</p>'+
 '<button type="button" id="mock-submit" '+(count(rec,qs)===qs.length?"":"disabled")+' >Remettre l’examen complet et voir la note</button>')+
 '</div>';
 holder.innerHTML=html;
 holder.querySelectorAll("textarea[data-mock-id]").forEach(el=>{
   el.addEventListener("input",()=>{
     if(rec.submittedAt)return;
     rec.answers[Number(el.dataset.mockId)]=el.value;save();
     const done=count(rec,qs);
     const btn=document.getElementById("mock-submit");
     if(btn)btn.disabled=(done!==qs.length);
     const summary=document.querySelector("#mock-bottom p");
     if(summary)summary.textContent=done+" / "+qs.length+" réponses suffisamment renseignées (au moins 10 caractères par question).";
     const top=holder.querySelector(".card .actions .tag:last-child");
     if(top)top.textContent=done+"/"+qs.length+" réponses rédigées";
   });
 });
 const submit=document.getElementById("mock-submit");if(submit)submit.addEventListener("click",()=>{
   if(count(rec,qs)!==qs.length){alert("Réponds aux 25 questions avant de remettre l'examen.");return;}
   if(!confirm("Remettre les 25 réponses ? Le corrigé et la note indicative seront alors affichés."))return;
   const grades=qs.map(q=>score(q,rec.answers[q.id]));
   const score20=Math.round(10*(grades.reduce((sum,g)=>sum+g.score,0)/qs.length*20))/10;
   rec.grades=grades;rec.score20=score20;rec.submittedAt=new Date().toISOString();
   rec.attempts=rec.attempts||[];
   rec.attempts.push({answers:{...rec.answers},grades:grades.map(g=>({...g})),score20,submittedAt:rec.submittedAt});
   save();render();document.getElementById("exam")?.scrollIntoView({block:"start",behavior:"smooth"});
 });
 const next=document.getElementById("mock-new");if(next)next.addEventListener("click",()=>{
   if(!confirm("Commencer une nouvelle tentative ? L'ancienne reste conservée dans le suivi."))return;
   rec.answers={};rec.submittedAt=null;rec.grades=[];rec.score20=null;save();render();
 });
}
window.renderMockExam=render;
render();
})();