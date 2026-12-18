// Windows entry point. Run after building the static site.
import {spawn, spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';
import {join} from 'node:path';
import {createServer} from 'node:net';
import {setTimeout as delay} from 'node:timers/promises';

const site='http://127.0.0.1:4321';
const check=createServer();
await new Promise((resolve,reject)=>{
  check.on('error',()=>reject(new Error('Port 4321 occupé. Fermez le serveur précédent avant de relancer Volt-Relais.')));
  check.listen(4321,'127.0.0.1',()=>check.close(resolve));
});
const server=spawn(process.execPath,['node_modules/astro/bin/astro.mjs','preview','--host','127.0.0.1','--port','4321'],{stdio:'inherit'});
process.once('SIGINT',()=>server.kill());
let ready=false;
for(let i=0;i<80 && server.exitCode===null;i++){
  await delay(300);
  try{
    const r=await fetch(site,{signal:AbortSignal.timeout(1200)});
    if(r.ok && (await r.text()).includes('Volt-Relais')){ready=true;break}
  }catch{}
}
if(!ready){server.kill();throw new Error('Serveur local indisponible sur '+site)}
console.log('Volt-Relais est ouvert sur '+site+' · Ctrl+C pour quitter.');
if(process.platform==='win32')spawn('rundll32.exe',['url.dll,FileProtocolHandler',site],{stdio:'ignore',windowsHide:true});
const find=(...paths)=>paths.find(p=>p&&existsSync(p));
const env={...process.env,TEST_URL:site,SHOTS:'1'};
let pw=find(env.PW_PATH,join(process.cwd(),'node_modules/playwright/index.mjs'),join(env.APPDATA||'','npm/node_modules/@playwright/mcp/node_modules/playwright/index.mjs'),join(process.cwd(),'.qa/node_modules/playwright/index.mjs'));
if(!pw){
  console.log('Installation locale de Playwright dans .qa');
  const result=spawnSync('npm install --prefix .qa --no-audit --no-fund playwright@1.58.2',{shell:true,stdio:'inherit'});
  if(result.status===0)pw=find(join(process.cwd(),'.qa/node_modules/playwright/index.mjs'));
}
const chrome=find(env.CHROME_PATH,join(env.ProgramFiles||'','Google/Chrome/Application/chrome.exe'),join(env.LOCALAPPDATA||'','Google/Chrome/Application/chrome.exe'),join(env['ProgramFiles(x86)']||'','Microsoft/Edge/Application/msedge.exe'));
if(chrome)env.CHROME_PATH=chrome;
if(pw){
  env.PW_PATH=pw;
  const tests=spawn(process.execPath,['qa-reservation.mjs'],{env,stdio:'inherit'});
  tests.on('exit',code=>console.log(code===0?'Tests terminés avec succès sur 4 tailles.':'Échec du contrôle local. Le serveur reste accessible pour le diagnostic.'));
}else console.warn('Aucun test lancé. Playwright est indisponible.');
