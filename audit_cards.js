/* Compléments de vérification syllabus 2026 p.8, 12, 18 et 26.
   Les fiches complémentaires distinguent clairement le cours de l'explication scientifique. */
(function(){
const add = {
  2:[
    ["Le corps humain : trois grandes fonctions","RELATION : système nerveux, organes des sens et appareil locomoteur. NUTRITION : respiratoire, digestif, excréteur et circulatoire. REPRODUCTION : appareil génital/reproducteur.","audit-functions","p. 8"],
    ["Fonction de relation : trois exemples","Nerfs, encéphale et moelle spinale coordonnent les activités. Les yeux, la peau, le nez, les oreilles et la langue nous relient à l'environnement. Les os et muscles permettent de se déplacer.","audit-relation","p. 8"],
    ["Fonctions de nutrition et reproduction","Respirer : faire entrer et sortir l'air ; digérer : absorber des nutriments ; excréter : éliminer des déchets ; circuler : distribuer oxygène/nutriments et évacuer le CO₂. L'appareil reproducteur participe à la reproduction.","audit-nutrition","p. 8"]
  ],
  3:[
    ["Les six exemples de la page 12 : savoir les associer","Synarthrose : sutures du crâne ; trochoïde : rotation atlas/axis ; énarthrose : épaule ou hanche ; condylienne : poignet ; trochléenne : coude ; arthrodie : petits glissements du pied.","audit-joints","p. 12"]
  ],
  4:[
    ["Terminologie scientifique des fibres musculaires","Pour l'examen, retenir les appellations I, IIa et IIb utilisées dans le tableau du professeur. En physiologie humaine actuelle, les fibres rapides anciennement appelées « IIb » sont généralement désignées « IIx ». Les vitesses 100/50/25 ms du tableau sont des valeurs didactiques, pas des constantes universelles.","audit-fibres","p. 18 • précision scientifique"],
    ["Tableau des fibres : contrôle complet","Type I : lente, résistante, aérobie, rouge, petit diamètre. IIa : rapide, endurance et capacités intermédiaires, couleur blanche selon le tableau du cours. IIb : très rapide, faible résistance à la fatigue, davantage anaérobie, blanche. Les différences de capillaires, myoglobine et glycogène figurent dans la fiche-tableau précédente.","audit-table","p. 18"]
  ],
  7:[
    ["Un swing : quelles qualités physiques ?","La photo de la page 26 invite à observer un geste de golf et à se demander quelles qualités physiques il mobilise. Question de réflexion, sans corrigé sur la diapositive : repérer amplitude, contrôle de la séquence, force et vitesse, tout en distinguant l'endurance sur la durée d'une partie.","audit-swing","p. 26 • application pédagogique"]
  ]
};
for(const [n,entries] of Object.entries(add)){
 if(!slides[n])continue;
 if(Number(n)===2)slides[n].splice(1,0,...entries);
 else if(Number(n)===3)slides[n].splice(3,0,...entries);
 else if(Number(n)===4)slides[n].push(...entries);
 else if(Number(n)===7)slides[n].splice(1,0,...entries);
}
function graphic(code){
 const bg='<rect x="0" y="0" width="720" height="232" rx="15" fill="#0b2532"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+c+'"/>';
 const t=(x,y,a,size=18)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" text-anchor="middle" font-size="'+size+'" fill="#f0fffd">'+a+'</text>';
 const box=(x,y,w,h,title,sub,c='#205463')=>rect(x,y,w,h,c)+t(x+w/2,y+35,title,21)+t(x+w/2,y+69,sub,15);
 let s='';
 if(code==='audit-functions')s=box(22,45,215,125,'RELATION','Interagir')+box(253,45,215,125,'NUTRITION','Sustenter le corps')+box(483,45,215,125,'REPRODUCTION','Se reproduire');
 if(code==='audit-relation')s=box(20,45,215,120,'NERFS','Coordonner')+box(252,45,215,120,'SENS','Percevoir')+box(485,45,215,120,'MOUVEMENT','Se déplacer');
 if(code==='audit-nutrition')s=box(16,45,160,110,'RESPIRER','Air')+box(192,45,160,110,'DIGÉRER','Aliments')+box(368,45,160,110,'EXCRÉTER','Déchets')+box(544,45,160,110,'CIRCULER','Sang');
 if(code==='audit-joints'){
 const items=[['SYNARTHROSE','Crâne'],['TROCHOÏDE','Atlas/axis'],['ÉNARTHROSE','Épaule/hanche'],['CONDYLIENNE','Poignet'],['TROCHLÉENNE','Coude'],['ARTHRODIE','Pied']];
 s=items.map((a,i)=>box(14+i%3*237,15+Math.floor(i/3)*109,224,96,a[0],a[1],i%2?'#205463':'#174555')).join('');
 }
 if(code==='audit-fibres')s=box(22,45,215,125,'I','Lente')+box(252,45,215,125,'IIa','Rapide')+box(482,45,215,125,'IIb / IIx','Très rapide');
 if(code==='audit-table')s=box(22,45,215,125,'TYPE I','Endurance')+box(252,45,215,125,'TYPE IIa','Intermédiaire')+box(482,45,215,125,'TYPE IIb','Rapidité');
 if(code==='audit-swing')s=box(12,45,165,125,'MOBILITÉ','Amplitude')+box(190,45,165,125,'CONTRÔLE','Séquence')+box(368,45,165,125,'FORCE','Effort')+box(546,45,165,125,'VITESSE','Rapidité');
 return s?'<svg role="img" aria-label="Schéma de synthèse du cours" viewBox="0 0 720 232" style="width:100%;max-height:310px">'+bg+s+'</svg>':'';
}
const prior=showSlide;
showSlide=function(i){
 prior(i);
 const slide=(slides[currentModule]||[])[slideIndex];if(!slide||!slide[2]?.startsWith('audit-'))return;
 const el=document.getElementById('slide-view');
 if(!el)return;
 const box=el.querySelector('.visual-layout');
 if(box)box.insertAdjacentHTML('beforeend',graphic(slide[2]));
 else el.insertAdjacentHTML('beforeend',graphic(slide[2]));
};
})();
