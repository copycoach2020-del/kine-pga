/* Module 22 — échauffement : stabilité, dissociation et rotations, syllabus p.71–76. */
(function(){
"use strict";
const NEW=[["Six exercices pour finir l'échauffement","Stork Turns Supported, Torso Turns One Leg, Overhead Deep Squat, Leg swings, Helicopter Turns et Matrice de Rotation.","overview","71–76"],["Stork Turns Supported : installation","Debout en appui sur un driver ou un mur ; le support facilite la mise en position.","support","71"],["Stork Turns Supported : action","Thorax contrôlé, rotation du bassin ; 10 à 15 fois de chaque côté.","stork","71"],["Torso Turns One Leg","En équilibre sur une jambe : conserver le bassin stable et tourner le tronc ; 10 à 15 fois de chaque côté.","torso","72"],["Dissociation : deux sens","Stork : bassin mobile, thorax contrôlé. Torso : tronc mobile, bassin contrôlé.","dissoc","71–72"],["Overhead Deep Squat","Pieds largeur d'épaules, bras devant ; squat aussi complet que possible, lever les bras et revenir debout ; 10–15 fois.","squat","73"],["Leg swings : avant/arrière","Avec appui sur un club, balancer une jambe en avant et en arrière, tronc stable ; 10 fois.","legfront","74"],["Leg swings : droite/gauche","Même jambe en mouvement latéral, tronc stable ; 10 à 15 fois puis changer de jambe.","legside","74"],["Helicopter Turns","Fente avant, bras écartés ; tourner le tronc à droite et à gauche en restant stable ; retour debout, 10–15 fois.","helicopter","75"],["Matrice de Rotation : départ","Position d'adresse golf, tenir le club par le shaft dans les mains.","matrixstart","76"],["Matrice : étape 1","10 à 15 aller-retours de rotation du tronc avec bassin fixe.","matrix1","76"],["Matrice : étape 2","10 à 15 aller-retours de rotation du tronc accompagnée d'un mouvement du bassin.","matrix2","76"],["Matrice : étape 3","10 à 15 aller-retours en rotation complète dans les deux sens.","matrix3","76"],["Résumé et répétitions","Stork et Torso : 10–15 chaque côté. Squat et Helicopter : 10–15. Leg swings : 10 puis 10–15. Matrice : 10–15 par étape.","recap","71–76"]];
slides[22]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8",pink:"#ee9a9e"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const body=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/>'+line(x,y+15,x,y+72,K.light,11)+line(x,y+34,x-34,y+48,K.mint,8)+line(x,y+34,x+34,y+48,K.mint,8)+line(x,y+72,x-27,y+104,K.blue,9)+line(x,y+72,x+27,y+104,K.blue,9);
function art(kind){
 let a="";
 const variants={
 overview:[["6 EXERCICES","Pages 71–76"],["OBJECTIF","Équilibre • Rotation"]],
 support:[["STORK TURNS","Driver ou mur"],["INSTALLATION","Debout avec appui"]],
 stork:[["BASSIN","Rotation"],["THORAX","Contrôlé"]],
 torso:[["TRONC","Rotation"],["BASSIN","Stable sur 1 jambe"]],
 dissoc:[["STORK","Bassin mobile"],["TORSO","Tronc mobile"]],
 squat:[["SQUAT","Descendre"],["BRAS","Lever puis se relever"]],
 legfront:[["JAMBE","Avant / Arrière"],["TRONC","Stable • 10×"]],
 legside:[["JAMBE","Droite / Gauche"],["CHANGER","10–15× par jambe"]],
 helicopter:[["FENTE","Bras écartés"],["TOURNER","Tronc en contrôle"]],
 matrixstart:[["À L'ADRESSE","Posture de golf"],["CLUB","Tenir par le shaft"]],
 matrix1:[["ÉTAPE 1","Tronc en rotation"],["BASSIN","Fixe"]],
 matrix2:[["ÉTAPE 2","Tronc en rotation"],["BASSIN","Accompagne"]],
 matrix3:[["ÉTAPE 3","Rotation complète"],["DIRECTIONS","Les deux sens"]],
 recap:[["DISSOCIER","Bassin / Tronc"],["MOBILISER","Jambes / Rotations"]]
 };
 const v=variants[kind]||variants.overview;
 a=p(20,50,318,140,v[0][0],v[0][1])+p(382,50,318,140,v[1][0],v[1][1]);
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 22" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==22)return prior(index);
 const set=slides[22],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 22 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; se référer au cours pour les démonstrations.</p></div>';
};
})();