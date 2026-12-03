import { socialPosts } from './social-content.js';
import './social.css';

const icons = {
  home:'M3 10l9-7 9 7v10h-6v-6H9v6H3z', video:'M4 5h16v14H4z M10 9l5 3-5 3z',
  image:'M3 4h18v16H3z M3 17l5-5 4 4 4-6 5 6 M8 8h.01', search:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
  heart:'M12 20 4 12C-1 6 7 2 12 8c5-6 13-2 8 4z', comment:'M21 11a9 9 0 0 1-9 9H4l2-4a9 9 0 1 1 15-5Z',
  share:'M8 12l10-8v5c-7 0-12 4-13 10 4-4 8-5 13-5v5l4-7-4-8', send:'M3 3l18 6-8 12-3-8z M10 13l11-4',
  save:'M6 3h12v18l-6-4-6 4z', menu:'M4 6h16M4 12h16M4 18h16', more:'M5 12h.01m7 0h.01m7 0h.01',
  user:'M5 21v-2a7 7 0 0 1 14 0v2 M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0', bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4z M10 21h4',
  left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',up:'m5 15 7-7 7 7',down:'m5 9 7 7 7-7',
  close:'m6 6 12 12M18 6 6 18',play:'m8 4 12 8-12 8z',pause:'M9 5v14m6-14v14',sound:'M3 9h4l5-4v14l-5-4H3z M16 8c3 2 3 6 0 8m2-11c5 4 5 10 0 14',
  mute:'M3 9h4l5-4v14l-5-4H3z m13 0 5 6m0-6-5 6', captions:'M3 5h18v14H3z M10 9H7v6h3m7-6h-3v6h3',
  fullscreen:'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',
  globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18',
  plus:'M12 4v16M4 12h16', check:'m5 12 4 4 10-10', like:'M8 10l4-7a2 2 0 0 1 2 2v4h5a2 2 0 0 1 2 2l-2 8H8z M3 10h5v10H3z',
  bag:'M4 8h16l1 12H3z M8 8a4 4 0 0 1 8 0', game:'M6 8h12l3 8-3 2-4-3h-4l-4 3-3-2z M8 10v4m-2-2h4m7 0h.01',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 6v6l3 2', camera:'M4 7h4l2-3h4l2 3h4v13H4z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
};

const icon = key => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const glyph = { TikTok:'video', Facebook:'globe', Instagram:'camera' };
const avatar = (text, index=0) => `<span class="social-avatar shade-${index%6}" aria-hidden="true">${text}</span>`;
const button = (action, symbol, label, extra='') => `<button type="button" class="social-icon" data-social="${action}" aria-label="${label}" title="${label}" ${extra}>${icon(symbol)}</button>`;

export function socialHub() {
  return `<section class="shell social-hub"><p class="eyebrow">KOKORO STORE PERÚ</p><h1>Redes sociales<span>.</span></h1><p>Elige desde qué red quieres descubrir Kokoro.</p><div class="social-choices">${Object.entries(socialPosts).map(([key, post])=>`<a class="social-choice choice-${post.layout}" href="/redes/${key}"><span>${icon(glyph[post.network])} ${post.network}${key==='miguel'?' · Reel':key==='alex'?' · Carrusel':''}</span><strong>${post.name}</strong><span>${post.title}</span><span class="choice-arrow" aria-hidden="true">↗</span></a>`).join('')}</div></section>`;
}

const stories = ['tinta.lunar','pixel.norte','tomosolar','vitrina.zen','manga.orbita','caja.neon'];
const nav = {
  insta: [['home','Inicio'],['video','Reels'],['send','Mensajes'],['search','Búsqueda'],['heart','Notificaciones'],['user','Perfil'],['menu','Menú']],
  facebook: [['home','Inicio'],['video','Reels'],['bag','Marketplace'],['user','Grupos'],['game','Juegos']],
  tiktok: [['home','Para ti'],['globe','Explorar'],['user','Siguiendo'],['user','Amigos'],['video','Minidramas'],['video','LIVE'],['send','Mensajes'],['bell','Actividad'],['plus','Cargar'],['user','Perfil'],['more','Más']],
};
const navItems = (items, labels=false) => items.map(([symbol, label], index)=>`<button type="button" class="social-nav-item ${index===0?'is-current':''}" data-social="nav" data-label="${label}" aria-label="${label}">${icon(symbol)}${labels?`<span>${label}</span>`:''}${label==='Actividad'?'<i class="social-badge">3</i>':''}</button>`).join('');
const search = label => `<form class="social-search" data-search>${icon('search')}<input type="search" aria-label="${label}" placeholder="${label}"></form>`;
const storyRow = facebook => `<div class="social-stories ${facebook?'story-tiles':''}" aria-label="Historias">${facebook?`<button data-social="nav" data-label="Crear historia">${avatar('+')}<span>Crear historia</span></button>`:''}${stories.map((name,i)=>`<button data-social="story" data-index="${i}">${avatar(name.slice(0,2).toUpperCase(),i)}<span>${name}</span></button>`).join('')}</div>`;
const person = (name, index, switchable=false) => `<div class="social-person">${avatar(name.slice(0,2).toUpperCase(),index)}<span><b>${name}</b><small>${switchable?'Tu perfil':'Sugerencia para ti'}</small></span><button type="button" data-social="${switchable?'nav':'follow-person'}" data-label="Perfil" data-index="${index}" aria-pressed="false">${switchable?'Ver perfil':'Seguir'}</button></div>`;
const rightInsta = () => `<aside class="social-right">${person('estante.crepusculo',0,true)}<h2>Sugerencias para ti</h2>${['manga.bruma','vitrina.papel','lomo.neon','coleccion.iris'].map((name,i)=>person(name,i+1)).join('')}<div class="social-foot"><button data-social="nav" data-label="Información">Información</button> · <button data-social="nav" data-label="Ayuda">Ayuda</button> · <a href="/privacidad">Privacidad</a></div></aside>`;
const identity = post => `<div class="social-identity">${avatar('K')}<div><strong>${post.account}</strong><span class="social-verified" aria-label="Cuenta verificada">${icon('check')}</span><small>${post.layout==='facebook'?'<span>1 h ·</span>'+icon('globe'):' · 1 h'}</small></div><div class="social-head-controls">${button('menu','more','Opciones de la publicación')}${post.layout==='facebook'?button('dismiss','close','Ocultar publicación'):''}</div></div>`;
const follow = () => '<button type="button" class="social-follow" data-social="follow" aria-pressed="false">Seguir</button>';
const media = (post, ratio) => `<div class="social-media ${ratio}" data-media>${icon(post.slides?'image':'video')}${post.slides?'':'<video playsinline preload="none" hidden></video>'}${post.slides?'<button data-social="previous" class="social-slide-nav previous" aria-label="Lámina anterior">'+icon('left')+'</button><button data-social="next" class="social-slide-nav next" aria-label="Siguiente lámina">'+icon('right')+'</button>':''}${post.slides&&post.whatsapp?`<a class="social-slide-contact" data-slide-contact href="${post.whatsapp}" hidden>ESCRÍBENOS POR WHATSAPP ${icon('send')}</a>`:''}</div>`;
const player = () => `<div class="social-player"><input type="range" min="0" max="100" step=".1" value="0" data-progress aria-label="Progreso del video"><div class="social-player-row">${button('play','play','Reproducir')}<span data-time></span><span class="social-spacer"></span><label class="social-auto"><input type="checkbox" data-auto> Pasar automáticamente</label><button type="button" data-social="speed" aria-label="Velocidad de reproducción">1.0x</button>${button('captions','captions','Subtítulos','aria-pressed="false"')}${button('mute','sound','Silenciar','aria-pressed="false"')}${button('fullscreen','fullscreen','Pantalla completa','hidden')}${button('menu','more','Más opciones')}</div></div>`;
const action = (key, symbol, name, count='') => `<button type="button" class="social-action" data-social="${key}" aria-label="${name}" ${['like','save','react'].includes(key)?'aria-pressed="false"':''}>${icon(symbol)}${count===false?'':`<span data-count="${key}">${count}</span>`}</button>`;
const actions = (post, style='') => {
  const fb = post.layout==='facebook';
  const [likes, comments, saves, shares] = post.counts;
  return `<div class="social-actions ${style}">${action(fb?'react':'like',fb?'like':'heart',fb?'Reaccionar':'Me gusta',likes)}${action('comments','comment','Comentarios',comments)}${!fb&&style==='inline'?action('share','share','Compartir',shares)+action('send','send','Enviar',false):''}${action('save','save','Guardar',saves)}${fb||style!=='inline'?action('share','share','Compartir',shares):''}${fb?'<span class="reaction-preview" aria-label="Reacciones">👍 ❤️ 😮</span>':''}</div>`;
};
const call = post => post.whatsapp
  ? `<p>${post.cta}</p><a class="social-cta" href="${post.whatsapp}">ESCRÍBENOS POR WHATSAPP ${icon('send')}</a>`
  : `<a class="social-cta" href="${post.destination}">${post.cta} <span aria-hidden="true">↗</span></a>`;
const caption = post => `<div class="social-caption"><h1>${post.title}</h1><p class="social-tags">${post.tags}</p>${call(post)}</div>`;

function instagram(post) {
  const reel=post.layout==='reel';
  return `<nav class="social-rail insta-rail" aria-label="Instagram"><div class="social-brand">${icon('camera')}<span>Instagram</span></div><div>${navItems(nav.insta)}</div></nav><div class="insta-columns"><main id="main" class="insta-main">${storyRow(false)}<article class="social-post ${reel?'reel-post':''}">${identity(post)}<div class="reel-stage">${media(post,reel?'vertical':'square')}${reel?actions(post,'vertical-actions'):''}</div>${reel?player():`<div class="social-dots" aria-label="Láminas">${post.slides.map(([title],i)=>`<button type="button" data-social="slide" data-index="${i}" aria-label="${i+1}: ${title}"></button>`).join('')}</div>${actions(post,'inline')}<p class="social-slide-caption" data-slide-caption></p>`} ${reel?`<details class="social-more"><summary>Descripción · más</summary><p>${post.tags}</p></details><div class="social-caption"><h1>${post.title}</h1>${call(post)}</div>`:caption(post)}</article></main>${rightInsta()}</div>`;
}

function facebook(post) {
  return `<header class="fb-header"><div class="social-brand">${icon('globe')}<span>Facebook</span></div>${search('Buscar en Facebook')}<nav aria-label="Principal">${navItems(nav.facebook)}</nav><nav aria-label="Cuenta">${navItems([['menu','Menú'],['send','Mensajes'],['bell','Notificaciones'],['user','Perfil']])}</nav></header><div class="fb-columns"><aside class="fb-left"><nav aria-label="Accesos de Facebook">${navItems([['user','Amigos'],['clock','Recuerdos'],['save','Guardado'],['user','Grupos'],['video','Reels'],['bag','Marketplace'],['down','Ver más']],true)}</nav><h2>Tus accesos directos</h2><nav aria-label="Tus accesos directos">${navItems([['globe','Club de lectura gráfica'],['bag','Colecciones del Norte']],true)}</nav></aside><main id="main" class="fb-main">${storyRow(true)}<article class="social-post fb-post">${identity(post)}${caption(post)}${media(post,'square')}${player()}${actions(post,'inline')}</article><button type="button" class="social-cta social-restore" data-social="restore" hidden>Volver a ver la publicación</button></main><aside class="fb-right"><h2>Cumpleaños</h2><p><span aria-hidden="true">🎁</span> Hoy cumple años <strong>Bruma Lunar</strong>.</p></aside></div>`;
}

function tiktok(post) {
  return `<aside class="social-rail tt-rail"><div class="social-brand">${icon('video')}<span>TikTok</span></div>${search('Buscar en TikTok')}<nav aria-label="TikTok">${navItems(nav.tiktok,true)}</nav></aside><main id="main" class="tt-main"><article class="social-post tt-post">${media(post,'vertical')}<div class="tt-copy"><div class="tt-user">${avatar('K')}<strong>${post.account}</strong>${follow()}</div>${caption(post)}</div><div class="tt-actions">${button('restart','up','Volver al inicio del video')}${button('advance','down','Ver otras publicaciones')}${actions(post,'vertical-actions')}</div>${player()}</article></main>`;
}

export function socialScreen(key) {
  const post = socialPosts[key];
  return `<div class="social-screen network-${post.layout}"><a href="/redes" class="social-back" aria-label="Volver a redes" title="Volver a redes">${icon('left')}</a>${post.layout==='tiktok'?tiktok(post):post.layout==='facebook'?facebook(post):instagram(post)}<p class="social-status" role="status"></p><dialog class="social-dialog" aria-labelledby="social-dialog-title"><div class="social-dialog-content"></div></dialog></div>`;
}
const formatTime = seconds => [Math.floor(seconds/60),Math.floor(seconds%60)].map(n=>String(n).padStart(2,'0')).join(':');

export function bindSocial(key) {
  const post = socialPosts[key];
  const screen = document.querySelector('.social-screen');
  const dialog = screen.querySelector('dialog');
  const dialogBody = dialog.querySelector('div');
  const status = screen.querySelector('.social-status');
  const storageKey = 'kokoro-social-' + key;
  const state = {like:false,save:false,follow:false,reaction:'',shared:0,comments:[],following:[],slide:0,dm:[]};
  try { Object.assign(state,JSON.parse(localStorage.getItem(storageKey)) || {}); } catch {}
  const persist = () => { try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {} };
  const find = name => screen.querySelector('[data-social="'+name+'"]');
  const setPressed = (el, value) => el?.setAttribute('aria-pressed', String(Boolean(value)));
  let statusTimer;
  const message = text => {
    status.textContent=text;
    clearTimeout(statusTimer);
    statusTimer=setTimeout(()=>{status.textContent='';},3200);
  };
  const updateActions = () => {
    for (const label of ['like','save','follow']) setPressed(find(label),state[label]);
    if (find('follow')) find('follow').textContent=state.follow?'Siguiendo':'Seguir';
    const react=find('react');
    setPressed(react,state.reaction);
    if (react) react.title=state.reaction || 'Reaccionar';
    for (const [name,count] of Object.entries({like:post.counts[0]+Number(state.like),react:post.counts[0]+Number(Boolean(state.reaction)),comments:post.counts[1]+state.comments.length,save:post.counts[2]+Number(state.save),share:post.counts[3]+state.shared})) {
      const element=screen.querySelector('[data-count="'+name+'"]');
      if (element) element.textContent=count;
    }
    screen.querySelectorAll('[data-social="follow-person"]').forEach(el=>{
      const on=state.following.includes(el.dataset.index);
      el.textContent=on?'Siguiendo':'Seguir';
      setPressed(el,on);
    });
  };

  const mediaBox=screen.querySelector('[data-media]');
  const video=mediaBox.querySelector('video');
  const progress=screen.querySelector('[data-progress]');
  const time=screen.querySelector('[data-time]');
  const rates=[.75,1,1.25,1.5,2];
  const mediaFiles=import.meta.glob('./redes-media/*',{eager:true,query:'?url',import:'default'});
  const asset=url=>mediaFiles['.'+url];
  const source=video && asset(post.media);
  let playing=false, elapsed=0, speed=1, volume=1, muted=false, captions=false, mounted=false, touchStart;
  const duration=()=>mounted&&Number.isFinite(video.duration)?video.duration:post.duration;
  const renderPlayer=()=>{
    if (!progress) return;
    progress.value=elapsed/duration()*100;
    progress.style.setProperty('--progress',progress.value+'%');
    time.textContent=formatTime(elapsed)+' / '+formatTime(duration());
    find('play').innerHTML=icon(playing?'pause':'play');
    find('play').setAttribute('aria-label',playing?'Pausar':'Reproducir');
    find('speed').textContent=(Number.isInteger(speed)?speed.toFixed(1):speed)+'x';
    find('mute').innerHTML=icon(muted?'mute':'sound');
    find('mute').setAttribute('aria-label',muted?'Activar sonido':'Silenciar');
    setPressed(find('mute'),muted);
    setPressed(find('captions'),captions);
  };
  const play=value=>{
    if (elapsed>=duration() && value) seek(0);
    playing=value;
    if (source) {
      if (value) video.play().catch(error=>{
        if(error.name==='AbortError')return;
        playing=false;renderPlayer();message('No se pudo reproducir el video.');
      });
      else video.pause();
    }
    renderPlayer();
  };
  const seek=value=>{
    elapsed=Math.min(duration(),Math.max(0,value));
    if(mounted) video.currentTime=elapsed;
    renderPlayer();
  };
  if (source) {
    mediaBox.classList.add('has-video');
    const finish=()=>{if(screen.querySelector('[data-auto]').checked) message('Has llegado al final de las publicaciones.');};
    video.setAttribute('aria-label',post.title);
    video.addEventListener('loadedmetadata',()=>{
      mounted=true;
      video.hidden=false;
      find('fullscreen').hidden=!(video.requestFullscreen||video.webkitEnterFullscreen);
      renderPlayer();
    });
    video.addEventListener('timeupdate',()=>{elapsed=video.currentTime;renderPlayer();});
    video.addEventListener('play',()=>{playing=true;renderPlayer();});
    video.addEventListener('pause',()=>{playing=false;renderPlayer();});
    video.addEventListener('ended',()=>{elapsed=duration();playing=false;renderPlayer();finish();});
    video.addEventListener('error',()=>{mounted=false;playing=false;video.hidden=true;find('fullscreen').hidden=true;renderPlayer();});
    video.preload='metadata';
    video.src=source;
  }
  if (progress) {
    if (!source) {
      let last=performance.now();
      setInterval(()=>{
        const now=performance.now();
        if (playing) {
          elapsed=Math.min(duration(),elapsed+(now-last)*speed/1000);
          if(elapsed>=duration()){play(false);if(screen.querySelector('[data-auto]').checked) message('Has llegado al final de las publicaciones.');}
          else renderPlayer();
        }
        last=now;
      },150);
    }
    progress.addEventListener('input',()=>seek(Number(progress.value)*duration()/100));
    renderPlayer();
  }

  const warmedSlides = new Set();
  const slideContact = mediaBox.querySelector('[data-slide-contact]');
  function updateSlideContact(img) {
    if (!slideContact) return;
    const last = asset(post.slides.at(-1)[1]);
    slideContact.hidden = !(state.slide===post.slides.length-1 && img.complete && img.naturalWidth && img.currentSrc.endsWith(last));
  }
  const showSlide = index => {
    if (!post.slides) return;
    state.slide=Math.max(0,Math.min(post.slides.length-1,index));
    const [title, url]=post.slides[state.slide];
    let img=mediaBox.querySelector('img');
    if (!img) {
      img=document.createElement('img');
      img.decoding='async';
      img.addEventListener('load',()=>updateSlideContact(img));
      img.addEventListener('error',()=>{img.hidden=true;updateSlideContact(img);});
      mediaBox.prepend(img);
    }
    img.hidden=!asset(url);
    if (!img.hidden) {img.alt=title;img.src=asset(url);}
    updateSlideContact(img);
    if (!navigator.connection?.saveData) {
      const neighbour=post.slides[state.slide+1]??post.slides[state.slide-1];
      const next=neighbour&&asset(neighbour[1]);
      if (next&&!warmedSlides.has(next)) {
        warmedSlides.add(next);
        const preload=new Image();
        preload.fetchPriority='low';
        preload.src=next;
      }
    }
    screen.querySelector('[data-slide-caption]').textContent=(state.slide+1) + ' / '+post.slides.length+' · '+title;
    screen.querySelectorAll('[data-social="slide"]').forEach((dot,i)=>dot.setAttribute('aria-current',i===state.slide?'true':'false'));
    find('previous').disabled=state.slide===0;
    find('next').disabled=state.slide===post.slides.length-1;
    persist();
  };
  if(post.slides) {
    showSlide(state.slide);
    mediaBox.addEventListener('pointerdown',event=>{if(event.pointerType==='touch')touchStart=[event.clientX,event.clientY];});
    mediaBox.addEventListener('pointercancel',()=>{touchStart=null;});
    mediaBox.addEventListener('pointerup',event=>{
      if(!touchStart)return;
      const dx=event.clientX-touchStart[0],dy=event.clientY-touchStart[1];
      touchStart=null;
      if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)) showSlide(state.slide+Math.sign(-dx));
    });
    mediaBox.addEventListener('keydown',event=>{
      if(!['ArrowRight','ArrowLeft'].includes(event.key))return;
      event.preventDefault();
      showSlide(state.slide+(event.key==='ArrowRight'?1:-1));
    });
    mediaBox.tabIndex=0;
    mediaBox.setAttribute('aria-label','Carrusel de recomendaciones');
  }

  const panel = (title,body) => {
    dialogBody.innerHTML=`<div class="social-dialog-head"><h2 id="social-dialog-title"></h2>${button('close-panel','close','Cerrar panel')}</div>${body}`;
    dialogBody.querySelector('h2').textContent=title;
    if (!dialog.open) dialog.showModal();
    else dialogBody.querySelector('button').focus();
  };
  const addText = (container, text, className='') => {
    const el=document.createElement('p');
    el.className=className;
    el.textContent=text;
    container.append(el);
  };
  const commentForm = (label, action) => `<form data-compose="${action}"><label>${label}<input name="text" required maxlength="300" autocomplete="off"></label><button class="social-cta" type="submit">${action==='dm'?'Enviar':'Publicar'}</button></form>`;
  const comments=()=>{
    panel('Comentarios','<div class="social-thread"></div>'+commentForm('Escribe un comentario','comment'));
    const list=dialogBody.querySelector('.social-thread');
    for(const [name,text] of [...post.comments,...state.comments.map(value=>['Tú',value])]) {
      const item=document.createElement('div');
      const heading=document.createElement('strong');
      heading.textContent=name;
      item.append(heading);
      addText(item,text);
      list.append(item);
    }
  };
  const messages=()=>{
    panel(post.account,'<div class="social-thread social-messages"></div>'+commentForm('Mensaje','dm'));
    const list=dialogBody.querySelector('.social-thread');
    addText(list,post.message,'outgoing');
    addText(list,post.reply,'incoming');
    state.dm.forEach(text=>addText(list,text,'outgoing'));
  };
  const share=()=>{
    panel('Compartir publicación','<label>Enlace<input data-share-link readonly></label><button class="social-cta" data-social="copy-link">Copiar enlace</button>');
    dialogBody.querySelector('[data-share-link]').value=location.href;
  };
  screen.addEventListener('click',async event=>{
    const control=event.target.closest('[data-social]');
    if(!control)return;
    const {social:op,label,index}=control.dataset;
    switch(op) {
      case 'like':
      case 'save':
      case 'follow':
        state[op]=!state[op];
        control.classList.remove('social-pop');
        if(state[op])requestAnimationFrame(()=>control.classList.add('social-pop'));
        break;
      case 'comments': comments(); return;
      case 'dm': messages(); return;
      case 'send': if(post.message)messages();else share();return;
      case 'share': share(); return;
      case 'copy-link': {
        const input=dialogBody.querySelector('input');
        try {await navigator.clipboard.writeText(input.value);state.shared++;control.textContent='Enlace copiado';}
        catch {input.focus();input.select();control.textContent='Copia el enlace seleccionado';}
        break;
      }
      case 'close-panel': dialog.close();return;
      case 'react':
        panel('Elige una reacción','<div class="social-reactions">'+['👍 Me gusta','❤️ Me encanta','😂 Me divierte','😮 Me asombra','😢 Me entristece','😠 Me enoja','Quitar reacción'].map(value=>`<button data-social="reaction" data-label="${value}">${value}</button>`).join('')+'</div>');
        return;
      case 'reaction': state.reaction=label==='Quitar reacción'?'':label;dialog.close();message(state.reaction||'Reacción eliminada');break;
      case 'previous': showSlide(state.slide-1);return;
      case 'next': showSlide(state.slide+1);return;
      case 'slide': showSlide(Number(index));return;
      case 'play': play(!playing);return;
      case 'fullscreen':
        try {
          if(document.fullscreenElement) await document.exitFullscreen();
          else if(video.webkitEnterFullscreen) video.webkitEnterFullscreen();
          else await video.requestFullscreen();
        } catch {message('No se pudo abrir el video a pantalla completa.');}
        return;
      case 'restart': seek(0);return;
      case 'advance': seek(0);play(false);message('Has llegado al final de las publicaciones.');return;
      case 'speed': speed=rates[(rates.indexOf(speed)+1)%rates.length];if(video)video.playbackRate=speed;renderPlayer();return;
      case 'mute':
        muted=!muted;
        if(!muted&&volume===0)volume=1;
        if(video){video.muted=muted;video.volume=volume;}
        renderPlayer();return;
      case 'captions': captions=!captions;if(video)for(const track of video.textTracks)track.mode=captions?'showing':'disabled';message(captions?'Subtítulos activados':'Subtítulos desactivados');renderPlayer();return;
      case 'menu':
        panel('Opciones de la publicación',`<div class="social-reactions"><button data-social="share">Compartir enlace</button><button data-social="save">${state.save?'Quitar de guardados':'Guardar publicación'}</button><button data-social="follow">${state.follow?'Dejar de seguir':'Seguir a Kokoro'}</button></div>${video?`<label>Volumen<input data-volume type="range" min="0" max="100" value="${muted?0:Math.round(volume*100)}"></label>`:''}`);
        return;
      case 'follow-person':
        state.following=state.following.includes(index)?state.following.filter(value=>value!==index):[...state.following,index];
        break;
      case 'dismiss': screen.querySelector('.fb-post').hidden=true;find('restore').hidden=false;find('restore').focus();play(false);return;
      case 'restore': screen.querySelector('.fb-post').hidden=false;control.hidden=true;screen.querySelector('.social-head-controls button')?.focus();return;
      case 'story': panel(stories[Number(index)],'<div class="social-story-view">'+icon('image')+'</div>');return;
      case 'nav':
        if(label==='Inicio'||label==='Para ti'){screen.querySelector('main').scrollIntoView();return;}
        if(label==='Mensajes'&&post.message){messages();return;}
        if(label==='Búsqueda'){panel('Búsqueda',search('Buscar publicaciones'));return;}
        panel(label||'Publicaciones','<p>Explora la publicación de Kokoro Store.</p><button data-social="close-panel" class="social-cta">Ver publicación</button>');return;
      default: return;
    }
    persist();
    updateActions();
    if(op==='save'||op==='follow') {
      if(dialog.open)dialog.close();
      message(op==='save'?(state.save?'Publicación guardada':'Publicación eliminada de guardados'):(state.follow?'Ahora sigues a Kokoro':'Dejaste de seguir a Kokoro'));
    }
  });
  dialog.addEventListener('input',event=>{
    if (!event.target.matches('[data-volume]')) return;
    volume=Number(event.target.value)/100;
    muted=volume===0;
    video.volume=volume;
    video.muted=muted;
    renderPlayer();
  });
  screen.addEventListener('submit',event=>{
    if(event.target.matches('[data-search]')){
      event.preventDefault();
      panel('Resultados','<p></p><button class="social-cta" data-social="close-panel">Ir a la publicación</button>');
      dialogBody.querySelector('p').textContent=post.title;
      return;
    }
    const form=event.target.closest('[data-compose]');
    if(!form)return;
    event.preventDefault();
    const value=new FormData(form).get('text').trim();
    if(!value)return;
    if(form.dataset.compose==='dm'){state.dm.push(value);messages();}
    else {state.comments.push(value);comments();updateActions();}
    persist();
    dialogBody.querySelector('input').focus();
  });
  updateActions();
}
