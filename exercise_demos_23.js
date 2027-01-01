/* Kiné PGA — Galerie pédagogique du circuit mobilité (module 23).
   Repères illustrés originaux. Les variantes non décrites p.78 ne sont pas
   présentées comme des démonstrations vérifiées. */
(function(){
"use strict";
const entries=[
 {region:"Cheville",name:"Foam Roller Mollet",kind:"rollerCalf",status:"indicatif",from:"Région ciblée : mollet",to:"Accessoire : rouleau de massage",warning:"Placement, pression et durée non précisés dans le syllabus."},
 {region:"Cheville",name:"Dorsiflexion Cheville avec élastique",kind:"ankleBand",status:"indicatif",from:"Cheville : vue de profil",to:"Dorsiflexion du pied",warning:"Le cours nomme l’élastique, sans préciser son ancrage ni les consignes."},
 {region:"Cheville",name:"Search and Destroy + Dorsiflexion",kind:"search",status:"à confirmer",from:"Cible : cheville",to:"Dorsiflexion mentionnée",warning:"La variante « Search and Destroy » n’est pas décrite à la page 78."},
 {region:"Colonne thoracique",name:"Foam Roller Colonne Thoracique",kind:"rollerThorax",status:"indicatif",from:"Région ciblée : thorax",to:"Accessoire : rouleau de massage",warning:"La position du corps et les modalités d’emploi ne sont pas décrites."},
 {region:"Colonne thoracique",name:"Open Book",kind:"openBook",status:"indicatif",from:"Tronc : repère",to:"Direction de rotation thoracique",warning:"Schéma de principe ; la position exacte d’Open Book doit être confirmée."},
 {region:"Colonne thoracique",name:"Rotation Thoracique + Flexion Latérale",kind:"thoraxTwo",status:"indicatif",from:"Rotation du thorax",to:"Inclinaison latérale",warning:"Les deux directions proviennent du nom ; la séquence complète n’est pas décrite."},
 {region:"Colonne thoracique",name:"Reachback",kind:"reach",status:"à confirmer",from:"Région ciblée : thorax",to:"Nom de l’exercice : Reachback",warning:"Le geste exact du Reachback n’est pas montré dans le syllabus."},
 {region:"Hanche",name:"Foam Roller Fessier",kind:"rollerGlute",status:"indicatif",from:"Région ciblée : fessier",to:"Accessoire : rouleau de massage",warning:"Position, pression et durée à confirmer auprès du professeur."},
 {region:"Hanche",name:"Windshield Wipper",kind:"wiper",status:"indicatif",from:"Région ciblée : hanche",to:"Repère de rotation",warning:"Le titre évoque un essuie-glace mais ne documente pas la variante pratiquée."},
 {region:"Hanche",name:"Starfish",kind:"star",status:"à confirmer",from:"Région ciblée : hanche",to:"Nom de l’exercice : Starfish",warning:"La position « étoile de mer » ne peut pas être déduite avec certitude du seul nom."},
 {region:"Hanche",name:"90/90 FRC",kind:"ninety",status:"indicatif",from:"Hanche : repère de flexion",to:"Concept de deux angles à 90°",warning:"Repère générique, pas le protocole FRC pratiqué au cours."},
 {region:"Hanche",name:"Stork Turn Supported",kind:"stork",status:"documenté",from:"Appui sur driver ou mur",to:"Bassin mobile • thorax contrôlé",warning:"Principe documenté page 71 : 10–15 rotations de chaque côté."},
 {region:"Épaule · chaîne postéro-latérale",name:"Trigger Point Ball",kind:"ball",status:"indicatif",from:"Région ciblée : épaule",to:"Accessoire : balle",warning:"Le point d’application et la pression ne sont pas précisés."},
 {region:"Épaule · chaîne postéro-latérale",name:"Reach Roll Lift",kind:"reachLift",status:"à confirmer",from:"Région ciblée : épaule",to:"Nom de l’exercice : Reach Roll Lift",warning:"L’ordre des gestes et la position ne figurent pas page 78."}
];
const P={bg:"#103343",pane:"#194d5d",mint:"#69dac8",gold:"#f2cc88",blue:"#9cccf3",pale:"#f0fcf8",dim:"#adc9d0",pink:"#e8aaa8"};
const path=(d,c=P.mint,w=6)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
const cir=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const label=(x,y,t,s=14,c=P.pale)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-family="Arial,sans-serif" font-weight="600" font-size="'+s+'">'+t+'</text>';
const arrow=(x,y,dir=1,c=P.gold)=>path('M'+(x-dir*40)+' '+y+' L'+(x+dir*37)+' '+y,c,6)+path('M'+(x+dir*24)+' '+(y-12)+' L'+(x+dir*37)+' '+y+' L'+(x+dir*24)+' '+(y+12),c,5);
const roller=(x,y)=>'<g transform="translate('+x+' '+y+')"><rect x="-45" y="-15" width="90" height="30" rx="14" fill="'+P.blue+'"/>'+cir(-34,0,9,P.bg)+cir(34,0,9,P.bg)+path('M-16 -11 L-16 11 M0 -11 L0 11 M16 -11 L16 11',P.mint,2)+'</g>';
const man=(x,y,pose="standing")=>{
 let h=cir(x,y-48,14,P.gold), torso=path('M'+x+' '+(y-30)+' L'+x+' '+(y+37),P.pale,11),
 arms=path('M'+(x-1)+' '+(y-16)+' L'+(x-35)+' '+(y+10)+' M'+(x+1)+' '+(y-16)+' L'+(x+35)+' '+(y+10),P.mint,8),
 legs=path('M'+x+' '+(y+37)+' L'+(x-26)+' '+(y+84)+' M'+x+' '+(y+37)+' L'+(x+26)+' '+(y+84),P.blue,9);
 if(pose==="sitting"){torso=path('M'+x+' '+(y-30)+' L'+(x+10)+' '+(y+23),P.pale,11);legs=path('M'+(x+10)+' '+(y+23)+' L'+(x+50)+' '+(y+23)+' L'+(x+50)+' '+(y+80),P.blue,9)}
 if(pose==="reach"){arms=path('M'+x+' '+(y-15)+' L'+(x-40)+' '+(y-55)+' M'+x+' '+(y-15)+' L'+(x+43)+' '+(y-60),P.mint,8)}
 return h+torso+arms+legs;
};
const accent=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke="'+P.gold+'" fill="none" stroke-width="4" stroke-dasharray="7 7"/>';
function scene(kind,phase){
 let a="",b="";
 switch(kind){
 case "rollerCalf":
 a=man(170,116)+accent(146,181,19,30);
 b=man(169,115)+accent(146,180,18,29)+roller(128,218);break;
 case "ankleBand":
 a=path('M120 45 L120 148 L200 148',P.blue,12)+cir(120,147,9,P.gold);
 b=path('M120 45 L120 149 L173 119',P.blue,12)+path('M185 133 Q205 121 219 138',P.gold,5)+cir(120,149,9,P.gold)+label(200,68,"↗",33,P.gold);break;
 case "search":
 a=man(160,115)+accent(135,191,25,30);
 b=path('M145 58 L145 143 L210 121',P.blue,12)+cir(145,143,10,P.gold)+accent(178,133,40,28);break;
 case "rollerThorax":
 a=man(156,116)+accent(156,106,38,51);
 b=man(156,113)+roller(154,133)+accent(156,109,38,50);break;
 case "openBook":
 a=man(160,114)+accent(160,107,39,48);
 b=man(152,115,"reach")+path('M223 145 Q265 94 224 54',P.gold,6)+label(265,53,"↶",26,P.gold);break;
 case "thoraxTwo":
 a=man(160,115)+path('M211 137 Q256 107 211 71',P.gold,6)+label(260,64,"↶",29,P.gold);
 b=man(158,116)+path('M166 104 L214 72',P.gold,6)+label(244,67,"↗",30,P.gold);break;
 case "reach":
 a=man(156,113)+accent(156,107,39,49);
 b=man(157,112,"reach")+accent(158,104,48,57);break;
 case "rollerGlute":
 a=man(158,115)+accent(160,148,34,25);
 b=man(157,110,"sitting")+roller(180,160)+accent(162,147,39,25);break;
 case "wiper":
 a=man(158,109,"sitting")+accent(180,155,48,33);
 b=man(157,110,"sitting")+path('M207 177 Q257 152 225 112',P.gold,6);break;
 case "star":
 a=man(158,112)+accent(158,149,47,37);
 b=man(158,111)+accent(158,149,52,39)+label(258,102,"?",46,P.gold);break;
 case "ninety":
 a=path('M103 89 L103 153 L167 153',P.blue,12)+cir(103,153,9,P.gold)+label(153,123,"90°",23,P.gold);
 b=path('M107 93 L107 161 L178 161',P.blue,12)+path('M205 89 L205 150 L268 150',P.mint,10)+label(245,120,"90°",22,P.gold);break;
 case "stork":
 a=man(153,112)+path('M222 95 L222 228',P.dim,9)+label(249,60,"APPUI",15,P.gold);
 b=man(151,112)+path('M222 95 L222 228',P.dim,9)+path('M123 148 Q164 116 198 146',P.gold,6)+label(253,64,"BASSIN",15,P.gold);break;
 case "ball":
 a=man(159,112)+accent(177,88,31,34);
 b=man(160,111)+cir(179,87,15,P.gold)+accent(180,87,31,35);break;
 case "reachLift":
 a=man(157,113)+accent(171,93,46,43);
 b=man(159,110,"reach")+accent(171,87,48,48)+label(261,67,"?",40,P.gold);break;
 }
 return phase===0?a:b;
}
function drawing(e){
 const stage=(phase)=>'<g transform="translate('+(phase?350:0)+' 0)">'+(phase?'<rect x="7" y="12" width="336" height="252" rx="14" fill="'+P.pane+'"/>':'<rect x="7" y="12" width="336" height="252" rx="14" fill="'+P.pane+'"/>')+scene(e.kind,phase)+'</g>';
 return '<svg viewBox="0 0 700 278" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Repères visuels indicatifs de '+e.name.replace(/&/g,"et").replace(/"/g,"")+'" style="display:block;width:100%;height:auto"><rect width="700" height="278" rx="16" fill="'+P.bg+'"/>'+stage(0)+stage(1)+'</svg>';
}
let selected=0;
function render(){
 const host=document.getElementById("pga-ex23-content");if(!host)return;
 selected=Math.max(0,Math.min(entries.length-1,selected));
 const e=entries[selected];
 const n=document.getElementById("pga-ex23-count");if(n)n.textContent=(selected+1)+" / "+entries.length;
 const prev=document.getElementById("pga-ex23-prev"),next=document.getElementById("pga-ex23-next");
 if(prev)prev.hidden=selected===0;if(next)next.hidden=selected===entries.length-1;
 const flag=e.status==="documenté"?"Principe documenté dans le syllabus":"Repère illustratif — exécution exacte à confirmer";
 host.innerHTML='<p style="font-size:13px;font-weight:650;color:#37685f;margin:6px 0">'+e.region+' · '+flag+'</p>'+
 '<h4 style="font-size:21px;margin:6px 0 14px">'+e.name+'</h4>'+drawing(e)+
 '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;font-size:14px;color:#23483f;margin:8px 0"><div><b>Repère 1 :</b> '+e.from+'</div><div><b>Repère 2 :</b> '+e.to+'</div></div>'+
 '<p style="font-size:13px;line-height:1.55;border-left:3px solid #d5ab63;padding:9px 12px;background:#fff9ed;color:#574a31">'+e.warning+'</p>';
 const choose=document.getElementById("pga-ex23-select");if(choose)choose.value=String(selected);
}
window.renderExerciseDemos23=function(){
 if(document.getElementById("pga-ex23"))return;
 const moduleDetail=document.getElementById("module-detail");if(!moduleDetail||currentModule!==23)return;
 const section=document.createElement("section");section.id="pga-ex23";section.className="card";
 section.setAttribute("aria-label","Galerie illustrée des exercices du circuit mobilité");
 section.innerHTML='<h3>14 exercices — repères visuels complémentaires</h3>'+
 '<p class="muted">Dessins anatomiques simplifiés, distincts des illustrations officielles. La page 78 du syllabus liste les exercices mais ne montre pas leurs protocoles ; ces repères ne remplacent pas la démonstration du professeur.</p>'+
 '<label for="pga-ex23-select" style="display:block;font-weight:600;margin:12px 0 5px">Choisir un exercice</label>'+
 '<select id="pga-ex23-select" style="width:100%;max-width:100%">'+entries.map((e,i)=>'<option value="'+i+'">'+(i+1)+'. '+e.region+' — '+e.name+'</option>').join("")+'</select>'+
 '<div id="pga-ex23-content" aria-live="polite" style="margin-top:15px"></div>'+
 '<div class="actions" style="justify-content:space-between"><button class="secondary" id="pga-ex23-prev" type="button">← Exercice précédent</button><span id="pga-ex23-count" class="pill" aria-label="Progression des exercices"></span><button class="secondary" id="pga-ex23-next" type="button">Exercice suivant →</button></div>';
 const last=moduleDetail.querySelector(".card:last-child");
 if(last)last.before(section);else moduleDetail.appendChild(section);
 section.querySelector("#pga-ex23-select").addEventListener("change",ev=>{selected=Number(ev.target.value);render()});
 section.querySelector("#pga-ex23-prev").addEventListener("click",()=>{selected--;render();section.scrollIntoView({block:"start",behavior:"smooth"})});
 section.querySelector("#pga-ex23-next").addEventListener("click",()=>{selected++;render();section.scrollIntoView({block:"start",behavior:"smooth"})});
 selected=0;render();
};
})();