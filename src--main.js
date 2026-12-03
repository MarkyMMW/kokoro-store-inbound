import { bindFeedback, bindOffer, offerBanner } from './conversion.js';
import { thanksPage, leadsPage, bindExport } from './demo-leads.js';
import { animate } from 'motion';
import { routes, getResult } from './routes.js';
import { posts, highlights, profile, whatsapp, provinceWhatsApp } from './instagram.js';
import { campaign, campaignIds, bindCampaign, rankingThanks, bindRankingThanks } from './campaign.js';
import { socialHub, socialScreen, bindSocial } from './social.js';
import { socialPosts } from './social-content.js';
import './style.css';

const root = document.querySelector('#app');
const baseTitle = 'Kokoro Store Perú';
const path = location.pathname.split('/').filter(Boolean);
const route = routes.find(item => item.id === path[0]);
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const instagram = profile;
const header = `<header class="shell top"><a class="logo" href="/" ><img src="/kokoro/0.jpg" width="52" height="52" alt=""><span class="wordmark">KOKORO<small>STORE PERÚ</small></span></a><nav aria-label="Navegación principal"><a href="/#experiencias">Experiencias</a><a href="/redes">Simulaciones redes sociales</a><a href="/#instagram">Instagram de la tienda</a><a href="/blog">Blog</a><a href="${whatsapp}">WhatsApp ↗</a></nav></header>`;
const footer = `<footer class="shell foot"><div><strong>KOKORO STORE</strong><p>Figuras de acción y mangas.<br>Av. Arenales 1737, Lince · tiendas 217, 218, 219 y 508.</p></div><div><a href="${whatsapp}">WhatsApp 967 436 478 ↗</a> <a href="/privacidad">Privacidad</a> <a href="${instagram}">@kokorostore.peru ↗</a></div></footer>`;
const campaignCards = {anime:['Tier list de anime','Ordena a tus protagonistas favoritos y comparte tu ranking.'],regalos:['Guía de regalos de manga','Elige un manga para regalar esta Navidad.'],setup:['Figuras originales','Aprende a revisar una figura antes de comprar.']};
const experiences = [...routes, {id:'provincia', icon:'📦', title:'Compra desde provincia', summary:'Consulta por WhatsApp el precio, el stock y el envío a tu ciudad.', href:provinceWhatsApp}];
const cards = experiences.map((item,index)=>`<a class="card ${item.id}" href="${item.href ?? ('/'+item.id)}"><span class="card-top"><span>0${index+1}</span><span aria-hidden="true">↗</span></span><span class="card-icon" aria-hidden="true">${item.icon}</span><h3>${campaignCards[item.id]?.[0] ?? item.title}</h3><p>${campaignCards[item.id]?.[1] ?? item.summary}</p></a>`).join('');

function field([key,label,type]) {
  const control = Array.isArray(type)
    ? `<select name="${key}" required><option value="">Elige una opción</option>${type.map(value=>`<option>${value}</option>`).join('')}</select>`
    : `<input name="${key}" required ${type==='text'?'type="text" maxlength="80"':`type="number" inputmode="decimal" min="${type==='positive' ? '.01':'0'}" max="100000" step=".01"`}>`;
  return `<label><span>${label}</span>${control}</label>`;
}

const feed = () => `<section class="shell instagram" id="instagram" aria-labelledby="feed-title"><div class="feed-header"><div><p class="eyebrow">@kokorostore.peru</p><h2 id="feed-title">Desde nuestro Instagram</h2></div><a class="back" href="${profile}">Ver perfil ↗</a></div><div class="feed-grid">${posts.map(([path,title,description,photos])=>`<article class="post"><a href="${profile}${path}/"><img src="/kokoro/${photos[0]}.jpg" loading="lazy" alt=""><h3>${title}</h3><span>${path.startsWith("reel")?"Ver reel":"Ver publicación"} ↗</span></a><p>${description}</p>${photos.length>1?`<div class="slides">${photos.slice(1).map((photo,i)=>`<a href="/kokoro/${photo}.jpg"><img src="/kokoro/${photo}.jpg" loading="lazy" alt="Lámina ${i+2} de ${title}"></a>`).join("")}</div>`:""}</article>`).join("")}</div><div class="highlights">${highlights.map(([id,title,photo])=>`<a href="https://www.instagram.com/stories/highlights/${id}/"><img src="/kokoro/${photo}.jpg" alt="" width="44" height="44"> ${title} ↗</a>`).join("")}</div></section>`;

function home() {
  return `${offerBanner('/regalos#guia-regalos')}<section class="hero shell"><div class="hero-copy"><p class="eyebrow">MANGA · FIGURAS · CULTURA ANIME</p><h1>El anime <em>a tu manera.</em></h1><p>Encuentra tu próxima serie, elige un manga para regalar o descubre cómo identificar una figura original.</p><a class="button" href="#experiencias">Explorar experiencias <span aria-hidden="true">↘</span></a></div><div class="brand-collage"><img src="/kokoro/4.jpg" alt="La nobleza de las flores, publicación de Kokoro"><img src="/kokoro/5.jpg" alt="Chainsaw Man, publicación de Kokoro"><img src="/kokoro/6.jpg" alt="Somos quintillizas, publicación de Kokoro"><img src="/kokoro/2.jpg" alt="Novedades de manga en Kokoro"></div></section><section class="shell collection" id="experiencias"><p class="eyebrow">EXPERIENCIAS KOKORO</p><h2>¿Qué quieres hacer hoy?</h2><div class="cards">${cards}</div></section>${feed()}`;
}

function landing(item) {
  return `<section class="experience shell ${item.id}"><a class="back" href="/#experiencias">← Todas las experiencias</a><div class="experience-grid"><div class="intro"><p class="eyebrow">${item.title}</p><h1>${item.hook}</h1><p>${item.summary}</p><div class="sigil" aria-hidden="true">${item.icon}</div><aside class="guide"><h2>Antes de empezar</h2><p>${item.tip}</p><a href="/blog/${item.id}">Leer la guía ↗</a></aside></div><div class="panel"><h2>${item.tool}</h2><form id="tool" class="tool-form">${item.fields.map(field).join('')}<button class="button" type="submit">${item.tool} <span aria-hidden="true">→</span></button></form><section id="result" hidden aria-labelledby="result-heading"><h2 id="result-heading" tabindex="-1">Tu resultado</h2><ul id="result-list"></ul>${item.id==='anime'?'<button type="button" class="back" id="copy">Copiar mi lista</button> <span role="status" id="copied"></span>':''}<details id="delivery"><summary class="button">${item.cta}</summary><form id="lead"><p>${item.id==='anime'?'Madre, padre o tutor: escribe tu propio correo para recibir la lista.':'Recibe el recurso y lleva contigo el resultado que acabas de generar.'}</p><label>Correo electrónico<input name="email" type="email" required maxlength="254" autocomplete="email"></label>${item.id==='anime'?'<label class="check"><input type="checkbox" name="adult" required>Soy mayor de edad y solicito la lista para mi familia.</label>':''}<p class="privacy-note">Usaremos el correo para verificar y entregar tu recurso. <a href="/privacidad">Privacidad</a></p><button class="button" type="submit">${item.id==='anime'?'Solicitar lista por correo':item.cta}</button><p id="form-status" role="status"></p></form></details></section></div></div>${item.id==='setup'?`<aside class="media-slot"><span aria-hidden="true">▷</span><div><h2>${'Video: cómo medir tu setup'}</h2><p>Grabación del equipo pendiente.</p></div></aside>`:''}</section>`;
}

const blog = () => `<section class="shell text-page"><p class="eyebrow">BLOG KOKORO</p><h1>Guías para fans.</h1><div class="article-list">${routes.map(item=>`<article><h2><a href="/blog/${item.id}">${item.article} ↗</a></h2><p>${item.tip}</p></article>`).join('')}</div></section>`;
const article = item => `<article class="shell text-page ${item.id}"><a class="back" href="/blog">← Volver al blog</a><h1>${item.article}</h1><p>${item.tip}</p><p>${item.social}</p><a class="button" href="/${item.id}?utm_source=blog">${item.tool} →</a></article>`;
const requestedArticle = routes.find(item=>item.id===path[1]);
const staticPage = (title, description, extra='') => `<section class="shell text-page"><h1>${title}</h1><p>${description}</p>${extra}<a class="back" href="/">← Volver a Kokoro</a></section>`;
let content = staticPage('Página no encontrada','Encuentra las experiencias disponibles en la portada.');
if (!path.length) content = home();
if (path.length===1 && route) content = campaignIds.includes(route.id) ? campaign(route.id) : landing(route);
if (path[0]==='blog' && path.length===1) content = blog();
if (path[0]==='blog' && requestedArticle) content = article(requestedArticle);
if (path[0]==='privacidad') content = staticPage('Privacidad','Al solicitar un recurso, este navegador guarda los datos del formulario, la aceptación de los términos, tu elección sobre recibir novedades y ofertas por correo y el origen de la visita. Elegir recibir correos es opcional. El sitio no envía esos datos a un servidor ni envía correos automáticamente. El PDF del ranking solo muestra el apodo y los rangos. Puedes borrar los registros desde la configuración de datos de tu navegador.');
if (path[0]==='terminos') content = staticPage('Términos de uso','La tier list, la guía y el checklist están disponibles gratis para uso personal. Si eres menor de edad, pide a tu madre, padre o tutor que complete el formulario con sus propios datos. Las consultas que decidas enviar por WhatsApp se gestionan en esa plataforma. Consulta cómo se guardan los datos en este sitio.', '<p><a href="/privacidad">Leer la política de privacidad →</a></p>');
if(path[0]==='gracias-demo'||path[0]==='recurso') content=thanksPage();
const rankingDone = path.length===1 && path[0]==='gracias-ranking';
if (rankingDone) {
  content = rankingThanks();
  document.title = 'Tu tier list | '+baseTitle;
}
const socialKey = path[0]==='redes' && path.length===2 && Object.hasOwn(socialPosts,path[1]) ? path[1] : null;
if (path[0]==='redes' && path.length===1) content = socialHub();
if(path[0]==='leads') content=leadsPage();
if (path[0]==='gracias') {
  const preview = sessionStorage.getItem('kokoro-demo-mail');
  content = staticPage('Revisa tu correo.','Guardamos tu solicitud. Abre el enlace de verificación para recibir tu recurso.',preview && /^\/api\/verify\?token=[a-f0-9]{64}$/.test(preview)?`<p><a class="button" href="${preview}">Abrir enlace de verificación →</a></p>`:'');
}
if (route) document.title = (campaignCards[route.id]?.[0] ?? route.title)+' | '+baseTitle;
if (path[0]==='redes') document.title = (socialKey ? socialPosts[socialKey].network : 'Redes sociales')+' | '+baseTitle;
root.innerHTML = socialKey ? socialScreen(socialKey) : header+`<main id="main" tabindex="-1">${content}</main>`+footer;
if (socialKey) bindSocial(socialKey);

bindOffer();
bindFeedback();
if (rankingDone) bindRankingThanks();
if(path[0]==='leads') bindExport();
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced && !socialKey) animate(document.querySelector('main'),{opacity:[.65,1],y:[6,0]},{duration:.32});

if (path.length===1 && campaignIds.includes(path[0])) bindCampaign(path[0]);

const tool = document.querySelector('#tool');
if (tool) {
  let answers;
  let lines;
  const result = document.querySelector('#result');
  tool.addEventListener('input',()=>{result.hidden=true; document.querySelector('#delivery').open=false;});
  tool.addEventListener('submit',event=>{
    event.preventDefault();
    answers = Object.fromEntries(new FormData(tool));
    lines = getResult(route.id,answers);
    document.querySelector('#result-list').innerHTML = lines.map(line=>`<li>${escape(line)}</li>`).join('');
    result.hidden=false;
    document.querySelector('#result-heading').focus();
  });
  document.querySelector('#copy')?.addEventListener('click',async()=>{
    const status = document.querySelector('#copied');
    try { await navigator.clipboard.writeText(lines.join('\n')); status.textContent='Lista copiada.'; }
    catch { status.textContent='Selecciona el resultado para copiarlo.'; }
  });
  const lead = document.querySelector('#lead');
  lead.addEventListener('submit',async event=>{
    event.preventDefault();
    const status = document.querySelector('#form-status');
    const button = lead.querySelector('button');
    button.disabled=true;
    status.textContent='Guardando tu solicitud…';
    const {email,adult} = Object.fromEntries(new FormData(lead));
    try {
      const source = new URLSearchParams(location.search).get('utm_source') || 'directo';
      const response = await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:route.id,answers,email,adult:adult==='on',source})});
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'No se pudo guardar la solicitud.');
      sessionStorage.removeItem('kokoro-demo-mail');
      if (payload.preview) sessionStorage.setItem('kokoro-demo-mail',payload.preview);
      location.assign('/gracias');
    } catch(error) { status.textContent=error.message; button.disabled=false; }
  });
}

