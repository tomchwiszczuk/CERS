import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {projectRoot,basePath} from './paths.mjs';

const root=path.join(projectRoot,'dist'),base=basePath(),port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.gif':'image/gif','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.eot':'application/vnd.ms-fontobject','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    if(base!=='/'&&url.pathname===base.slice(0,-1)){res.writeHead(302,{Location:base});res.end();return;}
    if(!url.pathname.startsWith(base))throw new Error('Outside the configured base path');
    const route=decodeURIComponent(url.pathname.slice(base.length));
    const relative=route.endsWith('/')||!route?route+'index.html':route;
    const file=path.resolve(root,relative);
    if(!file.startsWith(root+path.sep))throw new Error('Invalid path');
    const bytes=await fs.readFile(file);
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Robots-Tag':'noindex, nofollow'});res.end(bytes);
  }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port+base));
