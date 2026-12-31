/* Module 17 — défauts de posture, syllabus Emmanuel Spies 2026 p.55–56. */
(function(){
"use strict";
const NEW=[["Défauts de posture : cinq catégories","Perte de posture, posture en S, posture en C, Flat Shoulder Plane et Early Extension sont les cinq intitulés de la page 55.","intro","55"],["Perte de posture","Le cours cite des limites de flexion, de rotation, de dissociation, ainsi que de force et de stabilité du tronc et du bassin.","loss","55"],["Perte de posture : flexion et rotation","Flexion : cheville et hanche. Rotation : épaule, thorax et hanche. Une observation ne prouve pas une cause unique.","mobility","55"],["Perte de posture : contrôle","Dissociation haut/bas du corps et force/stabilité tronc-bassin sont deux autres pistes du syllabus.","control","55"],["Posture en S","Hyperlordose ; association au Lower Crossed Syndrome selon le syllabus. Ne pas confondre avec un diagnostic médical automatique.","s","55"],["Posture en C","Hypercyphose ; association à l’Upper Crossed Syndrome et possible limitation de l’extension thoracique.","c","55"],["S versus C : mémo","S : hyperlordose, Lower. C : hypercyphose, Upper. Cette association est à retenir pour l’examen.","compare","55"],["Flat Shoulder Plane","Le cours propose d’examiner la mobilité des épaules et des grands dorsaux, le thorax et la dissociation haut/bas.","flat","55"],["Early Extension","Le bassin se rapproche prématurément de la balle pendant le downswing : description pédagogique du défaut observé.","early","55"],["Early Extension : trois pistes","Flexion cheville/hanche ; rotation interne de la hanche gauche chez un droitier ; force et stabilité tronc-bassin.","earlyFactors","55"],["Observer, tester, adapter","Exemple : face à une perte de posture, explorer les capacités pertinentes avant de prescrire un exercice. Aucun test isolé ne démontre la cause.","process","55–56 · application pédagogique"],["Synthèse pour l’examen","Retenir les cinq défauts et leurs associations physiques possibles, surtout S/C, Flat Shoulder Plane et Early Extension.","recap","55–56"]];
slides[17]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8",pink:"#ee9a9e"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y,mode="neutral")=>{
 const spine=mode==="s"?'M'+x+' '+(y+18)+' q-18 25 4 43 q18 15 -4 31':mode==="c"?'M'+x+' '+(y+18)+' q36 22 5 66':'M'+x+' '+(y+18)+' L'+x+' '+(y+90);
 return '<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/><path d="'+spine+'" stroke="'+K.light+'" stroke-width="10" fill="none" stroke-linecap="round"/>'+line(x,y+38,x-36,y+55,K.mint,7)+line(x,y+38,x+36,y+55,K.mint,7)+line(x,y+90,x-27,y+119,K.blue,8)+line(x,y+90,x+27,y+119,K.blue,8);
};
function art(kind){
 let a="";
 switch(kind){
 case "intro":a=p(17,45,210,141,"POSTURE","Loss • S • C")+p(255,45,210,141,"ÉPAULES","Flat Plane")+p(493,45,210,141,"BASSIN","Early Extension");break;
 case "loss":a=human(173,39)+p(351,53,328,131,"PERTE","Plusieurs facteurs possibles");break;
 case "mobility":a=p(24,52,312,130,"FLEXION","Cheville et hanche")+p(383,52,312,130,"ROTATION","Épaule • Thorax • Hanche");break;
 case "control":a=p(24,52,312,130,"DISSOCIATION","Haut et bas")+p(383,52,312,130,"FORCE / STABILITÉ","Tronc et bassin");break;
 case "s":a=human(178,39,"s")+p(349,52,333,130,"POSTURE EN S","Hyperlordose • Lower");break;
 case "c":a=human(178,39,"c")+p(349,52,333,130,"POSTURE EN C","Hypercyphose • Upper");break;
 case "compare":a=p(22,51,313,133,"S → LORDOSE","Lower Crossed")+p(381,51,315,133,"C → CYPHOSE","Upper Crossed");break;
 case "flat":a=p(22,52,316,132,"ÉPAULES","Grands dorsaux")+p(380,52,316,132,"THORAX","Mobilité • Dissociation");break;
 case "early":a=human(180,42)+p(352,52,325,132,"BASSIN","Avance vers la balle");break;
 case "earlyFactors":a=p(15,50,211,137,"FLEXION","Cheville • Hanche")+p(253,50,211,137,"RI GAUCHE","Droitier")+p(491,50,211,137,"TRONC","Force • Stabilité");break;
 case "process":a=p(17,52,210,132,"OBSERVER","Le swing")+p(255,52,210,132,"ÉVALUER","Les capacités")+p(492,52,210,132,"ADAPTER","Les consignes");break;
 case "recap":a=p(20,50,211,139,"S / C","Lordose / Cyphose")+p(255,50,211,139,"FLAT","Épaules / Thorax")+p(489,50,211,139,"EARLY","Hanche / Tronc");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de posture au golf" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==17)return prior(index);
 const set=slides[17],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 17 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; causes physiques possibles et non diagnostics.</p></div>';
};
})();