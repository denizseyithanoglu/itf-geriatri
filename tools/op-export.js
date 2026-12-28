'use strict';
// Tarayıcı içinde oluşturulan sıkıştırmasız ZIP. Hiçbir olgu bilgisi ağ üzerinden taşınmaz.
const enc=new TextEncoder(),crcTable=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n});
function zip(parts){
 let body=[],directory=[],offset=0,length=0,count=0;
 const words=(...values)=>{let a=new Uint8Array(values.length*2),v=new DataView(a.buffer);values.forEach((x,i)=>v.setUint16(i*2,x,true));return a};
 for(let [name,data] of Object.entries(parts)){
 let b=typeof data==='string'?enc.encode(data):data,n=enc.encode(name),l=b.length,c=-1;
 for(let x of b)c=crcTable[(c^x)&255]^(c>>>8);c=~c;
 let h=[20,0,0,0,33,c,c>>>16,l,l>>>16,l,l>>>16,n.length,0];
 body.push(words(0x4b50,0x0403,...h),n,b);
 directory.push(words(0x4b50,0x0201,20,...h,0,0,0,0,0,offset,offset>>>16),n);
 offset+=30+n.length+l;length+=46+n.length;count++
 }
 return new Blob([...body,...directory,words(0x4b50,0x0605,0,0,count,count,length,length>>>16,offset,offset>>>16,0)],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'})
}
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)),xml=t=>new DOMParser().parseFromString(t,'application/xml'),all=(n,k)=>Array.from(n.getElementsByTagNameNS('*',k)),serialize=x=>new XMLSerializer().serializeToString(x);
async function deck(review=false){
 await artReady;update();
 const buffer=new Blob([bytes(packed)]).stream().pipeThrough(new DecompressionStream('gzip')),parts=JSON.parse(await new Response(buffer).text());
 const path=i=>'ppt/slides/slide'+i+'.xml',slides=Array.from({length:18},(_,i)=>i?xml(parts[path(i)]):null),sh=i=>all(slides[i],'sp');
 const field=k=>val(k)||(k==='bmi'&&$('bmi').placeholder)||'',line=k=>field(k)?names[k]+': '+field(k):'',lines=ks=>ks.split(' ').map(line).filter(Boolean).join('\n');
 const A='http://schemas.openxmlformats.org/drawingml/2006/main';
 function write(i,j,text,size=18){
 let sp=sh(i)[j],body=all(sp,'txBody')[0],doc=slides[i],make=k=>doc.createElementNS(A,'a:'+k);
 all(body,'p').forEach(p=>p.remove());
 let bp=all(body,'bodyPr')[0];if(bp){bp.replaceChildren(make('normAutofit'));bp.setAttribute('anchor','t')}
 for(let t of text.split('\n')){
 let p=make('p'),pr=make('pPr'),r=make('r'),rp=make('rPr'),v=make('t');
 let bullet=t.startsWith('• ');
 pr.setAttribute('marL',bullet?235000:0);pr.setAttribute('indent',bullet?-210000:0);
 if(bullet){let bu=make('buChar');bu.setAttribute('char','•');pr.append(bu);t=t.slice(2)}
 else{pr.append(make('buNone'));if((i===3||i===4)&&t)rp.setAttribute('b','1')}
 rp.setAttribute('sz',size*100);rp.setAttribute('lang','tr-TR');v.textContent=t;r.append(rp,v);p.append(pr,r);body.append(p)}
 }
 function table(i,prefix){
 let index=0;for(let t of all(slides[i],'tbl'))for(let row of all(t,'tr').slice(1)){
 all(row,'tc').slice(1).forEach((cell,j)=>{let k=prefix+index+'_'+j;all(cell,'t')[0].textContent=val(k)});index++}}
 write(1,2,line('day'),16);write(2,0,lines('code sex age height weight bmi'),25);
 function bullets(keys){
 return keys.split(' ').filter(field).map(k=>{
 const items=field(k).split(['hx','ops','med'].includes(k)?/\n|;|,(?!\d)(?![^()]*\))/:/\n|;/).map(t=>t.trim().replace(/^(?:[-•*▪]|\d+[.)])\s+/,'')).filter(Boolean);
 return names[k]+'\n'+items.map(t=>'• '+t).join('\n')
 }).join('\n')
 }
 write(3,0,bullets('hx ops'),bullets('hx ops').length>380?13:16);write(3,1,bullets('med stop'),16);write(4,1,bullets('chief story'),19);
 write(5,1,['dxdate','center','device','side'].map(line).filter(Boolean).join('     '),16);table(5,'d');
 const dxa=all(slides[5],'tbl')[0];
 all(dxa,'gridCol')[2].remove();
 all(dxa,'gridCol').forEach((col,i)=>col.setAttribute('w',[320,170,230][i]*9525));
 all(dxa,'tr').forEach((row,i)=>{
 const cells=all(row,'tc');cells[2].remove();
 if(!i){all(cells[3],'t')[0].textContent='BMD (g/cm²)';return}
 all(cells[0],'t')[0].textContent=areas[i-1];

 });

 ['fx','site','trauma','exclude'].forEach((k,j)=>write(5,j+2,line(k),16));
 write(6,1,val('dxnote'),19);write(12,1,val('radnote'),19);write(12,5,lines('rdate rcenter'),16);
 for(const i of [6,12]){
  const group=sh(i);place(group[1],92,150,1095,440);group.slice(2,i===6?6:5).forEach(a=>a.remove())
 }
 function image(c){return bytes(c.toDataURL('image/png').split(',')[1])}
 function place(n,x,y,w,h){
 let tr=all(n,'xfrm')[0];
 for(let [k,v] of Object.entries({x,y,cx:w,cy:h}))all(tr,k.startsWith('c')?'ext':'off')[0].setAttribute(k,Math.round(v*9525))
 }
 function insertPhoto(index,key,j,x,y,width,height){
 const c=pics[key],file='ppt/media/'+key+'.png',rel='ppt/slides/_rels/slide'+index+'.xml.rels',rels=xml(parts[rel]);
 parts[file]=image(c);
 let row=rels.documentElement.appendChild(rels.createElementNS(rels.documentElement.namespaceURI,'Relationship'));
 row.setAttribute('Id','r'+key);row.setAttribute('Target','/'+file);row.setAttribute('Type','http://schemas.openxmlformats.org/officeDocument/2006/relationships/image');
 parts[rel]=serialize(rels);
 let pic=all(slides[7],'pic')[0].cloneNode(true),nv=all(pic,'cNvPr')[0];nv.setAttribute('id',100+j);nv.setAttribute('name',key);
 all(pic,'blip')[0].setAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','r:embed','r'+key);
 let ratio=Math.min(width/c.width,height/c.height),w=c.width*ratio,h=c.height*ratio;
 place(pic,x+(width-w)/2,y+(height-h)/2,w,h);
 sh(index)[0].parentNode.append(pic)
 }
 const rel=i=>'ppt/slides/_rels/slide'+i+'.xml.rels',after={};
 for(const [anchor,ids] of [[6,['lum','fem','dxall']],[7,['frax']],[11,['blood']],[12,['dl','thor','lom','pa']]]){
  after[anchor]=[];
  for(const id of ids){
   const keys=photoKeys(id);
   keys.forEach((key,j)=>{
    const index=slides.length;slides.push(xml(parts[path(6)]));parts[rel(index)]=parts[rel(6)];
    after[anchor].push(index);sh(index).slice(1).forEach(a=>a.remove());
    write(index,0,(id==='frax'?'FRAX sonucu':photoLabels[id])+(keys.length>1?'   '+(j+1)+' / '+keys.length:''),27);
    insertPhoto(index,key,0,67,104,1146,575);slides[index].photos=[pics[key]]
   })
  }
 }
 const results=['mof','hip'],graphs=all(slides[7],'pic');
 slides[7].photos=[];
 write(7,1,[line('fdate'),(val('fa')||val('age'))?'Yaş '+(val('fa')||val('age')):'',line('model'),line('bmd'),line('gc')].filter(Boolean).join('    '),14);
 results.forEach((k,j)=>{
  const valid=field(k)&&validAge(fa())&&num(k)>=0&&num(k)<=100;
  if(valid){
   const chart=$(k+'Chart');slides[7].photos.push(chart);parts['ppt/media/image'+(j?'2':'')+'.png']=image(chart)
  }else graphs[j].remove();
  write(7,2+2*j,line(k),18);write(7,3+2*j,valid?$(k+'Result').textContent:'',14)
 });
 write(7,6,results.every(field)&&val('bmd')?$('overall').textContent:'',16);
 write(7,7,slides[7].photos.length?'NOGG 2024, Manual Data Entry ve Tablo 5. Birleşik Krallık eşikleri (%). '+(val('bmd')==='Hayır'?'KMY’siz FRAX.':'Renkli grafikler KMY dahilse geçerlidir. ')+(num('hip')>12&&val('bmd')!=='Hayır'?'Kalça grafiğinin üst sınırı genişletildi.':''):'',11);
 write(8,1,lines('smoke alcohol'),20);write(8,2,line('family'),20);write(9,1,lines('steroid duration infl dm meno liver endo mal'),18);
 write(10,1,lines('vit bind'),22);write(11,1,line('ldate'));write(11,2,line('wait'),16);table(11,'l');
 ['report','vertebra','grade','compare','extra'].forEach((k,j)=>write(13,j+1,line(k),17));
 // One section in form order. Keep each finding intact when continuing on another slide.
 const pages=[[]];let cost=0;
 const longGss=gssKeys.filter(field).length>15;
 for(const key of gssKeys.filter(field)){
  const text=line(key),rows=text.split('\n').reduce((n,v)=>n+Math.ceil(v.length/80),0);
  if(cost&&(cost+rows>15||(longGss&&key==='urine'&&cost>=7))){pages.push([]);cost=0}
  pages.at(-1).push(text);cost+=rows
 }
 after[14]=[];
 pages.forEach((page,j)=>{
  const i=j?slides.length:14;
  if(j){slides.push(xml(parts[path(14)]));parts[rel(i)]=parts[rel(14)];after[14].push(i)}
  write(i,0,'Geriatrik sendromlar'+(pages.length>1?'   '+(j+1)+' / '+pages.length:''),30);
  write(i,1,page.join('\n'),18)
 });
 write(15,1,'');table(15,'t');write(15,2,line('source'),16);write(15,3,line('unverified'),16);
 ['question','limits','choices'].forEach((k,j)=>write(16,j+1,line(k),19));write(17,1,val('decision'),22);
 // The source template stays unchanged. Style only the generated table cells.
 for(let i of [5,11,15])for(let cell of all(slides[i],'tc')){
 let pr=all(cell,'tcPr')[0];
 for(let color of all(pr,'srgbClr'))color.setAttribute('val','FFFFFF');
 for(let r of all(cell,'rPr'))for(let color of all(r,'srgbClr'))color.setAttribute('val','000000');
 for(let side of ['L','R','T','B']){
 let line=slides[i].createElementNS(A,'a:ln'+side);line.setAttribute('w','6350');
 let fill=slides[i].createElementNS(A,'a:solidFill'),color=slides[i].createElementNS(A,'a:srgbClr');color.setAttribute('val','000000');
 fill.append(color);line.append(fill);pr.insertBefore(line,all(pr,'solidFill').at(-1))}
 }
 // Retain only rows with measurements and columns with at least one entry.
 for(const i of [5,11,15])for(const frame of all(slides[i],'graphicFrame')){
  const cells=r=>all(r,'tc'),rows=()=>all(frame,'tr');
  rows().slice(1).forEach(r=>{if(!cells(r).slice(1).some(c=>c.textContent.trim()))r.remove()});
  if(rows().length<2){frame.remove();continue}
  const cols=all(frame,'gridCol'),width=cols.reduce((a,c)=>a+Number(c.getAttribute('w')),0);
  for(let j=cols.length-1;j>0;j--)if(!rows().slice(1).some(r=>cells(r)[j].textContent.trim())){
   cols[j].remove();rows().forEach(r=>cells(r)[j].remove())
  }
  const remain=all(frame,'gridCol'),sum=remain.reduce((a,c)=>a+Number(c.getAttribute('w')),0);
  for(const col of remain)col.setAttribute('w',Math.round(width*Number(col.getAttribute('w'))/sum));
  all(all(frame,'xfrm')[0],'ext')[0].setAttribute('cy',rows().reduce((a,r)=>a+Number(r.getAttribute('h')),0))
 }
 const order=[1];
 for(let i=1;i<=17;i++){
  const content=sh(i).slice(i===2||i===3?0:1).some(n=>n.textContent.trim())||all(slides[i],'tbl').length;
  sh(i).filter(n=>!n.textContent.trim()).forEach(n=>n.remove());
  if(i>1&&(i===7?['mof','hip','fa','fdate','model','bmd','gc'].some(field):content))order.push(i);
  order.push(...(after[i]||[]))
 }
 if(review)return [null,...order.map(i=>slides[i])];
 const presentation='ppt/presentation.xml',relationships='ppt/_rels/presentation.xml.rels',types='[Content_Types].xml';
 const main=xml(parts[presentation]),rels=xml(parts[relationships]),manifest=xml(parts[types]);
 const list=all(main,'sldIdLst')[0],sid=list.firstElementChild.cloneNode(false);
 const relation=all(rels,'Relationship').find(n=>n.getAttribute('Type').endsWith('/slide')).cloneNode(false);
 const override=all(manifest,'Override').find(n=>n.getAttribute('PartName')==='/'+path(1)).cloneNode(false);
 list.replaceChildren();
 for(const r of all(rels,'Relationship'))if(r.getAttribute('Type').endsWith('/slide'))r.remove();
 for(const r of all(manifest,'Override'))if(/^\/ppt\/(slides|notesSlides)\//.test(r.getAttribute('PartName')))r.remove();
 const slideRels=slides.map((sl,i)=>i?xml(parts[rel(i)]):null);
 for(const k of Object.keys(parts))if(/^ppt\/(slides|notesSlides)\//.test(k))delete parts[k];
 const media=new Set();
 order.forEach((i,j)=>{
  const n=j+1,id='rIdOp'+n,node=sid.cloneNode(false),r=relation.cloneNode(false),type=override.cloneNode(false);
  node.setAttribute('id',255+n);node.setAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','r:id',id);list.append(node);
  r.setAttribute('Id',id);r.setAttribute('Target','/'+path(n));rels.documentElement.append(r);
  type.setAttribute('PartName','/'+path(n));manifest.documentElement.append(type);
  const links=slideRels[i],used=all(slides[i],'blip').map(b=>b.getAttribute('r:embed'));
  for(const link of all(links,'Relationship')){
   const kind=link.getAttribute('Type');
   if(kind.endsWith('/notesSlide'))link.remove();
   if(kind.endsWith('/image')){
    if(!used.includes(link.getAttribute('Id')))link.remove();
    else media.add(link.getAttribute('Target').slice(1))
   }
  }
  parts[path(n)]=serialize(slides[i]);parts[rel(n)]=serialize(links)
 });
 for(const k of Object.keys(parts))if(k.startsWith('ppt/media/')&&!media.has(k))delete parts[k];
 parts[presentation]=serialize(main);parts[relationships]=serialize(rels);parts[types]=serialize(manifest);
 parts['docProps/app.xml']=parts['docProps/app.xml'].replace(/<Slides>\d+<\/Slides>/,'<Slides>'+order.length+'</Slides>').replace(/<Notes>\d+<\/Notes>/,'<Notes>0</Notes>');
 return zip(parts)
}
$('download').onclick=async()=>{
 const warn=t=>put('status',t);
 if(!Object.keys(pics).length&&!Object.keys(names).some(k=>$(k).type!=='hidden'&&val(k)))return warn('Sunum için önce en az bir alan doldurun.');
 if(!$('verified').checked)return warn('Önce formun sonundaki kontrol kutusunu işaretleyin.');
 if(Object.keys(names).some(k=>sensitive(val(k))||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(val(k))))return warn('Olası kimlik bilgisi veya geçersiz karakter var. Alanları kontrol edin.');
 if(['mof','hip'].some(k=>val(k)&&!(num(k)>=0&&num(k)<=100&&validAge(fa()))))return warn('FRAX yaşı veya yüzdesi geçersiz. 07 bölümünü kontrol edin.');
 if(loadingPhotos)return warn('Görüntülerin yüklenmesini bekleyin.');
 try{
 $('download').disabled=true;let a=document.createElement('a');a.href=URL.createObjectURL(await deck());a.download='ITF-Osteoporoz-Konseyi.pptx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);warn('Sunum hazır. Uzun metinlerin ve tabloların yerleşimini kontrol edin.')
 }catch(e){warn('PowerPoint oluşturulamadı. Güncel bir tarayıcı kullanın.');console.error(e.name)}
 finally{$('download').disabled=false}
};
