/* Module 14 — tests de coordination et stabilité, syllabus p.47. */
(function(){
"use strict";
const NEW=[["Coordination et stabilité : tester","Le syllabus cite deux tests de dissociation, puis un test de stabilité de la chaîne postérieure.","intro","47"],["Dissociation : l'idée-clé","Dissocier : mobiliser une zone du corps tout en stabilisant ou contrôlant une autre zone.","concept","30 et 47"],["Test 1 — Bassin / Tronc","Observer la capacité à mobiliser le bassin relativement au tronc, en cherchant à contrôler le mouvement du haut du corps.","pelvis","47"],["Test 2 — Tronc / Bassin","Observer la capacité à mobiliser le tronc relativement au bassin, en cherchant à contrôler ce dernier.","trunk","47"],["Pourquoi les deux sens ?","Réussir un sens de dissociation ne garantit pas de réussir l'autre. Le contrôle moteur peut différer selon la consigne.","both","47 · interprétation pédagogique"],["Stabilité de la chaîne postérieure","Le troisième élément nommé dans le syllabus est la stabilité de la chaîne postérieure. La page ne détaille ni protocole ni critères.","posterior","47"],["Lien avec la séquence du swing","La coordination permet d'enchaîner des mouvements. La dissociation peut aider à organiser les mouvements relatifs du bassin et du tronc.","golf","30 et 47"],["Observation ≠ diagnostic","Un mouvement bassin/tronc peu dissocié n'établit pas à lui seul un manque de force, une cause physique précise ou une anomalie médicale.","caution","47 · application pédagogique"],["Situation de coaching","Un joueur tourne tout le corps en bloc. Observer les deux sens de dissociation avant de tirer des conclusions.","case","47 · exemple pédagogique"],["À retenir pour l'examen","Trois intitulés : dissociation bassin/tronc ; dissociation tronc/bassin ; stabilité de la chaîne postérieure.","recap","47"]];
slides[14]=NEW;
const C={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=C.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+C.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+76,u,15);
const line=(x,y,a,b,c=C.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+C.gold+'"/>'+line(x,y+15,x,y+77,C.light,11)+line(x,y+35,x-35,y+49,C.mint,8)+line(x,y+35,x+35,y+49,C.mint,8)+line(x,y+77,x-30,y+109,C.blue,9)+line(x,y+77,x+30,y+109,C.blue,9);
function art(kind){
 let a="";
 switch(kind){
 case "intro":a=p(17,55,326,128,"DISSOCIATION","Bassin / Tronc")+p(375,55,326,128,"STABILITÉ","Chaîne postérieure");break;
 case "concept":a=p(20,49,321,140,"ZONE MOBILE","Mouvement")+p(378,49,321,140,"ZONE CONTRÔLÉE","Stabilisation");break;
 case "pelvis":a=human(173,50)+p(351,60,324,121,"BASSIN MOBILE","Tronc contrôlé")+tx(170,207,"BASSIN ↔ TRONC",18,C.gold);break;
 case "trunk":a=human(173,50)+p(351,60,324,121,"TRONC MOBILE","Bassin contrôlé")+tx(170,207,"TRONC ↔ BASSIN",18,C.gold);break;
 case "both":a=p(21,51,310,134,"SENS 1","Bassin / Tronc")+p(387,51,310,134,"SENS 2","Tronc / Bassin");break;
 case "posterior":a=human(160,49)+p(352,54,324,132,"CHAÎNE POSTÉRIEURE","Stabilité à examiner");break;
 case "golf":a=p(18,54,212,131,"COORDONNER","Enchaîner")+p(255,54,212,131,"DISSOCIER","Contrôler")+p(492,54,212,131,"SWING","Séquence");break;
 case "caution":a=p(25,53,313,129,"OBSERVATION","Mouvement en bloc")+p(382,53,313,129,"PAS UN DIAGNOSTIC","Causes à vérifier");break;
 case "case":a=p(21,53,322,135,"OBSERVER","Bassin + Tronc")+p(377,53,322,135,"TESTER","Dans les deux sens");break;
 case "recap":a=p(18,54,210,133,"1","Bassin / Tronc")+p(255,54,210,133,"2","Tronc / Bassin")+p(492,54,210,133,"3","Chaîne postérieure");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de coordination et stabilité" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+C.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==14)return prior(index);
 const set=slides[14],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 14 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels pédagogiques illustratifs ; aucun protocole ou seuil de test non fourni n’est affirmé.</p></div>';
};
})();