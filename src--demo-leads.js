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
function saveFile(filename,blob) {
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download=filename;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function leadForm(label,resource) {
  return `<div id="demo-flow"><form class="resource-form" novalidate><label for="demo-email">Correo electrónico</label><input id="demo-email" name="email" type="email" maxlength="254" autocomplete="email" required aria-describedby="demo-help demo-error"><p id="demo-help">Tu correo solo se usaría para enviarte la ${resource}. <a href="/privacidad">Privacidad</a></p><p id="demo-error" class="campaign-status" role="status"></p><button class="button campaign-cta" type="submit">${label}</button><p class="academic-note">Demo académica: no se envían correos ni se guardan datos fuera de tu navegador.</p></form></div>`;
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
    const message=valid?'Correo válido.':value||showEmpty?'Escribe un correo válido, por ejemplo demo@ejemplo.com.':'';
    error.textContent=message;
    error.dataset.valid=String(valid);
    email.setAttribute('aria-invalid',String(Boolean(message)&&!valid));
    return valid;
  }
  email.addEventListener('input',()=>validate());
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!validate(true)){email.focus();return;}
    const record={id:crypto.randomUUID(),email:email.value.trim().toLowerCase(),landing:'/'+id,date:new Date().toISOString(),status:'pendiente'};
    try {saveLeads([...readLeads(),record]);}
    catch {error.textContent='No pudimos guardar el registro en este navegador.';return;}
    flow.innerHTML=`<section class="flow-step"><h3 tabindex="-1">Revisa tu correo</h3><p>Registro de prueba guardado para <strong>${escape(record.email)}</strong>. Simula el clic en el enlace de verificación para continuar.</p><button class="button campaign-cta" type="button">Simular clic en el correo de verificación</button><p class="academic-note">Demostración local. No se ha enviado un correo.</p><p role="status"></p></section>`;
    flow.querySelector('h3').focus();
    flow.querySelector('button').addEventListener('click',()=>{
      try {
        const leads=readLeads();
        if(!leads.some(item=>item.id===record.id)) throw new Error();
        saveLeads(leads.map(item=>item.id===record.id?{...item,status:'verificado',verifiedAt:new Date().toISOString()}:item));
        sessionStorage.setItem('kokoro-current-verification',record.id);
      } catch {flow.querySelector('[role=status]').textContent='No pudimos verificar el registro. Vuelve a iniciar el formulario.';return;}
      location.assign('/gracias-demo');
    });
  });
}
export function thanksPage() {
  let current;
  try {current=sessionStorage.getItem('kokoro-current-verification');} catch {}
  const entry=readLeads().find(item=>item.id===current&&item.status==='verificado');
  const resource=resources[entry?.landing?.slice(1)];
  if(!resource) return '<section class="shell text-page"><h1>Verifica tu registro</h1><p>Completa primero el formulario de la landing.</p><a href="/">Volver a Kokoro</a></section>';
  return `<section class="shell text-page flow-step"><p class="eyebrow">Verificación completada</p><h1>¡Gracias por registrarte!</h1><p>Tu ${resource[1]} está lista para descargar.</p><a class="button" href="/recursos/${resource[0]}" download>Descargar mi PDF</a><p><a href="${entry.landing}">Volver a la landing</a></p></section>`;
}
export function leadsPage() {
  const rows=readLeads();
  return `<section class="shell text-page"><h1>Registros de la demo</h1><p>Base local para la evaluación académica. Solo se muestran los registros de este navegador.</p>${rows.length?`<div class="leads-table"><table><caption>${rows.length} registros</caption><thead><tr><th scope="col">Correo</th><th scope="col">Landing</th><th scope="col">Fecha</th><th scope="col">Estado</th></tr></thead><tbody>${rows.map(row=>`<tr><td>${escape(row.email)}</td><td>${escape(row.landing)}</td><td>${escape(new Date(row.date).toLocaleString('es-PE'))}</td><td>${escape(row.status)}</td></tr>`).join('')}</tbody></table></div><button class="button" id="export-leads">Exportar CSV</button>`:'<p>Aún no hay registros.</p>'}</section>`;
}
export function bindExport() {
  document.querySelector('#export-leads')?.addEventListener('click',()=>{
    const cell=value=>{
      const text=String(value??'');
      return '"'+(/^[\s=+@-]/.test(text)?"'":"")+text.replaceAll('"','""')+'"';
    };
    const lines=[['correo','landing','fecha','estado','verificado_en'],...readLeads().map(row=>[row.email,row.landing,row.date,row.status,row.verifiedAt])];
    saveFile('leads-kokoro-demo.csv',new Blob(['\ufeff'+lines.map(line=>line.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  });
}
