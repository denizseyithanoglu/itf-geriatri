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
// GIFs belong only to the current session. Never send them through the PNG
// canvas, OCR, draft storage, or JSON export.
const mrClips=new Map();
function setupMR(){
 const area=el('div',radio);
 el('h3',area,'Lomber MRG');
 el('p',area,'Her karede kimlik bilgilerini kontrol edin. Her yön için bir hareketli GIF seçebilirsiniz (en fazla 32 MB). GIF’ler yalnızca bu oturumda ve indirdiğiniz PowerPoint sunumunda yer alır. Taslak veya JSON açtığınızda GIF’leri yeniden seçin.');
 const grid=el('div',area,'','grid');
 for(const [key,title] of [['sag','Lomber MRG (sagittal)'],['ax','Lomber MRG (aksiyel)']]){
  const box=el('div',grid),pick=el('input',el('label',box,title));
  pick.type='file';pick.accept='image/gif';pick.id='mr-'+key;
  const note=el('p',box),view=el('div',box),remove=el('button',box,'GIF’i kaldır');
  note.setAttribute('role','status');remove.type='button';remove.hidden=true;
  let revision=0;
  function clear(){
   revision++;pick.value='';view.replaceChildren();remove.hidden=true;note.textContent='';
   const old=mrClips.get(key);if(old)URL.revokeObjectURL(old.url);
   mrClips.delete(key);
  }
  remove.onclick=()=>{clear();changed()};
  form.addEventListener('reset',clear);
  pick.onchange=async()=>{
   const f=pick.files[0];if(!f)return;
   clear();changed();const ticket=revision;
   let url;loadingPhotos++;pick.disabled=true;
   try{
    if(f.size>32*1024*1024)throw Error();
    const data=new Uint8Array(await f.arrayBuffer());
    if(!/^GIF8[79]a$/.test(String.fromCharCode(...data.slice(0,6))))throw Error();
    const w=data[6]+256*data[7],h=data[8]+256*data[9];
    if(!w||!h||w*h>16777216)throw Error();
    url=URL.createObjectURL(new Blob([data],{type:'image/gif'}));
    const im=new Image();im.src=url;im.alt=title;im.style.cssText='width:100%;max-height:340px;object-fit:contain';
    await im.decode();
    if(ticket!==revision)return;
    mrClips.set(key,{title,data,width:w,height:h,url,toDataURL(){return this.url}});
    url=null;view.append(im);remove.hidden=false;note.textContent='Slayt gösterisinde hareketi kontrol edin.';
   }catch{if(ticket===revision)note.textContent='GIF okunamadı. Geçerli bir GIF seçin (en fazla 32 MB ve 16 megapiksel).'}
   finally{if(url)URL.revokeObjectURL(url);loadingPhotos--;pick.disabled=false;changed()}
  }
 }
}
setupMR();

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
 let diagnoses=false;
 for(let t of text.split('\n')){
 let p=make('p'),pr=make('pPr'),r=make('r'),rp=make('rPr'),v=make('t');
 let detail=t.startsWith('◦ '),bullet=detail||t.startsWith('• ');
 if(!bullet)diagnoses=t===names.hx;
 if(bullet&&i===3&&diagnoses)rp.setAttribute('b',detail?'0':'1');
 if(detail){pr.setAttribute('lvl','1');rp.setAttribute('b','0')}
 if(bullet&&i===4&&/\b(?:kirigi|kirik|osteoporozu|osteoporoz oykusu)\b/.test(fold(t)))rp.setAttribute('b','1');
 pr.setAttribute('marL',detail?685800:bullet?235000:0);pr.setAttribute('indent',bullet?-210000:0);
 if(bullet){let bu=make('buChar');bu.setAttribute('char','•');pr.append(bu);t=t.slice(2)}
 else{pr.append(make('buNone'));if((i===3||i===4)&&t)rp.setAttribute('b','1')}
 rp.setAttribute('sz',size*100);rp.setAttribute('lang','tr-TR');v.textContent=t;r.append(rp,v);p.append(pr,r);body.append(p);
 if(bullet&&diagnoses&&rp.getAttribute('b')==='1'&&t.includes(' (')){
  const pos=t.indexOf(' (');v.textContent=t.slice(0,pos);
  const tail=r.cloneNode(true);all(tail,'t')[0].textContent=t.slice(pos);all(tail,'rPr')[0].setAttribute('b','0');p.append(tail)
 }
 }
 }
 function table(i,prefix){
 let index=0;for(let t of all(slides[i],'tbl'))for(let row of all(t,'tr').slice(1)){
 all(row,'tc').slice(1).forEach((cell,j)=>{let k=prefix+index+'_'+j;all(cell,'t')[0].textContent=val(k)});index++}}
 write(1,2,line('day'),16);
 function bullets(keys){
 return keys.split(' ').filter(field).map(k=>{
 const items=field(k).split(/\n|;/).flatMap(row=>{
  if(!['hx','ops','med'].includes(k)||/^\s*(?:>|↳|◦|-)\s+/.test(row))return [row];
  return row.split(/,(?!\d)(?![^()]*\))(?![^\[\]]*\])(?!\s*(?:doz|süre|takip|günde)\b)/i)
 }).filter(t=>t.trim());
 let hasParent=false;
 const lines=items.map(t=>{
  const explicit=/^(?:\t| {2,}|\s*(?:>|↳|◦|-)\s+)/.test(t);
  const item=t.trim().replace(/^(?:[>↳◦•*▪-]|\d+[.)])\s+/,'');
  const auto=/^(?:(?:19|20)\d{2}(?:['’]|\b)|\d+\s+(?:yil|ay|hafta)\b|greft |pra |haftada |son \d|daha once |tedavi |takip |duzenli |tani tarihi|izlem |operasyon plan)/.test(fold(item));
  const detail=k==='hx'&&hasParent&&(explicit||auto);
  hasParent=true;
  return (detail?'◦ ':'• ')+item
 });
 return names[k]+'\n'+lines.join('\n')
 }).join('\n')
 }
 // Merge the demographic heading and the two history columns in the exported copy.
 const identity=[line('code'),field('age')&&field('age')+' yaş',field('sex').toLocaleLowerCase('tr')].filter(Boolean).join(', ');
 const measures=['height','weight','bmi'].map(line).filter(Boolean).join(', ');
 const leftText=bullets('hx ops'),rightText=bullets('med stop');
 const [leftBox,rightBox]=sh(3),tree=leftBox.parentNode;
 const top=identity?125:42,available=698-top;
 const leftWidth=rightText||measures?706:1234;
 const rightWidth=leftText?526:1234;
 const rightX=leftText?747:23;
 const textMeter=document.createElement('canvas').getContext('2d');
 function textFit(text,width,height,initial){
  for(let size=initial;size>=10;size-=0.5){
   textMeter.font='bold '+(size*4/3)+'px Arial';
   let space=0;
   for(const paragraph of text.split('\n')){
    let length=0,rows=1,limit=width-(paragraph.startsWith('◦ ')?102:58);
    for(const word of paragraph.split(/\s+/)){
     const advance=textMeter.measureText(word+' ').width;
     if(length+advance>limit){rows++;length=0}
     length+=advance
    }
    space+=size*1.65*rows+7
   }
   if(space<height-14)return size
  }
  return 10
 }
 function summaryBox(box,text,x,width,height,start){
  place(box,x,top,width,height);
  const size=textFit(text,width,height,start);
  write(3,sh(3).indexOf(box),text,size);
  for(const p of all(box,'p')){
   const pr=all(p,'pPr')[0],space=slides[3].createElementNS(A,'a:spcBef'),pts=slides[3].createElementNS(A,'a:spcPts');
   pts.setAttribute('val',size<12?'70':pr.getAttribute('lvl')==='1'?'220':'430');
   space.append(pts);pr.prepend(space)
  }
 }
 summaryBox(leftBox,leftText,23,leftWidth,available,16);
 const reserve=measures?78:0;
 summaryBox(rightBox,rightText,rightX,rightWidth,available,16);
 if(reserve&&rightText){
  const size=textFit(rightText,rightWidth,available-reserve,16);
  for(const pr of all(rightBox,'rPr'))pr.setAttribute('sz',size*100);
  all(rightBox,'bodyPr')[0].setAttribute('bIns',reserve*9525)
 }
 function plainBox(id,x,y,w,h,text,size){
  const box=sh(2)[0].cloneNode(true),nv=all(box,'cNvPr')[0];
  nv.setAttribute('id',id);nv.setAttribute('name',id===41?'Olgu bilgileri':'Antropometri');
  for(const node of [...all(box,'ph'),...all(box,'style'),...all(nv,'extLst')])node.remove();
  tree.append(box);place(box,x,y,w,h);write(3,sh(3).indexOf(box),text,size);
  return box
 }
 if(identity){
  const titleBox=plainBox(41,4,7,1270,85,identity,24);
  tree.insertBefore(titleBox,leftBox)
 }
 if(measures){
  const x=rightText&&leftText?rightX+5:747;
  const stats=plainBox(42,x,621,520,68,measures,textFit(measures,535,78,15));
  const run=all(stats,'r')[0],bmi=line('bmi'),before=bmi?measures.slice(0,-bmi.length):measures;
  if(before){
   all(run,'rPr')[0].setAttribute('b','0');all(run,'t')[0].textContent=before;
   if(bmi){
    const last=run.cloneNode(true);all(last,'rPr')[0].setAttribute('b','1');all(last,'t')[0].textContent=bmi;run.after(last)
   }
  }
 }
 slides[3].summary=true;
 write(4,1,bullets('chief story'),19);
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
 const clip=mrClips.get(key),c=clip||pics[key],file='ppt/media/'+key+(clip?'.gif':'.png'),rel='ppt/slides/_rels/slide'+index+'.xml.rels',rels=xml(parts[rel]);
 parts[file]=clip?clip.data:image(c);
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
   const keys=photoKeys(id),groups=[];
   for(let k=0;k<keys.length;k++){
    const a=pics[keys[k]],b=pics[keys[k+1]],pair=id==='blood'&&b&&a.width/a.height+b.width/b.height<=2.28;
    groups.push(pair?[keys[k],keys[++k]]:[keys[k]])
   }
   groups.forEach((group,j)=>{
    const index=slides.length;slides.push(xml(parts[path(6)]));parts[rel(index)]=parts[rel(6)];
    after[anchor].push(index);sh(index).slice(1).forEach(a=>a.remove());
    const imgs=group.map(k=>pics[k]),n=imgs.length;
    const ratio=imgs.reduce((sum,c)=>sum+c.width/c.height,0),portrait=n===1&&ratio<0.8;
    const label=(id==='frax'?'FRAX sonucu':id==='blood'?'Kan sonuçları':photoLabels[id])+(groups.length>1?'   '+(j+1)+' / '+groups.length:'');
    write(index,0,label,portrait?19:23);
    place(sh(index)[0],20,5,portrait?320:1230,portrait?180:54);
    const y=portrait?8:64,h=710-y,gap=14,w=portrait?600:1252-gap*(n-1);
    const height=Math.min(h,w/ratio);let left=(1280-height*ratio-gap*(n-1))/2;
    group.forEach((key,m)=>{
     const width=height*imgs[m].width/imgs[m].height;
     insertPhoto(index,key,m,left,y+(h-height)/2,width,height);left+=width+gap
    });
    slides[index].photos=imgs
   })
  }
 }
 for(const key of ['sag','ax']){
  const clip=mrClips.get(key);if(!clip)continue;
  const i=slides.length;slides.push(xml(parts[path(6)]));parts[rel(i)]=parts[rel(6)];
  sh(i).slice(1).forEach(a=>a.remove());
  write(i,0,clip.title,23);place(sh(i)[0],20,5,1230,54);
  insertPhoto(i,key,0,16,64,1248,646);
  slides[i].photos=[clip];after[12].push(i)
 }
 const results=['mof','hip'],graphs=all(slides[7],'pic');
 slides[7].photos=[];
 write(7,1,[line('fdate'),(val('fa')||val('age'))?'Yaş '+(val('fa')||val('age')):'',line('model'),line('bmd'),line('gc')].filter(Boolean).join('    '),14);
 results.forEach((k,j)=>{
  const valid=field(k)&&validAge(fa())&&num(k)>=0&&num(k)<=100;
  if(valid){
   const chart=$(k+'Chart');
   place(graphs[j],112+j*556,197,410,371.56);slides[7].photos.push(chart);parts['ppt/media/image'+(j?'2':'')+'.png']=image(chart)
  }else graphs[j].remove();
  place(sh(7)[2+2*j],96+j*556,155,544,41);write(7,2+2*j,line(k),18);write(7,3+2*j,valid?$(k+'Result').textContent:'',14)
 });
 write(7,6,results.every(field)&&val('bmd')?$('overall').textContent:'',16);
 write(7,7,slides[7].photos.length?'NOGG 2024, Manual Data Entry ve Tablo 5. Birleşik Krallık eşikleri (%). '+(val('bmd')==='Hayır'?'KMY’siz FRAX.':'Renkli grafikler KMY dahilse geçerlidir. ')+(num('hip')>12&&val('bmd')!=='Hayır'?'Kalça grafiğinin üst sınırı genişletildi.':''):'',11);
 write(8,1,lines('smoke alcohol'),20);write(8,2,line('family'),20);write(9,1,lines('steroid duration infl dm meno liver endo mal'),18);
 write(10,1,lines('vit bind'),22);write(11,1,line('ldate'));write(11,2,line('wait'),16);table(11,'l');
 ['report','vertebra','grade','compare','extra'].forEach((k,j)=>write(13,j+1,line(k),17));
 // Keep the fracture history and associated risk factors next to DXA if they fit.
 const riskKeys=['smoke','alcohol','family'].filter(field);
 const fxKeys=['fx','site','trauma','exclude'].filter(field);
 const combined=fxKeys.concat(riskKeys);
 const compact=combined.reduce((n,k)=>n+Math.ceil(line(k).length/31),0)<=15;
 if(compact&&riskKeys.length){
  const box=sh(5)[2];
  sh(5).slice(3).forEach(n=>n.remove());place(box,834,174,392,495);
  const text=[...fxKeys.map(line),'','Kırık risk faktörleri',...riskKeys.map(line)].join('\n').trim();
  write(5,2,text,16);
  for(const run of all(box,'r'))if(run.textContent==='Kırık risk faktörleri'||['fx','site','family'].some(k=>line(k)===run.textContent&&field(k)&&!/^(-|yok|hayir)/.test(fold(field(k)))))all(run,'rPr')[0].setAttribute('b','1');
  write(8,1,'');write(8,2,'')
 }
 // Balance complete GSS findings across two text boxes. No finding is omitted.
 const findings=gssKeys.filter(field);
 const meter=document.createElement('canvas').getContext('2d');
 function fitGss(size){
  const heights=findings.map(k=>{
   meter.font=(gssBold(k)?'bold ':'')+size*4/3+'px Arial';
   let width=0,rows=1;
   for(const word of line(k).split(/\s+/)){
    const w=meter.measureText(word+' ').width;
    if(width+w>538){rows++;width=0}
    width+=w
   }
   return rows*size*1.8+6
  });
  let best=Infinity,split=0,used=0,total=heights.reduce((a,b)=>a+b,0);
  heights.forEach((h,i)=>{used+=h;const height=Math.max(used,total-used);if(height<best){best=height;split=i+1}});
  return {height:best,split}
 }
 let size=19,fit=fitGss(size);
 while(size>10&&fit.height>548)fit=fitGss(--size);
 write(14,0,'Geriatrik sendromlar',30);
 const shape=sh(14)[1],parent=shape.parentNode;
 shape.remove();
 const columns=findings.length<=9&&fit.height<300?[findings]:[findings.slice(0,fit.split),findings.slice(fit.split)];
 columns.forEach((keys,j)=>{
  if(!keys.length)return;
  const box=sh(6)[1].cloneNode(true);
  all(box,'cNvPr')[0].setAttribute('id',80+j);parent.append(box);
  place(box,58+j*594,121,columns.length===1?1164:576,560);
  write(14,j+1,keys.map(line).join('\n'),size);
  all(box,'p').forEach((p,n)=>{
   const pr=all(p,'pPr')[0],spacing=slides[14].createElementNS(A,'a:spcAft'),points=slides[14].createElementNS(A,'a:spcPts');
   points.setAttribute('val','340');spacing.append(points);pr.prepend(spacing);
   const k=keys[n],bold=gssBold(k),run=all(p,'r')[0];
   all(run,'rPr')[0].setAttribute('b',bold?'1':'0');
   if(bold&&!val('em_'+k)){
    const text=run.textContent,match=fold(text).match(/(?:yok\s*(?=\()|normal\.\s*|yok fakat\s+)/);
    if(match){
     const cut=match.index+match[0].length,tail=run.cloneNode(true);
     all(run,'rPr')[0].setAttribute('b','0');all(run,'t')[0].textContent=text.slice(0,cut);
     all(tail,'t')[0].textContent=text.slice(cut);p.append(tail)
    }
   }
  })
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
 let labIndex=0;
 for(const tab of all(slides[11],'tbl'))for(const row of all(tab,'tr').slice(1)){
  const cells=all(row,'tc'),idx=labIndex++;
  if(priorityLabs.has(idx))for(const cell of cells.slice(0,2))for(const pr of all(cell,'rPr'))pr.setAttribute('b','1');
  const sample=all(cells[1],'r')[0];
  if(!sample)continue;
  for(const part of labRuns(idx)){
   const run=sample.cloneNode(true);all(run,'t')[0].textContent=part.text;
   all(run,'srgbClr')[0].setAttribute('val',labColors[part.tone]||'000000');sample.before(run)
  }
  sample.remove()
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
 for(const i of [1,3,4,14,5,6,12,7,8,9,10,11,13,15,16,17]){
  if(i===7)order.push(...after[7]);
  const content=sh(i).slice(i===2||i===3?0:1).some(n=>n.textContent.trim())||all(slides[i],'tbl').length;
  sh(i).filter(n=>!n.textContent.trim()).forEach(n=>n.remove());
  if(i>1&&(i===7?['mof','hip','fa','fdate','model','bmd','gc'].some(field):content))order.push(i);
  if(i!==7)order.push(...(after[i]||[]))
 }
 if(review)return [null,...order.map(i=>slides[i])];
 const presentation='ppt/presentation.xml',relationships='ppt/_rels/presentation.xml.rels',types='[Content_Types].xml';
 const main=xml(parts[presentation]),rels=xml(parts[relationships]),manifest=xml(parts[types]);
 if(mrClips.size&&!all(manifest,'Default').some(e=>e.getAttribute('Extension')?.toLowerCase()==='gif')){
  const root=manifest.documentElement,t=manifest.createElementNS(root.namespaceURI,'Default');
  t.setAttribute('Extension','gif');t.setAttribute('ContentType','image/gif');root.prepend(t)
 }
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
 if(!mrClips.size&&!Object.keys(pics).length&&!Object.keys(names).some(k=>$(k).type!=='hidden'&&val(k)))return warn('Sunum için önce en az bir alan doldurun.');
 if(!$('verified').checked)return warn('Önce formun sonundaki kontrol kutusunu işaretleyin.');
 if(Object.keys(names).some(k=>sensitive(val(k))||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(val(k))))return warn('Olası kimlik bilgisi veya geçersiz karakter var. Alanları kontrol edin.');
 if(['mof','hip'].some(k=>val(k)&&!(num(k)>=0&&num(k)<=100&&validAge(fa()))))return warn('FRAX yaşı veya yüzdesi geçersiz. 07 bölümünü kontrol edin.');
 if(loadingPhotos)return warn('Görüntülerin yüklenmesini bekleyin.');
 try{
 $('download').disabled=true;let a=document.createElement('a');a.href=URL.createObjectURL(await deck());a.download='ITF-Osteoporoz-Konseyi.pptx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);warn('Sunum hazır. Uzun metinlerin ve tabloların yerleşimini kontrol edin.')
 }catch(e){warn('PowerPoint oluşturulamadı. Güncel bir tarayıcı kullanın.');console.error(e.name)}
 finally{$('download').disabled=false}
};

