import { provinceWhatsApp } from './instagram.js';

const account = 'kokorostore.peru';

export const socialPosts = {
  leonardo: {
    name: 'Leonardo', network: 'TikTok', layout: 'tiktok', account,
    title: 'Tier list de protagonistas del anime',
    cta: '¿No estás de acuerdo? ¡Haz clic en el link y arma tu propia tier list!',
    destination: '/anime?origen=tiktok-leonardo', media: '/redes-media/tier-list.mp4',
    tags: '#TierList #Anime #KokoroStore', duration: 28, counts: [846, 24, 61, 39],
    comments: [['rango.solar', 'Mi rango S empieza con Luffy.'], ['tomo.niebla', 'Ese último puesto sí lo cambiaría.']],
  },
  joaquin: {
    name: 'Joaquín', network: 'Facebook', layout: 'facebook', account: 'Kokoro Store Perú',
    title: '¿Te pidieron un manga por Navidad y no tienes ni idea de qué es? En Kokoro Store te lo explicamos',
    cta: '¿Buscas un regalo para un adolescente? ¡Descubre nuestras recomendaciones en el link!',
    destination: '/regalos?origen=facebook-joaquin', media: '/redes-media/regalos.mp4',
    tags: '#RegalosDeNavidad #Manga', duration: 42, counts: [128, 12, 18, 9],
    comments: [['Lector del Norte', 'Buena idea lo de empezar por el primer tomo.'], ['Estante Lunar', 'La guía me sirve para hacer mi lista.']],
  },
  miguel: {
    name: 'Miguel', network: 'Instagram', layout: 'reel', account,
    title: '¿Sabes cómo identificar una figura Nendoroid original? En Kokoro Store te enseñamos',
    cta: '¡Aprende a identificar figuras originales! Visita el link y descubre cómo evitar falsificaciones',
    destination: '/setup?origen=instagram-miguel', media: '/redes-media/figuras.mp4',
    tags: '#Nendoroid #FigurasOriginales #Coleccionismo', duration: 34, counts: [312, 17, 75, 28],
    comments: [['vitrina.pixel', 'Comparar la base con la ficha oficial me ayudó.'], ['caja.orbita', 'Me faltaba revisar los accesorios.']],
  },
  alex: {
    name: 'Alex', network: 'Instagram', layout: 'feed', account,
    title: '¿Compras desde provincia y te gusta el anime?',
    cta: '¡Tu colección no tiene que esperar! Escríbenos por WhatsApp y cuéntanos qué manga o figura buscas y a dónde quieres que llegue. Te ayudamos a consultar precio, stock y envíos a provincias del Perú.',
    whatsapp: provinceWhatsApp,
    tags: '#EnvíosAProvincias #MangaPerú #KokoroStore', counts: [234, 13, 46, 22],
    slides: [
      ['Tres consejos antes de comprar', '/redes-media/cajamarca-1.webp'],
      ['Revisa nombre, edición, precio y stock', '/redes-media/cajamarca-2.webp'],
      ['Calcula el precio final con envío', '/redes-media/cajamarca-3.webp'],
      ['Revisa próximos lanzamientos', '/redes-media/cajamarca-4.webp'],
      ['Contáctanos por WhatsApp', '/redes-media/cajamarca-5.webp'],
    ],
    comments: [['tinta.serrana', 'Gracias por incluir el envío en la lista.'], ['anaquel.norte', 'Ya tengo anotada la edición que quiero.']],
    message: '¡Hola, Kokoro! Soy Alex. Busco el tomo 1 de La nobleza de las flores. ¿Me confirman el precio, si hay stock y cuánto costaría el envío a provincia?',
    reply: '¡Hola, Alex! Gracias por escribirnos. ¿A qué ciudad y distrito iría el pedido? Así podemos revisar la disponibilidad, el costo y el plazo de envío.',
  },
};

export function campaignOrigin() {
  const current = location.pathname + '?origen=' + new URLSearchParams(location.search).get('origen');
  const post = Object.values(socialPosts).find(item => item.destination === current);
  return post ? { key: current.split('=')[1], network: post.network } : null;
}
