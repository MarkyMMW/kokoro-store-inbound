import { feedbackPanel } from './conversion.js';
import { campaignOrigin } from './social-content.js';
const leadKey = 'kokoro-academic-leads-v1';
const resources = {
  regalos: ['guia-mangas-kokoro.pdf', 'guía de regalos'],
  setup: ['checklist-figuras-kokoro.pdf', 'checklist de figuras'],
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function readLeads() {
  try {
    const leads=JSON.parse(localStorage.getItem(leadKey)||'[]');
    return Array.isArray(leads)?leads:[];
  } catch {return [];}
}
function saveLeads(leads) {
  localStorage.setItem(leadKey,JSON.stringify(leads));
}
function saveCsv(filename,text) {
  const link=document.createElement('a');
  link.href='data:text/csv;charset=utf-8,'+encodeURIComponent(text);
  link.download=filename;
  document.body.append(link);
  link.click();
  link.remove();
}
export function leadForm(label, title, { ranking = false } = {}) {
  return `${ranking ? '' : `<button class="button campaign-cta" type="button" data-resource-open aria-haspopup="dialog">${label} <span aria-hidden="true">→</span></button>`}
    <dialog class="resource-dialog" aria-labelledby="resource-title" aria-describedby="resource-help">
      <div class="resource-dialog-top"><h2 id="resource-title">${title}</h2><button type="button" class="resource-close" data-resource-close aria-label="Cerrar formulario">×</button></div>
      <p id="resource-help">El registro se guarda únicamente en este navegador.${ranking?' Si eres menor de edad, pide a tu madre, padre o tutor que complete el formulario con sus propios datos.':''}</p>
      <form class="resource-form">
        <label>Nombre<input name="name" autocomplete="name" maxlength="80" required autofocus></label>
        <label>Número de teléfono<input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="26" placeholder="+51" required></label>
        <label>Correo electrónico<input name="email" type="email" maxlength="254" autocomplete="email" required></label>
        ${ranking?'<label>Apodo para tu PDF (opcional)<input name="alias" maxlength="24" placeholder="Sin datos personales"></label>':''}
        <div class="resource-consent">
          <label><input name="consent" type="checkbox" required> Acepto los términos de uso y la política de privacidad.</label>
          <p><a href="/terminos" target="_blank" rel="noopener">Términos de uso</a> · <a href="/privacidad" target="_blank" rel="noopener">Política de privacidad</a></p>
          <label><input name="marketingEmail" type="checkbox" value="yes"> Quiero recibir novedades y ofertas de Kokoro Store por correo (opcional).</label>
        </div>
        <button class="button campaign-cta" type="submit">${ranking?'Preparar mi PDF':'Continuar'}</button>
        <p class="campaign-status" role="status"></p>
      </form>
      <section class="flow-step resource-verify" hidden>
        <h3 tabindex="-1">Confirma tu correo</h3>
        <p>Revisa que <strong data-confirm-address></strong> esté bien escrito para continuar.</p>
        <button class="button campaign-cta" type="button" data-resource-confirm>Confirmar correo y continuar</button>
        <button class="resource-edit" type="button" data-resource-edit>Editar mis datos</button>
        <p role="status"></p>
      </section>
    </dialog>`;
}

export function bindLead(id, { prepareRanking, alias = '' } = {}) {
  const dialog=document.querySelector('.resource-dialog');
  if (!dialog) return;
  const form=dialog.querySelector('form');
  const verify=dialog.querySelector('.resource-verify');
  const status=form.querySelector('[role=status]');
  let opener, pending;
  if (form.elements.alias) form.elements.alias.value=alias;
  function open(button) {
    opener=button;
    dialog.showModal();
  }
  function edit() {
    verify.hidden=true;
    form.hidden=false;
    form.elements.email.focus();
  }
  function finish(record, error) {
    try {
      if (prepareRanking) prepareRanking(record.alias);
      else sessionStorage.setItem('kokoro-current-verification',record.id);
      const {alias: unusedAlias, ...contact} = record;
      const state = prepareRanking ? {status:'registrado'} : {status:'verificado',verifiedAt:new Date().toISOString()};
      saveLeads([...readLeads(),{...contact,...state}]);
      location.assign(prepareRanking?'/gracias-ranking':'/recurso');
    } catch {
      error.textContent='No pudimos guardar el registro. Verifica que el navegador permita guardar datos para este sitio.';
    }
  }
  document.querySelector('[data-resource-open]')?.addEventListener('click',event=>open(event.currentTarget));
  dialog.querySelector('[data-resource-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.focus());
  dialog.querySelector('[data-resource-edit]').addEventListener('click',edit);
  dialog.querySelector('[data-resource-confirm]').addEventListener('click',()=>{
    if (pending) finish(pending,verify.querySelector('[role=status]'));
  });
  form.addEventListener('input',event=>event.target.setCustomValidity?.(''));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    status.textContent='';
    const values=Object.fromEntries(new FormData(form));
    const phone=values.phone.trim();
    const email=values.email.trim().toLowerCase();
    const name=values.name.trim();
    for (const [key,valid,message] of [
      ['name',Boolean(name),'Escribe tu nombre.'],
      ['phone',/^\+?[\d\s()-]+$/.test(phone)&&/^\d{7,15}$/.test(phone.replace(/\D/g,'')),'Escribe un número de teléfono válido.'],
      ['email',emailPattern.test(email),'Escribe un correo electrónico válido.'],
    ]) {
      if (!valid) {form.elements[key].setCustomValidity(message);form.reportValidity();return;}
    }
    pending={id:crypto.randomUUID(),name,phone,email,alias:values.alias?.trim(),consent:true,marketingEmail:values.marketingEmail==='yes',landing:'/'+id,origen:campaignOrigin()?.key || 'directo',date:new Date().toISOString()};
    if (prepareRanking) {finish(pending,status);return;}
    verify.querySelector('[data-confirm-address]').textContent=email;
    form.hidden=true;
    verify.hidden=false;
    verify.querySelector('h3').focus();
  });
  return open;
}
export function thanksPage() {
  let current;
  try {current=sessionStorage.getItem('kokoro-current-verification');} catch {}
  const entry=readLeads().find(item=>item.id===current&&item.status==='verificado');
  const resource=resources[entry?.landing?.slice(1)];
  if(!resource) return '<section class="shell text-page"><h1>Verifica tu registro</h1><p>Completa primero el formulario de la landing.</p><a href="/">Volver a Kokoro</a></section>';
  return `<section class="shell text-page flow-step success-page"><span class="flow-icon" aria-hidden="true">✓</span><p class="eyebrow">Registro completado</p><h1>¡Tu recurso está listo!</h1><ol class="flow-progress"><li>Registro guardado</li><li>Correo confirmado</li><li>PDF disponible</li></ol><div class="success-resource"><span aria-hidden="true">PDF</span><div><h2>Tu ${resource[1]}</h2><p>Guárdala para tu próxima visita a Kokoro.</p><a class="button" href="/recursos/${resource[0]}" download>Descargar mi PDF ↓</a></div></div><p><a href="${entry.landing}">Volver a la landing</a></p></section>${feedbackPanel()}`;
}
export function leadsPage() {
  const rows=readLeads();
  return `<section class="shell text-page"><h1>Registros de recursos</h1><p>Aquí puedes consultar los registros de este navegador.</p>${rows.length?`<div class="leads-table"><table><caption>${rows.length} registros</caption><thead><tr><th scope="col">Correo</th><th scope="col">Landing</th><th scope="col">Origen</th><th scope="col">Fecha</th><th scope="col">Estado</th></tr></thead><tbody>${rows.map(row=>`<tr><td>${escape(row.email)}</td><td>${escape(row.landing)}</td><td>${escape(row.origen ?? "directo")}</td><td>${escape(new Date(row.date).toLocaleString('es-PE'))}</td><td>${escape(row.status)}</td></tr>`).join('')}</tbody></table></div><button class="button" id="export-leads">Exportar CSV</button>`:'<p>Aún no hay registros.</p>'}</section>`;
}
export function bindExport() {
  document.querySelector('#export-leads')?.addEventListener('click',()=>{
    const cell=value=>{
      const text=String(value??'');
      return '"'+(/^[\s=+@-]/.test(text)?"'":"")+text.replaceAll('"','""')+'"';
    };
    const lines=[['correo','landing','origen','fecha','estado','verificado_en','correo_marketing'],...readLeads().map(row=>[row.email,row.landing,row.origen ?? "directo",row.date,row.status,row.verifiedAt,row.marketingEmail===true?'sí':row.marketingEmail===false?'no':''])];
    saveCsv('leads-kokoro.csv','\ufeff'+lines.map(line=>line.map(cell).join(',')).join('\r\n'));
  });
}
