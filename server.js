const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0] === '/' ? '/index.html' : req.url.split('?')[0]));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file,(err,data)=>{ if(err){res.writeHead(404); return res.end('Not found');} res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'text/plain'}); res.end(data); });
}).listen(4322,'127.0.0.1',()=>console.log('Recipe Secrets preview on http://127.0.0.1:4322'));
