/* Module 18 — mouvements latéraux Sway/Slide, syllabus Emmanuel Spies 2026 p.57. */
(function(){
"use strict";
const NEW=[["Sway et Slide : mouvements latéraux","Le syllabus distingue deux déplacements latéraux du bassin pendant le swing. Chez un droitier, les pistes de hanche diffèrent.","intro","57"],["Sway : au backswing","Déplacement latéral excessif vers le côté arrière pendant le backswing, plutôt qu'une rotation contrôlée.","sway","57 · définition pédagogique"],["Sway : hanche droite","Chez un droitier, le syllabus propose comme limitation possible la rotation interne de la hanche droite.","right","57"],["Sway : dissociation et stabilité","Deux autres pistes : dissociation haut/bas et stabilisation latérale, avec les muscles grand et moyen fessiers.","common","57"],["Slide : au downswing","Déplacement latéral excessif du bassin vers la cible pendant le downswing.","slide","57 · définition pédagogique"],["Slide : hanche gauche","Chez un droitier, le syllabus propose comme limitation possible la rotation interne de la hanche gauche.","left","57"],["Slide : dissociation et stabilité","Comme pour le Sway : examiner aussi la dissociation haut/bas et la capacité de stabilisation latérale.","common","57"],["Sway ≠ Slide","Sway : backswing, côté arrière, RI hanche droite chez droitier. Slide : downswing, côté cible, RI hanche gauche.","compare","57"],["Quels tests envisager ?","Observation du swing, rotations internes de hanche, dissociation et stabilité latérale : les tests servent à vérifier les hypothèses, pas à affirmer une cause.","tests","46–47 et 57 · exemple pédagogique"],["Attention : une association n'est pas une preuve","Une limitation citée dans le cours n'est pas automatiquement la cause du défaut chez un joueur donné.","caution","57 · prudence pédagogique"],["Cas de coaching","Un droitier déplace le bassin vers l'arrière au backswing : examiner notamment hanche droite, dissociation et stabilité avant de choisir une intervention.","case","57 · exemple pédagogique"],["Synthèse pour l'examen","SWAY → arrière, backswing, hanche droite. SLIDE → cible, downswing, hanche gauche. Les deux → dissociation et stabilité latérale.","recap","57"]];
slides[18]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8",pink:"#ee9a9e"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+78,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/>'+line(x,y+15,x,y+72,K.light,11)+line(x,y+34,x-34,y+48,K.mint,8)+line(x,y+34,x+34,y+48,K.mint,8)+line(x,y+72,x-27,y+104,K.blue,9)+line(x,y+72,x+27,y+104,K.blue,9);
const arrow=(x,y,right)=>'<path d="M'+(x+(right?-55:55))+' '+y+' L'+(x+(right?45:-45))+' '+y+'" stroke="'+K.gold+'" stroke-width="8" stroke-linecap="round"/><path d="M'+(x+(right?45:-45))+' '+y+' l'+(right?-14:14)+' -11 v22 Z" fill="'+K.gold+'"/>';
function art(kind){
 let a="";
 switch(kind){
 case "intro":a=p(17,52,327,133,"SWAY","Backswing • arrière")+p(378,52,326,133,"SLIDE","Downswing • cible");break;
 case "sway":a=human(235,50)+arrow(480,111,false)+tx(480,52,"CÔTÉ ARRIÈRE",21,K.gold);break;
 case "right":a=p(26,52,315,134,"SWAY","Droitier")+p(383,52,311,134,"HANCHE DROITE","Rotation interne");break;
 case "common":a=p(24,52,313,135,"DISSOCIATION","Haut / Bas")+p(380,52,313,135,"STABILITÉ","Latérale • Fessiers");break;
 case "slide":a=human(230,50)+arrow(469,111,true)+tx(477,52,"CÔTÉ CIBLE",21,K.gold);break;
 case "left":a=p(26,52,315,134,"SLIDE","Droitier")+p(383,52,311,134,"HANCHE GAUCHE","Rotation interne");break;
 case "compare":a=p(16,49,326,139,"SWAY","Arrière • Hanche droite")+p(378,49,326,139,"SLIDE","Cible • Hanche gauche");break;
 case "tests":a=p(16,52,212,136,"MOBILITÉ","RI hanche")+p(254,52,212,136,"COORDINATION","Dissociation")+p(492,52,212,136,"STABILITÉ","Latérale");break;
 case "caution":a=p(23,52,315,135,"DÉFAUT OBSERVÉ","Information")+p(380,52,316,135,"CAUSE À VÉRIFIER","Pas de certitude");break;
 case "case":a=p(24,52,308,135,"OBSERVATION","Sway au backswing")+p(380,52,315,135,"ÉVALUATION","Hanche • Contrôle");break;
 case "recap":a=p(20,50,315,140,"SWAY","BACK • DROITE")+p(385,50,315,140,"SLIDE","DOWN • GAUCHE");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de Sway et Slide" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==18)return prior(index);
 const set=slides[18],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 18 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; causes physiques possibles et non diagnostics.</p></div>';
};
})();