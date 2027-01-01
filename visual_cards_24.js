/* Module 24 — stabilité, gainage, dissociation et transfert au swing. */
(function(){
"use strict";
const NEW=[["Un circuit de contrôle moteur","Le programme comprend 27 entrées réparties en six familles. Le Pelvic Tilt compte pour une entrée, avec trois positions différentes.","overview","79–82"],["Stabilité : membres inférieurs","Marche latérale avec bande élastique ; sauts latéraux avec stabilisation ; Stork Turn sans appui ; rotation du torse sur une jambe.","legs","79"],["Marche et sauts latéraux","Deux exercices de la rubrique membres inférieurs. La page cite la bande élastique pour la marche et la stabilisation après les sauts.","laterals","79"],["Stork Turn sans appui","À la différence de la version « supported » étudiée à l’échauffement, cette variante se réalise sans support. Les détails doivent être confirmés.","stork","71 et 79"],["Stabilité : membre supérieur","Ouverture torse avec élastique ; push-ups avec déplacement latéral et bande ; YTW avec Swiss Ball ; Dead Bug ; rotation en planche latérale.","upper","79"],["YTW, Dead Bug et planche latérale","Trois intitulés du circuit du membre supérieur. Le syllabus ne décrit ni la forme exacte ni les répétitions.","upperdetail","79"],["Circuit fessiers : quatre Bridges","Bridges 2 jambes • Bridges Frog • Bridges 1 jambe • Bridges Figure 4 1 jambe.","bridges","80"],["Gainage : trois planches de face","Planche 2 coudes statique • Planche 2 coudes jambes • Planche shoulder tap.","front","80"],["Gainage : trois planches latérales","Planche latérale statique • Planche latérale bassin • Planche latérale ABD.","side","80"],["Hollow Sequence","Autre séquence citée avec le gainage. Le protocole précis n'est pas détaillé dans cette diapositive.","hollow","80"],["Circuit dissociation : trois mouvements","Step Up + rotation hanche ; Planche + Dissociation ; Planche Latérale + Rotation.","dissoc","81"],["Pelvic Tilt : trois positions","Avec ou sans support : couché sur le dos, à quatre pattes, debout. Le mouvement concerne la bascule contrôlée du bassin.","pelvis","81"],["Intégration au swing","RNT Sway/Slide • RNT Early Extension • Gravity Fit. La page 82 fournit leurs noms, pas leur protocole.","integration","82"],["Exemple : transfert au swing","Le circuit physique peut précéder une tâche plus proche du golf ; observer le joueur, tester puis adapter. Cela reste une application pédagogique.","transfer","79–82 · application pédagogique"],["Mémo : les familles","27 entrées au total : membres inférieurs 4, supérieurs 5, fessiers 4, gainage 7 (dont Hollow), dissociation 4 (dont Pelvic Tilt en 3 positions), intégration 3.","counts","79–82"],["Points à retenir à l’examen","Connaître les noms et leur famille, les 3 positions du Pelvic Tilt et les 3 intitulés d’intégration au swing, sans inventer des doses.","recap","79–82"]];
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
 pelvis:[["PELVIC TILT","Bascule du bassin"],["3 POSITIONS","Dos • 4 pattes • Debout"]],
 integration:[["RNT","Sway / Slide • Early"],["GRAVITY FIT","Transfert au swing"]],
 transfer:[["OBSERVER / TESTER","Hypothèses"],["ADAPTER","Le transfert"]],
 counts:[["27 ENTRÉES","Dans le syllabus"],["6 FAMILLES","Pelvic Tilt = 3 positions"]],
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

const families=[
 {title:"Stabilité · membres inférieurs",page:"79",count:4,items:["Marche latérale avec bande élastique","Sauts latéraux avec stabilisation","Stork Turn sans appui","Rotation du torse sur 1 jambe"]},
 {title:"Stabilité · membre supérieur",page:"79",count:5,items:["Ouverture torse avec élastique","Push-ups, déplacement latéral avec bande élastique","YTW avec Swiss Ball","Dead Bug","Rotation en position de planche latérale"]},
 {title:"Fessiers",page:"80",count:4,items:["Bridges 2 jambes","Bridges Frog","Bridges 1 jambe","Bridges Figure 4 · 1 jambe"]},
 {title:"Gainage",page:"80",count:7,items:["Planche 2 coudes statique","Planche 2 coudes jambes","Planche shoulder tap","Planche latérale statique","Planche latérale bassin","Planche latérale ABD","Hollow Sequence"]},
 {title:"Dissociation",page:"81",count:4,items:["Step Up + rotation hanche","Planche + Dissociation","Planche Latérale + Rotation","Pelvic Tilt (avec ou sans support) : sur le dos, à 4 pattes ou debout"]},
 {title:"Intégration au swing",page:"82",count:3,items:["RNT Sway/Slide","RNT Early Extension","Gravity Fit"]}
];
window.renderFamilyOverview24=function(){
 if(currentModule!==24)return;
 const root=document.getElementById("module-detail");if(!root||document.getElementById("module24-six-families"))return;
 const section=document.createElement("section");section.className="card";section.id="module24-six-families";
 section.innerHTML='<h3>Les 6 familles d’exercices</h3>'+
 '<p style="font-size:17px"><strong>27 entrées de programme</strong> réparties sur les pages 79 à 82.</p>'+
 '<p class="muted">Ce total compte chaque ligne d’exercice du syllabus une fois : les trois positions du Pelvic Tilt constituent les variantes d’une seule entrée. En comptant ces positions séparément, on obtient 29 variantes ou entrées de pratique. Certains mouvements proches réapparaissent dans plusieurs familles : il ne s’agit pas nécessairement de 27 exercices distincts.</p>'+
 '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:14px;margin:20px 0">'+
 families.map((f,i)=>'<div style="border:1px solid #d5e4e0;border-radius:14px;padding:16px;background:#f7fbfa"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><strong style="font-size:16px;color:#204e4c">'+(i+1)+'. '+f.title+'</strong><span style="font-weight:750;white-space:nowrap;color:#17675e">'+f.count+' entrées</span></div><p style="font-size:12px;color:#526b67;margin:7px 0">Syllabus p. '+f.page+'</p><ul style="padding-left:19px;margin:9px 0 0;line-height:1.55">'+f.items.map(x=>'<li>'+x+'</li>').join("")+'</ul></div>').join("")+
 '</div><p class="smallnote">Vérification : 4 + 5 + 4 + 7 + 4 + 3 = 27. Les intitulés sont repris du syllabus ; celui-ci ne précise pas les protocoles complets de tous les exercices.</p>';
 const cards=root.querySelectorAll(".card");
 if(cards.length>1)cards[1].before(section);else root.appendChild(section);
};
})();