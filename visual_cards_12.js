/* Module 12 — Profils de golfeurs. Fiches pédagogiques basées sur le syllabus p.41–43. */
(function(){
"use strict";
const NEW=[["Les profils de joueurs","Le cours distingue quatre profils : juniors, Serious Golfers, Weekend Warriors et seniors. Le module 12 détaille les trois derniers.","profiles","34, 41–43"],["Serious Golfer : la motivation","Golfeur motivé, prêt à investir des efforts, du temps et parfois de l’argent dans sa progression. Il attend des résultats.","serious","41"],["Un profil très variable","Deux Serious Golfers peuvent être très différents par le niveau, l’âge, le métier ou les disponibilités. Il faut individualiser le suivi.","variety","41"],["TPMM : quatre freins possibles","Technique • Physique • Mental • Matériel. Avant de proposer un programme, rechercher ce qui limite réellement la progression.","tpmm","41"],["Exemple : manque de distance","Un manque de distance ne prouve pas un manque de force. Explorer les pistes technique, physique, mentale et matérielle avant de conclure.","distance","41 · application pédagogique"],["Weekend Warrior : jouer pendant son temps libre","Il pratique pendant son temps libre et a peu d’ambition à long terme selon la définition du cours.","weekend","42"],["Quick Fix : adaptation pragmatique","Rechercher les freins, trouver une parade technique pertinente et tenir compte du risque de blessure. Le Quick Fix n’est pas une solution miracle.","quick","42"],["Senior : caractéristiques générales","Mobilité parfois réduite, trophicité musculaire diminuée, antécédents médicaux et schémas moteurs plus restreints. Tous les seniors ne sont pas identiques.","senior","43"],["Senior : trois priorités","Maintenir ou gagner en mobilité • renforcement musculaire • exploration des mouvements.","seniorGoals","43"],["Comparaison des approches","Serious Golfer : analyse TPMM. Weekend Warrior : adaptation pratique. Senior : mobilité, renforcement et diversité motrice.","compare","41–43"],["Cas pratique de coaching","Avant d’attribuer un défaut de swing à une cause physique, observer et évaluer. Adapter les conseils au profil et aux objectifs du joueur.","case","41–43 · application pédagogique"],["À retenir pour l’examen","Serious Golfer = motivation et TPMM. Weekend Warrior = temps libre et Quick Fix. Senior = mobilité, renforcement, exploration.","recap","41–43"]];
slides[12]=NEW;
const colors={bg:"#0b2532",panel:"#17475a",teal:"#60d5c2",light:"#e9faf7",gold:"#eabe6b",pink:"#ee9a9e",blue:"#88bee9"};
function text(x,y,value,size=17,fill=colors.light){
 return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-family="Arial,sans-serif" text-anchor="middle" font-weight="600">'+value+'</text>';
}
function panel(x,y,w,h,top,bottom,color=colors.panel){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="14" fill="'+color+'"/>'+text(x+w/2,y+41,top,21)+text(x+w/2,y+75,bottom,15);
}
function line(x1,y1,x2,y2,c=colors.teal,w=5){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
function circle(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function golfer(x,y,scale=1){
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+circle(0,0,15,colors.gold)+line(0,18,0,77,colors.light,11)+line(0,33,-29,57,colors.teal,9)+line(0,33,30,51,colors.teal,9)+line(0,77,-23,108,colors.blue,9)+line(0,77,25,108,colors.blue,9)+'</g>';
}
function visual(kind){
 let shape="";
 const p=panel;
 switch(kind){
 case "profiles":shape=p(10,55,167,133,"JUNIORS","Croissance")+p(188,55,167,133,"SERIOUS","Résultats")+p(365,55,167,133,"WEEKEND","Temps libre")+p(543,55,167,133,"SENIORS","Adaptation");break;
 case "serious":shape=golfer(165,51,1.05)+p(360,62,317,116,"MOTIVATION","Effort • Temps • Résultats");break;
 case "variety":shape=golfer(153,64,.77)+golfer(360,49,1.03)+golfer(555,72,.72)+text(360,214,"ÂGE • NIVEAU • MÉTIER • DISPONIBILITÉ",20,colors.gold);break;
 case "tpmm":shape=p(17,61,163,122,"T","Technique")+p(190,61,163,122,"P","Physique")+p(363,61,163,122,"M","Mental")+p(536,61,167,122,"M","Matériel");break;
 case "distance":shape=golfer(126,66,.87)+line(195,147,270,99,colors.gold,6)+p(339,48,348,150,"4 PISTES","Technique • Physique")+text(514,153,"Mental • Matériel",18);break;
 case "weekend":shape=golfer(170,69,.9)+p(353,64,319,118,"TEMPS LIBRE","Peu d’ambition à long terme");break;
 case "quick":shape=p(24,56,313,125,"RECHERCHER","Freins au jeu")+p(382,56,313,125,"ADAPTER","Technique et sécurité");break;
 case "senior":shape=golfer(153,53,1.08)+p(358,46,325,159,"OBSERVATION","Mobilité • Muscle")+text(520,151,"Antécédents • Mouvement",16);break;
 case "seniorGoals":shape=p(18,56,210,127,"MOBILITÉ","Maintien ou gain")+p(255,56,210,127,"MUSCLES","Renforcement")+p(492,56,210,127,"MOUVEMENT","Exploration");break;
 case "compare":shape=p(20,50,210,139,"SERIOUS","TPMM")+p(255,50,210,139,"WEEKEND","Quick Fix")+p(490,50,210,139,"SENIOR","Mobilité • Force");break;
 case "case":shape=p(22,51,208,132,"OBSERVER","Le swing")+p(255,51,208,132,"ÉVALUER","Les freins")+p(489,51,208,132,"ADAPTER","Au joueur");break;
 case "recap":shape=p(20,49,210,146,"TPMM","Serious Golfer")+p(255,49,210,146,"QUICK FIX","Weekend Warrior")+p(490,49,210,146,"M + R + E","Senior");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique du module 12" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+colors.bg+'"/>'+shape+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==12)return prior(index);
 const set=slides[12],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 12 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+visual(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Schémas pédagogiques illustratifs.</p></div>';
};
})();