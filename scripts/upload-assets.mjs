// Adaptador de publicación con una sesión temporal emitida por la API de Cloudflare.
// El JWT solo se recibe por stdin y permanece en memoria; nunca se guarda en disco.
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
console.log('Ready for upload session JSON on stdin (input is hidden).');
if(process.stdin.isTTY)process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
let input='';
process.stdin.on('data',async chunk=>{
  input+=chunk;if(!input.includes('\n')&&!input.includes('\r'))return;
  process.stdin.pause();
  try{
    const {accountId,jwt,buckets}=JSON.parse(input.trim());input='';
    if(!/^[a-f0-9]{32}$/.test(accountId)||typeof jwt!=='string')throw Error('Sesión inválida');
    const {files}=JSON.parse(await readFile('work/assets-manifest.json','utf8'));
    let completion=jwt;
    for(const bucket of buckets){
      const form=new FormData();
      for(const hash of bucket){const path=files[hash];if(!path)throw Error('Archivo desconocido');const bytes=await readFile(path);form.append(hash,new Blob([bytes.toString('base64')],{type:types[extname(path)]||'application/octet-stream'}),hash);}
      const response=await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/assets/upload?base64=true`,{method:'POST',headers:{Authorization:`Bearer ${jwt}`},body:form});
      const data=await response.json();if(!response.ok||data.success===false)throw Error(`Carga rechazada: ${response.status} ${JSON.stringify(data.errors)}`);
      if(data.result?.jwt)completion=data.result.jwt;
    }
    console.log(JSON.stringify({completion}));process.exit(0);
  }catch(error){console.error(error.message);process.exit(1);}
});
