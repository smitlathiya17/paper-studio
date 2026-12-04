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
function move(items,from,position){
 if(!Number.isInteger(from)||from<0||from>=items.length||!Number.isInteger(position)||position<1||position>items.length)throw Error('Invalid move');
 const out=items.slice();const [item]=out.splice(from,1);out.splice(position-1,0,item);return out;
}
function before(items,from,target){if(from===target)return from+1;return target+(from<target?0:1);}
function bundle(sequence){const out=[];for(const {file,index} of sequence){const last=out.at(-1);if(last?.doc===file.doc)last.pages.push(index);else out.push({doc:file.doc,pages:[index]});}return out;}
function create(PDFDocument){
 async function combine(entries){
  const out=await PDFDocument.create();
  for(const {doc,pages} of entries){
   for(const p of await out.copyPages(doc,pages)) out.addPage(p);
  }
  return out.save();
 }
 return {load:bytes=>PDFDocument.load(bytes,{updateMetadata:false}),combine,parseRanges,move,before,bundle};
}
const lib={create,parseRanges,move,before,bundle};
if(typeof module==='object'&&module.exports) module.exports=lib;
else root.PaperEngine=lib;
})(globalThis);
