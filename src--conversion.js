import { animate } from 'motion';

const mangaPrices = {
  '4': { regular: 89.90, offer: 74.90, stock: 2 },
  '6': { regular: 49.90, offer: 39.90, stock: 3 },
  '3': { regular: 59.90, offer: 49.90, stock: 1 },
};
const mangaOfferEnd = Date.parse('2026-12-05T00:00:00-05:00');
const mangaOfferUntil = '4 de diciembre, 11:59 p. m. (Perú)';
const offerKey = 'kokoro-black-friday-demo-end';
const reviewKey = 'kokoro-resource-feedback';
const soles = amount => 'S/ ' + amount.toFixed(2);

export function offerBanner(link, { mangaClock = false } = {}) {
  if (mangaClock) return giftBanner(link);
  return `<section class="black-friday" aria-label="Oferta Black Friday"><div class="shell black-friday-inner"><div><strong data-offer-title>Precio especial por Black Friday</strong><p>Precios y disponibilidad sujetos a confirmación</p></div><time data-offer-clock role="timer" aria-label="Tiempo restante de la oferta">24:00:00</time><a class="button" href="${link}">Ver mangas en oferta</a></div></section>`;
}

export function mangaOffer(id) {
  const { regular, offer, stock } = mangaPrices[id];
  const expired = Date.now() >= mangaOfferEnd;
  return `<p class="manga-price" data-manga-offer ${expired ? 'hidden' : ''}><s aria-label="Precio regular ${soles(regular)}">${soles(regular)}</s> <strong aria-label="Precio con descuento ${soles(offer)}">${soles(offer)}</strong> <span>Ahorras ${soles(regular - offer)}</span></p>
    <p class="manga-price" data-manga-regular ${expired ? '' : 'hidden'}><strong>${soles(regular)}</strong></p>
    <p class="manga-offer-end" data-manga-offer ${expired ? 'hidden' : ''}>Oferta hasta el <time datetime="2026-12-04T23:59:59-05:00">${mangaOfferUntil}</time></p>
    <p class="manga-stock">Stock referencial: queda${stock === 1 ? '' : 'n'} ${stock} ${stock === 1 ? 'unidad' : 'unidades'}. Confirma por WhatsApp.</p>`;
}

export function bindOffer() {
  const gift = document.querySelector('[data-gift-clock]');
  if (gift) {
    bindMangaOffers();
    bindGiftClock(gift);
    return;
  }
  const clock = document.querySelector('[data-offer-clock]');
  if (!clock) return;
  let deadline = Date.now() + 24 * 60 * 60 * 1000;
  try {
    const previous = Number(localStorage.getItem(offerKey));
    if (previous > 0) deadline = previous;
    else localStorage.setItem(offerKey, String(deadline));
  } catch {}
  function tick() {
    const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    clock.textContent = [Math.floor(remaining / 3600), Math.floor(remaining / 60) % 60, remaining % 60]
      .map(value => String(value).padStart(2, '0')).join(':');
    if (remaining) return;
    document.querySelector('[data-offer-title]').textContent = 'La promoción terminó';
    clock.closest('section').querySelector('a').textContent = 'Ver mangas';
    clearInterval(timer);
  }
  const timer = setInterval(tick, 1000);
  tick();
}

function bindMangaOffers() {
  let expiry;
  function refresh() {
    clearTimeout(expiry);
    const msRemaining = mangaOfferEnd - Date.now();
    if (msRemaining > 0) {
      expiry = setTimeout(refresh, Math.min(msRemaining, 2_147_483_647));
      return;
    }
    for (const element of document.querySelectorAll('[data-manga-offer]')) element.hidden = true;
    for (const element of document.querySelectorAll('[data-manga-regular]')) element.hidden = false;
    for (const link of document.querySelectorAll('[data-manga-inquiry]')) {
      link.textContent = 'Consultar por WhatsApp ↗';
    }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  addEventListener('pageshow', refresh);
  refresh();
}

const giftCycle = 24 * 60 * 60;
function giftBanner(link) {
  return `<section class="gift-banner" aria-label="Cuenta regresiva de la guía de regalos">
    <div class="gift-clock-fx" aria-hidden="true">
      <div class="gift-clock-speed"></div><div class="gift-clock-wave"></div>
      <span class="gift-clock-sound">ドドド</span><span class="gift-clock-sound">ゴゴゴ</span><span class="gift-clock-sound">キラッ</span>
      ${Array.from({length:6},(_,i)=>`<i class="gift-clock-petal" style="--i:${i}"></i>`).join('')}
      <span class="gift-clock-spark">✦</span><span class="gift-clock-spark">✧</span><span class="gift-clock-spark">✦</span>
    </div>
    <div class="shell gift-banner-inner">
      <div class="gift-banner-copy">
        <strong>Tu próximo regalo <span>empieza aquí</span></strong>
        <p>Precios y disponibilidad sujetos a confirmación</p>
      </div>
      <div class="gift-clock" data-gift-clock role="timer" aria-live="off" aria-label="Cronómetro: 24 horas, 0 minutos">
        <div class="gift-clock-face" aria-hidden="true">
          <span class="gift-clock-status">¡Quedan horas!</span>
          <div class="gift-clock-digits">
            ${['24','00','00'].map((value,i)=>`${i?'<b>:</b>':''}<span class="gift-clock-cell"><span class="gift-clock-roll">${value}</span></span>`).join('')}
          </div>
        </div>
      </div>
      <a class="button gift-banner-cta" href="${link}">Ver mangas <span aria-hidden="true">↘</span></a>
      <div class="gift-clock-meter" aria-hidden="true"><div class="gift-clock-energy"></div></div>
    </div>
  </section>`;
}

function bindGiftClock(clock) {
  const banner = clock.closest('.gift-banner');
  const digits = [...clock.querySelectorAll('.gift-clock-roll')];
  const status = clock.querySelector('.gift-clock-status');
  const energy = banner.querySelector('.gift-clock-energy');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new Map();
  let deadline, timeout, previous, accessibleMinute;

  function motion(element, keyframes, duration) {
    running.get(element)?.stop();
    const animation = animate(element, keyframes, {duration, ease:'easeOut'});
    running.set(element, animation);
  }

  function tick() {
    const now = Date.now();
    const expired = now >= deadline;
    if (expired) deadline = now + giftCycle * 1000;
    const remaining = Math.min(giftCycle, Math.ceil((deadline - now) / 1000));
    const progress = 1 - remaining / giftCycle;
    const urgency = Math.min(1, Math.max(0, (60-remaining)/59));
    const playful = !reduced.matches && !document.hidden;
    banner.style.setProperty('--timer-hue', String(142 * (1-progress)**1.85));
    banner.style.setProperty('--timer-intensity', progress);
    banner.style.setProperty('--timer-urgency', urgency);
    banner.style.setProperty('--energy', remaining / giftCycle);
    status.textContent = remaining > 3600 ? '¡Quedan horas!' : remaining > 300 ? '¡Se acaba el tiempo!' : '¡Últimos minutos!';
    if (remaining !== previous) {
      const time = [Math.floor(remaining/3600), Math.floor(remaining/60)%60, remaining%60];
      for (const [index, digit] of digits.entries()) {
        const next = String(time[index]).padStart(2, '0');
        if (digit.textContent === next) continue;
        digit.textContent = next;
        if (playful) {
          const scale = index === 2 ? 1.04 + progress*.09 : 1;
          motion(digit, {transform:[`translateY(48%) rotateX(-55deg) scale(${scale})`,`translateY(0) rotateX(0) scale(${scale})`,'translateY(0) rotateX(0) scale(1)'],opacity:[.4,1,1]}, .24);
        }
      }
      const minute = Math.ceil(remaining/60);
      if (minute !== accessibleMinute) {
        accessibleMinute = minute;
        clock.setAttribute('aria-label', `Cronómetro: ${Math.floor(minute/60)} horas, ${minute%60} minutos`);
      }
      if (playful && previous !== undefined && !expired) {
        motion(energy,{opacity:[.72-progress*.22,1]},.22);
        if (urgency > 0) {
          const shake = (.4 + 3*urgency).toFixed(2);
          motion(clock,{transform:[`translateX(${shake}px)`,`translateX(-${shake}px)`,'translateX(0)']},.22);
        }
      }
      if (playful && expired) motion(clock,{transform:['scale(.97)','scale(1.045)','scale(1)'],opacity:[.75,1,1]},.52);
      previous = remaining;
    }
    if (!document.hidden) timeout = setTimeout(tick, (deadline-now) % 1000 || 1000);
  }

  function pause() {
    clearTimeout(timeout);
    for (const animation of running.values()) animation.stop();
    running.clear();
  }

  function start() {
    pause();
    deadline = Date.now() + giftCycle * 1000;
    previous = undefined;
    tick();
  }

  document.addEventListener('visibilitychange', () => {
    banner.classList.toggle('gift-clock-paused', document.hidden);
    if (document.hidden) pause();
    else tick();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) { pause(); tick(); }
  });
  addEventListener('pageshow', event => { if (event.persisted) start(); });
  start();
}

const examples = [
  [5, 'La guía me ayudó a elegir un manga para regalar sin conocer la serie.'],
  [5, 'Me gustó que indicara por qué tomo empezar. Me ahorró varias búsquedas.'],
  [5, 'Las opciones por género me ayudaron a elegir más rápido.'],
  [4, 'Pude descargar la guía enseguida. Me serviría ver más títulos de comedia.'],
  [5, 'El recordatorio de consultar la edición me pareció muy útil.'],
  [5, 'La lista me ayudó a ordenar mis ideas y ajustar el regalo al presupuesto.'],
  [4, 'La guía es fácil de leer. Me gustaría una versión con más rangos de precio.'],
];
const stars = rating => '★'.repeat(rating) + '☆'.repeat(5 - rating);

export function feedbackPanel() {
  return `<section class="shell feedback-panel" aria-labelledby="feedback-title">
    <h2 id="feedback-title">¿Cómo fue tu experiencia?</h2>
    <form class="feedback-form">
      <fieldset><legend>Califica tu experiencia</legend><div class="rating-options">${[1, 2, 3, 4, 5].map(value => `<label><input type="radio" name="rating" value="${value}" required><span aria-label="${value} de 5 estrellas">${value} ★</span></label>`).join('')}</div></fieldset>
      <label for="feedback-comment">Tu comentario</label>
      <textarea id="feedback-comment" name="comment" rows="3" maxlength="400" required placeholder="Cuéntanos qué te sirvió o qué mejorarías"></textarea>
      <button class="button" type="submit">Guardar comentario</button>
      <p class="feedback-hint">Tu opinión se guarda en este navegador.</p>
      <p role="status"></p>
    </form>
    <ul class="feedback-list" data-user-feedback aria-label="Tus comentarios" hidden></ul>
    <h3>Opiniones sobre la guía</h3>
    <ul class="feedback-list">${examples.map(([rating, comment]) => `<li><span class="review-stars" aria-label="${rating} de 5 estrellas" role="img">${stars(rating)}</span><p>${comment}</p></li>`).join('')}</ul>
  </section>`;
}

export function bindFeedback() {
  const form = document.querySelector('.feedback-form');
  if (!form) return;
  const list = document.querySelector('[data-user-feedback]');
  const status = form.querySelector('[role="status"]');
  function read() {
    try {
      const entries = JSON.parse(localStorage.getItem(reviewKey) || '[]');
      return Array.isArray(entries) ? entries.filter(entry => Number.isInteger(entry?.rating) && entry.rating >= 1 && entry.rating <= 5 && typeof entry.comment === 'string') : [];
    } catch { return []; }
  }
  function render(entries) {
    list.replaceChildren(...entries.map(({rating, comment}) => {
      const item = document.createElement('li');
      const score = document.createElement('span');
      score.className = 'review-stars';
      score.setAttribute('role', 'img');
      score.setAttribute('aria-label', rating + ' de 5 estrellas');
      score.textContent = stars(rating);
      const message = document.createElement('p');
      message.textContent = comment;
      item.append(score, message);
      return item;
    }));
    list.hidden = entries.length === 0;
  }
  render(read());
  form.addEventListener('submit', event => {
    event.preventDefault();
    const comment = form.elements.comment.value.trim();
    if (!comment) {
      status.textContent = 'Escribe un comentario para continuar.';
      form.elements.comment.focus();
      return;
    }
    const entries = [{ rating: Number(form.elements.rating.value), comment }, ...read()];
    try {
      localStorage.setItem(reviewKey, JSON.stringify(entries));
    } catch {
      status.textContent = 'No se pudo guardar tu comentario en este navegador.';
      return;
    }
    render(entries);
    form.reset();
    status.textContent = 'Tu comentario se guardó.';
  });
}
