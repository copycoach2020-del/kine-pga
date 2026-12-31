/* Module 21 — routines échauffement : syllabus Emmanuel Spies (2026) p.66–70. */
(function(){
"use strict";
const NEW=[["Cinq exercices d’échauffement","Pages 66 à 70 : Cervical Stars, Flexion/Extension debout, Palm presses, Shoulder external rotation in golf posture et Pelvic Tilt supported.","overview","66–70"],["Cervical Stars : flexion et extension","Faire des mouvements de flexion et d'extension des cervicales, sans forcer une amplitude douloureuse.","neck","66"],["Cervical Stars : rotations","Tourner progressivement la tête vers la droite puis vers la gauche.","rotation","66"],["Cervical Stars : diagonales","Diagonale 1 : menton vers clavicule droite puis haut/gauche. Diagonale 2 : clavicule gauche puis haut/droite. 10–15 fois chaque mouvement.","diagonal","66"],["Flexion / Extension debout","Debout : bras droit tendu vers le haut, paume vers l'avant ; bras gauche vers l'arrière, paume vers l'arrière. Alterner 10–15 fois.","arms","67"],["Palm presses : poignets","Debout, paumes jointes ; rotations des poignets vers l'intérieur, l'extérieur et le haut.","palms","68"],["Palm presses : avant-bras","Rapprocher les avant-bras puis monter aussi haut que possible en maintenant leur contact. Répéter 10–15 fois.","forearms","68"],["Shoulder external rotation : départ","Position d'adresse : bras tendus vers le bas, pouces face à face, puis coudes montés à la hauteur des épaules et avant-bras verticaux.","shoulderstart","69"],["Shoulder external rotation : action","Réaliser une rotation externe des épaules en amenant les pouces vers l'arrière. Répéter 10–15 fois.","shoulder","69"],["Pelvic Tilt supported : installation","Se placer à l'adresse avec un appui sur un long club.","pelvisstart","70"],["Pelvic Tilt supported : mouvement","Creuser puis enrouler le bas du dos en ne bougeant que le bassin. Répéter 10–15 fois.","pelvis","70"],["Synthèse pour l'examen","Cinq noms, consignes et répétitions : cervicales, bras, poignets/avant-bras, épaules et bassin.","recap","66–70"]];
slides[21]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const body=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/>'+line(x,y+15,x,y+72,K.light,11)+line(x,y+34,x-34,y+48,K.mint,8)+line(x,y+34,x+34,y+48,K.mint,8)+line(x,y+72,x-27,y+104,K.blue,9)+line(x,y+72,x+27,y+104,K.blue,9);
function art(kind){
 let a="";
 switch(kind){
 case "overview":a=p(17,52,209,139,"CERVICALES","Cervical Stars")+p(255,52,210,139,"BRAS / ÉPAULES","3 exercices")+p(491,52,210,139,"BASSIN","Pelvic Tilt");break;
 case "neck":a=body(166,49)+p(351,53,328,135,"CERVICALES","Flexion / Extension");break;
 case "rotation":a=body(166,49)+p(351,53,328,135,"TOURNER LA TÊTE","Droite et gauche");break;
 case "diagonal":a=p(23,51,316,135,"DIAGONALE 1","Droite → Haut/Gauche")+p(382,51,315,135,"DIAGONALE 2","Gauche → Haut/Droite");break;
 case "arms":a=body(165,49)+p(355,53,325,134,"ALTERNER","Bras haut / Bras arrière");break;
 case "palms":a=p(22,52,316,135,"PAUMES JOINTES","Debout")+p(382,52,316,135,"POIGNETS","Intérieur / Extérieur / Haut");break;
 case "forearms":a=p(21,52,316,135,"AVANT-BRAS","Maintenir le contact")+p(384,52,314,135,"MONTER","Aussi haut que possible");break;
 case "shoulderstart":a=p(20,50,316,140,"ADRESSE","Bras vers le bas")+p(381,50,315,140,"COUDES","Hauteur épaules");break;
 case "shoulder":a=p(22,51,315,136,"ROTATION EXTERNE","Épaules")+p(383,51,315,136,"POUCES","Vers l'arrière");break;
 case "pelvisstart":a=body(163,49)+p(353,52,326,136,"À L'ADRESSE","Appui sur un long club");break;
 case "pelvis":a=p(22,51,315,136,"CREUSER","Bas du dos")+p(383,51,315,136,"ENROULER","Bassin seul");break;
 case "recap":a=p(18,50,211,137,"CERVICALES","Étoile")+p(255,50,211,137,"HAUT DU CORPS","Bras • Paumes • Épaules")+p(492,50,211,137,"BASSIN","Pelvic Tilt");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 21" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==21)return prior(index);
 const set=slides[21],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 21 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; se référer au cours pour les démonstrations de mouvements.</p></div>';
};
})();