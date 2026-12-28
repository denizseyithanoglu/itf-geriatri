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
 pr.setAttribute('marL',0);pr.setAttribute('indent',0);pr.append(make('buNone'));rp.setAttribute('sz',size*100);rp.setAttribute('lang','tr-TR');v.textContent=t;r.append(rp,v);p.append(pr,r);body.append(p)}
 }
 function table(i,prefix){
 let index=0;for(let t of all(slides[i],'tbl'))for(let row of all(t,'tr').slice(1)){
 all(row,'tc').slice(1).forEach((cell,j)=>{let k=prefix+index+'_'+j;all(cell,'t')[0].textContent=val(k)});index++}}
 write(1,2,line('day'),16);write(2,0,lines('code sex age height weight bmi'),25);
 write(3,0,lines('hx ops'),16);write(3,1,lines('med stop'),16);write(4,1,lines('chief story'),20);
 write(5,1,['dxdate','center','device','side'].map(line).join('     '),16);table(5,'d');
 ['fx','site','trauma','exclude'].forEach((k,j)=>write(5,j+2,line(k),16));
 write(6,5,val('dxnote')||line('dxdate')+'     '+line('center'),15);write(12,5,line('rdate')+'     '+line('rcenter'),16);
 if(pics.pa){
 const group=sh(12),cap=group[1].cloneNode(true);
 all(cap,'cNvPr')[0].setAttribute('id','93');all(cap,'t')[0].textContent='PA akciğer grafisi';group[1].parentNode.append(cap);
 [group[1],group[3],cap].forEach((n,j)=>{all(n,'off')[0].setAttribute('x',(82+375*j)*9525);all(n,'ext')[0].setAttribute('cx',365*9525)})
 }
 function image(c){return bytes(c.toDataURL('image/png').split(',')[1])}
 for(let [index,ks] of [[6,['lum','fem']],[12,pics.pa?['thor','lom','pa']:['thor','lom']]]){
 let rel='ppt/slides/_rels/slide'+index+'.xml.rels',rels=xml(parts[rel]);
 for(let [j,key] of ks.entries()){
 let c=pics[key];if(!c)continue;
 let file='ppt/media/'+key+'.png';parts[file]=image(c);
 let row=rels.documentElement.appendChild(rels.createElementNS(rels.documentElement.namespaceURI,'Relationship'));
 row.setAttribute('Id','r'+key);row.setAttribute('Target','/'+file);row.setAttribute('Type','http://schemas.openxmlformats.org/officeDocument/2006/relationships/image');
 let pic=all(slides[7],'pic')[0].cloneNode(true),nv=all(pic,'cNvPr')[0];nv.setAttribute('id',100+j);nv.setAttribute('name',key);
 all(pic,'blip')[0].setAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','r:embed','r'+key);
 let triple=index===12&&pics.pa,slot=triple?355:530,ratio=Math.min(slot/c.width,437/c.height),w=c.width*ratio,h=c.height*ratio;
 let tr=all(pic,'xfrm')[0];for(let [k,v] of Object.entries({x:85+j*(triple?375:565)+(slot-w)/2,y:168+(437-h)/2,cx:w,cy:h}))all(tr,k.startsWith('c')?'ext':'off')[0].setAttribute(k,Math.round(v*9525));
 if(j===2)sh(index)[0].parentNode.append(pic);else sh(index).find(sp=>all(sp,'ph')[0]?.getAttribute('idx')===String(10+j)).replaceWith(pic)
 }
 parts[rel]=serialize(rels)}
 write(7,1,'FRAX   '+(val('fdate')||'—')+'     Yaş   '+(val('fa')||field('age'))+'     Model   '+ (val('model')||'—')+'     KMY dahil   '+ (val('bmd')||'Belirsiz')+'     Glukokortikoid   '+ (val('gc')||'Belirsiz'),15);
 ['mof','hip'].forEach((k,j)=>{parts['ppt/media/image'+(j?'2':'')+'.png']=image($(k+'Chart'));write(7,2+2*j,names[k]+'   '+field(k),18);write(7,3+2*j,$(k+'Result').textContent,14)});
 write(7,6,$('overall').textContent,16);write(7,7,'NOGG 2024, Tablo 5. Birleşik Krallık eşikleri (%). Çizgiler tablo noktalarını birleştirir. Klinik karar için konsey değerlendirmesi gerekir.',11);
 write(8,1,lines('smoke alcohol fall frail'),20);write(8,2,lines('app loss mna family'),20);write(9,1,lines('steroid duration infl dm meno liver endo mal'),18);
 write(10,1,lines('vit bind'),22);write(11,1,line('ldate'));write(11,2,line('wait'),16);table(11,'l');
 ['report','vertebra','grade','compare','extra'].forEach((k,j)=>write(13,j+1,line(k),17));
 write(14,1,lines('memory cog urine fecal constip sleep adl iadl'));table(15,'t');write(15,2,line('source'),16);write(15,3,line('unverified'),16);
 ['question','limits','choices'].forEach((k,j)=>write(16,j+1,line(k),19));write(17,1,val('decision'),22);
 for(let i=1;i<=17;i++)parts[path(i)]=serialize(slides[i]);
 return review?slides:zip(parts)
}
$('download').onclick=async()=>{
 const warn=t=>put('status',t);
 if(!$('verified').checked)return warn('Önce formun sonundaki kontrol kutusunu işaretleyin.');
 if(Object.keys(names).some(k=>sensitive(val(k))||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(val(k))))return warn('Olası kimlik bilgisi veya geçersiz karakter var. Alanları kontrol edin.');
 if(['mof','hip'].some(k=>val(k)&&!(num(k)>=0&&num(k)<=100&&validAge(fa()))))return warn('FRAX yaşı veya yüzdesi geçersiz. 07 bölümünü kontrol edin.');
 if(['lum','fem','thor','lom','pa'].some(k=>$(k).files.length&&!pics[k]))return warn('Görüntülerin yüklenmesini bekleyin.');
 try{
 $('download').disabled=true;let a=document.createElement('a');a.href=URL.createObjectURL(await deck());a.download='ITF-Osteoporoz-Konseyi.pptx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);warn('17 slayt hazır. Uzun metinlerin ve tabloların yerleşimini kontrol edin.')
 }catch(e){warn('PowerPoint oluşturulamadı. Güncel bir tarayıcı kullanın.');console.error(e.name)}
 finally{$('download').disabled=false}
};
