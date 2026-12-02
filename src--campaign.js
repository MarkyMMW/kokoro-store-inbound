import { animate } from 'motion';
import { feedbackPanel, mangaOffer, offerBanner } from './conversion.js';
import { leadForm, bindLead } from './demo-leads.js';
import { profile, whatsapp } from './instagram.js';
import { campaignOrigin } from './social-content.js';
import { createRankingPdf } from './ranking-pdf.js';

const heroes = ['Luffy','Naruto','Goku','Tanjiro','Deku','Sailor Moon'];
const ranks = ['S','A','B','C'];
const rankingKey = 'kokoro-tier-list';
const readRanking = () => {
  for (const storage of ['sessionStorage','localStorage']) {
    try {
      const saved = JSON.parse(window[storage].getItem(rankingKey));
      if (saved && typeof saved.alias === 'string') return saved;
    } catch {}
  }
  return null;
};
const rankingRows = values => ranks.map(rank => [rank, heroes.filter((_,i) => values['hero-'+i]===rank)]);
const portraits = ["https://cdn.mos.cms.futurecdn.net/ACkM79buBLki9KGze8YMUG.jpg","https://www.thedigitalfix.com/wp-content/sites/thedigitalfix/2023/03/naruto-uzumaki.jpg","https://media.primicias.ec/2024/03/17133924/shonenjapon.jpg","https://www.thedigitalfix.com/wp-content/sites/thedigitalfix/2023/06/will-tanjiro-become-a-hashira-demon-slayer.jpg","https://a.storyblok.com/f/178900/960x540/a9f498b672/ani-may-my-hero-academia.jpg/m/filters:quality(95)format(webp)","https://m.media-amazon.com/images/S/pv-target-images/3bf10275e3b98e5e0962fad9d5829ca42ed6a71e0ac3f95d730d93dc662ff504.jpg"];
const manga = [
  ['4','La nobleza de las flores','Romance escolar','Empieza por el tomo 1. Kokoro mostró la edición 2 en 1.'],
  ['6','Somos quintillizas','Comedia romántica','Elige el primer volumen si todavía no conoce la serie.'],
  ['3','El chico que me gusta no es un chico','Música y romance','Consulta el tomo inicial y la edición disponible antes de reservar.'],
];
const inspection = [
  ['Caja y etiqueta','Compara nombre, número de producto, licencia y diseño con la ficha oficial. Las reediciones pueden cambiar de empaque.'],
  ['Rostro y pintura','Contrasta ojos, color y bordes con las fotos oficiales. Las diferencias aisladas también pueden deberse a iluminación o desgaste.'],
  ['Base y accesorios','Pide una foto del contenido y comprueba piezas, soporte y marcas con el fabricante.'],
  ['Vendedor y procedencia','Pide fotos propias, comprobante y condiciones de devolución. Un sello o un precio bajo por sí solo no prueban autenticidad.'],
];
const details = {
  anime: ['Tier list de anime','¿Quién merece el rango S?','Arma en minutos tu ranking de protagonistas y reta a tus amigos.','Crear mi tier list','ranking'],
  regalos: ['Guía de Navidad','¿Qué manga le regalarías? Encuentra ideas y llévate la guía gratis','Tres opciones de Kokoro para empezar, incluso si nunca has comprado un manga.','Recibir mi guía gratis','captacion'],
  setup: ['Figuras originales','¿Será original? Compara las señales y llévate tu checklist gratis','Compara una Nendoroid con su ficha oficial y llévate una checklist para tu próxima compra.','Recibir mi checklist gratis','captacion'],
};
export const campaignIds = Object.keys(details);

function inquiry(text) {
  return whatsapp+'?text='+encodeURIComponent(text);
}



const featured = {
  anime: ['¿Ya elegiste a tu favorito?', 'Comparte tu top y pregunta a tus amigos a quién subirían al rango S.', 'TikTok'],
  regalos: ['Haz tu lista antes de Navidad', 'Si buscas una edición concreta, consulta la disponibilidad y el plazo de entrega antes de elegir.', 'Facebook'],
  setup: ['Revisa tu figura antes de reservar', 'Pide fotos de la caja, la base y los accesorios de la unidad que te ofrecen.', 'Video educativo'],
};
const offers = {
  anime: ['Tu ranking en minutos','Seis protagonistas · Cuatro rangos · Un resultado para compartir','Crear mi tier list','#ranking'],
  regalos: ['Guía de regalos gratis','Elige por género y descubre con qué tomo empezar','Recibir mi guía gratis','#captacion'],
  setup: ['Checklist gratis para coleccionistas','Caja, pintura, base y procedencia en una sola ficha','Recibir mi checklist gratis','#captacion'],
};
function proof(id) {
  const [title,tip,channel]=featured[id];
  return `<section class="campaign-body shell campaign-evidence"><div class="evidence-grid"><article><h2>${title}</h2><p>${tip}</p>${id==='regalos'?'<p>Tiempo para Navidad</p><output data-countdown aria-label="Tiempo para Navidad"></output>':''}</article><article><h2>Experiencias de nuestros clientes</h2><p>Conoce las compras y publicaciones que la comunidad comparte con Kokoro Store.</p><a href="https://www.instagram.com/stories/highlights/17958820901509317/">Ver el destacado de clientes ↗</a></article></div><aside class="media-slot"><div><h3>${channel} de Kokoro</h3><a href="${profile}">Ver contenido en Instagram ↗</a></div></aside></section>`;
}
export function campaign(id) {
  const origin = campaignOrigin();
  const [label,headline,summary,cta,anchor] = details[id];
  const [benefit,description,action,target]=offers[id];
  const content = id==='anime' ? ranking() : id==='regalos' ? giftGuide() : checklist();
  const art = id==='anime'
    ? `<div class="rank-art" aria-hidden="true">${portraits.slice(0,4).map((src,i)=>`<span><b>${"SABC"[i]}</b><img src="${src}" alt="" referrerpolicy="no-referrer"></span>`).join("")}</div>`
    : id==='regalos'
      ? '<div class="gift-art"><img src="/kokoro/4.jpg" alt="La nobleza de las flores"><img src="/kokoro/6.jpg" alt="Somos quintillizas"></div>'
      : '<div class="scan-art" aria-hidden="true"><img src="https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20160913/5948/41309/large/0bf6e1356a190c181ca43ed6c2ce3ddd.jpg" alt=""><i></i><b>CAJA · PINTURA · BASE</b></div>';
  return `<div class="campaign campaign-${id}">${id === 'regalos' ? offerBanner('#guia-regalos') : ''}<section class="campaign-hero shell"><div><a class="back" href="/#experiencias">← Experiencias</a><p class="campaign-label">${label}</p>${origin ? `<p class="source-notice">Vienes desde ${origin.network}</p>` : ""}<h1>${headline}</h1><p class="campaign-summary">${summary}</p><p class="hero-benefit"><span aria-hidden="true">✦</span> ${benefit}</p><a class="button campaign-cta" href="#${anchor}">${cta} <span aria-hidden="true">↓</span></a><p class="campaign-proof"><a href="${profile}">Mira nuestras publicaciones y experiencias de clientes en Instagram ↗</a></p></div>${art}</section><section class="offer-strip"><div class="shell"><div><strong>${benefit}</strong><p>${description}</p></div><a class="button campaign-cta" href="${target}">${action} →</a></div></section>${content}${proof(id)}</div>`;
}

function ranking() {
  return `<section id="ranking" class="campaign-body shell"><h2>Arma tu ranking</h2><p>Asigna un rango de S a C a cada protagonista. Puedes repetir rangos.</p><form class="rank-form"><div class="rank-progress"><span data-rank-progress>0 de 6 protagonistas clasificados</span><progress aria-label="Protagonistas clasificados" max="6" value="0"></progress></div><div class="rank-grid">${heroes.map((hero,i)=>`<label class="rank-card"><img src="${portraits[i]}" alt="" loading="lazy" referrerpolicy="no-referrer"><span>${hero}</span><select name="hero-${i}" required><option value="">Elige rango</option>${ranks.map(rank=>`<option>${rank}</option>`).join('')}</select></label>`).join('')}</div><div class="rank-actions"><label>Alias para tu ranking <input name="alias" maxlength="24" required placeholder="Usa un apodo, no tu nombre"></label><p class="academic-note">Tu alias y ranking se guardan en este navegador. Elige un apodo sin datos personales.</p><button class="button campaign-cta" type="submit">Guardar mi ranking <span aria-hidden="true">→</span></button><p class="campaign-status" role="status"></p></div></form></section>`;
}

function giftGuide() {
  return `<section id="guia-regalos" class="campaign-body shell"><h2>Elige por lo que le gusta leer</h2><p>Para regalar en Navidad, confirma primero la serie, el tomo que le falta y el presupuesto.</p><label class="gift-filter">¿Qué género le gusta?<select id="gift-genre"><option value="">Ver todas las opciones</option>${manga.map(([, ,genre])=>`<option>${genre}</option>`).join('')}</select></label><div class="gift-grid">${manga.map(([img,title,genre,tip])=>`<article data-genre="${genre}"><img src="/kokoro/${img}.jpg" alt="" loading="lazy"><div><p class="campaign-label">${genre}</p><h3>${title}</h3><p>${tip}</p>${mangaOffer(img)}<a class="button campaign-cta" data-manga-inquiry href="${inquiry('Hola, Kokoro. ¿Cuál es el precio y la disponibilidad de '+title+'? Quisiera reservar si tienen stock.')}">Consultar oferta por WhatsApp ↗</a></div></article>`).join('')}</div><aside class="campaign-box" id="captacion"><h3>Llévate la guía de regalos</h3><p>Incluye recomendaciones, una lista para revisar antes de pagar y espacio para anotar tu presupuesto.</p>${leadForm('Recibir mi guía gratis','guía')}</aside></section>`;
}

function checklist() {
  return `<section id="checklist" class="campaign-body shell"><h2>Cuatro comprobaciones antes de comprar</h2><p>Usa la referencia del fabricante para la edición exacta de tu figura.</p><div class="inspection-grid">${inspection.map(([title,tip])=>`<article><h3>${title}</h3><p>${tip}</p></article>`).join('')}</div><label class="compare-control">Desliza para dar más espacio a una referencia<input id="compare-range" type="range" min="35" max="65" value="50"></label><div class="compare-grid"><article><img class="comparison-image" src="https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20160913/5948/41309/large/0bf6e1356a190c181ca43ed6c2ce3ddd.jpg" alt="Foto oficial de la figura Nendoroid Chuya Nakahara número 676" loading="lazy"><h3>Chuya Nakahara 676 · Referencia oficial</h3><p>El número, los accesorios y los rasgos coinciden con la ficha oficial de la misma edición.</p><a href="https://www.goodsmile.com/en/product/3691/Nendoroid%2BChuya%2BNakahara">Ver ficha oficial de Good Smile ↗</a></article><article><img class="comparison-image" src="https://support.goodsmile.com/hc/article_attachments/44334648842905" alt="Caja falsificada de Chuya Nakahara documentada por Good Smile Company" loading="lazy"><h3>Chuya Nakahara 676 · Caja falsificada</h3><p>En este caso documentado faltan los logotipos y la declaración de derechos. Pide fotos de la caja, de la base y de las piezas antes de reservar.</p><a href="https://support.goodsmile.com/hc/en-us/articles/39729124039449-Bootleg-Information-Nendoroid-series">Consultar avisos del fabricante ↗</a></article></div><aside class="campaign-box"><h3>Guarda tu checklist</h3><p>Incluye puntos para revisar cualquier figura y un bloque específico para Nendoroid.</p>${leadForm('Recibir mi checklist gratis','checklist')}</aside><aside class="campaign-box"><h3>Nendoroid Chuya Nakahara 676</h3><p>Figura coleccionable de Good Smile Company. Consulta el precio y la disponibilidad de este modelo con Kokoro.</p></aside><p class="campaign-contact"><a class="button campaign-cta" href="${inquiry('Hola, Kokoro. ¿Me pueden enviar fotos, precio y disponibilidad de sus figuras originales? Quisiera reservar si hay stock.')}">Consultar para reservar una figura ↗</a></p></section>`;
}

function completedRanking() {
  const values = readRanking();
  return values?.alias.trim() && heroes.every((_,i) => ranks.includes(values['hero-'+i])) ? values : null;
}

export function rankingThanks() {
  const values = completedRanking();
  if (!values) return '<section class="shell text-page"><h1>Crea tu tier list</h1><p>Asigna un rango a cada protagonista para preparar tu PDF.</p><a class="button" href="/anime#ranking">Armar mi ranking →</a></section>';
  const fromTikTok = values.origen === 'tiktok-leonardo';
  return `<div class="campaign campaign-anime"><section class="shell text-page success-page rank-thanks flow-step">
    <span class="flow-icon rank-success-icon" aria-hidden="true">✓</span>
    <p class="campaign-label">Ranking guardado</p>
    <h1>¡Gracias por armar tu tier list!</h1>
    <p>Tu ranking de <strong data-rank-alias></strong> está listo. Descárgalo y compártelo con quien quieras.</p>
    <div class="rank-result">${rankingRows(values).map(([rank,names])=>`<div class="rank-result-row" data-rank="${rank}"><strong>Rango ${rank}</strong><span>${names.join(' · ') || 'Sin personajes en este rango'}</span></div>`).join('')}</div>
    <p data-rank-pdf-status role="status">Preparando tu PDF…</p>
    <p><a class="button campaign-cta rank-export" data-rank-pdf download="mi-tier-list-kokoro.pdf" hidden>Descargar mi tier list en PDF <span aria-hidden="true">↓</span></a></p>
    <p><a class="back" href="/anime${fromTikTok?'?origen=tiktok-leonardo':''}#ranking">← Volver a mi ranking</a></p>
  </section>${feedbackPanel()}</div>`;
}

export async function bindRankingThanks() {
  const values = completedRanking();
  if (!values) return;
  document.querySelector('[data-rank-alias]').textContent = values.alias;
  const status = document.querySelector('[data-rank-pdf-status]');
  const link = document.querySelector('[data-rank-pdf]');
  try {
    const pdf = await createRankingPdf(values.alias, rankingRows(values));
    const url = URL.createObjectURL(pdf);
    link.href = url;
    link.hidden = false;
    status.textContent = '';
    addEventListener('pagehide', event => { if (!event.persisted) URL.revokeObjectURL(url); });
  } catch {
    status.textContent = 'No pudimos preparar el PDF. Recarga esta página para volver a intentarlo.';
  }
}

export function bindCampaign(id) {
  const campaignRoot=document.querySelector('.campaign');
  const countdown=campaignRoot.querySelector('[data-countdown]');
  if(countdown){
    const now=new Date();
    const thisChristmas=new Date(now.getFullYear()+'-12-25T00:00:00-05:00');
    const end=now<thisChristmas?thisChristmas:new Date((now.getFullYear()+1)+'-12-25T00:00:00-05:00');
    const tick=()=>{
      const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));
      const h=String(Math.floor(seconds%86400/3600)).padStart(2,'0');
      const m=String(Math.floor(seconds%3600/60)).padStart(2,'0');
      const sec=String(seconds%60).padStart(2,'0');
      countdown.textContent=Math.floor(seconds/86400)+' d · '+h+':'+m+':'+sec;
    };
    tick();setInterval(tick,1000);
  }
  const genre=campaignRoot.querySelector('#gift-genre');
  genre?.addEventListener('change',()=>campaignRoot.querySelectorAll('[data-genre]').forEach(card=>{card.hidden=Boolean(genre.value&&card.dataset.genre!==genre.value);}));
  const slider=campaignRoot.querySelector('#compare-range');
  slider?.addEventListener('input',()=>campaignRoot.querySelector('.compare-grid').style.setProperty('--split',slider.value+'%'));
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('campaign-reveal');observer.unobserve(entry.target);}
    }),{threshold:.12});
    campaignRoot.querySelectorAll('.campaign-box,.evidence-grid article,.gift-grid article,.rank-card,.rank-actions').forEach(card=>observer.observe(card));
  }
  if(id!=='anime'){bindLead(id);return;}
  const form=campaignRoot.querySelector('.rank-form');
  if (!form) return;
  const selections = [...form.querySelectorAll('select')];
  const progress = form.querySelector('progress');
  const progressText = form.querySelector('[data-rank-progress]');
  function updateProgress() {
    progress.value = selections.filter(field=>ranks.includes(field.value)).length;
    progressText.textContent = `${progress.value} de ${heroes.length} protagonistas clasificados`;
  }
  const saved = readRanking();
  if (saved) {
    form.elements.alias.value = saved.alias;
    for (const field of selections) if (ranks.includes(saved[field.name])) {
      field.value = saved[field.name];
      field.closest('label').dataset.rank = field.value;
    }
  }
  updateProgress();
  form.addEventListener('change', event => {
    if (!event.target.matches('select')) return;
    const card = event.target.closest('label');
    card.dataset.rank = event.target.value;
    updateProgress();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animate(card.querySelector('img'), {scale:[1,1.04,1]}, {duration:.32});
    }
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const status = form.querySelector('[role=status]');
    const alias = data.alias.trim();
    if (!alias) { status.textContent='Escribe un alias para continuar.'; form.elements.alias.focus(); return; }
    const values = JSON.stringify({...data,alias,origen:campaignOrigin()?.key || 'directo'});
    let stored = false;
    for (const storage of ['localStorage','sessionStorage']) {
      try { window[storage].setItem(rankingKey,values); stored = true; } catch {}
    }
    if (stored) location.assign('/gracias-ranking');
    else status.textContent='Permite el almacenamiento de este sitio en tu navegador para guardar el ranking.';
  });
}
