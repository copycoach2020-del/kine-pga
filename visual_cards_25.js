/* Module 25 — forces de réaction du sol et vitesse de swing, syllabus p.83–84. */
(function(){
"use strict";
const NEW=[["Dernière étape : puissance et vitesse","Deux thèmes terminent le syllabus : Ground Reaction Forces Training (p.83) et SuperSpeed Golf (p.84).","intro","83–84"],["Que sont les forces de réaction du sol ?","Quand le joueur pousse sur le sol, le sol exerce une force en réaction. Il est intéressant d'étudier l'utilisation de ces appuis pendant le swing.","ground","83 · explication pédagogique"],["Mieux utiliser le sol","Le cours présente une meilleure utilisation du sol comme une piste pour développer la vitesse du club.","use","83"],["La composante verticale","Le syllabus indique que la composante verticale des forces de réaction au sol est un facteur clé associé à la vitesse de club.","vertical","83"],["Interpréter sans surpromettre","L'association entre forces verticales et vitesse de club ne signifie pas qu'une poussée verticale isolée garantit un gain de vitesse.","caution","83 · prudence scientifique"],["Pliométrie pour chaque pied","Le syllabus cite des exercices spécifiques de pliométrie pour chaque pied. La page ne détaille ni les gestes ni la charge.","plyo","83"],["SuperSpeed Golf","Le programme SuperSpeed Golf figure dans la partie « Vitesse de swing ». Son objectif annoncé est de développer la vitesse de swing.","speed","84"],["Fréquence annoncée","Trois séances par semaine : c'est la fréquence indiquée dans la diapositive.","frequency","84"],["Durée annoncée","Chaque séance dure 10 à 15 minutes selon la diapositive.","duration","84"],["Progression annoncée","La page évoque ± 10 % de vitesse de swing en six semaines. Valeur indicative du support, non garantie individuelle.","gain","84"],["Deux approches, un objectif","Appuis : gestion des forces et du sol. SuperSpeed : entraînement spécifique de vitesse. Des approches complémentaires, non interchangeables.","compare","83–84"],["Exemple de suivi","Mesurer la vitesse de club avant/après un cycle dans des conditions comparables, sans présumer du résultat.","measure","84 · application pédagogique"],["Synthèse pour l’examen","À retenir : réaction du sol, composante verticale, pliométrie par pied ; SuperSpeed, 3 fois/semaine, 10–15 minutes, ±10 % annoncés en 6 semaines.","recap","83–84"]];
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
 recap:[["SOL + VERTICAL","Pliométrie par pied"],["3 × / SEMAINE","10–15 min • 6 semaines"]]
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