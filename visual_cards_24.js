/* Module 24 — stabilité, gainage, dissociation et transfert au swing. */
(function(){
"use strict";
const NEW=[["Un circuit de contrôle moteur","La fin du syllabus regroupe stabilité, fessiers, gainage, dissociation et intégration au swing : pages 79 à 82.","overview","79–82"],["Stabilité : membres inférieurs","Marche latérale avec bande élastique ; sauts latéraux avec stabilisation ; Stork Turn sans appui ; rotation du torse sur une jambe.","legs","79"],["Marche et sauts latéraux","Deux exercices de la rubrique membres inférieurs. La page cite la bande élastique pour la marche et la stabilisation après les sauts.","laterals","79"],["Stork Turn sans appui","À la différence de la version « supported » étudiée à l’échauffement, cette variante se réalise sans support. Les détails doivent être confirmés.","stork","71 et 79"],["Stabilité : membre supérieur","Ouverture torse avec élastique ; push-ups avec déplacement latéral et bande ; YTW avec Swiss Ball ; Dead Bug ; rotation en planche latérale.","upper","79"],["YTW, Dead Bug et planche latérale","Trois intitulés du circuit du membre supérieur. Le syllabus ne décrit ni la forme exacte ni les répétitions.","upperdetail","79"],["Circuit fessiers : quatre Bridges","Bridges 2 jambes • Bridges Frog • Bridges 1 jambe • Bridges Figure 4 1 jambe.","bridges","80"],["Gainage : trois planches de face","Planche 2 coudes statique • Planche 2 coudes jambes • Planche shoulder tap.","front","80"],["Gainage : trois planches latérales","Planche latérale statique • Planche latérale bassin • Planche latérale ABD.","side","80"],["Hollow Sequence","Autre séquence citée avec le gainage. Le protocole précis n'est pas détaillé dans cette diapositive.","hollow","80"],["Circuit dissociation : trois mouvements","Step Up + rotation hanche ; Planche + Dissociation ; Planche Latérale + Rotation.","dissoc","81"],["Pelvic Tilt : trois positions","Avec ou sans support : couché sur le dos, à quatre pattes, debout. Le mouvement concerne la bascule contrôlée du bassin.","pelvis","81"],["Intégration au swing","RNT Sway/Slide • RNT Early Extension • Gravity Fit. La page 82 fournit leurs noms, pas leur protocole.","integration","82"],["Exemple : transfert au swing","Le circuit physique peut précéder une tâche plus proche du golf ; observer le joueur, tester puis adapter. Cela reste une application pédagogique.","transfer","79–82 · application pédagogique"],["Mémo : les familles","Membres inférieurs : 4 • Membre supérieur : 5 • Fessiers : 4 • Planches : 6 + Hollow • Dissociation • Intégration.","counts","79–82"],["Points à retenir à l’examen","Connaître les noms et leur famille, les 3 positions du Pelvic Tilt et les 3 intitulés d’intégration au swing, sans inventer des doses.","recap","79–82"]];
slides[24]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
function art(kind){
const variants={
 overview:[["STABILITÉ","Contrôle"],["DISSOCIATION","Transfert au swing"]],
 legs:[["MEMBRES INFÉRIEURS","4 exercices"],["ÉQUILIBRE","Contrôle latéral"]],
 laterals:[["MARCHE LATÉRALE","Avec bande"],["SAUTS LATÉRAUX","Stabilisation"]],
 stork:[["STORK TURN","Sans appui"],["VERSION SUPPORTED","Avec appui"]],
 upper:[["MEMBRE SUPÉRIEUR","5 exercices"],["CONTRÔLE","Élastique • Swiss Ball"]],
 upperdetail:[["YTW / DEAD BUG","Noms du cours"],["PLANCHE LATÉRALE","Rotation"]],
 bridges:[["BRIDGES","4 variantes"],["FESSIERS","2 jambes / 1 jambe"]],
 front:[["PLANCHE DE FACE","3 variantes"],["GAINAGE","Coudes • Jambes • Tap"]],
 side:[["PLANCHE LATÉRALE","3 variantes"],["GAINAGE","Statique • Bassin • ABD"]],
 hollow:[["HOLLOW SEQUENCE","Gainage"],["PROTOCOLE","Non détaillé"]],
 dissoc:[["STEP UP / PLANCHE","Dissociation"],["PLANCHE LATÉRALE","Rotation"]],
 pelvis:[["PELVICT TILT","Bascule du bassin"],["3 POSITIONS","Dos • 4 pattes • Debout"]],
 integration:[["RNT","Sway / Slide • Early"],["GRAVITY FIT","Transfert au swing"]],
 transfer:[["OBSERVER / TESTER","Hypothèses"],["ADAPTER","Le transfert"]],
 counts:[["STABILITÉ","Inférieur • Supérieur"],["GAINAGE / DISSOC","Fessiers • Swing"]],
 recap:[["3 POSITIONS","Pelvic Tilt"],["3 OUTILS","RNT x2 • Gravity Fit"]]
};
 const v=variants[kind]||variants.overview;
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 24" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+p(20,50,318,140,v[0][0],v[0][1])+p(382,50,318,140,v[1][0],v[1][1])+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==24)return prior(index);
 const set=slides[24],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 24 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; le syllabus ne fournit pas de protocoles détaillés pour tous les exercices.</p></div>';
};
})();