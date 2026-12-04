'use strict';
const $=id=>document.getElementById(id), E=PaperEngine.create(PDFLib.PDFDocument);
const queue=[];let source=null,busy=false,current='merge';
function status(kind,msg='',err=false){const el=$(kind+'Status');el.textContent=msg;el.classList.toggle('error',err)}
function controls(){ $('mergeGo').disabled=busy||queue.length<2;$('splitGo').disabled=busy||!source; for(const id of ['addMerge','addSplit','demo']) $(id).disabled=busy; }
function clear(kind){const out=$(kind+'Out'); for(const a of out.querySelectorAll('a'))URL.revokeObjectURL(a.href);out.replaceChildren();}
function link(kind,bytes,name){const el=document.createElement('a');el.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));el.download=name;el.textContent='Download '+name;$(kind+'Out').append(el)}
function base(name){return name.replace(/\.pdf$/i,'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim()||'document';}
function pages(n){return n+' '+(n===1?'page':'pages');}
function setTab(mode){current=mode;for(const [k,b] of [['merge','toMerge'],['split','toSplit']]){$(k).hidden=k!==mode;$(b).setAttribute('aria-pressed',String(k===mode))}}
$('toMerge').onclick=()=>setTab('merge');$('toSplit').onclick=()=>setTab('split');
function renderQueue(){const list=$('fileList');list.replaceChildren();queue.forEach((v,i)=>{
 const li=document.createElement('li'), label=document.createElement('span'), buttons=document.createElement('div');label.className='fn';label.textContent=(i+1)+'. '+v.name+' · '+pages(v.doc.getPageCount());buttons.className='rowBtns';
 for(const [word,blocked,change] of [['Move up',i===0,()=>[queue[i-1],queue[i]]=[queue[i],queue[i-1]]],['Move down',i===queue.length-1,()=>[queue[i],queue[i+1]]=[queue[i+1],queue[i]]],['Remove',false,()=>queue.splice(i,1)]]){
  const b=document.createElement('button');b.textContent=word;b.setAttribute('aria-label',word+' '+v.name);b.disabled=blocked||busy;b.onclick=()=>{if(busy)return;change();clear('merge');status('merge');renderQueue();controls()};buttons.append(b)}
 li.append(label,buttons);list.append(li);
});$('countMerge').textContent=queue.length?queue.length+' PDFs · '+pages(queue.reduce((s,v)=>s+v.doc.getPageCount(),0)):''}
async function accept(kind,files){if(busy||!files.length)return;if(kind==='split'&&files.length!==1){status(kind,'Choose one PDF for split or extract.',true);return}
 busy=true;controls();clear(kind);status(kind,'Reading PDFs…');const errors=[];
 if(kind==='split'){source=null;$('splitInfo').textContent='';$('ranges').value=''}
 try{for(const f of files){try{const doc=await E.load(await f.arrayBuffer());if(!doc.getPageCount())throw Error('empty');const v={name:f.name,doc};if(kind==='merge')queue.push(v);else{source=v;$('splitInfo').textContent=v.name+' · '+pages(doc.getPageCount());$('ranges').placeholder=doc.getPageCount()===1?'1':'1–'+doc.getPageCount();}}catch(e){errors.push(f.name+': '+(/encrypted/i.test(String(e))?'password-protected PDFs aren’t supported.':'couldn’t read this PDF.'));}}
 status(kind,errors.join('\n'),!!errors.length);}finally{busy=false;renderQueue();controls();}
}
for(const kind of ['merge','split']){const cap=kind[0].toUpperCase()+kind.slice(1), el=$(kind+'Drop'), f=$(kind+'In');$('add'+cap).onclick=()=>f.click();f.onchange=()=>{const items=Array.from(f.files);f.value='';void accept(kind,items)};
 el.ondragover=e=>{e.preventDefault();el.classList.add('active')};el.ondragleave=()=>el.classList.remove('active');el.ondrop=e=>{e.preventDefault();el.classList.remove('active');void accept(kind,Array.from(e.dataTransfer.files))};
}
document.querySelectorAll('[name=mode]').forEach(x=>x.onchange=()=>{$('rangeArea').hidden=x.value==='each';clear('split');status('split')});
$('ranges').oninput=()=>{clear('split');status('split')};$('mergeName').oninput=()=>{clear('merge');status('merge')};
$('mergeGo').onclick=async()=>{if(busy||queue.length<2)return;busy=true;controls();clear('merge');status('merge','Merging PDFs…');try{const ordered=queue.map(v=>({doc:v.doc,pages:v.doc.getPageIndices()}));link('merge',await E.combine(ordered),base($('mergeName').value||'merged')+'.pdf');status('merge','Ready. Your merged PDF contains '+pages(ordered.reduce((s,v)=>s+v.pages.length,0))+'.')}catch(e){clear('merge');status('merge','Export failed. Try smaller PDFs.',true)}finally{busy=false;controls()}};
$('splitGo').onclick=async()=>{if(busy||!source)return;const n=source.doc.getPageCount(),mode=document.querySelector('[name=mode]:checked').value, name=base(source.name);clear('split');let groups;try{groups=mode==='each'?source.doc.getPageIndices().map(i=>[i]):E.parseRanges($('ranges').value,n);if(mode==='one')groups=[groups.flat()];if(groups.length>200)throw Error('Create up to 200 PDFs at a time. Use ranges for larger files.');}catch(e){status('split',e.message,true);return}
 busy=true;controls();status('split','Creating PDFs…');try{for(const [i,g] of groups.entries()){const ext=mode==='one'?'selected':mode==='each'?'page-'+(g[0]+1):'part-'+(i+1)+'-p'+(g[0]+1)+(g.length>1?'-'+(g.at(-1)+1):'');link('split',await E.combine([{doc:source.doc,pages:g}]),name+'-'+ext+'.pdf')}status('split','Ready. Created '+groups.length+' PDF'+(groups.length===1?'':'s')+'.')}catch(e){clear('split');status('split','Export failed. Try a smaller page range.',true)}finally{busy=false;controls()}};
$('demo').onclick=async()=>{if(busy)return;const kind=current;const generated=[]; for(const [name,labels] of [['example-a.pdf',['A1','A2','A3']],['example-b.pdf',['B1','B2']]]){const doc=await PDFLib.PDFDocument.create();for(const label of labels)doc.addPage([450,580]).drawText('Paper Studio example • '+label,{x:45,y:490,size:23});generated.push(new File([await doc.save()],name,{type:'application/pdf'}));}if(kind==='merge'){queue.length=0;await accept(kind,generated)}else{await accept(kind,[generated[0]]);$('ranges').value='1, 3';}};
renderQueue();controls();
