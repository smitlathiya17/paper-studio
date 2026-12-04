(function(root){
'use strict';
function parseRanges(input, total) {
 if (!input.trim()) throw Error('Enter a page or range, such as 1–3, 5.');
 return input.split(',').map(part=>{
  const m=part.trim().match(/^(\d+)(?:\s*[-–—]\s*(\d+))?$/);
  if(!m) throw Error('Use page numbers and ranges separated by commas, such as 1–3, 5.');
  const a=Number(m[1]),b=Number(m[2]??m[1]);
  if(a<1||b>total||a>b) throw Error('Each range must go forward and stay within pages 1–'+total+'.');
  return Array.from({length:b-a+1},(_,i)=>a+i-1);
 });
}
function create(PDFDocument){
 async function combine(entries){
  const out=await PDFDocument.create();
  for(const {doc,pages} of entries){
   for(const p of await out.copyPages(doc,pages)) out.addPage(p);
  }
  return out.save();
 }
 return {load:bytes=>PDFDocument.load(bytes,{updateMetadata:false}),combine,parseRanges};
}
const lib={create,parseRanges};
if(typeof module==='object'&&module.exports) module.exports=lib;
else root.PaperEngine=lib;
})(globalThis);
