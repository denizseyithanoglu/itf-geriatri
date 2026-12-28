'use strict';
const slots=['lum','fem','dxall','dl','thor','lom','pa','blood'];
$('saveCase').onclick=()=>{
 if(!$('verified').checked||Object.keys(names).some(k=>sensitive(val(k))))return put('fileStatus','Kimlik bilgilerini kaldırın ve formun sonundaki kontrol kutusunu işaretleyin.');
 if(slots.some(k=>$(k).files.length&&!pics[k]))return put('fileStatus','Görüntüleri bekleyin.');
 let data={format:'ITF-OP-1',fields:Object.fromEntries(Object.keys(names).filter(k=>val(k)).map(k=>[k,val(k)])),images:{}};
 for(let k of slots)if(pics[k])data.images[k]=pics[k].toDataURL();
 let a=document.createElement('a');a.download='Olgu.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);put('fileStatus','Yerel dosya hazır.')
};
$('openCase').onclick=()=>$('localFile').click();
$('localFile').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 if(f.size>65000000)throw Error();
 let obj=JSON.parse(await f.text());
 if(obj.format!=='ITF-OP-1'||!obj.fields||!obj.images||Object.entries(obj.fields).some(([k,v])=>!Object.hasOwn(names,k)||typeof v!=='string'||v.length>50000||sensitive(v)||($(k).tagName==='SELECT'&&![...$(k).options].some(o=>o.value===v))))throw Error();
 let loaded={};
 for(let k of slots){let str=obj.images[k];if(!str)continue;
 if(typeof str!=='string'||!str.startsWith('data:image/png;base64,iVBORw0KGgo'))throw Error();
 let data=bytes(str.slice(22)),info=new DataView(data.buffer);if(info.getUint32(16)>2000||info.getUint32(20)>2000)throw Error();
 let b=await createImageBitmap(new Blob([data],{type:'image/png'})),c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('2d').drawImage(b,0,0);b.close();loaded[k]=c}
 if((val('raw')||Object.keys(names).some(k=>val(k))||Object.keys(pics).length)&&!confirm('Açık olgu ve yapıştırılan not silinsin mi?'))return;
 form.reset();$('erase').click();prior=[];$('undo').disabled=true;
 for(let k of slots){delete pics[k];$('clear_'+k).hidden=!loaded[k];let im=$(k).nextElementSibling;im.removeAttribute('src');if(loaded[k]){pics[k]=loaded[k];im.src=loaded[k].toDataURL()}}
 for(let [k,v] of Object.entries(obj.fields))$(k).value=v;
 changed();syncReaders(true);put('fileStatus','Hasta dosyası açıldı. '+Object.keys(obj.fields).length+' alan, '+Object.keys(loaded).length+' görüntü. Önizle ile slaytları inceleyebilirsiniz.')
 }catch{put('fileStatus','Dosya açılamadı. Kimlik bilgilerini ve olgu dosyası biçimini kontrol edin.')}
};
let current=1,previewSlides;
function previewPage(){
 let page=$('page');page.replaceChildren();put('number',current+' / 17');$('back').disabled=current===1;$('next').disabled=current===17;
 let sl=previewSlides[current];
 for(let [i,sp] of all(sl,'sp').entries()){
 let txt=all(sp,'p').map(p=>all(p,'t').map(t=>t.textContent).join('')).join('\n').trim();
 if(txt){let n=el(i?'p':'h3',page,txt);n.style.whiteSpace='pre-wrap';n.style.overflowWrap='anywhere'}
 }
 for(let table of all(sl,'tbl')){let t=el('table',el('div',page,'','scroll'));all(table,'tr').forEach((tr,i)=>{let row=el('tr',t);for(let td of all(tr,'tc'))el(i?'td':'th',row,all(td,'t').map(x=>x.textContent).join(''))})}
 let imgs=current===6?[pics.lum,pics.fem,pics.dxall]:current===7?[$('mofChart'),$('hipChart')]:current===11?[pics.blood]:current===12?[pics.dl,pics.thor,pics.lom,pics.pa]:[];
 let g=el('div',page,'','grid');for(let c of imgs.filter(Boolean)){let im=el('img',g);im.style.width='100%';im.src=c.toDataURL()}
 $('view').scrollTop=0
}
$('preview').onclick=async()=>{try{previewSlides=await deck(true);current=1;previewPage();$('view').showModal()}catch{put('status','Önizleme açılamadı. Güncel bir tarayıcı kullanın.')}};
$('back').onclick=()=>{current--;previewPage()};$('next').onclick=()=>{current++;previewPage()};$('closeView').onclick=()=>$('view').close();
$('view').onclose=()=>{previewSlides=null;$('page').replaceChildren()};
