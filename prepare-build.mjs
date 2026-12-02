import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname } from 'node:path';
const files = {"src--conversion.js":"src/conversion.js","src--demo-leads.js":"src/demo-leads.js","public--recursos--guia-mangas-kokoro.pdf":"public/recursos/guia-mangas-kokoro.pdf","public--recursos--checklist-figuras-kokoro.pdf":"public/recursos/checklist-figuras-kokoro.pdf","src--campaign.js":"src/campaign.js","src--instagram.js":"src/instagram.js","src--main.js":"src/main.js","src--routes.js":"src/routes.js","src--style.css":"src/style.css","server--api.js":"server/api.js","public--api-unavailable.json":"public/api-unavailable.json","public--kokoro--0.jpg":"public/kokoro/0.jpg","public--kokoro--1.jpg":"public/kokoro/1.jpg","public--kokoro--10.jpg":"public/kokoro/10.jpg","public--kokoro--11.jpg":"public/kokoro/11.jpg","public--kokoro--12.jpg":"public/kokoro/12.jpg","public--kokoro--2.jpg":"public/kokoro/2.jpg","public--kokoro--3.jpg":"public/kokoro/3.jpg","public--kokoro--4.jpg":"public/kokoro/4.jpg","public--kokoro--5.jpg":"public/kokoro/5.jpg","public--kokoro--6.jpg":"public/kokoro/6.jpg","public--kokoro--7.jpg":"public/kokoro/7.jpg","public--kokoro--8.jpg":"public/kokoro/8.jpg","public--kokoro--9.jpg":"public/kokoro/9.jpg"};
Object.assign(files, {
  'src--social.js': 'src/social.js',
  'src--social.css': 'src/social.css',
  'src--social-content.js': 'src/social-content.js',
  'src--ranking-pdf.js': 'src/ranking-pdf.js',
});
for (const source of readdirSync('.')) {
  const asset = /^src--redes-media--([\w-]+\.(?:mp4|webm|webp|png|jpe?g))$/i.exec(source);
  if (asset) files[source] = 'src/redes-media/' + asset[1];
}
for (const [source, destination] of Object.entries(files)) {
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(source, destination);
}


