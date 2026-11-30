const demoPrices = {
  '4': { regular: 89.90, offer: 74.90, stock: 2 },
  '6': { regular: 49.90, offer: 39.90, stock: 3 },
  '3': { regular: 59.90, offer: 49.90, stock: 2 },
};
const offerKey = 'kokoro-black-friday-demo-end';
const reviewKey = 'kokoro-resource-feedback';
const soles = amount => 'S/ ' + amount.toFixed(2);

export function offerBanner(link) {
  return `<section class="black-friday" aria-label="Oferta Black Friday"><div class="shell black-friday-inner"><div><strong data-offer-title>Precio especial por Black Friday</strong><p>Demostración de 24 horas · Precios y stock referenciales</p></div><time data-offer-clock role="timer" aria-label="Tiempo restante de la oferta">24:00:00</time><a class="button" href="${link}">Ver mangas en oferta</a></div></section>`;
}

export function mangaOffer(id) {
  const { regular, offer, stock } = demoPrices[id];
  return `<p class="manga-price"><s aria-label="Precio regular ${soles(regular)}">${soles(regular)}</s> <strong data-manga-price data-regular="${soles(regular)}">${soles(offer)}</strong> <span data-manga-discount>Ahorras ${soles(regular - offer)}</span></p><p class="manga-stock">Últimas ${stock} unidades · stock de ejemplo</p>`;
}

export function bindOffer() {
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
    document.querySelector('[data-offer-title]').textContent = 'La promoción de ejemplo terminó';
    clock.closest('section').querySelector('a').textContent = 'Ver mangas';
    for (const price of document.querySelectorAll('[data-manga-price]')) {
      price.textContent = price.dataset.regular;
      price.previousElementSibling.hidden = true;
      price.nextElementSibling.hidden = true;
    }
    clearInterval(timer);
  }
  const timer = setInterval(tick, 1000);
  tick();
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
    <h3>Reseñas de ejemplo</h3>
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
