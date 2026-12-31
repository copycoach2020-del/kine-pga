/* Module 20 — échauffement : buts et effets, p.63–65. */
(function(){
"use strict";
const NEW=[["Pourquoi s'échauffer ?","Préparer le corps à l'effort sans dépenser trop d'énergie.","intro","63–64"],["But 1 — préparer sans fatiguer","Préserver suffisamment d'énergie pour jouer.","energy","64"],["But 2 — température","Augmenter la température générale et locale.","temperature","64"],["But 3 — réactivité neuromusculaire","Préparer l'interaction entre commande nerveuse et réponse musculaire.","neuro","64"],["But 4 — articulations","Le syllabus parle de « lubrification » articulaire.","joints","64"],["Effet 1 — performances","De meilleures performances font partie des effets recherchés.","performance","64"],["Effet 2 — sensations","Harmoniser les sensations en début de séance.","sensations","64"],["Effet 3 — blessures","Chercher à diminuer les risques, sans garantir un risque nul.","safety","64"],["Quatre buts, trois effets","Buts : préparation, température, réactivité, articulations. Effets : performance, sensations, diminution des risques.","summary","64"],["Référence AFGolf","Le syllabus renvoie à une routine d'échauffement des sélections AFGolf.","afgolf","65"],["Exemple de décision","Un joueur qui s'épuise avant de jouer doit adapter intensité et durée.","case","64 · application pédagogique"],["Synthèse pour l'examen","Citer les quatre buts et les trois effets du syllabus.","recap","63–65"]];
slides[20]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+78,u,15);
function art(kind){
 let a="";
 const variants={
 intro:[["PRÉPARER","Corps à l'effort"],["ÉCONOMISER","L'énergie"]],
 energy:[["PRÉPARER","Corps à l'effort"],["ÉVITER","La fatigue"]],
 temperature:[["GÉNÉRALE","Tout le corps"],["LOCALE","Régions mobilisées"]],
 neuro:[["NERVEUX","Activation"],["MUSCULAIRE","Réponse"]],
 joints:[["ARTICULATIONS","Préparation"],["MOUVEMENT","« Lubrification »"]],
 performance:[["ÉCHAUFFEMENT","Préparation"],["PERFORMANCE","Effet recherché"]],
 sensations:[["DÉBUT DE SÉANCE","Sensations"],["HARMONISER","Les ressentis"]],
 safety:[["RISQUE","Diminution visée"],["PRUDENCE","Pas de garantie"]],
 summary:[["QUATRE BUTS","Préparer"],["TROIS EFFETS","Performance • sensations"]],
 afgolf:[["AFGOLF","Exemple cité"],["EXERCICES","Module suivant"]],
 case:[["TROP INTENSE","Fatigant"],["À ADAPTER","Effort mesuré"]],
 recap:[["QUATRE BUTS","Température • réaction"],["TROIS EFFETS","Performance • prévention"]]
 };
 const v=variants[kind]||variants.intro;
 a=p(20,50,318,140,v[0][0],v[0][1])+p(382,50,318,140,v[1][0],v[1][1]);
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 20" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==20)return prior(index);
 const set=slides[20],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 20 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques.</p></div>';
};
})();