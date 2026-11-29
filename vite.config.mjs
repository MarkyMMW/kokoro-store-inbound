import { defineConfig, loadEnv } from 'vite';
import { createApi } from './server/api.js';

export default defineConfig(({mode})=>{
  Object.assign(process.env,loadEnv(mode,process.cwd(),'KOKORO_'),loadEnv(mode,process.cwd(),'MAILCHIMP_TRANSACTIONAL_'));
  const install = (server,preview) => {
    const host=server.config[preview?'preview':'server'].host;
    const local=!host || ['127.0.0.1','localhost','::1'].includes(host);
    server.middlewares.use(createApi({demo:local&&!process.env.MAILCHIMP_TRANSACTIONAL_KEY}));
  };
  return {plugins:[{name:'kokoro-api',configureServer(server){install(server,false);},configurePreviewServer(server){install(server,true);}}]};
});
