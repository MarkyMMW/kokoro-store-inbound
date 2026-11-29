import { profile, whatsapp } from './instagram.js';

const heroes = ['Luffy','Naruto','Goku','Tanjiro','Deku','Sailor Moon'];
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
  anime: ['Tier list de anime','¿Quién merece el rango S?','Arma tu ranking de protagonistas y reta a tus amigos.','Crear mi tier list','ranking'],
  regalos: ['Guía de Navidad','Regala un manga que sí quiera leer','Tres opciones de Kokoro para empezar, incluso si nunca has comprado un manga.','Ver la guía gratis','guia-regalos'],
  setup: ['Figuras originales','Aprende a detectar señales de una falsificación','Compara una Nendoroid con su ficha oficial y llévate una checklist para tu próxima compra.','Ver checklist gratis','checklist'],
};
export const campaignIds = Object.keys(details);

function inquiry(text) {
  return whatsapp+'?text='+encodeURIComponent(text);
}

export function campaign(id) {
  const [label,headline,summary,cta,anchor] = details[id];
  const content = id==='anime' ? ranking() : id==='regalos' ? giftGuide() : checklist();
  const art = id==='anime'
    ? '<div class="rank-art" aria-hidden="true"><span>S</span><span>A</span><span>B</span><span>C</span></div>'
    : id==='regalos'
      ? '<div class="gift-art"><img src="/kokoro/4.jpg" alt="La nobleza de las flores"><img src="/kokoro/6.jpg" alt="Somos quintillizas"></div>'
      : '<div class="scan-art" aria-hidden="true"><span>⌖</span><i></i><b>CAJA · PINTURA · BASE</b></div>';
  return `<div class="campaign campaign-${id}"><section class="campaign-hero shell"><div><a class="back" href="/#experiencias">← Experiencias</a><p class="campaign-label">${label}</p><h1>${headline}</h1><p class="campaign-summary">${summary}</p><a class="button campaign-cta" href="#${anchor}">${cta} <span aria-hidden="true">↓</span></a><p class="campaign-proof"><a href="${profile}">Mira nuestras publicaciones y experiencias de clientes en Instagram ↗</a></p></div>${art}</section>${content}</div>`;
}

function ranking() {
  return `<section id="ranking" class="campaign-body shell"><h2>Arma tu ranking</h2><p>Asigna un rango de S a C a cada protagonista. Puedes repetir rangos.</p><form class="rank-form"><div class="rank-grid">${heroes.map((hero,i)=>`<label class="rank-card"><span>${hero}</span><select name="hero-${i}" required><option value="">Elige rango</option>${['S','A','B','C'].map(rank=>`<option>${rank}</option>`).join('')}</select></label>`).join('')}</div><label>Alias para tu ranking <input name="alias" maxlength="24" required placeholder="Usa un apodo"></label><button class="button campaign-cta" type="submit">Guardar y compartir mi ranking</button><p class="campaign-status" role="status"></p></form></section>`;
}

function giftGuide() {
  return `<section id="guia-regalos" class="campaign-body shell"><h2>Elige por lo que le gusta leer</h2><p>Para regalar en Navidad, confirma primero la serie, el tomo que le falta y el presupuesto.</p><div class="gift-grid">${manga.map(([img,title,genre,tip])=>`<article><img src="/kokoro/${img}.jpg" alt="" loading="lazy"><div><p class="campaign-label">${genre}</p><h3>${title}</h3><p>${tip}</p><a class="button campaign-cta" href="${inquiry('Hola, Kokoro. ¿Cuál es el precio y la disponibilidad de '+title+'? Quisiera reservar si tienen stock.')}">Consultar para reservar ↗</a></div></article>`).join('')}</div><aside class="campaign-box"><h3>Llévate la guía de regalos</h3><p>Incluye recomendaciones, una lista para revisar antes de pagar y espacio para anotar tu presupuesto.</p>${downloadForm('Descargar mi guía gratis')}</aside></section>`;
}

function checklist() {
  return `<section id="checklist" class="campaign-body shell"><h2>Cuatro comprobaciones antes de comprar</h2><p>Usa la referencia del fabricante para la edición exacta de tu figura.</p><div class="inspection-grid">${inspection.map(([title,tip])=>`<article><h3>${title}</h3><p>${tip}</p></article>`).join('')}</div><div class="compare-grid"><article><img class="comparison-image" src="https://www.goodsmile.com/gsc-webrevo-sdk-storage-prd/product/image/product/20160913/5948/41309/large/0bf6e1356a190c181ca43ed6c2ce3ddd.jpg" alt="Foto oficial de la figura Nendoroid Chuya Nakahara número 676" loading="lazy"><h3>Chuya Nakahara 676 · Referencia oficial</h3><p>El número, los accesorios y los rasgos coinciden con la ficha oficial de la misma edición.</p><a href="https://www.goodsmile.com/en/product/3691/Nendoroid%2BChuya%2BNakahara">Ver ficha oficial de Good Smile ↗</a></article><article><img class="comparison-image" src="https://support.goodsmile.com/hc/article_attachments/44334648842905" alt="Caja falsificada de Chuya Nakahara documentada por Good Smile Company" loading="lazy"><h3>Chuya Nakahara 676 · Caja falsificada</h3><p>En este caso documentado faltan los logotipos y la declaración de derechos. Pide fotos de la caja, de la base y de las piezas antes de reservar.</p><a href="https://support.goodsmile.com/hc/en-us/articles/39729124039449-Bootleg-Information-Nendoroid-series">Consultar avisos del fabricante ↗</a></article></div><aside class="campaign-box"><h3>Guarda tu checklist</h3><p>Incluye puntos para revisar cualquier figura y un bloque específico para Nendoroid.</p>${downloadForm('Descargar mi checklist gratis')}</aside><p class="campaign-contact"><a class="button campaign-cta" href="${inquiry('Hola, Kokoro. ¿Me pueden enviar fotos, precio y disponibilidad de sus figuras originales? Quisiera reservar si hay stock.')}">Consultar para reservar una figura ↗</a></p></section>`;
}

function downloadForm(label) {
  return `<form class="resource-form"><label>Nombre para personalizar el archivo <input name="name" maxlength="40" autocomplete="given-name" placeholder="Opcional"></label><button class="button campaign-cta" type="submit">${label}</button><p class="campaign-status" role="status"></p></form>`;
}

function download(filename, content) {
  const url = URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href=url;
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export function bindCampaign(id) {
  const form=document.querySelector('.campaign form');
  if (!form) return;
  if (id==='anime') {
    try {
      const saved=JSON.parse(localStorage.getItem('kokoro-tier-list') || '{}');
      for (const [key,value] of Object.entries(saved)) {
        const field=form.elements.namedItem(key);
        if (field && typeof value==='string') field.value=value;
      }
    } catch {}
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const data=new FormData(form);
    const status=form.querySelector('[role=status]');
    if(id==='anime'){
      const alias=data.get('alias').trim();
      if(!alias){status.textContent='Escribe un alias para continuar.';return;}
      const rows=['S','A','B','C'].map(rank=>rank+': '+(heroes.filter((_,i)=>data.get('hero-'+i)===rank).join(', ')||'—'));
      try{localStorage.setItem('kokoro-tier-list',JSON.stringify(Object.fromEntries(data)));}catch{}
      const rankingText='Tier list de '+alias+' · Kokoro Store\n'+rows.join('\n');
      if(navigator.share){
        try{await navigator.share({title:'Mi tier list de Kokoro',text:rankingText});status.textContent='Ranking compartido.';return;}
        catch(error){if(error.name==='AbortError')return;}
      }
      if(navigator.clipboard){
        try{await navigator.clipboard.writeText(rankingText);status.textContent='Ranking copiado. Pégalo en tu chat o publicación.';return;}catch{}
      }
      download('mi-tier-list-kokoro.txt',rankingText);
      status.textContent='Ranking descargado.';
      return;
    }
    const name=data.get('name').trim();
    const body=id==='regalos'
      ? ['Guía de mangas para regalar',...manga.map(([,title,genre,tip])=>title+' · '+genre+'\n'+tip),'Antes de reservar: verifica si ya tiene el tomo, el idioma, la edición, el precio y la disponibilidad.','Presupuesto: S/ ______ · Serie: ______ · Tomo: ______']
      : ['Checklist para revisar figuras',...inspection.map(([title,tip])=>'[ ] '+title+' — '+tip),'[ ] Nendoroid: revisa número de producto, placa de soporte y accesorios exactos en la ficha oficial.','[ ] Otras marcas: busca la ficha por fabricante y referencia del modelo.','Modelo: ______ · Fabricante: ______ · Edición: ______'];
    download(id==='regalos'?'guia-mangas-kokoro.txt':'checklist-figuras-kokoro.txt',[body[0],name?'Preparado para '+name:'Kokoro Store Perú',...body.slice(1)].join('\n\n'));
    status.textContent='Tu descarga está lista.';
  });
}
