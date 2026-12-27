const express=require('express');
const {default:makeWASocket,useMultiFileAuthState}=require('@whiskeysockets/baileys');
const app=express();app.use(express.json());
app.get('/',(req,res)=>res.send(`<meta name=viewport content="width=device-width"><body style="background:#000;color:#0f0;text-align:center;font-family:sans-serif"><h1>🍀 THADEO X-MD</h1><p>Enter WhatsApp number</p><input id=n placeholder="2557xxxxxxxx" style="padding:12px;width:80%"><br><br><button onclick="pair()" style="padding:12px 30px;background:#0f0;border:0">GET CODE</button><h2 id=c></h2><script>async function pair(){c.innerText='Wait...';let r=await fetch('/pair',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({number:n.value})});let j=await r.json();c.innerText=j.code||j.error}</script>`));
app.post('/pair',async(req,res)=>{
 let num=req.body.number.replace(/[^0-9]/g,'');
 try{
  const {state,saveCreds}=await useMultiFileAuthState(''/tmp/sessions/'+num);
  const sock=makeWASocket({auth:state,printQRInTerminal:false});
  sock.ev.on('creds.update',saveCreds);
  sock.ev.on('connection.update',u=>{if(u.connection==='open')console.log('PAIRED',num)});
  if(!sock.authState.creds.registered){
   await new Promise(r=>setTimeout(r,3000));
   let code=await sock.requestPairingCode(num);
   return res.json({code});
  }
  res.json({error:'Already paired ✅'});
 }catch(e){res.json({error:e.message})}
});
app.listen(process.env.PORT||3000,()=>console.log('SITE ONLINE http://localhost:3000'));
