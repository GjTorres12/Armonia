import {initializeFirebase} from './firebase-client.js';

// The SDK calls Firebase AI Logic; no provider secret is stored in the PWA.
// Candidates always require human placement in the music editor.
export function parseHandwritingResult(raw,page){
  const data=JSON.parse(String(raw).replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'').trim());
  if(!data||!Array.isArray(data.lines)||data.lines.length>250)throw Error('El reconocimiento no devolvió líneas válidas.');
  const lines=data.lines.map(line=>{
    if(typeof line.text!=='string'||line.text.length>500||!Array.isArray(line.chords||[]))throw Error('Respuesta de reconocimiento inválida.');
    return{text:line.text,page,chords:line.chords.slice(0,24).filter(c=>typeof c.token==='string'&&c.token.length<=24).map(c=>({token:c.token,aboveWord:String(c.aboveWord||'').slice(0,80),uncertain:!!c.uncertain,page}))};
  });
  return{page,engine:'Firebase AI Logic · Gemini 2.5 Flash',lines,candidates:lines.flatMap(l=>l.chords),confidence:null};
}

export async function recognizeHandwrittenPage(file,page){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>4_000_000)throw Error('Usa una imagen JPG, PNG o WebP de hasta 4 MB por página.');
  await initializeFirebase();
  const [{getApp},{getAI,getGenerativeModel,GoogleAIBackend}]=await Promise.all([import('firebase/app'),import('firebase/ai')]);
  const ai=getAI(getApp('armonia-workspace'),{backend:new GoogleAIBackend()});
  const model=getGenerativeModel(ai,{model:'gemini-2.5-flash'});
  const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file)});
  const prompt='Transcribe fielmente esta fotografía de un cuaderno de cantos en español. Responde SOLO JSON con {"lines":[{"text":"letra visible","chords":[{"token":"acorde visible","aboveWord":"palabra debajo","uncertain":true}]}]}. Mantén el orden de las líneas. Incluye un acorde únicamente cuando esté realmente visible; nunca deduzcas acordes de la armonía. No corrijas ni inventes palabras ilegibles: escribe ? en esos fragmentos. Separa la letra de los acordes escritos encima. Marca uncertain:true cuando la lectura sea dudosa. No agregues títulos ni comentarios no visibles.';
  const result=await model.generateContent([prompt,{inlineData:{data,mimeType:file.type}}]);
  return parseHandwritingResult(result.response.text(),page);
}
