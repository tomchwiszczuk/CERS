import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const projectRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export function basePath(){
  const index=process.argv.indexOf('--base-path');
  const raw=index<0?(process.env.BASE_PATH||'/'):process.argv[index+1];
  if(typeof raw!=='string')throw new Error('Provide --base-path /repository-name/');
  const segments=raw.split('/').filter(Boolean);
  if(segments.some(s=>!/^[-A-Za-z0-9._]+$/.test(s)||s==='.'||s==='..'))throw new Error('Base path must be a URL path such as /repository-name/');
  return segments.length?'/'+segments.join('/')+'/':'/';
}
export async function localiseOutput(directory,base){
  for(const entry of await fs.readdir(directory,{withFileTypes:true})){
    const file=path.join(directory,entry.name);
    if(entry.isDirectory()){await localiseOutput(file,base);continue;}
    if(!['.html','.css'].includes(path.extname(file))&&entry.name!=='content.js')continue;
    let text=await fs.readFile(file,'utf8');
    text=text.replace(/(["'(\s,=])\/assets\//g,(_,prefix)=>prefix+base+'assets/');
    text=text.replace(/(["'(\s,=])\/(fund-page\.(?:css|js))(?=["'\s?#)])/g,(_,prefix,file)=>prefix+base+file);
    await fs.writeFile(file,text);
  }
}
