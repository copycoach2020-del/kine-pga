/* Modules 7–10 : activation des lecteurs audio à la publication des MP3, sans modifier les premiers modules. */
(function(){
const originalOpen=openModule;
openModule=function(n){
  originalOpen(n);
  if(n<7)return;
  const player=document.getElementById('moduleAudio');
  if(!player)return;
  const notice=document.createElement('div');
  notice.className='status';
  notice.textContent='Enregistrement du module '+n+' en attente de publication. Les fiches visuelles et les questions ouvertes sont déjà accessibles.';
  player.parentNode.insertBefore(notice,player);
  player.style.display='none';
  fetch('audios/module_'+n+'.mp3',{method:'HEAD',cache:'no-store'}).then(r=>{
    if(r.ok){notice.textContent='Enregistrement disponible : lance la lecture ci-dessous.';player.style.display='block';}
  }).catch(()=>{});
};
const oldRenderModules=renderModules;
renderModules=function(){
  oldRenderModules();
  document.querySelectorAll('.modcard').forEach((node,i)=>{
    if(modules[i]&&modules[i].n>=7){
      const badge=document.createElement('span');badge.className='tag';badge.style.marginLeft='8px';
      badge.textContent='Fiches et questions prêtes • MP3 en attente';
      const h=node.querySelector('h3');if(h)h.before(badge);
    }
  });
};
renderModules();
})();