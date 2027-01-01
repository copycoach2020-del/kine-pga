/* Synthèse contrôlée p.85–90 : tables visuelles Overspeed pour module 25. */
(function(){
"use strict";
const cycles=[
 ["1er cycle","Niveau 1 · 5 sem.","Niveau 2 · 5 sem.","Niveau 2 · 4+ sem.","3×/sem. (travail principal) ; 1×/sem. (maintien)"],
 ["2e cycle","Niveau 2 · 2 sem. (préparation)","Niveau 3 · 5 sem. + Niveau 4 · 5 sem.","Niveau 3 · 4+ sem.","3×/sem. (préparation/travail) ; 1×/sem. (maintien)"],
 ["3e cycle","Niveau 3 · 2 sem. (préparation)","Niveau 4 · 5 sem. + Niveau 5 · 5 sem.","Niveau 3 · 4+ sem.","3×/sem. (préparation/travail) ; 1×/sem. (maintien)"]
];
const levels=[
 [1,"Normal (18) · Step-Change (18) · Max Out (3)",39],
 [2,"Normal (18) · Step-Change (18) · Heel Stomp (18) · Max Out (3)",57],
 [3,"Normal (18) · Heel Stomp (18) · Double-Step (18) · Max Out (3)",57],
 [4,"Normal (18) · Double-Step (18) · Sprint (15) · Max Out (3)",54],
 [5,"Normal (18) · Wind-Up (18) · Happy Gilmore (18) · Max Out (3)",57]
];
window.renderOverspeed25=function(){
 if(currentModule!==25)return;
 const root=document.getElementById("module-detail");if(!root||document.getElementById("overspeed-25-tables"))return;
 const el=document.createElement("section");el.id="overspeed-25-tables";el.className="card";
 el.innerHTML='<h3>Overspeed Training — pages 85 à 90</h3>'+
 '<p><strong>Trois cycles et cinq niveaux</strong> figurent sur les six dernières pages du syllabus. Les tableaux suivants sont une transcription pédagogique des figures fournies, distincte d’une recommandation d’entraînement personnalisée.</p>'+
 '<h4>Progression des cycles</h4><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><thead><tr><th>Cycle</th><th>Préparation / début</th><th>Travail principal</th><th>Maintien</th></tr></thead><tbody>'+
 cycles.map(c=>'<tr>'+c.slice(0,4).map(v=>'<td style="padding:8px;border-bottom:1px solid #d5e4df;vertical-align:top">'+v+'</td>').join('')+'</tr>').join("")+'</tbody></table></div>'+
 '<p class="muted">Fréquence du graphique : trois séances par semaine en préparation ou travail principal ; une séance par semaine en maintien.</p>'+
 '<h4>Les cinq niveaux : nombre total de swings</h4><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;margin:12px 0">'+
 levels.map(([n,steps,total])=>'<div style="border:1px solid #d4e4e0;background:#f7fbfa;padding:14px;border-radius:12px"><strong>Niveau '+n+' — '+total+' swings</strong><p style="font-size:13px;line-height:1.55">'+steps+'</p></div>').join("")+'</div>'+
 '<p class="muted">Pour Normal, Step-Change, Heel Stomp, Double-Step, Wind-Up et Happy Gilmore : trois swings de chaque côté par club lorsque l’exercice figure au niveau (Light, Medium, Heavy). Au niveau 4, « Sprint » représente cinq swings côté dominant avec chaque club. « Max Out » représente trois swings côté dominant.</p>'+
 '<p style="border-left:3px solid #b78a38;padding:10px 12px;background:#fff8e9;font-size:13px"><strong>Récupération indiquée :</strong> 60 à 90 secondes avant les swings avec le club lourd, pour chaque position. L’exécution de ces mouvements rapides demande une technique et une préparation adaptées ; ne pas appliquer ces tableaux sans évaluation du joueur.</p>';
 const existing=root.querySelector(".card");if(existing)existing.after(el);else root.prepend(el);
};
})();