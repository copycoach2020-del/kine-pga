/* Module 13 — Testing de base : pourquoi tester et tests de mobilité. */
(function(){
"use strict";
const NEW=[["Testing de base : pourquoi évaluer ?","Observer les possibilités physiques du joueur pour vérifier une hypothèse. Un test isolé n’établit pas à lui seul un diagnostic médical ou la cause d’un défaut de swing.","overview","44"],["Les trois qualités du PGA pro","Connaissances techniques • Communication • Diagnostic au sens de capacité à analyser les difficultés du joueur.","coach","45"],["Observer, puis vérifier","Une difficulté de swing peut avoir plusieurs causes. Décrire ce que l’on observe, choisir un test pertinent puis adapter le coaching.","sequence","45–46 · application pédagogique"],["Test global de squat","Le squat est un test global de mobilité. Il mobilise différentes régions du corps et renseigne sur l’organisation générale du mouvement.","squat","46"],["Squat : ce qu’il ne démontre pas","Un squat difficile ne prouve pas une limitation précise de cheville, de hanche ou de thorax. D’autres observations peuvent être nécessaires.","limits","46 · interprétation pédagogique"],["Hanche : rotation interne","Dans le repère anatomique, le fémur tourne vers l’intérieur par rapport au bassin. Le cours demande d’évaluer cette possibilité.","internal","46"],["Hanche : rotation externe","Dans le repère anatomique, le fémur tourne vers l’extérieur par rapport au bassin. Ne pas confondre avec la rotation interne.","external","46"],["Thorax : rotations","Observer la capacité du tronc à tourner. Le résultat dépend notamment de la posture et de la liberté laissée au bassin.","thorax","46"],["Trois familles de tests","Global : squat. Hanche : rotation interne et externe. Thorax : rotations. Ce sont les intitulés à retenir.","families","46"],["Limites des diapositives","La page 46 cite les tests, sans protocole détaillé ni seuil de réussite. Reprendre les démonstrations du professeur pour l’exécution.","caution","46"],["Exemple de mise en situation","Un joueur dit « Je n’arrive pas à tourner ». Le coach observe le swing, explore les capacités pertinentes et ne conclut pas trop vite.","case","45–46 · exemple pédagogique"],["Synthèse pour l’examen","Trois qualités du coach • Squat global • RI/RE de hanche • Rotations du thorax • Prudence dans l’interprétation.","summary","44–46"]];
slides[13]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+75,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+K.gold+'"/>'+line(x,y+15,x,y+75,K.light,11)+line(x,y+34,x-37,y+53,K.mint,8)+line(x,y+34,x+37,y+53,K.mint,8)+line(x,y+75,x-31,y+105,K.blue,9)+line(x,y+75,x+31,y+105,K.blue,9);
function art(kind){
 let a="";
 switch(kind){
 case "overview":a=p(17,52,207,129,"OBSERVER","Capacités")+p(256,52,207,129,"TESTER","Hypothèses")+p(495,52,207,129,"ADAPTER","Coaching");break;
 case "coach":a=p(15,54,208,129,"TECHNIQUE","Connaissances")+p(255,54,208,129,"ÉCHANGE","Communication")+p(495,54,208,129,"ANALYSE","« Diagnostic »");break;
 case "sequence":a=p(14,48,210,140,"1. OBSERVER","Swing")+p(255,48,210,140,"2. VÉRIFIER","Capacités")+p(495,48,210,140,"3. AGIR","Sans préjuger");break;
 case "squat":a=human(353,45)+line(240,166,478,166,K.gold,4)+tx(130,100,"SQUAT",27,K.mint)+tx(580,106,"GLOBAL",24,K.blue);break;
 case "limits":a=p(25,49,310,139,"OBSERVATION","Squat difficile")+p(386,49,310,139,"PAS UNE PREUVE","Cause précise inconnue");break;
 case "internal":a=p(30,52,320,131,"ROTATION INTERNE","Hanche")+tx(520,115,"VERS L’INTÉRIEUR",24,K.mint);break;
 case "external":a=p(30,52,320,131,"ROTATION EXTERNE","Hanche")+tx(520,115,"VERS L’EXTÉRIEUR",24,K.gold);break;
 case "thorax":a=human(145,52)+p(320,56,350,125,"THORAX","Observer la rotation");break;
 case "families":a=p(18,49,211,134,"GLOBAL","Squat")+p(255,49,211,134,"HANCHES","RI et RE")+p(492,49,211,134,"THORAX","Rotations");break;
 case "caution":a=p(20,50,318,137,"LE SYLLABUS","Noms des tests")+p(380,50,318,137,"PAS DE BARÈME","Ni protocole complet");break;
 case "case":a=p(20,52,318,132,"« JE TOURNE MAL »","Observation")+p(380,52,318,132,"QUESTIONNER","Et tester prudemment");break;
 case "summary":a=p(15,51,212,135,"COACH","3 qualités")+p(253,51,212,135,"MOBILITÉ","Squat • Hanches")+p(491,51,212,135,"THORAX","Rotations");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de testing et mobilité" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==13)return prior(index);
 const set=slides[13],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 13 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Schémas pédagogiques illustratifs ; aucun protocole de test n’est affirmé.</p></div>';
};
})();