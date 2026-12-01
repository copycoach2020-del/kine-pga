/* Visuels originaux du syllabus — affichage conditionnel après publication des JPG.
   Les images sont des rendus fidèles des diapositives correspondantes, sans retouche du contenu. */
(function(){
const originals={
  2:[[8,"Les grandes fonctions du corps humain"]],
  3:[[12,"Types d’articulations"],[13,"Articulation synoviale et fibrocartilages"]],
  4:[[16,"Structure du muscle squelettique"],[18,"Tableau des fibres musculaires"]],
  5:[[20,"Joint by Joint : principe"],[21,"Joint by Joint : application au golf"]],
  6:[[22,"Les différences anatomiques de la hanche"],[23,"Comparaison des coupes de cuisse"]],
  7:[[26,"Quelles qualités physiques dans le swing ?"]],
  10:[[33,"Qualités physiques spécifiques au golf"]]
};
const origOpen=openModule;
openModule=function(n){
  origOpen(n);
  const group=originals[n];
  if(!group || !group.length)return;
  const host=document.getElementById('module-detail')?.querySelector('.card');
  if(!host)return;
  const gallery=document.createElement('section');
  gallery.className='syllabus-gallery';
  gallery.setAttribute('aria-label','Illustrations originales du syllabus');
  gallery.style.cssText='display:block;margin:26px 0;padding:18px;border-radius:14px;border:1px solid #a3c8c1;background:#f3faf8';
  gallery.innerHTML='<h3 style="margin:0 0 8px">Visuels originaux du syllabus</h3><p class="muted" style="margin-top:0">Diapositives d’Emmanuel Spies (2026), à consulter à l’arrêt. Clique sur une image pour l’agrandir.</p><div class="syllabus-images" style="display:grid;gap:20px"></div>';
  const target=gallery.querySelector('.syllabus-images');
  const anchors=host.querySelectorAll('hr');
  if(anchors.length>1)anchors[1].before(gallery);
  else host.appendChild(gallery);
  group.forEach(([num,label])=>{
    const name='syllabus_page_'+String(num).padStart(2,'0')+'.jpg';
    const src='syllabus/'+name;
    const a=document.createElement('a');
    a.href=src;a.target='_blank';a.rel='noopener';
    a.style.cssText='display:block;color:inherit;text-decoration:none';
    const img=document.createElement('img');
    img.loading='lazy';img.alt='Page '+num+' du syllabus : '+label;
    img.style.cssText='display:block;width:100%;height:auto;max-width:960px;border-radius:8px;border:1px solid #d1dedb';
    const cap=document.createElement('p');cap.style.cssText='font-size:13px;color:#375e5a;margin:6px 0 0';
    cap.textContent='Page '+num+' — '+label+' • Visuel original';
    a.append(img,cap);
    target.appendChild(a);
    img.onerror=()=>{cap.textContent='Impossible de charger la page '+num+' — cliquer ici pour ouvrir le fichier';cap.style.color='#a23b31';};
    img.src=src;
  });
};
})();