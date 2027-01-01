/* Module 23 — circuit de mobilité, syllabus p.77–78. */
(function(){
"use strict";
const NEW=[["Circuit mobilité : quatre régions","Le cours organise ses exercices correctifs autour de la cheville, de la colonne thoracique, de la hanche et de l’épaule (chaîne postéro-latérale).","intro","77–78"],["Cheville : trois exercices","Foam Roller Mollet • Dorsiflexion Cheville avec élastique • Search and Destroy + Dorsiflexion.","ankle","78"],["La dorsiflexion de cheville","Le dessus du pied se rapproche de la jambe. Deux exercices du syllabus mentionnent directement ce mouvement.","ankleMove","78"],["Colonne thoracique : quatre exercices","Foam Roller Colonne Thoracique • Open Book • Rotation Thoracique + Flexion Latérale • Reachback.","thorax","78"],["Open Book et Reachback","Deux exercices classés dans la mobilité thoracique ; la page 78 ne détaille pas leur position ni leurs répétitions.","book","78"],["Rotation thoracique + flexion latérale","L’intitulé associe explicitement deux composantes de mouvement du tronc : rotation et flexion latérale.","rotation","78"],["Hanche : cinq exercices","Foam Roller Fessier • Windshield Wipper • Starfish • 90/90 FRC • Stork Turn Supported.","hip","78"],["90/90 FRC","Exercice classé dans le circuit de hanche ; le syllabus ne fournit ici ni protocole d’exécution ni barème.","ninety","78"],["Stork Turn Supported","Réapparaît dans le circuit de hanche : nous avons déjà étudié sa consigne de rotation du bassin avec thorax contrôlé.","stork","71 et 78"],["Épaule : chaîne postéro-latérale","Deux exercices : Trigger Point Ball et Reach Roll Lift.","shoulder","78"],["Rouleau et balle : attention aux détails","Les accessoires sont cités, mais la page 78 n’indique pas de durée, de pression ni de répétitions universelles.","tools","78"],["Choisir la bonne région","L’intérêt d’un circuit est de disposer de plusieurs options et de choisir après observation des capacités du joueur.","choose","78 · application pédagogique"],["Mémo : les nombres d’exercices","Cheville : 3. Thorax : 4. Hanche : 5. Épaule : 2. Au total, 14 exercices cités dans le circuit.","counts","78"],["Synthèse pour l’examen","Mémoriser les quatre régions et savoir rattacher les 14 noms à leur famille sans inventer des protocoles.","recap","77–78"]];
slides[23]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
function art(kind){
const variants={
 intro:[["CHEVILLE • THORAX","Mobilité"],["HANCHE • ÉPAULE","Mobilité"]],
 ankle:[["CHEVILLE","3 exercices"],["DORSIFLEXION","Mouvement clé"]],
 ankleMove:[["PIED","Vers la jambe"],["CHEVILLE","Dorsiflexion"]],
 thorax:[["THORAX","4 exercices"],["ROTATION","Et flexion latérale"]],
 book:[["OPEN BOOK","Thorax"],["REACHBACK","Thorax"]],
 rotation:[["ROTATION","Thoracique"],["FLEXION","Latérale"]],
 hip:[["HANCHE","5 exercices"],["RÉPERTOIRE","Mobilité variée"]],
 ninety:[["90 / 90 FRC","Hanche"],["PROTOCOLE","À revoir au cours"]],
 stork:[["STORK TURN","Bassin mobile"],["THORAX","Contrôlé"]],
 shoulder:[["ÉPAULE","Chaîne postéro-latérale"],["2 EXERCICES","Ball • Reach Roll Lift"]],
 tools:[["FOAM ROLLER","Accessoire"],["TRIGGER BALL","Accessoire"]],
 choose:[["OBSERVATION","Les besoins"],["EXERCICES","À individualiser"]],
 counts:[["CHEVILLE 3 • THORAX 4","7 exercices"],["HANCHE 5 • ÉPAULE 2","7 exercices"]],
 recap:[["4 RÉGIONS","Cheville • Thorax"],["14 EXERCICES","Hanche • Épaule"]]
};
 const v=variants[kind]||variants.intro;
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique module 23" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+p(20,50,318,140,v[0][0],v[0][1])+p(382,50,318,140,v[1][0],v[1][1])+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==23)return prior(index);
 const set=slides[23],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 23 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse schématiques ; la diapositive ne fournit pas de protocoles détaillés.</p></div>';
};
})();