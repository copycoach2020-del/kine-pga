/* Vignettes vectorielles originales des modules Kiné PGA.
   Dessins pédagogiques schématiques sans dépendance d'image extérieure. */
(function(){
"use strict";
const c={mint:"#78E0CF",aqua:"#29B9B0",ink:"#103745",blue:"#A4CFFD",gold:"#FFD58D",pink:"#F5A7A8",white:"#F6FFFD"};
const line=(x,y,X,Y,col=c.mint,w=5)=>'<path d="M'+x+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const path=(d,col=c.mint,w=5)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const fill=(d,col)=>'<path d="'+d+'" fill="'+col+'"/>';
const circle=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>';
const rect=(x,y,w,h,col,rx=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+col+'"/>';
const txt=(x,y,t,size=14,col=c.white)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+col+'" font-family="Arial,sans-serif" text-anchor="middle" font-weight="700">'+t+'</text>';
const person=(x,y,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+circle(0,0,13,c.gold)+line(0,14,0,65,c.white,10)+line(0,31,-26,49,c.mint,8)+line(0,31,25,48,c.mint,8)+line(0,65,-20,94,c.blue,8)+line(0,65,21,94,c.blue,8)+'</g>';
const bone=(x,y,rotation=0)=>'<g transform="translate('+x+' '+y+') rotate('+rotation+')">'+rect(-10,-52,20,104,"#EADBC1",7)+circle(-9,-47,13,"#EADBC1")+circle(9,-47,13,"#EADBC1")+circle(-9,47,13,"#EADBC1")+circle(9,47,13,"#EADBC1")+'</g>';
const pelvis=(x,y)=>'<g transform="translate('+x+' '+y+')">'+fill("M-42 -10 Q-68 1 -47 30 Q-26 56 -10 18 L0 8 L10 18 Q26 56 47 30 Q68 1 42 -10 Q29 -17 19 -3 L0 4 L-19 -3 Q-29 -17 -42 -10Z",c.blue)+path("M0 10 L0 43",c.gold,6)+'</g>';
const arrows=(x,y)=>path('M'+(x-28)+' '+(y+18)+' Q'+x+' '+(y-33)+' '+(x+32)+' '+(y+10),c.gold,5)+fill('M'+(x+32)+' '+(y+10)+' l-16 -5 7 -12 z',c.gold);
const visuals={
 1:()=>person(113,64,1.05)+path("M164 131 Q215 113 257 48",c.gold,5)+circle(254,44,5,c.gold)+txt(260,157,"1,5 s",17,c.gold)+txt(52,30,"SWING",15,c.mint),
 2:()=>bone(119,87,-23)+bone(193,93,30)+txt(269,63,"OS",21,c.gold)+txt(266,90,"STRUCTURE",12,c.white),
 3:()=>bone(102,74,-90)+bone(226,74,-90)+path("M142 74 Q166 53 187 74",c.mint,12)+path("M143 85 Q165 101 187 85",c.pink,8)+txt(168,147,"ARTICULATION",16,c.white),
 4:()=>fill("M61 60 Q101 20 154 52 Q191 22 230 52 L273 92 Q213 148 152 119 Q92 140 61 95 Z",c.pink)+[0,1,2,3,4].map(i=>path("M"+(81+i*16)+" "+(68-i*2)+" Q160 "+(65+i*12)+" "+(236-i*5)+" "+(86+i*2),c.white,2)).join("")+txt(166,154,"FIBRES",15,c.white),
 5:()=>person(100,50,.78)+[0,1,2,3,4].map((i)=>circle(213,34+i*28,9,i%2?c.gold:c.mint)).join("")+txt(255,66,"MOBILITÉ",13,c.mint)+txt(257,120,"STABILITÉ",13,c.gold),
 6:()=>pelvis(98,86)+pelvis(226,86)+path("M153 56 Q170 45 185 56",c.gold,4)+txt(165,153,"ANATOMIES",16,c.white),
 7:()=>circle(101,86,40,"#204B61")+path("M69 90 L88 90 L98 67 L110 106 L121 84 L137 84",c.mint,5)+path("M187 124 Q214 56 259 54",c.gold,6)+fill("M259 54 l-17 1 9 14 z",c.gold)+txt(227,145,"MOBILITÉ",13,c.white),
 8:()=>circle(104,68,23,c.gold)+line(104,93,104,121,c.white,9)+line(104,105,66,142,c.mint,8)+line(104,105,146,139,c.blue,8)+path("M192 86 Q227 25 269 86 Q243 137 192 86",c.gold,6)+txt(227,155,"CONTRÔLE",13,c.white),
 9:()=>path("M51 118 L123 118 L172 54",c.gold,7)+fill("M172 54 l-6 28 -13 -12 z",c.gold)+[0,1,2].map((i)=>line(60+i*13,57,98+i*13,57,c.blue,4)).join("")+circle(222,107,30,c.mint)+txt(222,112,"V",22,c.ink)+txt(244,156,"VITESSE",14,c.white),
 10:()=>rect(70,119,200,23,c.mint)+rect(93,92,155,22,c.blue)+rect(116,65,111,22,c.gold)+rect(142,39,59,21,c.pink)+txt(170,153,"ENDURANCE",12,c.ink)+txt(171,54,"P",14,c.ink),
 11:()=>person(110,75,.73)+person(212,57,1.1)+line(72,159,257,159,c.mint,4)+txt(165,34,"CROISSANCE",16,c.gold)
};
window.pgaModuleThumbnail=function(moduleNumber){
 const draw=visuals[moduleNumber]||visuals[1];
 return '<div class="module-art module-art-'+moduleNumber+'" aria-hidden="true"><svg viewBox="0 0 330 180" xmlns="http://www.w3.org/2000/svg" focusable="false" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="gradient'+moduleNumber+'" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stop-color="#113C4B"/><stop offset="100%" stop-color="#22647A"/></linearGradient></defs>'+rect(0,0,330,180,'url(#gradient'+moduleNumber+')',13)+'<circle cx="306" cy="12" r="52" fill="#ffffff" opacity=".045"/>'+draw()+'</svg></div>';
};
})();