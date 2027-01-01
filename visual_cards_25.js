/* Module 25 — forces de réaction du sol et vitesse de swing, syllabus p.83–90. */
(function(){
"use strict";
const NEW=[["Dernière étape : puissance et vitesse","Deux thèmes terminent le syllabus : Ground Reaction Forces Training (p.83) et SuperSpeed Golf (p.84).","intro","83–84"],["Que sont les forces de réaction du sol ?","Quand le joueur pousse sur le sol, le sol exerce une force en réaction. Il est intéressant d'étudier l'utilisation de ces appuis pendant le swing.","ground","83 · explication pédagogique"],["Mieux utiliser le sol","Le cours présente une meilleure utilisation du sol comme une piste pour développer la vitesse du club.","use","83"],["La composante verticale","Le syllabus indique que la composante verticale des forces de réaction au sol est un facteur clé associé à la vitesse de club.","vertical","83"],["Interpréter sans surpromettre","L'association entre forces verticales et vitesse de club ne signifie pas qu'une poussée verticale isolée garantit un gain de vitesse.","caution","83 · prudence scientifique"],["Pliométrie pour chaque pied","Le syllabus cite des exercices spécifiques de pliométrie pour chaque pied. La page ne détaille ni les gestes ni la charge.","plyo","83"],["SuperSpeed Golf","Le programme SuperSpeed Golf figure dans la partie « Vitesse de swing ». Son objectif annoncé est de développer la vitesse de swing.","speed","84"],["Fréquence annoncée","Trois séances par semaine : c'est la fréquence indiquée dans la diapositive.","frequency","84"],["Durée annoncée","Chaque séance dure 10 à 15 minutes selon la diapositive.","duration","84"],["Progression annoncée","La page évoque ± 10 % de vitesse de swing en six semaines. Valeur indicative du support, non garantie individuelle.","gain","84"],["Deux approches, un objectif","Appuis : gestion des forces et du sol. SuperSpeed : entraînement spécifique de vitesse. Des approches complémentaires, non interchangeables.","compare","83–84"],["Exemple de suivi","Mesurer la vitesse de club avant/après un cycle dans des conditions comparables, sans présumer du résultat.","measure","84 · application pédagogique"],["Synthèse pour l’examen","À retenir : réaction du sol, composante verticale, pliométrie par pied ; SuperSpeed, 3 fois/semaine, 10–15 minutes, ±10 % annoncés en 6 semaines.","recap","83–84"]];
NEW.push(...[["Overspeed : trois cycles progressifs","Le tableau page 85 décrit trois cycles d'entraînement successifs, avec des phases de préparation, de travail principal et de maintien. La fréquence passe de trois fois à une fois par semaine dans les phases de maintien.","cycles","85"],["Premier cycle : niveaux 1 et 2","Niveau 1 : cinq semaines ; niveau 2 : cinq semaines, à raison de trois fois par semaine ; maintien niveau 2 pendant quatre semaines ou davantage, une fois par semaine.","cycle1","85"],["Second cycle : niveaux 2 à 4","Préparation niveau 2 sur deux semaines ; niveau 3 sur cinq semaines ; niveau 4 sur cinq semaines ; maintien niveau 3 pendant quatre semaines ou davantage.","cycle2","85"],["Troisième cycle : niveaux 3 à 5","Préparation niveau 3 pendant deux semaines ; niveau 4 pendant cinq semaines ; niveau 5 pendant cinq semaines ; maintien niveau 3, quatre semaines ou davantage.","cycle3","85"],["Niveau 1 : 39 swings","Normal : trois swings de chaque côté avec chacun des trois clubs ; Step-Change idem ; Max Out : trois swings côté dominant. Total 39 swings.","level1","86"],["Niveau 2 : 57 swings","Normal, Step-Change et Heel Stomp : trois swings de chaque côté pour les clubs light/medium/heavy ; Max Out : trois swings côté dominant.","level2","87"],["Niveau 3 : 57 swings","Normal, Heel Stomp et Double-Step : trois swings de chaque côté pour chaque club ; puis trois Max Out côté dominant.","level3","88"],["Niveau 4 : 54 swings","Normal et Double-Step : trois swings de chaque côté pour chaque club ; Sprint : cinq swings côté dominant pour chaque club ; Max Out : trois côté dominant.","level4","89"],["Niveau 5 : 57 swings","Normal, Wind-Up et Happy Gilmore : trois swings de chaque côté pour chaque club ; Max Out : trois swings côté dominant.","level5","90"],["Récupération et sécurité","Les pages 86 à 90 indiquent 60 à 90 secondes de pause avant les swings avec le club lourd pour chaque position. Ce programme avancé ne se prescrit pas sans adaptation au joueur.","rest","86–90"],["Mémo d'examen : progression Overspeed","Retenir 5 niveaux, 3 cycles et les totaux de swings : L1 = 39 ; L2 = 57 ; L3 = 57 ; L4 = 54 ; L5 = 57.","overspeedRecap","85–90"]]);
slides[25]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
function art(kind){
const variants={
 intro:[["FORCES AU SOL","Ground Reaction"],["VITESSE","SuperSpeed Golf"]],
 ground:[["ACTION","Joueur sur le sol"],["RÉACTION","Sol sur le joueur"]],
 use:[["APPUIS","Meilleure utilisation"],["CLUB","Objectif : vitesse"]],
 vertical:[["COMPOSANTE","Verticale"],["VITESSE DE CLUB","Lien évoqué au cours"]],
 caution:[["ASSOCIATION","Avec la vitesse"],["PAS DE GARANTIE","De causalité individuelle"]],
 plyo:[["PLIOMÉTRIE","Exercices spécifiques"],["CHAQUE PIED","Protocole non détaillé"]],
 speed:[["SUPERSPEED GOLF","Vitesse de swing"],["PROGRAMME","Présenté au syllabus"]],
 frequency:[["3 FOIS","Par semaine"],["SÉANCES","Fréquence annoncée"]],
 duration:[["10 À 15 MINUTES","Par séance"],["SELON LE COURS","Page 84"]],
 gain:[["± 10 % ANNONCÉS","En 6 semaines"],["ATTENTION","Pas une garantie"]],
 compare:[["GROUND REACTION","Utiliser les appuis"],["SUPERSPEED","Travailler la vitesse"]],
 measure:[["AVANT","Mesurer la vitesse"],["APRÈS","Comparer objectivement"]],
 recap:[["SOL + VERTICAL","Pliométrie par pied"],["3 × / SEMAINE","10–15 min • 6 semaines"]],
 cycles:[["3 CYCLES","Entraînement progressif"],["MAINTIEN","1 × / SEMAINE"]],
 cycle1:[["NIVEAU 1 → 2","5 + 5 semaines"],["MAINTIEN N2","4+ semaines"]],
 cycle2:[["N2 → N3 → N4","2 + 5 + 5 semaines"],["MAINTIEN N3","4+ semaines"]],
 cycle3:[["N3 → N4 → N5","2 + 5 + 5 semaines"],["MAINTIEN N3","4+ semaines"]],
 level1:[["NIVEAU 1","39 swings"],["NORMAL • STEP-CHANGE","MAX OUT"]],
 level2:[["NIVEAU 2","57 swings"],["STEP-CHANGE • HEEL STOMP","MAX OUT"]],
 level3:[["NIVEAU 3","57 swings"],["HEEL STOMP • DOUBLE-STEP","MAX OUT"]],
 level4:[["NIVEAU 4","54 swings"],["DOUBLE-STEP • SPRINT","MAX OUT"]],
 level5:[["NIVEAU 5","57 swings"],["WIND-UP • HAPPY GILMORE","MAX OUT"]],
 rest:[["RÉCUPÉRATION","60 à 90 secondes"],["AVANT CLUB LOURD","Par position"]],
 overspeedRecap:[["39 • 57 • 57","Niveaux 1, 2, 3"],["54 • 57","Niveaux 4, 5"]]
};
 const v=variants[kind]||variants.intro;
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 25" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+p(20,50,318,140,v[0][0],v[0][1])+p(382,50,318,140,v[1][0],v[1][1])+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==25)return prior(index);
 const set=slides[25],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 25 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; les chiffres de progression annoncés ne constituent pas une garantie.</p></div>';
};
})();