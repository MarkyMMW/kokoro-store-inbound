import { createHash, randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { routes, getResult } from '../src/routes.js';

const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digest = value => createHash('sha256').update(value).digest('hex');
const config = process.env;
const resources = {
  anime:['Vota por una opción con tus amigos.','Comprueba la clasificación y disponibilidad con un adulto.','Empiecen con un episodio y elijan si quieren seguir.'],
  regalos:['Confirma personaje, edición y tomo.','Revisa una foto para evitar duplicados.','Compara precio final, estado y posibilidad de cambio.'],
  cosplay:['Guarda una vista frontal y otra lateral.','Separa materiales en confeccionar, adaptar y conseguir.','Ensaya movilidad y arma una lista de tomas.'],
  setup:['Mide la base desde sus extremos.','Deja espacio para cables, ventilación y limpieza.','Verifica que la superficie sea plana y estable.']
};
const send = (res,status,body,type='application/json; charset=utf-8')=>{
  res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
  res.end(type.startsWith('application/json')?JSON.stringify(body):body);
};
const page = (title, body) => `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(title)} | Kokoro</title><style>body{max-width:48rem;margin:3rem auto;padding:0 1.2rem;font:1.1rem/1.6 system-ui;background:#f8f5ed;color:#19192b}a{color:#38236a}h1{line-height:1.05}@media print{a,button{display:none}}</style><main><h1>${escape(title)}</h1>${body}<p><a href="/">Volver a Kokoro</a></p></main></html>`;

async function readJson(req) {
  if (!req.headers['content-type']?.startsWith('application/json')) throw new Error('Formato inválido.');
  let body = '';
  for await (const part of req) {
    body += part;
    if (body.length > 8192) throw new Error('Solicitud demasiado grande.');
  }
  return JSON.parse(body);
}

function validate(data) {
  const route = routes.find(candidate=>candidate.id===data?.id);
  const email = typeof data?.email==='string'?data.email.trim().toLowerCase():'';
  if (!route || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (route.id==='anime' && data.adult!==true)) throw new Error('Revisa el correo y las opciones del formulario.');
  const answers = {};
  for (const [key,,type] of route.fields) {
    const value = data.answers?.[key];
    const isValid = typeof value==='string' && value.trim() && (Array.isArray(type)?type.includes(value):type==='text'?value.length<=80:Number.isFinite(+value)&&+value>=(type==='positive'?.01:0)&&+value<=100000);
    if (!isValid) throw new Error('Completa los datos de la herramienta.');
    answers[key]=value.trim();
  }
  return {route,email,answers,source:String(data.source??'directo').slice(0,80)};
}

async function deliver(email, subject, body) {
  const response = await fetch('https://mandrillapp.com/api/1.0/messages/send.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:config.MAILCHIMP_TRANSACTIONAL_KEY,message:{from_email:config.KOKORO_FROM_EMAIL,from_name:'Kokoro Store Perú',to:[{email}],subject,text:body}}),signal:AbortSignal.timeout(12000)});
  const result=await response.json();
  if (!response.ok || !['sent','queued','scheduled'].includes(result?.[0]?.status)) throw new Error('El proveedor de correo no aceptó el envío.');
}

function csv(answers) {
  return '\uFEFFOpción;Producto (S/);Envío (S/);Total (S/);Presupuesto (S/);Saldo (S/);Stock;Fecha;Condiciones\r\n'+
    ['A','B'].map((label,index)=>{const row=index+2;return [label,Number(answers['price'+label]).toString().replace('.',','),Number(answers['ship'+label]).toString().replace('.',','),'=B'+row+'+C'+row,Number(answers.budget).toString().replace('.',','),'=E'+row+'-D'+row,'','',''].join(';');}).join('\r\n')+'\r\n';
}

export function createApi({demo}) {
  const directory = resolve(config.KOKORO_DATA_DIR || '.kokoro-data');
  mkdirSync(directory,{recursive:true});
  const db=new DatabaseSync(resolve(directory,'leads.sqlite'));
  db.exec(`PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS leads (token TEXT PRIMARY KEY, email TEXT NOT NULL, route TEXT NOT NULL, source TEXT NOT NULL, answers TEXT NOT NULL, verified TEXT, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE INDEX IF NOT EXISTS leads_email ON leads(email,created);
    CREATE TABLE IF NOT EXISTS outbox (id INTEGER PRIMARY KEY, email TEXT NOT NULL, subject TEXT NOT NULL, body TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);`);
  const find=db.prepare("SELECT * FROM leads WHERE token=? AND created>=datetime('now','-7 days')");
  const sentRecently=db.prepare("SELECT count(*) AS count FROM leads WHERE email=? AND created>=datetime('now','-10 minutes')");
  const save=db.prepare('INSERT INTO leads(token,email,route,source,answers) VALUES (?,?,?,?,?)');
  const verify=db.prepare('UPDATE leads SET verified=COALESCE(verified,CURRENT_TIMESTAMP) WHERE token=?');
  const outbox=db.prepare('INSERT INTO outbox(email,subject,body) VALUES (?,?,?)');
  return async(req,res,next)=>{
    const url=new URL(req.url,'http://localhost');
    if (!url.pathname.startsWith('/api/')) return next();
    if (req.method==='POST' && url.pathname==='/api/leads') {
      let data;
      try { data=validate(await readJson(req)); }
      catch(error) { return send(res,400,{error:error instanceof SyntaxError?'Solicitud inválida.':error.message}); }
      const {route,email,answers,source}=data;
      if (!demo && (!config.KOKORO_PUBLIC_URL || !config.MAILCHIMP_TRANSACTIONAL_KEY || !config.KOKORO_FROM_EMAIL)) return send(res,503,{error:'El envío por correo aún no está disponible.'});
      if (sentRecently.get(email).count>=5) return send(res,429,{error:'Ya hay varias solicitudes recientes para este correo. Intenta en unos minutos.'});
      const token=randomBytes(32).toString('hex');
      const hashed=digest(token);
      const preview='/api/verify?token='+token;
      const link=demo?preview:new URL(preview,config.KOKORO_PUBLIC_URL).href;
      const subject=route.resource+' | Kokoro Store';
      const body='Verifica tu correo y abre tu recurso: '+link;
      save.run(hashed,email,route.id,source,JSON.stringify(answers));
      try {
        if (demo) outbox.run(email,subject,body);
        else await deliver(email,subject,body);
      } catch {
        db.prepare('DELETE FROM leads WHERE token=?').run(hashed);
        return send(res,502,{error:'No pudimos enviar el correo. Intenta nuevamente.'});
      }
      return send(res,201,demo?{preview}:{ok:true});
    }
    const token=url.searchParams.get('token')||'';
    const record=/^[a-f0-9]{64}$/.test(token)?find.get(digest(token)):undefined;
    if (url.pathname==='/api/verify' && record && req.method==='GET') {
      return send(res,200,page('Confirma tu solicitud','<p>Confirma para abrir tu recurso de Kokoro.</p><form method="post"><button type="submit">Verificar y abrir mi recurso</button></form>'),'text/html; charset=utf-8');
    }
    if (url.pathname==='/api/verify' && record && req.method==='POST') {
      verify.run(digest(token));
      res.writeHead(303,{Location:'/api/resource?token='+token,'Cache-Control':'no-store','Referrer-Policy':'no-referrer'});
      return res.end();
    }
    if (req.method==='GET' && record?.verified && url.pathname==='/api/resource') {
      const route=routes.find(item=>item.id===record.route);
      const answers=JSON.parse(record.answers);
      if (route.id==='provincia' && url.searchParams.get('format')==='csv') {
        res.setHeader('Content-Disposition','attachment; filename="comparador-kokoro.csv"');
        return send(res,200,csv(answers),'text/csv; charset=utf-8');
      }
      const list=[...getResult(route.id,answers),...(resources[route.id]||[])].map(line=>'<li>'+escape(line)+'</li>').join('');
      const download=route.id==='provincia'?'<p><a href="?token='+token+'&amp;format=csv">Descargar hoja editable (CSV)</a></p>':'<p>Para guardar esta ficha como PDF, usa la opción Imprimir de tu navegador.</p>';
      return send(res,200,page(route.resource,'<ul>'+list+'</ul>'+download),'text/html; charset=utf-8');
    }
    return send(res,404,page('Enlace no disponible','<p>Vuelve a la experiencia para solicitar un enlace nuevo.</p>'),'text/html; charset=utf-8');
  };
}
