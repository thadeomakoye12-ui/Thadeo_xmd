const express=require('express');
const fs=require('fs');
const pino=require('pino');
const {default:makeWASocket,useMultiFileAuthState,fetchLatestBaileysVersion,Browsers}=require('@whiskeysockets/baileys');
const app=express();
app.get('/',(req,res)=>res.sendFile(__dirname+'/index.Html'));app.get('/',(req,res)=>res.send(`<!DOCTYPE html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><title>THADEO XMD PAIR</title><style>body{background:#000;color:#0f0;font-family:sans-serif;text-align:center;padding:40px}input,button{padding:15px;font-size:18px;border-radius:10px}button{background:#0f0;border:0;font-weight:bold}#c{font-size:32px;margin:25px;letter-spacing:3px}</style></head><body><h1>🍀 THADEO XMD 🍀</h1><h3>PAIR CODE</h3><input id=n placeholder="2557xxxxxxxx"><br><br><button onclick="g()">GET CODE</button><div id=c></div><script>async function g(){c.innerText='Wait...';let r=await fetch('/pair?num='+n.value);let d=await r.json();c.innerText=d.code||d.error}</script></body></html>`));
app.get('/pair',async(req,res)=>{
try{
let num=(req.query.num||'').replace(/\D/g,'');
if(!num)return res.json({error:'Enter number'});
let dir='/tmp/s-'+num+'-'+Date.now();
let {state,saveCreds}=await useMultiFileAuthState(dir);
let {version
}=await fetchLatestBaileysVersion();
let sock=makeWASocket({version,browser:['Ubuntu','Chrome','20.0.04'],,auth:state,logger:pino({level:'silent'}),browser:Browsers.ubuntu('Chrome')});
sock.ev.on('creds.update',saveCreds);
sock.ev.on('connection.update',async({connection})=>{
if(connection==='open'){
await new Promise(r=>setTimeout(r,3000));
let creds=fs.readFileSync(dir+'/creds.json');
await sock.sendMessage(num+'@s.whatsapp.net',{text:'THADEO_XMD;;;'+Buffer.from(creds).toString('base64')});
}
});
await new Promise(r=>setTimeout(r,3000));
let code=await sock.requestPairingCode(num);
res.json({code});
}catch(e){res.json({error:e.message})}
});
app.listen(process.env.PORT||3000);
module.exports=app;
