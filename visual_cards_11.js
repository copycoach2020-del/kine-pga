/* Module 11 — Juniors. Fiches illustrées, sans audio virtuel. */
(function(){
const NEW=[["Quatre profils de golfeurs","Le syllabus distingue juniors, Serious golfers, Weekend warriors et seniors. Ici, nous étudions les juniors.","profiles","34"],["Un junior n’est pas un adulte miniature","Les besoins d’un jeune évoluent pendant la croissance. On adapte les objectifs physiques à son développement et à ses expériences motrices.","child","35 et 40"],["Les phases de croissance","La croissance n’est pas parfaitement régulière. Le graphique de la page 36 illustre des pics de croissance et des différences de rythme. Consulte-le chez toi.","growth","36"],["Âge chronologique ou biologique ?","Deux jeunes de 13 ans peuvent être à des stades de maturation différents. La page 39 illustre cette question avec une photographie.","ages","35 et 39"],["Les trois objectifs pour les juniors","1. Multiplier les expériences motrices, sans spécialisation précoce. 2. Favoriser un développement corporel complet. 3. Tenir compte des fenêtres d’opportunité.","three","35"],["Fenêtres d’opportunité : vitesse et mobilité","VITESSE — filles : 4–7 et 11–13 ans ; garçons : 6–9 et 13–16 ans. MOBILITÉ — filles : 4–7 et 9–12 ans ; garçons : 6–9 et 11–14 ans.","windowsA","37"],["Fenêtres d’opportunité : endurance","ENDURANCE — filles : 11–14 puis 16–20 ans ; garçons : 13–16 puis 18–22 ans. Ces âges sont ceux du modèle du syllabus.","windowsB","37"],["Fenêtres d’opportunité : force et puissance","FORCE — filles : juste après le pic de croissance ; garçons : 12–18 mois après le pic. PUISSANCE — filles : 16–20 ans ; garçons : 18–22 ans.","windowsC","38"],["Attention aux fenêtres du modèle","Ces périodes sont des repères du syllabus à retenir pour l’examen ; elles ne sont pas des limites universelles. Le niveau et la maturation de chaque jeune restent importants.","caution","35–38 • nuance pédagogique"],["Communication et apprentissage","Un junior n’est pas un mini-adulte. Ne pas tout diriger par les résultats en compétition. Soigner la communication avec l’enfant et ses parents.","parents","40"],["Appliquer au golf : deux juniors de 13 ans","Même consigne de swing, capacités différentes ? Avant de juger, considérer la maturation, l’expérience motrice et les objectifs. C’est une mise en situation, pas un protocole du syllabus.","case","35, 39–40 • exemple pédagogique"],["Synthèse pour l’examen","Connaître les trois objectifs, l’âge biologique, les fenêtres d’opportunité et les trois considérations d’entraînement. Les graphiques originaux p.36 et p.39 sont à consulter hors audio.","recap","34–40"]];
slides[11]=NEW;
const palette={bg:"#0b2532",panel:"#17475a",teal:"#60d5c2",light:"#e9faf7",gold:"#eabe6b",pink:"#ee9a9e",blue:"#88bee9"};
function textEl(x,y,value,size=17,fill=palette.light,anchor="middle"){
 return '<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" font-family="Arial,sans-serif" text-anchor="'+anchor+'">'+value+'</text>';
}
function panel(x,y,w,h,top,bottom,color=palette.panel){
 return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+color+'"/>'+textEl(x+w/2,y+38,top,21)+textEl(x+w/2,y+73,bottom,15);
}
function rect(x,y,w,h,color){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+color+'"/>'}
function line(x1,y1,x2,y2,c=palette.teal,width=5){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+width+'" stroke-linecap="round"/>'}
function svg(kind){
 let shape="";
 const bar=(x,y,w,label,sub,color)=>panel(x,y,w,94,label,sub,color);
 switch(kind){
 case "profiles":
  shape=bar(12,65,161,"JUNIORS","Croissance")+bar(187,65,161,"SERIOUS","Progression")+bar(362,65,161,"WEEKEND","Loisir")+bar(537,65,171,"SENIORS","Adaptation");break;
 case "child":
  shape='<circle cx="185" cy="58" r="20" fill="#f3ddb9"/>'+line(185,78,185,158,palette.light,13)+line(185,110,125,140,palette.teal,10)+line(185,110,245,140,palette.teal,10)+line(185,156,151,207,palette.blue,11)+line(185,156,219,207,palette.blue,11)+textEl(510,87,"PAS UN",30)+textEl(510,130,"MINI-ADULTE",28)+textEl(510,175,"Adapter la préparation",19,palette.gold);break;
 case "growth":
  shape=line(65,190,650,190,palette.light,2)+line(65,190,65,35,palette.light,2)+'<path d="M66 159 C130 157 185 146 245 135 C300 123 331 50 352 54 C374 57 381 138 444 158 S580 165 645 170" fill="none" stroke="'+palette.teal+'" stroke-width="7"/>'+textEl(340,32,"Pic de croissance : repère",20)+textEl(345,225,"Schéma illustratif, non chiffré",14,palette.gold);break;
 case "ages":
  shape=panel(55,60,282,123,"ÂGE CHRONOLOGIQUE","Âge en années")+panel(382,60,282,123,"ÂGE BIOLOGIQUE","Stade de maturation");break;
 case "three":
  shape=panel(16,54,213,128,"EXPÉRIENCES","Variées, sans spécialisation")+panel(253,54,213,128,"CORPS","Développement complet")+panel(490,54,213,128,"FENÊTRES","Repères du syllabus");break;
 case "windowsA":
  shape=panel(18,34,328,160,"VITESSE","F : 4–7 ; 11–13 / G : 6–9 ; 13–16")+panel(374,34,328,160,"MOBILITÉ","F : 4–7 ; 9–12 / G : 6–9 ; 11–14");break;
 case "windowsB":
  shape=panel(26,42,320,150,"FILLES","11–14 puis 16–20 ans")+panel(373,42,320,150,"GARÇONS","13–16 puis 18–22 ans");break;
 case "windowsC":
  shape=panel(16,42,328,150,"FORCE","F : après pic / G : +12 à 18 mois")+panel(373,42,328,150,"PUISSANCE","F : 16–20 / G : 18–22");break;
 case "caution":
  shape=panel(30,53,304,132,"MODÈLE DU COURS","À connaître pour l’examen")+panel(383,53,304,132,"EN PRATIQUE","Adapter à chaque junior");break;
 case "parents":
  shape=panel(20,54,210,127,"ENFANT","Apprendre et bouger")+panel(255,54,210,127,"COACH","Expliquer clairement")+panel(490,54,210,127,"PARENTS","Bien communiquer");break;
 case "case":
  shape=panel(28,48,305,135,"JUNIOR A","13 ans, maturation 1")+panel(388,48,305,135,"JUNIOR B","13 ans, maturation 2");break;
 case "recap":
  shape=panel(12,52,224,132,"3 OBJECTIFS","Expériences, corps, fenêtres")+panel(248,52,224,132,"ÂGE BIOLOGIQUE","Maturation")+panel(484,52,224,132,"3 PRINCIPES","Pas mini-adulte / compétition / communication");break;
 }
 return '<svg viewBox="0 0 720 240" role="img" aria-label="Schéma pédagogique de synthèse" style="width:100%;height:auto;max-height:300px"><rect x="0" y="0" width="720" height="240" rx="14" fill="'+palette.bg+'"/>'+shape+'</svg>';
}
const previous=showSlide;
showSlide=function(index){
 if(currentModule!==11)return previous(index);
 const set=slides[11],el=document.getElementById("slide-view");
 slideIndex=Math.max(0,Math.min(set.length-1,index));
 const v=set[slideIndex];if(!v||!el)return;
 el.innerHTML='<div class="visual-layout"><div class="meta">PRÉPARATION PHYSIQUE &amp; GOLF • MODULE 11 • FICHE '+(slideIndex+1)+'/'+set.length+'</div><h3>'+esc(v[0])+'</h3><p>'+esc(v[1])+'</p>'+svg(v[2])+'<p class="smallnote">Source : syllabus Emmanuel Spies (2026), p. '+esc(v[3])+'. Schémas pédagogiques non à l’échelle.</p></div>';
 const imagePage=v[2]==="growth"?36:v[2]==="ages"?39:null;
 if(imagePage){
  const filename="syllabus/syllabus_page_"+imagePage+".jpg";
  const picture=document.createElement("figure");
  picture.style.cssText="margin:15px 0 0";
  picture.innerHTML='<a href="'+filename+'" target="_blank" rel="noopener"><img src="'+filename+'" loading="eager" alt="Visuel original du syllabus — page '+imagePage+'" style="max-width:100%;width:100%;height:auto;border-radius:8px"></a><figcaption style="font-size:13px;margin-top:5px">Visuel original du syllabus — page '+imagePage+' · Cliquer pour agrandir</figcaption>';
  const pic=picture.querySelector("img");
  pic.onerror=()=>{picture.remove();};
  el.querySelector(".visual-layout").appendChild(picture);
 }
};
})();