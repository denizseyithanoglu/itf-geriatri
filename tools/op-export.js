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
 const field=k=>val(k)||(k==='bmi'&&$('bmi').placeholder)||'Belirtilmemiş',line=k=>names[k]+': '+field(k),lines=ks=>ks.split(' ').map(line).join('\n');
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
 return keys.split(' ').map(k=>{
 const items=field(k).split(k==='hx'?/\n|;|,(?!\d)(?![^()]*\))/:/\n|;/).map(t=>t.trim().replace(/^(?:[-•*▪]|\d+[.)])\s+/,'')).filter(Boolean);
 return names[k]+'\n'+items.map(t=>'• '+t).join('\n')
 }).join('\n')
 }
 write(3,0,bullets('hx ops'),16);write(3,1,bullets('med stop'),16);write(4,1,bullets('chief story'),19);
 write(5,1,['dxdate','center','device','side'].map(line).join('     '),16);table(5,'d');
 const dxa=all(slides[5],'tbl')[0];
 all(dxa,'gridCol')[2].remove();
 all(dxa,'gridCol').forEach((col,i)=>col.setAttribute('w',[320,170,230][i]*9525));
 all(dxa,'tr').forEach((row,i)=>{
 const cells=all(row,'tc');cells[2].remove();
 if(!i){all(cells[3],'t')[0].textContent='BMD (g/cm²)';return}
 all(cells[0],'t')[0].textContent=areas[i-1];
 for(let j of [1,3]){let t=all(cells[j],'t')[0];if(!t.textContent.trim())t.textContent='Yok'}
 });

 ['fx','site','trauma','exclude'].forEach((k,j)=>write(5,j+2,line(k),16));
 const foot=sh(5)[1].cloneNode(true);
 all(foot,'cNvPr')[0].setAttribute('id','151');all(foot,'cNvPr')[0].setAttribute('name','DXA açıklaması');
 sh(5)[0].parentNode.append(foot);place(foot,90,665,1090,38);
 write(5,sh(5).length-1,'DXA tablosunda “Yok”, ilgili ölçüm değerinin girilmediğini belirtir.',12);
 write(6,5,val('dxnote')||line('dxdate')+'     '+line('center'),15);write(12,5,line('rdate')+'     '+line('rcenter'),16);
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
 for(let [index,ks] of [[6,['lum','fem','dxall']],[12,['dl','thor','lom','pa']]]){
 let active=ks.filter(k=>pics[k]),group=sh(index),n=active.length;
 if(!n&&!(index===12&&val('radnote'))&&!(index===6&&val('dxnote')))continue;
 const parent=group[0].parentNode;
 if(!n){
 write(index,1,index===12?val('radnote'):val('dxnote'),19);place(group[1],92,150,1095,440);
 if(index===6)write(6,5,line('dxdate')+'     '+line('center'),16);
 group.slice(2,5).forEach(a=>a.remove());continue
 }
 if(index===12&&val('radnote'))write(12,5,val('radnote')+'   '+line('rdate')+'   '+line('rcenter'),14);
 group.slice(1,5).forEach(a=>a.remove());
 active.forEach((key,j)=>{
 let cap=group[1].cloneNode(true),slot=1120/n,x=80+j*slot;
 all(cap,'cNvPr')[0].setAttribute('id',90+j);all(cap,'t')[0].textContent=$(key).parentElement.firstChild.textContent;
 if(n===4)for(let f of all(cap,'rPr'))f.setAttribute('sz',1550);
 place(cap,x,110,slot-8,53);parent.append(cap);
 insertPhoto(index,key,j,x,169,slot-12,434)
 })
 }
 write(7,1,'FRAX   '+(val('fdate')||'—')+'     Yaş   '+(val('fa')||field('age'))+'     Model   '+ (val('model')||'—')+'     KMY dahil   '+ (val('bmd')||'Belirsiz')+'     Glukokortikoid   '+ (val('gc')||'Belirsiz'),15);
 ['mof','hip'].forEach((k,j)=>{parts['ppt/media/image'+(j?'2':'')+'.png']=image($(k+'Chart'));write(7,2+2*j,names[k]+'   '+field(k),18);write(7,3+2*j,$(k+'Result').textContent,14)});
 write(7,6,$('overall').textContent,16);write(7,7,'NOGG 2024, Manual Data Entry ve Tablo 5. Birleşik Krallık eşikleri (%). '+(val('bmd')==='Hayır'?'KMY’siz FRAX.':'Renkli grafikler KMY dahilse geçerlidir. ')+(num('hip')>12&&val('bmd')!=='Hayır'?'Kalça grafiğinin üst sınırı genişletildi.':''),11);
 write(8,1,lines('smoke alcohol fall frail'),20);write(8,2,lines('app loss mna family'),20);write(9,1,lines('steroid duration infl dm meno liver endo mal'),18);
 write(10,1,lines('vit bind'),22);write(11,1,line('ldate'));write(11,2,line('wait'),16);table(11,'l');
 ['report','vertebra','grade','compare','extra'].forEach((k,j)=>write(13,j+1,line(k),17));
 write(14,1,lines('memory cog urine fecal constip sleep adl iadl'));table(15,'t');write(15,2,line('source'),16);write(15,3,line('unverified'),16);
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
 if(pics.blood){
 const frames=all(slides[11],'graphicFrame'),tab=all(frames[0],'tbl')[0];
 const rows=frames.flatMap(f=>all(f,'tr').slice(1)).filter(r=>all(r,'tc').slice(1).some(c=>c.textContent.trim()));
 all(tab,'tr').slice(1).forEach(r=>r.remove());frames[1].remove();
 if(!rows.length)frames[0].remove();
 else{
 rows.forEach(r=>tab.append(r));
 const count=rows.length+1,rh=Math.min(40,485/count);
 for(let node of all(tab,'t'))if(!node.textContent)node.textContent='\u00a0';
 for(let tr of all(tab,'tr')){tr.setAttribute('h',Math.floor(rh*9525));
 for(let prop of all(tr,'tcPr')){prop.setAttribute('marT',0);prop.setAttribute('marB',0)}
 for(let font of all(tr,'rPr'))font.setAttribute('sz',Math.min(1400,Math.floor(rh*1.08)*50))}
 place(frames[0],80,115,550,rh*count)
 }
 insertPhoto(11,'blood',0,rows.length?650:80,111,rows.length?550:1120,492)
 }
 for(let i=1;i<=17;i++)parts[path(i)]=serialize(slides[i]);
 return review?slides:zip(parts)
}
$('download').onclick=async()=>{
 const warn=t=>put('status',t);
 if(!$('verified').checked)return warn('Önce formun sonundaki kontrol kutusunu işaretleyin.');
 if(Object.keys(names).some(k=>sensitive(val(k))||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(val(k))))return warn('Olası kimlik bilgisi veya geçersiz karakter var. Alanları kontrol edin.');
 if(['mof','hip'].some(k=>val(k)&&!(num(k)>=0&&num(k)<=100&&validAge(fa()))))return warn('FRAX yaşı veya yüzdesi geçersiz. 07 bölümünü kontrol edin.');
 if(slots.some(k=>$(k).files.length&&!pics[k]))return warn('Görüntülerin yüklenmesini bekleyin.');
 try{
 $('download').disabled=true;let a=document.createElement('a');a.href=URL.createObjectURL(await deck());a.download='ITF-Osteoporoz-Konseyi.pptx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);warn('17 slayt hazır. Uzun metinlerin ve tabloların yerleşimini kontrol edin.')
 }catch(e){warn('PowerPoint oluşturulamadı. Güncel bir tarayıcı kullanın.');console.error(e.name)}
 finally{$('download').disabled=false}
};
