const http=require('node:http');const fs=require('node:fs');const path=require('node:path');
const ROOT=path.resolve(__dirname,'..');const PROTOTYPE=path.join(ROOT,'prototypes/v17-3d/index.html');const NODE_MODULES=path.join(ROOT,'node_modules');const PORT=Number(process.env.PORT||4174);
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.wasm':'application/wasm'};
http.createServer((req,res)=>{
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400).end('Bad request');return}
 let file;
 if(pathname==='/'||pathname==='/index.html')file=PROTOTYPE;
 else if(pathname.startsWith('/node_modules/'))file=path.resolve(NODE_MODULES,pathname.slice('/node_modules/'.length));
 else{res.writeHead(404).end('Not found');return}
 if(file!==PROTOTYPE&&!file.startsWith(NODE_MODULES+path.sep)){res.writeHead(403).end('Forbidden');return}
 fs.readFile(file,(err,data)=>{if(err){res.writeHead(404).end('Asset not found. Run npm install first.');return}
 res.writeHead(200,{'Content-Type':TYPES[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(data)});
}).listen(PORT,'0.0.0.0',()=>console.log('V17 3D prototype at http://localhost:'+PORT));