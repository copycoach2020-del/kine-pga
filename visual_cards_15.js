/* Module 15 — Power Tests, syllabus Emmanuel Spies 2026 p.48. */
(function(){
"use strict";
const NEW=[["Power Tests : cinq intitulés","La page 48 du syllabus regroupe cinq tests : Grip Strength, détente verticale, Seated Chest Throw, Sit Up and Throw et Baseline Toss.","intro","48"],["Force versus puissance","Force : exercer un effort. Puissance : produire un travail rapidement. Le classement du Grip Strength parmi les Power Tests ne change pas ce qu'il mesure principalement.","distinction","48 · nuance pédagogique"],["1 — Grip Strength Test","Test de force de préhension. Le test renseigne sur la force de la main, pas directement sur la puissance explosive globale.","grip","48 · explication pédagogique"],["2 — Détente verticale","Saut vertical, généralement utilisé pour apprécier la capacité des membres inférieurs à produire une impulsion explosive.","jump","48 · explication pédagogique"],["3 — Seated Chest Throw","Lancer depuis la poitrine en position assise : indicateur possible d'une action explosive du haut du corps. Le protocole exact n'est pas donné.","chest","48 · explication pédagogique"],["4 — Sit Up and Throw","Associe le redressement du tronc et un lancer. Le nom est donné dans le cours, mais pas les règles détaillées du test.","situp","48 · explication pédagogique"],["5 — Baseline Toss","Cinquième intitulé du syllabus. Il faut se référer à la démonstration du professeur pour la position, le matériel et la technique exacts.","toss","48"],["Une mesure ne suffit pas","Un résultat de test ne permet pas, isolément, de déduire la qualité du swing, la vitesse de tête de club ou la distance de balle.","limits","48 · application pédagogique"],["Comparer avec prudence","Pour suivre une évolution, conserver des conditions comparables lorsque cela est possible : consignes, matériel, installation et échauffement.","protocol","48 · bonne pratique"],["Révision des cinq tests","Grip Strength • Détente verticale • Seated Chest Throw • Sit Up and Throw • Baseline Toss.","recap","48"]];
slides[15]=NEW;
const C={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=C.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+C.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+76,u,15);
const line=(x,y,a,b,c=C.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+C.gold+'"/>'+line(x,y+15,x,y+77,C.light,11)+line(x,y+35,x-35,y+49,C.mint,8)+line(x,y+35,x+35,y+49,C.mint,8)+line(x,y+77,x-30,y+109,C.blue,9)+line(x,y+77,x+30,y+109,C.blue,9);
function art(kind){
 let a="";
 switch(kind){
 case "intro":a=p(17,52,207,132,"MAIN","Grip Strength")+p(256,52,207,132,"JAMBES","Saut vertical")+p(495,52,207,132,"LANCERS","Trois tests");break;
 case "distinction":a=p(28,52,308,130,"FORCE","Exercer un effort")+p(383,52,309,130,"PUISSANCE","Effort produit rapidement");break;
 case "grip":a=p(23,48,298,140,"GRIP","Force de préhension")+p(380,48,316,140,"PAS DIRECTEMENT","Puissance globale");break;
 case "jump":a=human(173,43)+line(263,155,263,51,C.gold,6)+tx(363,75,"↑",39,C.gold)+p(387,66,302,119,"VERTICAL","Impulsion des jambes");break;
 case "chest":a=p(19,54,300,130,"POSITION","Assise")+p(387,54,314,130,"LANCER","Depuis la poitrine");break;
 case "situp":a=p(20,54,306,131,"REDRESSEMENT","Tronc")+p(383,54,314,131,"LANCER","Action coordonnée");break;
 case "toss":a=p(28,56,310,132,"BASELINE TOSS","Nom du syllabus")+p(381,56,311,132,"DÉMONSTRATION","Protocole à vérifier");break;
 case "limits":a=p(19,52,315,130,"TEST PHYSIQUE","Une capacité")+p(382,52,317,130,"SWING","Plusieurs facteurs");break;
 case "protocol":a=p(18,54,210,130,"CONSIGNE","Comparable")+p(255,54,210,130,"MATÉRIEL","Identique")+p(492,54,210,130,"CONTEXTE","Similaire");break;
 case "recap":a=p(16,54,212,130,"FORCE","Grip Strength")+p(254,54,212,130,"JAMBES","Vertical Jump")+p(492,54,212,130,"LANCERS","Chest • Sit Up • Toss");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de tests de puissance" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+C.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==15)return prior(index);
 const set=slides[15],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 15 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels pédagogiques illustratifs ; la page 48 ne fournit pas de barèmes.</p></div>';
};
})();