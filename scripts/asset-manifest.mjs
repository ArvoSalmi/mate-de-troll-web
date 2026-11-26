import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, extname } from 'node:path';
export async function assetManifest(){
  const manifest={},files={};
  async function walk(dir,base=''){
    for(const e of await readdir(dir,{withFileTypes:true})){
      const local=join(dir,e.name),relative=base+'/'+e.name;
      if(e.isDirectory()){await walk(local,relative);continue;}
      if(e.name==='_headers'||e.name==='_redirects')continue;
      const bytes=await readFile(local);
      const hash=createHash('sha256').update(bytes.toString('base64')+extname(e.name).slice(1)).digest('hex').slice(0,32);
      manifest[relative]={hash,size:bytes.length};files[hash]=local;
    }
  }
  await walk('dist');return {manifest,files};
}
if(process.argv[1]?.endsWith('asset-manifest.mjs')){const data=await assetManifest();await mkdir('work',{recursive:true});await writeFile('work/assets-manifest.json',JSON.stringify(data));console.log(JSON.stringify(data.manifest));}
