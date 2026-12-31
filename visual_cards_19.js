/* Module 19 — mouvements combinés et défauts du haut du corps, syllabus p.59–62. */
(function(){
"use strict";
const NEW=[["Deux groupes de défauts","Le syllabus distingue trois mouvements combinés page 59 et deux défauts du haut du corps page 61.","intro","59 et 61"],["Hanging Back","Le cours cite chez un droitier la hanche gauche, la dissociation et la force/stabilité de la jambe droite comme pistes à explorer.","hanging","59"],["Hanging Back : côté gauche","Mobilité et stabilité de la hanche gauche : deux facteurs nommés séparément dans le syllabus.","left","59"],["Hanging Back : côté droit","La force et la stabilité de la jambe droite sont également citées, avec la dissociation haut/bas.","right","59"],["Reverse Spine Angle","Pistes physiques : rotation interne de hanche droite chez le droitier, dissociation haut/bas et force/stabilité du tronc et du bassin.","reverse","59"],["Over the Top","Pistes : mobilité des hanches et du thorax, dissociation haut/bas et stabilité des jambes.","over","59"],["Trois mouvements combinés : mémo","Hanging Back : hanche gauche/jambe droite. Reverse Spine Angle : RI hanche droite. Over the Top : hanches/thorax/jambes.","compare","59"],["Haut du corps : deux défauts","Le cours distingue Casting/Scooping et Chicken Wing, présentés page 61.","upper","61"],["Casting / Scooping","Pistes : mobilité du poignet, force des avant-bras (grip), dysfonction du bas du corps.","casting","61"],["Chicken Wing : épaules","Chez un droitier : rotation externe d'épaule droite et mobilité de la chaîne postéro-latérale de l'épaule gauche.","chicken","61"],["Chicken Wing : autres pistes","Chez un droitier : force du bras gauche et dysfonction du bas du corps.","arm","61"],["Observation ≠ cause prouvée","Les cinq défauts sont des observations de swing. Les pistes physiques du syllabus nécessitent une évaluation, pas une conclusion automatique.","caution","59–61"],["Appliquer au coaching","Observer → formuler une hypothèse → tester les capacités pertinentes → adapter le travail technique ou physique.","process","59–61 · application pédagogique"],["Synthèse pour l'examen","Retenir les cinq noms et leurs associations physiques exactes, avec attention aux côtés gauche et droit chez le droitier.","recap","59–61"]];
slides[19]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8",pink:"#ee9a9e"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+78,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/>'+line(x,y+15,x,y+72,K.light,11)+line(x,y+34,x-34,y+48,K.mint,8)+line(x,y+34,x+34,y+48,K.mint,8)+line(x,y+72,x-27,y+104,K.blue,9)+line(x,y+72,x+27,y+104,K.blue,9);
function art(kind){
 let a="";
 switch(kind){
 case "intro":a=p(17,52,326,135,"COMBINÉS","Hanging • Reverse • OTT")+p(375,52,326,135,"HAUT DU CORPS","Casting • Chicken Wing");break;
 case "hanging":a=human(153,51)+p(338,52,358,137,"HANGING BACK","Hanche G • Jambe D");break;
 case "left":a=p(24,52,309,134,"HANCHE GAUCHE","Mobilité")+p(381,52,313,134,"HANCHE GAUCHE","Stabilité");break;
 case "right":a=p(24,52,308,134,"JAMBE DROITE","Force • Stabilité")+p(381,52,313,134,"HAUT / BAS","Dissociation");break;
 case "reverse":a=p(20,50,315,142,"HANCHE DROITE","Rotation interne")+p(381,50,316,142,"TRONC / BASSIN","Force • Stabilité");break;
 case "over":a=p(19,52,208,133,"MOBILITÉ","Hanche • Thorax")+p(255,52,208,133,"DISSOCIATION","Haut / Bas")+p(492,52,208,133,"STABILITÉ","Jambes");break;
 case "compare":a=p(16,54,208,131,"HANGING","Gauche / Droite")+p(256,54,208,131,"REVERSE","RI droite")+p(495,54,208,131,"OVER TOP","Thorax / Jambes");break;
 case "upper":a=p(22,52,309,134,"CASTING","Scooping")+p(383,52,309,134,"CHICKEN","Wing");break;
 case "casting":a=p(18,50,212,137,"POIGNET","Mobilité")+p(254,50,212,137,"AVANT-BRAS","Force / Grip")+p(491,50,212,137,"BAS DU CORPS","Dysfonction");break;
 case "chicken":a=p(22,51,313,138,"ÉPAULE DROITE","Rotation externe")+p(380,51,314,138,"ÉPAULE GAUCHE","Chaîne postéro-latérale");break;
 case "arm":a=p(22,51,313,138,"BRAS GAUCHE","Force")+p(380,51,314,138,"BAS DU CORPS","Dysfonction");break;
 case "caution":a=p(20,52,315,135,"OBSERVATION","Défaut de swing")+p(382,52,315,135,"HYPOTHÈSE","À vérifier");break;
 case "process":a=p(15,54,213,132,"1. OBSERVER","Swing")+p(254,54,213,132,"2. TESTER","Capacités")+p(493,54,213,132,"3. ADAPTER","Coaching");break;
 case "recap":a=p(19,49,323,141,"3 COMBINÉS","Hanging • Reverse • Over")+p(381,49,323,141,"2 HAUT DU CORPS","Casting • Chicken Wing");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique du module 19" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==19)return prior(index);
 const set=slides[19],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 19 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; causes physiques possibles et non diagnostics.</p></div>';
};
})();