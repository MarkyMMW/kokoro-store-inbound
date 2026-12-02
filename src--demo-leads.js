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
export function leadForm(label,resource) {
  return `<div id="demo-flow"><form class="resource-form" novalidate><label for="demo-email">Correo electrónico</label><input id="demo-email" name="email" type="email" maxlength="254" autocomplete="email" required aria-describedby="demo-help demo-error"><p id="demo-help">Ingresa tu correo para acceder a la ${resource}. <a href="/privacidad">Privacidad</a></p><p id="demo-error" class="campaign-status" role="status"></p><button class="button campaign-cta" type="submit">${label}</button><p class="academic-note">Tu registro se guarda solo en este navegador.</p></form></div>`;
}

export function bindLead(id) {
  const flow=document.querySelector('#demo-flow');
  if (!flow) return;
  const form=flow.querySelector('form');
  const email=form.elements.email;
  const error=form.querySelector('#demo-error');
  function validate(showEmpty=false) {
    const value=email.value.trim();
    const valid=value.length<=254 && emailPattern.test(value);
    const message=valid?'Correo válido.':value||showEmpty?'Escribe un correo electrónico válido.':'';
    error.textContent=message;
    error.dataset.valid=String(valid);
    email.setAttribute('aria-invalid',String(Boolean(message)&&!valid));
    return valid;
  }
  email.addEventListener('input',()=>validate());
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!validate(true)){email.focus();return;}
    const record={id:crypto.randomUUID(),email:email.value.trim().toLowerCase(),landing:'/'+id,origen:campaignOrigin()?.key || 'directo',date:new Date().toISOString(),status:'pendiente'};
    try {saveLeads([...readLeads(),record]);}
    catch {error.textContent='No pudimos guardar el registro en este navegador.';return;}
    flow.innerHTML=`<section class="flow-step"><span class="flow-icon" aria-hidden="true">✉</span><p class="flow-kicker">Paso 2 de 3</p><h3 tabindex="-1">Confirma tu correo</h3><p>Registro guardado para <strong>${escape(record.email)}</strong>. Confirma que escribiste el correo correcto para continuar.</p><button class="button campaign-cta" type="button">Confirmar correo y continuar</button><p role="status"></p></section>`;
    flow.querySelector('h3').focus();
    flow.querySelector('button').addEventListener('click',()=>{
      try {
        const leads=readLeads();
        if(!leads.some(item=>item.id===record.id)) throw new Error();
        saveLeads(leads.map(item=>item.id===record.id?{...item,status:'verificado',verifiedAt:new Date().toISOString()}:item));
        sessionStorage.setItem('kokoro-current-verification',record.id);
      } catch {flow.querySelector('[role=status]').textContent='No pudimos verificar el registro. Vuelve a iniciar el formulario.';return;}
      location.assign('/recurso');
    });
  });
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
    const lines=[['correo','landing','origen','fecha','estado','verificado_en'],...readLeads().map(row=>[row.email,row.landing,row.origen ?? "directo",row.date,row.status,row.verifiedAt])];
    saveCsv('leads-kokoro.csv','\ufeff'+lines.map(line=>line.map(cell).join(',')).join('\r\n'));
  });
}
