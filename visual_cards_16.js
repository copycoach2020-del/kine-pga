/* Module 16 — corps et swing, cinématique et efficacité. Syllabus p.49–54. */
(function(){
"use strict";
const NEW=[["Le corps et le swing","À partir de la page 49, le cours relie les capacités corporelles à l’analyse du geste de golf.","link","49"],["Qu'est-ce qu'une séquence cinématique ?","On compare dans le temps l'évolution du mouvement ou des vitesses des segments pendant le swing.","sequence","50"],["Quatre courbes à repérer","Le graphique de la page 50 distingue pelvis (bassin), thorax, bras et club. Les couleurs servent à les différencier.","segments","50"],["Attention à l'ordre des pics","Les courbes ne doivent pas être transformées en recette universelle : l'interprétation dépend de la méthode de mesure et du contexte.","peaks","50 · explication pédagogique"],["Un seul swing ?","La page 51 montre plusieurs golfeurs aux formes de swing différentes : l’apparence du geste varie.","variety","51"],["Style ou efficacité ?","Le style est la forme visible du mouvement ; l’efficacité s’apprécie au regard des objectifs et des résultats, pas seulement de l’esthétique.","style","52"],["Comparer deux styles","Un swing visuellement atypique n'est pas nécessairement inefficace. Il faut observer le joueur, le contexte et ses résultats.","compare","52 · explication pédagogique"],["Ernie Els et Jim Furyk","La page 53 présente deux courbes de séquence cinématique avec ces noms : comparer le mouvement autrement que par son apparence.","players","53"],["Analyser le swing","La page 54 rassemble des images d'analyse du swing et renvoie à TPI. Elle n'établit pas à elle seule une méthode de diagnostic.","analysis","54"],["Du mouvement à l'évaluation","Décrire ce qui se passe, formuler une hypothèse, choisir des observations pertinentes puis adapter les consignes.","process","49–54 · application pédagogique"],["Les limites de l'interprétation","Un graphique ou une image isolée ne prouvent pas la cause d'une difficulté technique ou d'une douleur.","limits","50–54 · prudence pédagogique"],["Synthèse pour l'examen","Retenir : séquence cinématique, bassin/thorax/bras/club, diversité des swings, distinction style/efficacité, comparaison Els/Furyk.","recap","49–54"]];
slides[16]=NEW;
const K={bg:"#0b2532",panel:"#17475a",mint:"#65d9c6",blue:"#9cccf3",gold:"#f2c981",light:"#effaf8",pink:"#ee9a9e"};
const tx=(x,y,t,size=18,color=K.light)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-family="Arial,sans-serif" font-weight="600" font-size="'+size+'">'+t+'</text>';
const p=(x,y,w,h,t,u)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="13" fill="'+K.panel+'"/>'+tx(x+w/2,y+41,t,20)+tx(x+w/2,y+77,u,15);
const line=(x,y,a,b,c=K.mint,w=5)=>'<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>';
const human=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="13" fill="'+K.gold+'"/>'+line(x,y+15,x,y+72,K.light,11)+line(x,y+36,x-33,y+45,K.mint,8)+line(x,y+36,x+33,y+45,K.mint,8)+line(x,y+72,x-27,y+104,K.blue,9)+line(x,y+72,x+27,y+104,K.blue,9);
const curve=(color,xOffset,height)=>'<path d="M70 186 C180 184 310 184 372 166 Q'+(445+xOffset)+' '+(72-height)+' '+(492+xOffset)+' '+(151-height/2)+' Q590 181 660 185" fill="none" stroke="'+color+'" stroke-width="5"/>';
function art(kind){
 let a="";
 switch(kind){
 case "link":a=human(173,57)+p(351,55,326,130,"CORPS ↔ SWING","Comprendre le mouvement");break;
 case "sequence":a=line(67,188,660,188,K.light,2)+curve(K.mint,-30,10)+curve(K.blue,-8,40)+curve(K.gold,14,55)+curve(K.pink,39,82)+tx(360,35,"VARIATIONS AU COURS DU TEMPS",18);break;
 case "segments":a=p(14,53,162,128,"BASSIN","Pelvis")+p(189,53,162,128,"THORAX","Tronc")+p(364,53,162,128,"BRAS","Arms")+p(539,53,165,128,"CLUB","Club");break;
 case "peaks":a=p(27,51,305,136,"COURBES","Repères de mesure")+p(381,51,312,136,"INTERPRÉTER","Sans rigidité");break;
 case "variety":a=human(136,70)+human(363,55)+human(575,73)+tx(360,218,"PLUSIEURS STYLES POSSIBLES",19,K.gold);break;
 case "style":a=p(22,53,312,131,"STYLE","Forme visible")+p(382,53,312,131,"EFFICACITÉ","Objectifs et résultats");break;
 case "compare":a=p(20,54,312,127,"STYLE A","Geste différent")+p(387,54,312,127,"STYLE B","Geste différent")+tx(361,212,"ÉVALUER, PAS SIMPLEMENT COPIER",18,K.gold);break;
 case "players":a=p(25,54,312,130,"ERNIE ELS","Séquence à comparer")+p(382,54,313,130,"JIM FURYK","Séquence à comparer");break;
 case "analysis":a=p(17,54,214,129,"OBSERVER","Images")+p(253,54,214,129,"QUESTIONNER","Le mouvement")+p(489,54,214,129,"ÉVALUER","Les capacités");break;
 case "process":a=p(16,54,212,129,"OBSERVATION","Décrire")+p(254,54,212,129,"HYPOTHÈSE","Vérifier")+p(492,54,212,129,"COACHING","Adapter");break;
 case "limits":a=p(25,54,312,129,"UN GRAPHIQUE","Une information")+p(383,54,312,129,"PAS UN DIAGNOSTIC","Causalité à vérifier");break;
 case "recap":a=p(17,54,212,130,"SÉQUENCE","Bassin • Thorax")+p(254,54,212,130,"STYLE","≠ Efficacité")+p(492,54,212,130,"COMPARER","Els • Furyk");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique du module 16" style="display:block;width:100%;height:auto;max-height:300px"><rect width="720" height="240" rx="14" fill="'+K.bg+'"/>'+a+'</svg>';
}
const prior=showSlide;
showSlide=function(index){
 if(currentModule!==16)return prior(index);
 const set=slides[16],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 16 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+art(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Visuels de synthèse illustratifs, distincts des graphiques originaux du cours.</p></div>';
};
})();