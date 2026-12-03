import http from 'node:http';
import {readFile} from 'node:fs/promises';
const page = await readFile(new URL('./index.html', import.meta.url));
const port = Number(process.env.PORT || 3100);
const model = process.env.OLLAMA_MODEL || 'qwen2.5:7b';
http.createServer(async (req,res) => {
  try {
    if(req.method==='GET' && req.url==='/'){
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(page);
      return;
    }
    if(req.method!=='POST' || req.url!=='/generate' || req.headers.origin!=='http://127.0.0.1:'+port || req.headers['content-type']!=='application/json'){
      res.writeHead(403).end(); return;
    }
    let data='';
    for await(const chunk of req){
      data+=chunk;
      if(data.length>60000){res.writeHead(413).end();return;}
    }
    const {prompt}=JSON.parse(data);
    if(typeof prompt!=='string'||!prompt.trim()){res.writeHead(400).end();return;}
    const reply=await fetch(new URL('/api/generate', process.env.MODEL_URL || 'http://127.0.0.1:11434'),{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({model,prompt,stream:false,options:{num_predict:1600}}),
      signal:AbortSignal.timeout(240000)
    });
    if(!reply.ok) throw Error();
    const result=await reply.json();
    if(!result.response?.trim()) throw Error();
    res.writeHead(200,{'Content-Type':'text/plain; charset=utf-8'}).end(result.response);
  }catch{res.writeHead(502).end('Check that Ollama is running and the configured model is installed.');}
}).listen(port,process.env.BIND_ADDRESS || '127.0.0.1',()=>console.log('Open http://127.0.0.1:'+port));
