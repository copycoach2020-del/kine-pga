/* Kiné PGA — suivi personnel synchronisé et tableau de bord coach.
   Aucune donnée n'est envoyée avant activation du projet Supabase et connexion volontaire.
   Le contrôle d'accès dépend des politiques RLS définies dans suivi_prive.sql. */
(function(){
"use strict";
const cfg=window.PGA_TRACKING_CONFIG||{};
const enabled=/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url||"")&&typeof cfg.publishableKey==="string"&&cfg.publishableKey.length>12;
const base=enabled?cfg.url.replace(/\/$/,""):"";
const tokenKey="pga_secure_tracking_session_v1";
let session=null, identity=null, coach=false, initialized=false, busy=false, job=0, pushPending=false, lastSync=0;
try{session=JSON.parse(localStorage.getItem(tokenKey)||"null")}catch(_){}
const encode=s=>encodeURIComponent(s);
const safe=s=>esc(String(s??""));
const status=(s,error=false)=>{const e=document.getElementById("tracking-status");if(e){e.textContent=s;e.style.color=error?"#9b3530":"#23645a";}};
const persist=()=>{try{if(session)localStorage.setItem(tokenKey,JSON.stringify(session));else localStorage.removeItem(tokenKey)}catch(_){}};
const hdr=(access)=>({"apikey":cfg.publishableKey,"Authorization":"Bearer "+access,"Content-Type":"application/json"});
async function login(email,password){
 const resp=await fetch(base+"/auth/v1/token?grant_type=password",{method:"POST",headers:{"apikey":cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify({email,password})});
 const val=await resp.json().catch(()=>({}));
 if(!resp.ok)throw Error(val.error_description||val.msg||val.message||"Connexion refusée");
 return {access_token:val.access_token,refresh_token:val.refresh_token,expires_at:Math.floor(Date.now()/1000)+(val.expires_in||3600)};
}
async function sendMagicLink(email){
 const response=await fetch(base+"/auth/v1/otp",{method:"POST",headers:{"apikey":cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify({email,create_user:false,options:{email_redirect_to:"https://copycoach2020-del.github.io/kine-pga/"}})});
 const payload=await response.json().catch(()=>({}));
 if(!response.ok)throw Error(payload.error_description||payload.message||"Impossible d’envoyer le lien.");
}
function acceptRedirectSession(){
 const params=new URLSearchParams(location.hash.replace(/^#/,""));
 const access=params.get("access_token"),refreshToken=params.get("refresh_token");
 if(access&&refreshToken){
  session={access_token:access,refresh_token:refreshToken,expires_at:Math.floor(Date.now()/1000)+Number(params.get("expires_in")||3600)};
  persist();history.replaceState(null,"",location.pathname+location.search);return true;
 }
 const error=params.get("error_description")||params.get("error");
 if(error){history.replaceState(null,"",location.pathname+location.search);return error;}
 return false;
}
async function refresh(){
 if(!session?.refresh_token)throw Error("Session expirée : reconnecte-toi.");
 const resp=await fetch(base+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{"apikey":cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:session.refresh_token})});
 const val=await resp.json().catch(()=>({}));
 if(!resp.ok){session=null;persist();throw Error("Session expirée : reconnecte-toi.");}
 session={access_token:val.access_token,refresh_token:val.refresh_token,expires_at:Math.floor(Date.now()/1000)+(val.expires_in||3600)};
 persist();
}
async function authFetch(path,options={}){
 if(!session)throw Error("Connexion nécessaire.");
 if((session.expires_at||0)<Math.floor(Date.now()/1000)+75)await refresh();
 const attempt=()=>fetch(base+path,{...options,headers:{...hdr(session.access_token),...(options.headers||{})}});
 let resp=await attempt();
 if(resp.status===401){await refresh();resp=await attempt();}
 if(!resp.ok){
  const body=await resp.json().catch(()=>({}));
  throw Error(body.message||body.msg||("Erreur réseau "+resp.status));
 }
 if(resp.status===204)return null;
 return resp.json().catch(()=>null);
}
function getLocal(){try{return JSON.parse(localStorage.getItem("pga-kine-revision-restauree-v1")||"{}")}catch(_){return {}}}
async function getIdentity(){
 identity=await authFetch("/auth/v1/user");
 if(!identity?.id)throw Error("Impossible de vérifier l’identité.");
 const result=await authFetch("/rest/v1/pga_coaches?select=user_id&user_id=eq."+encode(identity.id));
 coach=Array.isArray(result)&&result.length===1;
}
const studentName=()=>localStorage.getItem("pga_student_label")||"Étudiant";
async function getMyProgress(){
 const rows=await authFetch("/rest/v1/pga_student_progress?select=user_id,payload,student_label,updated_at&user_id=eq."+encode(identity.id));
 return Array.isArray(rows)?rows[0]||null:null;
}
async function postProgress(force=false){
 if(!enabled||!session||!identity||coach)return;
 if(busy){pushPending=true;return;}
 busy=true;pushPending=false;
 try{
  const payload=JSON.stringify(store);
  if(payload.length>450000)throw Error("Le nombre de caractères enregistrés dépasse la limite de synchronisation.");
  await authFetch("/rest/v1/pga_student_progress?on_conflict=user_id",{method:"POST",headers:{"Prefer":"resolution=merge-duplicates,return=minimal"},body:JSON.stringify({user_id:identity.id,student_label:studentName(),payload:store})});
  lastSync=Date.now();
  status("Progression synchronisée : "+new Date(lastSync).toLocaleTimeString("fr-FR"));
 }catch(e){status("La synchronisation a échoué. Les réponses restent sur cet appareil. "+e.message,true)}
 finally{busy=false;if(pushPending)scheduleSync();}
}
function scheduleSync(){
 if(!enabled||!identity||coach||!session)return;
 clearTimeout(job);job=setTimeout(()=>postProgress(),1600);
}
function ensureModule(id){
 store.__modules=store.__modules||{};
 store.__modules[id]=store.__modules[id]||{openedAt:new Date().toISOString(),studied:false,audioPercent:0};
 return store.__modules[id];
}
function markModule(id){
 const m=ensureModule(id);m.studied=!m.studied;save();
 const b=document.getElementById("module-study-button");if(b)b.textContent=m.studied?"✓ Module étudié (annuler)":"Marquer ce module comme étudié";
}
window.pgaMarkModule=markModule;
function attachModuleTracking(id){
 const a=document.getElementById("moduleAudio");if(!a)return;
 const m=ensureModule(id);save();
 const controls=document.createElement("div");controls.className="actions";
 controls.innerHTML='<button id="module-study-button" class="secondary" type="button">'+(m.studied?"✓ Module étudié (annuler)":"Marquer ce module comme étudié")+'</button>';
 a.insertAdjacentElement("afterend",controls);
 controls.querySelector("button").onclick=()=>markModule(id);
 let last=0;
 a.addEventListener("timeupdate",()=>{
  if(!Number.isFinite(a.duration)||a.duration<1)return;
  const percent=Math.max(0,Math.min(100,Math.round(a.currentTime*100/a.duration)));
  const rec=ensureModule(id);
  if(percent>rec.audioPercent && (percent-rec.audioPercent>=5||percent===100)){
    rec.audioPercent=percent;
    if(Date.now()-last>9000||percent>=95){last=Date.now();save();}
  }
 });
}
function localAnswersExist(){return Object.keys(store).some(k=>/^[qep]\d+$/.test(k)||k==="__modules"||k==="__validation"||k==="__mockExams");}
function backupLocal(){
 if(localAnswersExist()){try{localStorage.setItem("pga_kine_backup_avant_synchro_"+Date.now(),JSON.stringify(store))}catch(_){}}
}
async function loadStudent(){
 const remote=await getMyProgress();
 if(remote&&remote.payload&&typeof remote.payload==="object"&&!Array.isArray(remote.payload)){
  backupLocal();
  store=remote.payload;
  const original=save;
  suppress=true;try{original()}finally{suppress=false}
  renderModules();renderQuestions();renderExam();renderStats();
  status("Progression retrouvée sur le compte. Les réponses précédentes de cet appareil ont été sauvegardées en copie locale.");
 }else{
  status("Compte connecté. Tes réponses enregistrées sur cet appareil vont être synchronisées.");
  await postProgress(true);
 }
 document.getElementById("student-tools").hidden=false;
}
let suppress=false;
const originalSave=save;
save=function(){originalSave();if(!suppress)scheduleSync()};
const originalOpen=openModule;
openModule=function(n){originalOpen(n);attachModuleTracking(n)};
function rowGrade(v){return v===2?"Maîtrisé":v===1?"Partiel":v===0?"À revoir":"Non évalué"}
const metric=(title,val)=>'<div style="background:#edf6f3;padding:13px;border-radius:10px;flex:1;min-width:120px"><div style="font-size:25px;font-weight:800">'+safe(val)+'</div><small>'+safe(title)+'</small></div>';
function dashboardCard(r){
 const data=r.payload&&typeof r.payload==="object"?r.payload:{};
 const answered=questions.filter(q=>!!(data["q"+q.n]||{}).text).length;
 const mastered=questions.filter(q=>(data["q"+q.n]||{}).grade===2).length;
 const visited=Object.values(data.__modules||{}).filter(x=>x&&x.openedAt).length;
 const studied=Object.values(data.__modules||{}).filter(x=>x&&x.studied).length;
 let ts="";try{ts=new Date(r.updated_at).toLocaleString("fr-FR")}catch(_){}
 const validations=data.__validation&&typeof data.__validation==="object"?data.__validation:{};
 const validRows=modules.map(m=>{
  const quiz=validations[m.n];
  if(!quiz)return '';
  const count=questions.filter(q=>q.mod===m.n).length;
  const submitted=!!quiz.submittedAt;
  const completed=questions.filter(q=>q.mod===m.n&&String(quiz.answers?.[q.n]||"").trim()).length;
  if(!submitted)return '<div style="border-top:1px solid #d5e4df;padding:11px 0"><b>Module '+m.n+' — '+safe(m.title)+'</b><p class="muted">Quiz en cours : '+completed+'/'+count+' réponses. Aucune note avant validation.</p></div>';
  const items=questions.filter(q=>q.mod===m.n).map(q=>{
   const userText=String(quiz.answers?.[q.n]||"");
   const grade=Array.isArray(quiz.grades)?quiz.grades.find(item=>item.id===q.n):null;
   const percentage=grade&&typeof grade.score==="number"?Math.round(grade.score*100)+" % des notions clés détectées":"Non déterminé";
   return '<div style="padding:12px 0;border-top:1px solid #d5e4df"><b>'+safe(q.question)+'</b><p style="white-space:pre-wrap">'+safe(userText||"Aucune réponse")+'</p><small>'+safe(percentage)+'</small></div>';
  }).join("");
  return '<details style="margin:12px 0;border-top:1px solid #d5e4df;padding:10px 0"><summary><b>Module '+m.n+' — '+safe(m.title)+'</b> · <strong>'+safe(quiz.score20)+'/20</strong> ('+safe(quiz.percent)+' %) · Validé</summary>'+items+'</details>';
 }).join("");
 const scores=Object.values(validations).filter(v=>v&&v.submittedAt&&typeof v.score20==="number");
 const average=scores.length?(scores.reduce((sum,v)=>sum+v.score20,0)/scores.length).toFixed(1):"—";
 const validationSummary='<div style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">'+metric("Quiz de validation terminés",scores.length+"/"+modules.length)+metric("Moyenne indicative des validations",average+(scores.length?"/20":""))+'</div>'+
 '<p class="muted">Les notes automatiques repèrent des notions clés. Une relecture humaine est nécessaire pour apprécier les réponses libres.</p>'+
 (validRows||'<p>Aucun quiz de validation commencé.</p>');
 const moduleDetails=modules.map(m=>{
  const qs=questions.filter(q=>q.mod===m.n);
  const items=qs.map(q=>{
   const a=data["q"+q.n]||{};
   if(!a.text&&!Number.isInteger(a.grade))return "";
   return '<div style="padding:10px 0;border-top:1px solid #d5e4df"><b>Question '+q.n+' — '+safe(q.question)+'</b><p style="white-space:pre-wrap">'+safe(a.text||"Aucune réponse rédigée")+'</p><small>'+safe(rowGrade(a.grade))+'</small></div>';
  }).join("");
  const record=(data.__modules||{})[m.n]||{};
  return '<details style="margin:10px 0"><summary><b>Module '+m.n+'</b> · '+qs.filter(q=>(data["q"+q.n]||{}).grade===2).length+'/'+qs.length+' maîtrisées · '+(record.studied?"étudié":record.openedAt?"ouvert":"non ouvert")+'</summary>'+items+'</details>';
 }).join("");
 const subjectSets=window.PGA_MOCK_EXAMS||{};
 const examDetails=[["Examen blanc 1","A"],["Examen blanc 2","B"]].map(([label,id])=>{
  const qs=subjectSets[id]||[];
  const state=((data.__mockExams||{})[id])||{};
  const attempts=Array.isArray(state.attempts)?state.attempts:[];
  const latest=attempts.length?attempts[attempts.length-1]:(state.submittedAt?state:null);
  const draft=state.answers||{};
  const progress=qs.filter(q=>String(draft[q.id]||"").trim()).length;
  let info="";
  if(latest){
   const content=qs.map(q=>{
    const written=String((latest.answers||{})[q.id]||"");
    const grade=(latest.grades||[]).find(g=>g.id===q.id);
    return '<div style="border-top:1px solid #d5e4df;padding:9px 0"><b>Question '+q.id+' — '+safe(q.question)+'</b><p style="white-space:pre-wrap">'+safe(written||"Non renseignée")+'</p><small>'+safe(q.type)+' · '+safe(grade?(Number(grade.score)||0).toFixed(2)+"/1 point · "+grade.matched+"/"+grade.total+" critères détectés":"Non corrigé")+'</small></div>';
   }).join("");
   info='<p><b>Dernière note indicative : '+safe(Number(latest.score20).toFixed(1))+'/20</b> · '+attempts.length+' tentative(s) terminée(s)</p>'+
     '<details><summary>Consulter les 25 réponses et les éléments repérés</summary>'+content+'</details>';
   if(attempts.length>1)info+='<details><summary>Historique des notes</summary>'+attempts.map((a,i)=>'<p>Tentative '+(i+1)+' : '+safe(Number(a.score20).toFixed(1))+'/20 — '+safe(a.submittedAt||"")+'</p>').join("")+'</details>';
  }
  if(!latest&&!progress)info='<p class="muted">Pas encore commencé.</p>';
  else if(!state.submittedAt&&progress)info+='<p class="muted">Nouvelle tentative en cours : '+progress+'/25 réponses rédigées, non remise.</p>';
  return '<details style="margin:10px 0"><summary>'+safe(label)+' : '+(latest?safe(Number(latest.score20).toFixed(1))+'/20 (indicatif)':progress+'/25 réponses en cours')+'</summary>'+info+'</details>';
 }).join("");

 return '<article class="card"><h3>'+safe(r.student_label||"Étudiant")+'</h3><p class="muted">Dernière synchronisation : '+safe(ts)+'</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+metric("Modules ouverts",visited+"/"+modules.length)+metric("Modules marqués étudiés",studied+"/"+modules.length)+metric("Réponses rédigées",answered+"/"+questions.length)+metric("Questions maîtrisées",mastered+"/"+questions.length)+'</div><h4>Quiz de validation — suivi prioritaire</h4>'+validationSummary+'<h4>Entraînement et autoévaluations</h4>'+moduleDetails+'<h4>Examens blancs</h4>'+examDetails+'</article>';
}
async function refreshCoach(){
 const panel=document.getElementById("coach-dashboard");
 panel.innerHTML="<p>Chargement du tableau de bord…</p>";
 try{
  const rows=await authFetch("/rest/v1/pga_student_progress?select=user_id,student_label,payload,updated_at&order=updated_at.desc");
  panel.innerHTML=!rows?.length?'<div class="card">Aucune progression étudiante synchronisée à ce jour.</div>':rows.map(dashboardCard).join("");
  status("Tableau de bord privé actualisé.");
 }catch(e){panel.innerHTML='<p class="status">Impossible de charger les données.</p>';status(e.message,true)}
}
function drawAccount(){
 const panel=document.getElementById("tracking-content");
 if(!enabled){
  panel.innerHTML='<div class="card"><h2>Suivi pédagogique privé — préparation</h2><p>Le tableau de bord est préparé, mais il n’est pas encore connecté à la base de données. Les réponses restent enregistrées uniquement sur chaque appareil.</p><p>Pour l’activer, il faut créer un projet Supabase, exécuter le fichier <code>suivi_prive.sql</code>, créer les deux comptes et renseigner l’URL et la clé publique du projet dans <code>tracking_config.js</code>.</p><p><strong>Aucune donnée privée n’est publiée sur GitHub.</strong></p></div>';
  return;
 }
 if(!session||!identity){
  panel.innerHTML='<div class="card"><h2>Compte de suivi</h2><p>Connecte-toi pour synchroniser ta progression. Le tableau de bord du coach n’est accessible qu’avec son propre compte.</p><form id="tracking-login"><label>Adresse e-mail<br><input type="email" name="email" required autocomplete="username" style="width:100%;padding:10px;margin:6px 0 12px;border:1px solid #abc8c0;border-radius:8px"></label><label>Mot de passe<br><input type="password" name="password" required autocomplete="current-password" style="width:100%;padding:10px;margin:6px 0 12px;border:1px solid #abc8c0;border-radius:8px"></label><button type="submit">Se connecter</button></form></div>';
  panel.querySelector("form").onsubmit=async ev=>{
   ev.preventDefault();const fd=new FormData(ev.currentTarget);
   status("Connexion en cours…");
   try{session=await login(String(fd.get("email")),String(fd.get("password")));persist();await beginSession();}
   catch(e){status(e.message,true);if(!identity){session=null;persist()}}
  };
  const magic=document.createElement("form");
  magic.id="tracking-magic";
  magic.innerHTML=`<hr><h3>Connexion sans mot de passe</h3><p>Un lien personnel sera envoyé à l’adresse d’un compte autorisé.</p><label>Adresse e-mail<br><input type="email" name="email" required autocomplete="email" style="width:100%;padding:10px;margin:6px 0 12px;border:1px solid #abc8c0;border-radius:8px"></label><button type="submit">Recevoir mon lien sécurisé</button>`;
  panel.querySelector(".card").appendChild(magic);
  magic.onsubmit=async ev=>{ev.preventDefault();const fd=new FormData(magic);status("Envoi du lien demandé…");try{await sendMagicLink(String(fd.get("email")));status("Si ce compte est autorisé, un lien sera envoyé. Consulte ta boîte e-mail.");}catch(e){status(e.message,true)}};
  return;
 }
 panel.innerHTML='<div class="card"><p>Connecté avec <b>'+safe(identity.email||"compte authentifié")+'</b> · '+(coach?"Accès coach":"Accès étudiant")+'</p><button id="tracking-logout" class="secondary">Se déconnecter</button></div>'+
 (coach?'<div class="card"><h2>Tableau de bord pédagogique privé</h2><p>Seul le compte coach autorisé dans la base de données peut lire les progressions des étudiants.</p><button id="coach-reload">Actualiser les résultats</button></div><div id="coach-dashboard"></div>':
 '<div class="card"><h2>Ma progression</h2><p>Après connexion, les réponses et autoévaluations sont synchronisées avec ce compte. Elles restent aussi sauvegardées sur cet appareil.</p><div id="student-tools" hidden><label>Nom affiché au coach : <input id="student-label" maxlength="80" value="'+safe(studentName())+'" style="max-width:250px;padding:8px;border:1px solid #abc8c0;border-radius:8px"></label> <button id="student-sync">Synchroniser maintenant</button></div></div>');
 document.getElementById("tracking-logout").onclick=()=>{clearTimeout(job);session=null;identity=null;coach=false;persist();drawAccount();status("Déconnecté. Les réponses locales restent sur cet appareil.");};
 if(coach){document.getElementById("coach-reload").onclick=refreshCoach;refreshCoach()}
 else{
  document.getElementById("student-label").onchange=e=>{let v=e.target.value.trim();if(!v)v="Étudiant";localStorage.setItem("pga_student_label",v);scheduleSync()};
  document.getElementById("student-sync").onclick=()=>postProgress(true);
 }
}
async function beginSession(){
 await getIdentity();
 drawAccount();
 if(!coach)await loadStudent();
 else status("Compte coach authentifié. Données limitées par les règles de la base.");
}
function mount(){
 if(initialized)return;initialized=true;
 const nav=document.querySelector("nav.tabs");const main=document.querySelector("main");if(!nav||!main)return;
 if(enabled||new URLSearchParams(location.search).has("suivi")){
  let tab=document.getElementById("tab-tracking");
  if(!tab){tab=document.createElement("button");tab.id="tab-tracking";tab.textContent="Compte / suivi privé";tab.onclick=()=>showTab("tracking");nav.appendChild(tab);}
  let section=document.getElementById("tracking");
  if(!section){section=document.createElement("section");section.id="tracking";section.innerHTML='<div id="tracking-content"></div><p id="tracking-status" role="status" aria-live="polite"></p>';main.appendChild(section);}
  const redirectResult=enabled?acceptRedirectSession():false;
  drawAccount();
  if(typeof redirectResult==="string"){status("Le lien de connexion n’a pas fonctionné : "+redirectResult,true);showTab("tracking");}
  if(session&&enabled)beginSession().then(()=>{if(redirectResult===true)showTab("tracking")}).catch(e=>{status(e.message,true);session=null;identity=null;persist();drawAccount();showTab("tracking")});
 }
}
mount();
})();