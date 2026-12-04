'use strict';
const PaperPreview=(()=>{
 let libPromise;const jobs=[];let active=0;
 function moduleURL(id){const data=atob(document.getElementById(id).textContent.trim()); return URL.createObjectURL(new Blob([Uint8Array.from(data,c=>c.charCodeAt(0))],{type:'text/javascript'}))}
 function library(){return libPromise??=(async()=>{const module=await import(moduleURL('pdfModule'));module.GlobalWorkerOptions.workerSrc=moduleURL('pdfWorker');return module})()}
 function getDoc(file){return file.preview??=(async()=>{const m=await library();return m.getDocument({data:file.bytes.slice(0),isEvalSupported:false,useSystemFonts:true,disableFontFace:false,enableXfa:false}).promise})()}
 async function render(file,index){const pdf=await getDoc(file);const pg=await pdf.getPage(index+1); const size=pg.getViewport({scale:1});const scale=Math.min(215/size.width,205/size.height,1.6);const vp=pg.getViewport({scale});const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.ceil(vp.width));canvas.height=Math.max(1,Math.ceil(vp.height));await pg.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport:vp}).promise;pg.cleanup();return canvas.toDataURL('image/jpeg',.82)}
 function pump(){while(active<2&&jobs.length){const job=jobs.shift();if(!job.el.isConnected)continue;active++;const {el,file,index}=job;file.thumbs??=new Map();if(!file.thumbs.has(index))file.thumbs.set(index,render(file,index));file.thumbs.get(index).then(url=>{if(el.isConnected){const img=document.createElement('img');img.alt='';img.src=url;el.replaceChildren(img)}}).catch(()=>{if(el.isConnected)el.textContent='Preview unavailable'}).finally(()=>{active--;pump()})}}
 const obs=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){obs.unobserve(e.target); if(e.target._preview&&e.target.isConnected)jobs.push(e.target._preview)}pump()},{rootMargin:'220px'}):null;
 function attach(el,file,index){el._preview={el,file,index};el.textContent='Loading preview…';if(obs)obs.observe(el);else{jobs.push(el._preview);queueMicrotask(pump)}}
 function clear(el){if(obs)for(const x of el.querySelectorAll('.thumb'))obs.unobserve(x);el.replaceChildren()}
 return {attach,clear};
})();
