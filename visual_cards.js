/* Kiné PGA — diapositives illustrées autonomes. Sources : syllabus Emmanuel Spies, p. 3–23. */
(function(){
const C={navy:"#0b2532",panel:"#173e4d",teal:"#61d7c1",bone:"#e9d7b8",muscle:"#e99b97",lig:"#ebbc68",caps:"#ea8f96",ink:"#e9fcf7",muted:"#c8e4df"};
const S=(body,h=210)=>'<svg viewBox="0 0 720 '+h+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma pédagogique simplifié" style="width:100%;height:auto;max-height:320px"><rect width="720" height="'+h+'" rx="18" fill="'+C.navy+'"/>'+body+'</svg>';
const T=(x,y,t,size=17,fill=C.ink,weight="normal")=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-family="Arial,sans-serif" font-weight="'+weight+'">'+t+'</text>';
const R=(x,y,w,h,fill,rad=12)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'" fill="'+fill+'"/>';
const line=(x1,y1,x2,y2,col=C.teal,sw=4)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
const badge=(x,y,n,t)=>'<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+C.teal+'"/>'+T(x-5,y+5,n,15,C.navy,"bold")+T(x+27,y+6,t,17);
function bodyDiagram(){
return S('<circle cx="330" cy="35" r="22" fill="'+C.bone+'"/>'+line(330,60,330,127,C.bone,12)+line(330,78,280,123,C.bone,10)+line(330,78,380,123,C.bone,10)+line(330,125,296,197,C.bone,11)+line(330,125,364,197,C.bone,11)+
'<circle cx="330" cy="80" r="13" fill="'+C.teal+'"/><circle cx="330" cy="130" r="14" fill="'+C.lig+'"/><circle cx="296" cy="194" r="10" fill="'+C.teal+'"/><circle cx="364" cy="194" r="10" fill="'+C.teal+'"/>'+
T(410,64,"OS : soutiennent",20,C.bone,"bold")+T(410,98,"ARTICULATIONS : relient",18,C.teal,"bold")+T(410,130,"MUSCLES : mouvements",18,C.muscle,"bold"),230);
}
function synovial(){
let b=R(115,25,170,72,C.bone,35)+R(115,151,170,72,C.bone,35)+R(120,85,160,17,C.teal,8)+R(120,145,160,17,C.teal,8)+
'<rect x="99" y="11" width="203" height="226" rx="60" fill="none" stroke="'+C.caps+'" stroke-width="10"/>'+
R(127,107,148,32,"#0b2532",8)+
T(400,46,"Os",19,C.bone,"bold")+line(286,59,390,44,C.bone,2)+
T(400,102,"Cartilage",19,C.teal,"bold")+line(276,93,390,93,C.teal,2)+
T(400,155,"Espace articulaire",17,C.ink)+line(276,123,390,145,C.ink,2)+
T(400,204,"Capsule",19,C.caps,"bold")+line(300,190,390,195,C.caps,2);
return S(b,249);
}
function ligamentVsTendon(){
return S(T(55,35,"LIGAMENT",21,C.teal,"bold")+T(404,35,"TENDON",21,C.teal,"bold")+
R(50,78,112,60,C.bone,22)+R(226,78,112,60,C.bone,22)+line(163,107,225,107,C.lig,15)+T(130,178,"Os  →  Os",19,C.ink,"bold")+
'<ellipse cx="470" cy="108" rx="62" ry="35" fill="'+C.muscle+'"/>'+line(530,108,602,108,C.lig,16)+R(602,78,95,60,C.bone,22)+T(480,178,"Muscle  →  Os",19,C.ink,"bold"),216);
}
function fiberDiagram(){
return S(T(58,40,"MUSCLE",18,C.teal,"bold")+T(285,40,"FAISCEAU",18,C.teal,"bold")+T(545,40,"FIBRE",18,C.teal,"bold")+
'<ellipse cx="135" cy="110" rx="90" ry="47" fill="'+C.muscle+'" stroke="#f9d0c9" stroke-width="4"/>'+
'<ellipse cx="357" cy="110" rx="80" ry="39" fill="#f4ada7" stroke="#f9d0c9" stroke-width="3"/>'+
line(298,97,410,97,"#9c5459",6)+line(298,113,410,113,"#9c5459",6)+line(298,129,410,129,"#9c5459",6)+
R(533,90,151,41,"#f0ada9",20)+line(551,110,657,110,"#9c5459",3)+line(230,110,276,110,C.teal,3)+line(435,110,518,110,C.teal,3)+T(50,187,"Un muscle contient plusieurs faisceaux, chaque faisceau contient des fibres.",15,C.ink),225);
}
function anatomyTypes(){
return S(R(25,30,205,145,C.panel)+R(256,30,205,145,C.panel)+R(487,30,205,145,C.panel)+
T(50,70,"LISSE",20,C.teal,"bold")+T(50,112,"Organes internes",17)+T(50,145,"Involontaire",16,C.muted)+
T(278,70,"CARDIAQUE",20,C.teal,"bold")+T(278,112,"Cœur",17)+T(278,145,"Involontaire",16,C.muted)+
T(511,70,"SQUELETTIQUE",18,C.teal,"bold")+T(511,112,"Mouvement",17)+T(511,145,"Contrôle du corps",16,C.muted),209);
}
function jointTypes(){
return S(R(20,25,218,155,C.panel)+R(251,25,218,155,C.panel)+R(482,25,218,155,C.panel)+
T(42,62,"CRÂNE",20,C.teal,"bold")+T(42,93,"Sutures : presque",16)+T(42,119,"immobiles",16)+
T(269,62,"COLONNE",20,C.teal,"bold")+T(269,93,"Mouvements répartis",16)+T(269,119,"entre segments",16)+
T(501,62,"GENOU",20,C.teal,"bold")+T(501,93,"Articulation",16)+T(501,119,"synoviale",16),209);
}
function fibro(){
let t=["LABRUM","MÉNISQUE","DISQUE"],sub=["Hanche / épaule","Genou","ATM / mâchoire"];
return S(t.map((x,i)=>{let xx=20+i*235;return R(xx,22,220,153,C.panel)+
'<circle cx="'+(xx+105)+'" cy="86" r="36" fill="'+C.bone+'"/>'+
(i===0?'<path d="M'+(xx+70)+' 96 A37 37 0 1 1 '+(xx+141)+' 93" fill="none" stroke="'+C.caps+'" stroke-width="9"/>':i===1?line(xx+70,87,xx+142,87,C.teal,9):line(xx+70,87,xx+142,87,"#b99ad8",10))+
T(xx+62,145,x,17,C.teal,"bold")+T(xx+32,168,sub[i],13,C.ink);}).join(""),202);
}
function properties(){
return S([["CONTRACTILITÉ","Se contracter"],["EXCITABILITÉ","Réagir au signal"],["EXTENSIBILITÉ","S’étirer"],["ÉLASTICITÉ","Revenir au repos"]].map((a,i)=>{
const x=25+(i%2)*348,y=20+Math.floor(i/2)*99;return R(x,y,322,83,C.panel)+T(x+16,y+30,a[0],19,C.teal,"bold")+T(x+16,y+59,a[1],17,C.ink);}).join(""),224);
}
function jointByJoint(){
const a=[["Cheville","Mobilité"],["Genou","Stabilité"],["Hanche","Mobilité"],["Lombaires","Stabilité"],["Thorax","Mobilité"],["Épaule","Mobilité + contrôle"]];
return S(a.map((v,i)=>{let x=27+(i%3)*228,y=20+Math.floor(i/3)*97,c=v[1].includes("Stabilité")?C.lig:C.teal;return R(x,y,212,80,C.panel)+T(x+14,y+32,v[0],19,c,"bold")+T(x+14,y+61,v[1],16,C.ink);}).join(""),223);
}
function fourNumbers(){
return S([["69","muscles"],["13","articulations"],["1,5 s","durée"],["3","plans"]].map((v,i)=>{let x=20+i*178;return R(x,25,164,145,C.panel)+T(x+35,92,v[0],42,C.teal,"bold")+T(x+16,131,v[1],18,C.ink)}).join(""),200);
}
function compareHip(){
return S(R(28,15,321,170,C.panel)+R(370,15,321,170,C.panel)+
T(49,48,"Orientation du col",20,C.teal,"bold")+T(390,48,"Cavité de hanche",20,C.teal,"bold")+
'<circle cx="173" cy="102" r="29" fill="'+C.bone+'"/>'+line(146,117,97,158,C.bone,17)+
'<circle cx="517" cy="109" r="31" fill="'+C.bone+'"/><path d="M470 65 Q506 51 541 70" stroke="'+C.lig+'" stroke-width="13" fill="none"/>'+
T(60,177,"Antéversion / rétroversion",15,C.ink)+T(403,177,"Profondeur variable",15,C.ink),210);
}
function muscleCuts(){
return S([["Triathlète 40 ans",60],["Triathlète 74 ans",285],["Sédentaire 74 ans",510]].map((v,i)=>{
let x=v[1]+83;return T(v[1],29,v[0],16,C.teal,"bold")+'<ellipse cx="'+x+'" cy="100" rx="67" ry="58" fill="#b0c1c0"/><ellipse cx="'+x+'" cy="100" rx="'+(i===2?37:54)+'" ry="'+(i===2?33:45)+'" fill="#607e79"/><circle cx="'+x+'" cy="100" r="10" fill="'+C.bone+'"/>';
}).join("")+T(93,195,"Schéma explicatif, pas reproduction des coupes IRM du syllabus.",15,C.ink),226);
}
function drawFor(code){
return ({body:bodyDiagram,joints:jointTypes,synovial:synovial,ligament:ligamentVsTendon,organ:anatomyTypes,fiber:fiberDiagram,cartilage:synovial,fibro:fibro,properties:properties,mobility:jointByJoint,numbers:fourNumbers,hips:compareHip,cuts:muscleCuts})[code]?.()||"";
}
const SL={
1:[
["À quoi sert ce cours ?","Quatre étapes : mieux comprendre le corps ; relier le corps au swing ; évaluer les capacités de base ; proposer quelques exercices correctifs.","body","p. 4"],
["Les quatre questions de réflexion","Qu’est-ce que la préparation physique ? Pour qui ? Par qui ? Comment ? Ce sont des pistes de réflexion, non un corrigé fourni.","","p. 5"],
["Le swing en quatre chiffres","Selon le syllabus : 69 muscles, 13 articulations, environ 1,5 seconde et 3 plans de l’espace.","numbers","p. 6"],
["Deux dimensions du golf","Le syllabus présente le golf comme un sport très technique, comportant aussi une composante physique. Évaluer avant de conclure.","","p. 6"]
],
2:[
["Les trois composantes du corps","Le système musculo-squelettique comprend le système osseux, le système articulaire et le système musculaire.","body","p. 8–9"],
["Les os : soutien et protection","La charpente osseuse supporte l’effet de la gravité. La boîte crânienne protège le cerveau ; les côtes contribuent à protéger les organes du thorax.","body","p. 10"],
["Les os fabriquent des cellules sanguines","La moelle osseuse rouge produit globules rouges (transport d’oxygène), globules blancs (défense) et plaquettes (coagulation).","","p. 10 • explication anatomique"],
["Calcium et réserve minérale","Les os stockent surtout du calcium et du phosphore. Leurs échanges avec le sang participent à l’équilibre du calcium nécessaire aux muscles et aux nerfs.","","p. 10 • complément expliqué"],
["Les cinq rôles à restituer","Charpente / soutien, protection, formation des cellules sanguines, métabolisme du calcium, stockage des minéraux.","","p. 10"]
],
3:[
["De l’os à l’articulation","Les articulations relient des éléments osseux ou cartilagineux. Les muscles participent aux mouvements en agissant sur cet ensemble.","body","p. 11"],
["Des articulations très différentes","Le crâne comporte des sutures pratiquement immobiles. La colonne permet des mouvements répartis. Le genou est une articulation synoviale.","joints","p. 11–12"],
["Les six exemples de la diapositive","Synarthrose : crâne ; trochoïde : rotation atlas/axis ; énarthrose : épaule/hanche ; condylienne : poignet ; trochléenne : flexion-extension ; arthrodie : glissement tarses/métatarses.","","p. 12"],
["À l’intérieur d’une articulation synoviale","Le cartilage recouvre les surfaces articulaires osseuses ; un espace articulaire sépare les surfaces ; une capsule entoure l’ensemble.","synovial","p. 13–14"],
["Trois détails du cartilage","Il couvre les surfaces osseuses articulaires, son épaisseur dépend des pressions supportées et il ne possède pas de vaisseaux sanguins.","cartilage","p. 13"],
["La capsule articulaire","Manchon fibreux autour de l’articulation : partie fibreuse externe et partie synoviale interne.","synovial","p. 14"],
["Ne pas confondre ligament et tendon","Le ligament est un moyen d’union de l’articulation qui limite certains mouvements. Le tendon transmet l’effort du muscle à l’os.","ligament","p. 14 + rappel anatomique"],
["Trois types de fibrocartilages","Quand les surfaces articulaires ne s’emboîtent pas parfaitement (incongruence), des fibrocartilages peuvent aider à adapter la jonction : labrum à l’épaule/hanche, ménisque au genou, disque notamment à l’articulation temporo-mandibulaire.","fibro","p. 13"],
["Synthèse avant les questions","Articulation ; cartilage ; capsule ; ligament ; tendon ; labrum, ménisque et disque : peux-tu les expliquer sans regarder ?","synovial","p. 11–14"]
],
4:[
["Les trois familles de muscles","Lisse (organes, involontaire), cardiaque (cœur) et squelettique (mouvement).","organ","p. 15"],
["Les muscles squelettiques","Le cours indique plus de 600 muscles squelettiques. Ils mobilisent ou stabilisent les articulations via les tendons.","body","p. 16"],
["Dans un muscle : les faisceaux","Un muscle contient des faisceaux, eux-mêmes constitués de fibres musculaires. On trouve aussi tissus conjonctifs, vaisseaux et nerfs.","fiber","p. 16"],
["Le tendon et son attache","À l’extrémité de nombreux muscles, le tendon transmet l’effort à l’os ; c’est différent d’un ligament.","ligament","p. 16"],
["Quatre propriétés musculaires","Contractilité : se contracter ; excitabilité : répondre à un signal ; extensibilité : pouvoir s’étirer ; élasticité : retrouver sa longueur de repos.","properties","p. 17"],
["Fibres I, IIa et IIb : vitesse","Dans le tableau du cours : type I = 100 ms ; IIa = 50 ms ; IIb = 25 ms. Valeurs pédagogiques propres au tableau, pas seuils universels.","","p. 18"],
["Fibres : fatigue et métabolisme","Type I : résistance élevée, aérobie élevée, anaérobie faible. IIa : niveaux modérés. IIb : résistance faible, aérobie faible, anaérobie élevée.","","p. 18"],
["Fibres : autres différences","Tableau p.18 : capillaires I nombreux / IIa nombreux / IIb peu nombreux ; myoglobine élevée / élevée / faible ; glycogène faible / modéré / élevé ; diamètre petit / grand / grand.","","p. 18"],
["Quel type de fibres pour le golf ?","La page 19 pose la question sans donner de corrigé. Argumenter selon la vitesse du swing et la répétition des efforts, sans imposer une réponse officielle inventée.","","p. 19"]
],
5:[
["Mobilité ou stabilité ?","Mobilité = amplitude possible d’un mouvement ; stabilité = capacité à contrôler une position ou un mouvement.","mobility","p. 20 • explication du modèle"],
["Le modèle Joint by Joint","G. Cook et M. Boyle. Certaines régions présentent des besoins dominants de mobilité ou de stabilité ; le modèle n’est pas une règle anatomique absolue.","mobility","p. 20"],
["Repères corporels","Cheville plutôt mobile ; genou plutôt stable ; hanche mobile ; lombaires plutôt stables ; thorax plutôt mobile ; épaule mobile avec contrôle.","mobility","p. 20"],
["Application au swing","On peut avoir besoin de mobilité du thorax et des hanches tout en contrôlant d’autres zones. Cela ne signifie pas que le bassin doit rester immobile.","","p. 21"],
["Observer et vérifier","Une compensation est possible en cas de limitation, mais un défaut de swing n’est pas automatiquement lié à un problème physique. Observer, tester, adapter.","","p. 21 • illustration pédagogique"]
],
6:[
["Tous les corps ne sont pas identiques","Les images de la page 22 montrent plusieurs différences dans l’anatomie de la hanche, y compris l’orientation et la profondeur des surfaces osseuses.","hips","p. 22"],
["Quatre éléments sur la hanche","Antéversion, rétroversion, profondeur de la cavité et angle du col fémoral. Les dessins sont schématiques ; consulter les photographies de la page 22.","hips","p. 22"],
["Les coupes de cuisses du cours","La page 23 compare des cuisses de triathlètes de 40 et 74 ans à celles d’une personne de 74 ans sédentaire. Observer la diversité des tissus, sans diagnostic individuel.","cuts","p. 23"],
["Conséquence pratique pour le coach","Ne pas supposer que tous les golfeurs peuvent produire les mêmes amplitudes ou les mêmes positions. Observer les caractéristiques individuelles avant d’adapter.","","p. 22–23 • application raisonnée"]
]
};
Object.keys(SL).forEach(k=>slides[k]=SL[k]);
const style=document.createElement("style");
style.textContent=".slide{padding:14px !important;background:#f7fbfa !important}.visual-layout{background:#0c2633;border-radius:14px;padding:18px;color:#e8faf7}.visual-layout h3{color:#f0fffb;font-size:clamp(21px,3vw,29px);margin:10px 0}.visual-layout p{color:#dbf1e9;font-size:clamp(16px,2vw,19px);line-height:1.55}.visual-layout .meta{font-size:12px;letter-spacing:.07em;color:#61d7c1}.visual-layout svg{margin-top:12px}.visual-layout .smallnote{font-size:12px;color:#b8d4cf}.visual-layout table{border-collapse:collapse;width:100%;font-size:14px;color:#e9f7f5}.visual-layout th,.visual-layout td{border:1px solid #4b7178;padding:7px;text-align:left}.visual-layout th{background:#205364}.visual-layout .table-scroll{overflow-x:auto}.visual-layout table{min-width:490px}@media(max-width:600px){.visual-layout{padding:14px}.visual-layout svg{max-height:220px}}";
document.head.appendChild(style);
const previousShowSlide=showSlide;
showSlide=function(index){
const set=slides[currentModule]||[];
slideIndex=Math.max(0,Math.min(set.length-1,index));
const entry=set[slideIndex];if(!entry)return;
const extra=entry[2]==="fiberfull"?"" :drawFor(entry[2]);
let table="";
if(currentModule===4 && slideIndex===7){
const cols=[["Capillaires","Nombreux","Nombreux","Peu nombreux"],["Myoglobine","Élevée","Élevée","Faible"],["Couleur de fibre","Rouge","Blanc","Blanc"],["Glycogène","Faible","Modéré","Élevée"],["Diamètre","Petit","Grand","Grand"]];
table='<div class="table-scroll"><table><tr><th>Critère</th><th>I</th><th>IIa</th><th>IIb</th></tr>'+cols.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join("")+'</tr>').join("")+'</table></div>';
}
const el=document.getElementById("slide-view");if(!el)return;
el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE & GOLF • MODULE '+currentModule+' • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+entry[0]+'</h3><p>'+entry[1]+'</p>'+extra+table+'<div class="smallnote">Source : syllabus Emmanuel Spies (2026), '+entry[3]+'. Schémas simplifiés et non à l’échelle.</div></div>';
};
const originalOpenModule=openModule;
openModule=function(n){originalOpenModule(n);};
})();
