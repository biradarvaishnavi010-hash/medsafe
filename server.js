// Optional SMS backend. Keep credentials on the server, never in public/index.html.
// Install: npm install express twilio dotenv
const express = require('express');
const twilio = require('twilio');
require('dotenv').config();
const app = express(); app.use(express.json({limit:'10kb'})); app.use(express.static('public'));
app.post('/api/send-sms', async (req,res)=>{
  const {to,message}=req.body||{};
  if(!to || !/^\+?[0-9]{10,15}$/.test(to)) return res.status(400).json({error:'Enter a valid phone number in international format.'});
  if(!message || typeof message!=='string' || message.length>1000) return res.status(400).json({error:'Invalid message.'});
  const {TWILIO_ACCOUNT_SID,TWILIO_AUTH_TOKEN,TWILIO_FROM}=process.env;
  if(!TWILIO_ACCOUNT_SID||!TWILIO_AUTH_TOKEN||!TWILIO_FROM) return res.status(503).json({error:'SMS provider is not configured. Demo simulation is still available.'});
  try { const client=twilio(TWILIO_ACCOUNT_SID,TWILIO_AUTH_TOKEN); const result=await client.messages.create({body:message,from:TWILIO_FROM,to}); res.json({ok:true,sid:result.sid,status:result.status}); }
  catch(e){res.status(502).json({error:'SMS provider rejected the request. Check server configuration.'});}
});
const port=process.env.PORT||3000; app.listen(port,()=>console.log(`MedSafe running on http://localhost:${port}`));
