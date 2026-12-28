'use strict';
const $=id=>document.getElementById(id), val=id=>$(id).value.trim(), put=(id,t)=>$(id).textContent=t, names={}, pics={}, list=[], form=$('form');
const el=(tag,parent,text='',cls='')=>{let n=document.createElement(tag);n.textContent=text;n.className=cls;parent.append(n);return n};
function group(title,fields='',open=false){
 let d=el('details',form);d.open=open;el('summary',d,title);list.push(d);
 let g=el('div',d,'','grid');
 for(let spec of fields.split('|').filter(Boolean)){
  let [key,name,...opts]=spec.split(':'),long=key.startsWith('*');key=key.replace('*','');
  let l=el('label',g,name,long?'wide':'');let a=el(opts.length?'select':long?'textarea':'input',l);names[key]=name;a.id=key;
  if(opts.length){el('option',a,'Belirtilmedi').value='';for(let t of opts)el('option',a,t)}
  if(long)a.rows=3;
 }
 return d
}
function grid(d,prefix,rows,headers){
 let tb=el('table',el('div',d,'','scroll')),head=el('tr',tb);
 for(let t of headers)el('th',head,t);
 rows.forEach((r,i)=>{let tr=el('tr',tb);el('td',tr,r);headers.slice(1).forEach((h,j)=>{let a=el('input',el('td',tr));a.id=prefix+i+'_'+(prefix==='d'&&j===1?2:j);names[a.id]=r+' '+h;a.setAttribute('aria-label',names[a.id])})})
}
const areas=['L1','L2','L3','L4','L1–L4 total','Femur boynu','Femur total (total kalça)','Ön kol'],labs=['Üre / BUN','Kreatinin','eGFR (CKD-EPI)','Albümin','Kalsiyum','Düzeltilmiş Ca','Fosfor','Magnezyum','25-OH D vitamini','PTH','ALP','B-ALP','β-CTX','24 sa. idrar Ca','24 sa. idrar kreatinin','Spot idrar Ca','Spot idrar kreatinin','Hemogram','Sedimantasyon','CRP','TFT','AKŞ','HbA1c','KCFT'];
group('01–02   Konsey ve olgu bilgileri','day:Konsey tarihi|code:Anonim olgu kodu|age:Yaş|sex:Cinsiyet:Kadın:Erkek|height:Boy (cm)|weight:Kilo (kg)|bmi:VKİ (kg/m²)',true);
$('code').maxLength=16;
group('03–04   Özgeçmiş, ilaçlar ve hikâye','*hx:Kronik hastalıklar, süreleri ve takip birimi|*ops:Ameliyatlar ve tarihleri|*med:İlaçlar, doz ve sıklık|*stop:Bırakılan ilaçlar ve nedenleri|*chief:Aktif şikâyetler|*story:Anamnez');
$('hx').rows=6;
el('small',$('hx').parentElement,'Her tanıyı yeni satıra yazın. Altına ayrıntı eklemek için satıra > ve boşlukla başlayın. Tarihle başlayan takip satırları otomatik girintilenir. Önizlemede kontrol edin.');
let bone=group('05   DXA ölçümleri ve kırık öyküsü','dxdate:DXA tarihi|center:Merkez|device:Cihaz|side:Taraf|fx:Geçirilmiş kırık öyküsü|site:Kırık tarihi ve bölgesi|trauma:Travma mekanizması|exclude:Dışlanan vertebra ve gerekçe|*dxnote:DXA raporu ile ilgili not');
bone.open=true;
grid(bone,'d',areas,['Bölge','T-skoru','BMD (g/cm²)']);
el('small',bone,'Boş alanlar, ölçülmemiş satırlar ve içeriği olmayan bölümler sunuma eklenmez.');
// Keep legacy Z scores when re-saving earlier case files without displaying them.
areas.forEach((r,i)=>{let a=el('input',bone);a.type='hidden';a.id='d'+i+'_1';names[a.id]=r+' Z-skoru'});

const photoLabels={},baseKey=k=>k.split('__')[0],photoKeys=id=>Object.keys(pics).filter(k=>baseKey(k)===id);
let loadingPhotos=0;
function images(title,keys,target=null){
 const d=target||group(title);
 el('p',d,'Birden fazla PNG, JPEG veya WebP seçebilirsiniz. Uygun boyuttaki kan sonuçları sunumda yan yana gösterilir. Kimlik bilgilerini önceden silin.');
 const g=el('div',d,'','grid');
 for(const [id,k] of Object.entries(keys)){
  photoLabels[id]=k;
  const box=el('div',g),a=el('input',el('label',box,k));a.type='file';a.accept='image/png,image/jpeg,image/webp';a.multiple=true;a.id=id;
  el('div',box).id='gallery_'+id;
  a.onchange=async()=>{
   const files=[...a.files];a.value='';loadingPhotos++;a.disabled=true;
   const added=[];
   for(const f of files)try{
    const b=await createImageBitmap(f),c=document.createElement('canvas'),m=Math.min(1,2000/Math.max(b.width,b.height));
    c.width=b.width*m;c.height=b.height*m;c.getContext('2d').drawImage(b,0,0,c.width,c.height);b.close();
    let key=id,n=1;while(pics[key])key=id+'__'+(++n);
    pics[key]=c;added.push(key)
   }catch{alert('Bir görüntü okunamadı. PNG, JPEG veya WebP seçin.')}
   loadingPhotos--;a.disabled=false;changed();syncReaders();
   if(scanKeys.includes(id)&&$('ocrAuto').checked){scanQueue.push(...added);nextPhoto()}
  }
 }
}
images('06   DXA görüntüleri',{lum:'Lomber omurga',fem:'Proksimal femur',dxall:'Birleşik DXA raporu'});
list.at(-1).open=true;
let risk=group('07   FRAX ve NOGG 2024','mof:Majör osteoporotik kırık (%)|hip:Kalça kırığı (%)|fa:FRAX yaşı|bmd:Femur boynu KMY dahil mi?:Evet:Hayır|model:FRAX ülke modeli|fdate:FRAX tarihi|gc:FRAX glukokortikoid:Evet:Hayır',true);
images('',{frax:'FRAX sonuç ekranı yükle'},risk);
const more=el('details',risk);el('summary',more,'Ek bilgiler · ülke, tarih ve glukokortikoid');
const extraGrid=el('div',more,'','grid');for(const id of ['model','fdate','gc'])extraGrid.append($(id).parentElement);
risk.insertBefore($('frax').closest('.grid'),risk.firstElementChild.nextElementSibling);
el('p',risk,'Hesapladığınız FRAX sonucunu yükleyip değerleri onaylayın veya yüzdeleri yazın. Birleşik Krallık eşikleri yalnızca karşılaştırma içindir. Grafikler tedavi önerisi vermez.');
let graphs=el('div',risk,'','grid');
for(let k of ['mof','hip']){let box=el('div',graphs);el('strong',box,names[k]);let c=el('canvas',box);c.id=k+'Chart';c.width=960;c.height=870;el('small',box).id=k+'Result'}
el('output',risk).id='overall';
let link=el('a',risk,'NOGG 2024, Bölüm 4, Tablo 5 ↗');link.href='https://www.nogg.org.uk/full-guideline/section-4-intervention-thresholds-and-strategy';link.target='_blank';link.rel='noreferrer';
el('p',risk,'Renkli grafikler NOGG Manual Data Entry (KMY dahil) referansıdır. KMY bilgisi eksikse renkler kesin sınıfı göstermez. 50–69 yaşta tabloda yer almayan yaşlar için kesin sınıfı NOGG üzerinden kontrol edin. 70 yaşından itibaren eşikler sabittir.');
group('08   Kırık risk faktörleri','smoke:Sigara|alcohol:Alkol|family:Ebeveynde kalça kırığı');
group('09   Sekonder osteoporoz','steroid:Glukokortikoid öyküsü (>3 ay), ilaç ve doz|duration:Başlangıç, süre ve doz azaltımı|infl:İnflamatuvar hastalık (RA, SLE)|dm:Tip 1 / tip 2 DM|meno:Erken menopoz (<45 yaş)|liver:Kronik karaciğer hastalığı|endo:Endokrin bozukluklar|mal:Malabsorpsiyon');
group('10   Böbrek yetmezliği','vit:Aktif D vitamini ve doz|bind:Fosfat bağlayıcı ve türü');
let lab=group('11   Laboratuvar ve kan sonuçları','ldate:Tetkik tarihi|wait:Bekleyen tetkikler ve istem tarihi');
images('',{blood:'Kan sonuçları'},lab);
grid(lab,'l',labs,['Tetkik','Sonuç ve birim','Referans aralığı']);
el('small',lab,'Öncelikli tetkikler kalın gösterilir. Girilen referansın üstündeki değerler kırmızı, altındakiler mavi görünür. Aralık yoksa veya sonuç karşılaştırılamıyorsa renk verilmez. Birimlerin uyumunu kontrol edin.');
let radio=group('12   Dorsolomber grafi ve diğer görüntüler','*radnote:Dorsolomber grafi bulguları');
images('',{dl:'Dorsolomber grafi',thor:'Torakal lateral grafi',lom:'Lomber lateral grafi',pa:'PA akciğer grafisi'},radio);
group('13   Radyoloji ve vertebra kırıkları','rdate:Çekim tarihi|rcenter:Görüntüleme merkezi|*report:Radyoloji görüşü ve tarihi|vertebra:Vertebra kırığı ve sayısı|grade:Seviye ve derece|compare:Önceki tetkiklerle karşılaştırma|extra:Ek bulgular (PA grafi, BT, MR)');
const gssFields='fall:Düşme|fear:Düşme korkusu|balance:Baş dönmesi ve denge|frail:FRAIL / kırılganlık|app:İştah|loss:Kilo kaybı|ons:Oral beslenme desteği (ONS)|mna:MNA-SF|shortening:Boy kısalması|oral:Ağız, diş ve yutma|urine:Üriner inkontinans|fecal:Fekal inkontinans|constip:Kabızlık|sleep:Uyku|rudb:RUDB|memory:Unutkanlık|cog:MMSE / Mini-Cog|mood:Anhedoni|adl:GYA|iadl:EGYA|vision:Görme|hearing:İşitme ve KBB';
const gss=group('14   Geriatrik sendromlar (GSS)',gssFields);
const gssKeys=gssFields.split('|').map(f=>f.split(':')[0]);
el('small',gss,'GSS, sunumda anamnezin hemen ardından tek slaytta yer alır. Otomatik vurguları aşağıdan değiştirebilirsiniz.');
for(const k of gssKeys){
 const l=$(k).parentNode,wrap=document.createElement('div');l.replaceWith(wrap);wrap.append(l);
 const mode=el('select',wrap);mode.id='em_'+k;names[mode.id]=names[k]+' • vurgu';mode.setAttribute('aria-label',names[mode.id]);
 el('option',mode,'Otomatik vurgu').value='';for(const t of ['Kalın','Normal'])el('option',mode,t);
 mode.style.cssText='font-size:12px;padding:3px 8px;width:auto';
 $(k).setAttribute('aria-label',names[k])
}
let tx=group('15   Osteoporoz tedavileri','source:Bilgi kaynağı|unverified:Kullanımı doğrulanamayan ilaçlar');
grid(tx,'t',['Güncel','Güncel','Geçmiş','Geçmiş','Geçmiş','Geçmiş'],['Dönem','İlaç ve doz','Tarih ve süre','Son doz','İntolerans / bırakma nedeni']);
group('16–17   Konsey sorusu ve karar','*question:Konseye yöneltilen soru|*limits:Tedaviyi etkileyen yakınmalar ve kısıtlılıklar|*choices:Tedavi seçenekleri|*decision:Konsey kararı');
// Compare only measured, unambiguous numbers with the limits supplied for that test.
const priorityLabs=new Set([1,2,4,5,6,8,9,10]);
function labTone(value,reference){
 const norm=s=>s.trim().replace(/[−–—]/g,'-').replace(/\s+/g,' ');
 const numeric=s=>{
  if(!/^[+-]?(?:\d+(?:[.,]\d+)?|\d{1,3}(?:\.\d{3})+,\d+|\d{1,3}(?:,\d{3})+\.\d+)$/.test(s))return NaN;
  return Number(s.includes(',')&&s.includes('.')?(s.lastIndexOf(',')>s.lastIndexOf('.')?s.replaceAll('.','').replace(',','.'):s.replaceAll(',','')):s.replace(',','.'))
 };
 const v=norm(value),r=norm(reference),match=v.match(/^(?:[A-Za-zÇĞİÖŞÜçğıöşü]+\s*[:=]?\s*)?([+-]?\d[\d.,]*)(?:\s*([a-zA-Zµμ%⁹²³⁶0-9^/]+))?$/);
 if(!match||/^(?:altinda|ustunde|yaklasik|negatif|pozitif|sonuc yok)\b/.test(fold(v)))return '';
 const number=numeric(match[1]);if(!Number.isFinite(number))return '';
 const range=r.match(/^([+-]?\d[\d.,]*)\s*-\s*([+-]?\d[\d.,]*)(?:\s*([a-zA-Zµμ%⁹²³⁶0-9^/]+))?$/);
 const one=r.match(/^(<=|>=|<|>|≤|≥)\s*([+-]?\d[\d.,]*)(?:\s*([a-zA-Zµμ%⁹²³⁶0-9^/]+))?$/);
 const ref=range||one;if(!ref||(ref[3]&&match[2]&&fold(ref[3])!==fold(match[2])))return '';
 const bound=numeric(ref[2]);if(!Number.isFinite(bound))return '';
 if(range){
  const lo=numeric(range[1]);if(!Number.isFinite(lo)||lo>bound)return '';
  return number<lo?'low':number>bound?'high':'normal'
 }
 const op=one[1];
 return ['<','<=','≤'].includes(op)?(number>bound||op==='<'&&number===bound?'high':'normal'):(number<bound||op==='>'&&number===bound?'low':'normal')
}
function labRuns(i){
 const value=val('l'+i+'_0'),ref=val('l'+i+'_1');
 const values=value.split(/(\s*\/\s*)(?=\d)/),refs=ref.split(/\s*\/\s*(?=\d)/);
 return values.map((text,n)=>({text,tone:n%2||values.length!==2*refs.length-1?'':labTone(text,refs[n/2])}))
}
const labColors={low:'0054C7',high:'C90000',normal:'000000'};
function gssBold(k){
 const v=fold(val(k)),manual=val('em_'+k);
 if(!v)return false;
 if(manual)return manual==='Kalın';
 if(/^(?:-+|−|0|normal|yok|hayir|negatif|dogal|bagimsiz|bilinmiyor|belirtilmedi)[. ]*$/.test(v))return false;
 if(/\b(?:fakat|ancak|ama)\b.*(?:mevcut|var|pozitif)|idrar cikisi yok|tolere edem|intolerans|planlan|sik uyuk|dalamiyor/.test(v))return true;
 if(/\b(?:yok|degil|olmadi|olmamis|olmuyor|saptanmadi|normal|dogal|bilinmiyor|negatif)\b/.test(v))return false;
 if(/^(?:bagimsiz|tam bagimsiz|kirilgan degil|risk yok)\b/.test(v))return false;
 const score=v.match(/^(\d+)\s*\/\s*(\d+)$/);
 if(score&&['adl','iadl'].includes(k))return +score[1]<+score[2];
 if(/^(?:var|evet|pozitif|mevcut|[+]+)\b|^[+]+$|\b(?:bagimli|azalmis|bozuk|dusuk|kayip|dusmus|uykusuzluk|bas donmesi|denge bozuklugu|kirilgan|inkontinans|kotu|yetersiz|malnutrisyon|kabizlik|zorlanma|mevcut)\b/.test(v))return true;
 return ['loss','fall','shortening'].includes(k)&&/^[1-9]\d*(?:[.,]\d+)?\s*(?:kg|kez|cm|defa)?$/.test(v)
}
function updateHighlights(){
 labs.forEach((_,i)=>{
  const a=$('l'+i+'_0'),tones=labRuns(i).filter(x=>x.text.trim()!=='/').map(x=>x.tone);
  a.style.color='#'+(tones.every(t=>t===tones[0])&&labColors[tones[0]]||'000000');
  a.closest('tr').firstChild.style.fontWeight=a.style.fontWeight=priorityLabs.has(i)?'700':'400'
 });
 for(const k of gssKeys)$(k).style.fontWeight=gssBold(k)?'700':'400'
}
function patientPoint(c,x,y,r){
 c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);
 c.fillStyle='#FFEF00';c.fill();
 c.strokeStyle='#fff';c.lineWidth=r*.55;c.stroke();
 c.strokeStyle='#091930';c.lineWidth=r*.34;c.stroke();c.restore()
}

const num=k=>/^\d+(?:[.,]\d+)?$/.test(val(k))?Number(val(k).replace(',','.')):NaN;
const thresholds=[[[3.4,7.3,8.8,11.7],[4.5,9.5,11.4,15.2],[6,12.2,14.6,19.4],[8.6,16.5,19.8,26.4],[11.1,20.3,24.4,32.5]],[[.23,.91,1.1,1.5],[.43,1.5,1.7,2.3],[.8,2.3,2.8,3.7],[1.4,3.5,4.2,5.6],[2.6,5.4,6.5,8.6]]];
const fmt=v=>String(v).replace('.',','), fa=()=>num(val('fa')?'fa':'age'),validAge=a=>Number.isInteger(a)&&a>=50&&a<=90;
// NOGG 2024 Manual Data Entry, measured BMD. Source pixel coordinates refer
// to the two 445 x 379 charts supplied with the board's reference materials.
const noggArt=noggBackgrounds.map(src=>{let a=new Image();a.src=src;return a});
const artReady=Promise.all(noggArt.map(a=>a.decode()));
function measuredPlot(c,i,a,v,ok){
 const img=noggArt[i],max=i?12:40,step=i?2:5;
 const limit=ok&&v>max?Math.ceil((v+step*.25)/step)*step:max;
 const left=41,right=i?360:362,top=i?20:19,bottom=i?339:340;
 const x=t=>left+(right-left)*(t-40)/50,y=t=>bottom-(bottom-top)*t/limit;
 c.save();c.setTransform(2,0,0,2,30,65);c.fillStyle='#fff';c.fillRect(-15,-32,480,435);
 if(limit===max)c.drawImage(img,0,0);
 else{
  // Keep the original plot below its maximum and extend the top band.
  const edge=y(max),h=bottom-edge;
  c.drawImage(img,left,top+1,right-left+1,bottom-top-1,left,edge,right-left+1,h);
  const shade=c.getImageData(2*(left+10)+30,Math.round(2*edge+70),1,1).data;
  c.fillStyle='rgb('+shade[0]+','+shade[1]+','+shade[2]+')';c.fillRect(left,top,right-left,edge-top+1);
  if(i&&limit===16){
   c.fillRect(43,edge+8,315,37);
   c.drawImage(img,46,47,308,29,46,73,308,29);
  }
  c.strokeStyle='#181818';c.lineWidth=.9;c.strokeRect(left,top,right-left,bottom-top);
  c.drawImage(img,35,bottom,410,379-bottom,35,bottom,410,379-bottom);
  c.fillStyle='#121212';c.textAlign='right';c.font='16px Arial';
  const interval=limit/step>10?Math.ceil(limit/8/step)*step:step;
  for(let j=0;j<limit;j+=interval){if(j&&limit-j<interval*.65)continue;c.fillText(j,33,y(j)+5);c.fillRect(36,y(j),5,1)}
  c.fillText(limit,33,top+5);
  const it=y(i?5.4:20.3);c.drawImage(img,right+1,(i?194:176)-35,444-right,38,right+1,it-35,444-right,38)
 }
 c.textAlign='center';c.fillStyle='#1c2d35';c.font='bold 16px Arial';c.fillText('Yaş (yıl)',201,393);
 if(ok){
  patientPoint(c,x(a),y(v),10);
  c.fillStyle='#073464';c.font='bold 17px Arial';c.fillText([val('code'),a+' yaş','%'+fmt(v)].filter(Boolean).join('   ·   '),202,-5,355)
 }
 c.restore()
}
function chart(k,i){
 let a=fa(),v=num(k),mode=val('bmd'),withB=mode==='Evet',ok=validAge(a)&&v>=0&&v<=100;
 let c=$(k+'Chart').getContext('2d'),ceiling=Math.max(i?12:40,ok?Math.ceil(v/4)*4:0),X=t=>76+16*(t-50),Y=t=>510-412*t/ceiling;
 let keys=withB||!mode?[1,3]:[0,2,3],labels=['LAT','IT','UAT','VHRT'];
 if((!mode||withB)&&noggArt[i].naturalWidth)measuredPlot(c,i,a,v,ok);
 else{
 c.save();c.scale(960/780,870/610);
 c.textAlign='left';c.fillStyle='#fff';c.fillRect(0,0,780,610);c.font='24px system-ui';c.fillStyle='#203d33';c.fillText(ok?(val('code')+'   '+a+' yaş    %'+fmt(v)):'10 yıllık olasılık (%)',76,40);
 c.textAlign='right';for(let j=0;j<=4;j++){let t=j*ceiling/4;c.fillText(fmt(t),65,Y(t)+8);c.fillStyle='#d4ddd8';c.fillRect(76,Y(t),640,2);c.fillStyle='#203d33'}
 c.textAlign='center';for(let j=50;j<=90;j+=5)c.fillText(j,X(j),543);c.fillText('Yaş (yıl)',396,589);

 if(!mode)keys=[1,3];if(!mode||withB||!i)for(let j of keys){c.strokeStyle=c.fillStyle=['#17735a','#aa450d','#aa450d','#782473'][j];c.beginPath();[50,55,60,65,70,90].forEach((t,n)=>c.lineTo(X(t),Y(thresholds[i][Math.min(n,4)][j])));c.lineWidth=4;c.stroke();c.fillText(labels[j],150+keys.indexOf(j)*210,81)}
 if(ok)patientPoint(c,X(a),Y(v),17);
 c.restore()}
 let row=thresholds[i][Math.min(4,(a-50)/5)],level=-1,msg='Veri eksik';
 if(ok&&mode&&row){let [l,it,u,h]=row;level=v>=h?3:withB?v>=it?2:0:v>u?2:v>=l?1:0;
 msg=keys.map(j=>labels[j]+' '+fmt(row[j])).join('   ')+'   '+['Düşük','Orta','Yüksek','Çok yüksek'][level];if(keys.some(j=>row[j]===v))msg+=' (eşikte)'}
 else if(ok&&mode)msg='Ara yaş, NOGG’dan doğrulayın';
 else if(val(k)&&!ok)msg='Yaş 50–90 ve olasılık %0–100 olmalı';
 if(ok&&!mode)msg=row?'IT '+fmt(row[1])+'   VHRT '+fmt(row[3])+'   (KMY dahilse)':'KMY bilgisini seçin';
 if(ok&&mode==='Hayır'&&i===1){msg='KMY yok, yalnızca olasılık';level=-1}
 put(k+'Result',msg);return level
}
function update(){
 updateHighlights();
 let h=num('height'),w=num('weight');$('bmi').placeholder=h>0&&w>0?fmt((w/(h/100)**2).toFixed(1)):'';
 let a=chart('mof',0),b=chart('hip',1);
 put('overall',!val('bmd')?'FRAX hesabında KMY kullanımı belirsiz. Genel sınıf verilmedi.':val('bmd')==='Hayır'?'KMY’siz değerlendirme. NOGG üzerinden doğrulayın.':a<0||b<0?'Genel risk sınıfı bekleniyor':'KMY ile genel grafik sınıfı — '+['Düşük','Orta','Yüksek','Çok yüksek'][Math.max(a,b)]);
 put('count',Object.keys(names).filter(k=>$(k).type!=='hidden'&&val(k)).length+' alan dolu')
}
function changed(){update();$('verified').checked=false;put('status','')}
artReady.then(update).catch(()=>put('status','NOGG görselleri yüklenemedi.'));form.oninput=changed;form.onsubmit=e=>e.preventDefault();update();
$('expand').onclick=()=>{let open=list.some(d=>!d.open);list.forEach(d=>d.open=open);put('expand',open?'Tümünü kapat':'Tümünü aç')};
$('reset').onclick=()=>{if(confirm('Bu olgunun tüm bilgileri ve görüntüleri silinsin mi?')){form.reset();$('raw').value='';$('verified').checked=false;location.reload()}};
function fold(s){return s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
const aliases={age:'yaş|yaşı',sex:'cinsiyet|cinsiyeti',weight:'kilo|kilosu|ağırlık|vücut ağırlığı',height:'boy|boyu',bmi:'vkİ|bmi|vücut kitle indeksi',hx:'hast|hastalıklar|kronik hastalıklar|özgeçmiş|tanılar|ek hastalıklar',med:'ilaç|ilaçlar|ilaçları|kullandığı ilaçlar|tedavi|kullandığı ilaçları',stop:'kesilen|kesilen ilaçlar|bırakılan ilaçlar',ops:'op|ameliyat|operasyon|operasyonlar|ameliyatlar|op öyküsü',story:'anamnez|hikaye|öykü|hikayesi|kısa anamnez|kontrol',chief:'aktif yakınması|aktif yakınma|şikayet|şikayetler|aktif şikayetler|yakınma|başvuru nedeni',smoke:'sigara',alcohol:'alkol',fall:'düşme|düşme öyküsü|son 1 yılda düşme',frail:'frail|kırılganlık',app:'iştah azalması',loss:'kilo kaybı',mna:'mna-sf|mna sf|mnasf',adl:'gya|adl|bgya',iadl:'egya|iadl|i-adl',cog:'mmse|mini-cog|minicog',urine:'üriner inkontinans|idrar kaçırma',fecal:'fekal inkontinans',constip:'kabızlık',memory:'unutkanlık',sleep:'uyku sorunu|uyku bozukluğu',fx:'frajilite kırığı|kırık öyküsü',site:'kırık bölgesi',family:'ebeveynde kalça kırığı',steroid:'steroid|glukokortikoid|kortikosteroid',mof:'frax majör|majör kırık riski|majör osteoporotik kırık riski|majör|mof|major kırık',hip:'frax kalça|kalça kırık riski|kalça kırığı riski|kalça|hip',report:'radyoloji|radyoloji raporu',dxdate:'dxa tarihi',ldate:'tetkik tarihi|laboratuvar tarihi',t0_0:'mevcut osteoporoz tedavisi|mevcut op tedavisi',t2_0:'geçmiş op tedavisi|önceki osteoporoz tedavisi',question:'konsey sorusu|danışılma nedeni'};
const labAlias=['üre|bun','kreatinin|kre|cr','egfr|gfr|ckd-epi','albümin|alb','kalsiyum|ca','d.ca|düzeltilmiş ca|düzeltilmiş kalsiyum|düz ca','fosfor|p','magnezyum|mg','25-oh d|25-oh d vitamini|25 hidroksi vitamin d|vit d|d vitamini|25(oh)d','pth','alp','b-alp|bone alp','beta-ctx|ctx|β-ctx','24 saat idrar ca','24 saat idrar kreatinin','spot idrar ca','spot idrar kreatinin','hemogram','sedim|sedimantasyon','crp','tft','akş','hba1c','kcft'];
labAlias.forEach((a,i)=>aliases['l'+i+'_0']=a);
['l1','l2','l3','l4','l1-4|l1-l4|l1–l4|lomber 1-4|l1-l4 total|l1–l4 total|l1-4 total','femur boynu|femur boyun|femur neck|femoral neck','total kalça|femur toplam|total femur|femur total|total hip|kalça total','ön kol|önkol'].forEach((a,i)=>aliases['d'+i+'_0']=a);
const dict=new Map;for(let [k,a] of Object.entries(aliases))for(let key of a.split('|'))dict.set(fold(key),k);
const escapeRx=s=>s.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
const pat=[...dict.keys()].sort((a,b)=>b.length-a.length).map(escapeRx).join('|');
const matcher=new RegExp('(?:^|[\\s,;•])('+pat+')(?:\\s*\\((?:cm|kg|%)\\))?(?:\\s*t[- ]?skoru?)?(?:[ \\t]*[:=]|[ \\t]+(?=[%+−0-9-]))','g');
const sensitive=s=>/(?:\d[ .-]?){10,}|@|\b(?:tc|t\.c\.|adres|tel|telefon|protokol|dosya no|hasta adi|ad soyad|adi soyadi|dogum tarihi|kimlik)\b/.test(fold(s));
const headingsOnly=new Set(['hx','med','ops','story','chief','report','stop']);
function demographics(text,fromReport=false){
 const f=fold(text).replace(/\s+/g,' '), result=[];
 const gender=w=>/^(?:kadin|bayan|k|f|female)$/.test(w)?'Kadın':'Erkek';
 const label=/\b(?:cinsiyet(?:i)?|sex|gender)\s*[:=./-]?\s*(kadin|bayan|erkek|female|male|k|e|f|m)\b/g;
 for(let m of f.matchAll(label))result.push(['sex',gender(m[1])]);
 const age=/\b(?:yas(?:i)?|age)\s*(?:\(yil\))?\s*[:=./-]?\s*(\d{1,3})(?![0-9.,]\d)\b/g;
 for(let m of f.matchAll(age))if(+m[1]>0&&+m[1]<121)result.push(['age',m[1]]);
 const pair=/^(?:(?:hasta(?:miz)?|yas(?:i)?(?:\s*[\/-]\s*cinsiyet)?)\s*[:=]?\s*)?(\d{1,3})\s*(?:yas(?:inda|indaki)?|y\.?|yrs?|years?)?\s*[,;:/|–-]?\s*(kadin|bayan|erkek|female|male|k|e|f|m)\b/;
 const rev=/^(?:(?:hasta|cinsiyet\s*[\/-]\s*yas)\s*[:=]?\s*)?(kadin|bayan|erkek|female|male|k|e|f|m)\s*[,;:/|–-]?\s*(\d{1,3})\s*(?:yas(?:inda)?|y\.?|yrs?)?(?:\b|$)/;
 let m=f.match(pair),r=f.match(rev);
 if(!fromReport&&!m&&!r&&!/\b(?:anne|baba|kardes|oglu|kizi|es[i]?)\b/.test(f)){
 let inline=f.match(/(?:^|[\s:,])([1-9]\d|1[01]\d)\s*yas(?:inda|indaki)?\s*[,/-]?\s*(kadin|bayan|erkek|k|e)\b/);
 if(inline)m=inline
 }
 if(!fromReport&&(m||r)){
 const n=m?m[1]:r[2];if(+n>=18&&+n<=120&&!/^[kefm]\s*[:=]\s*\d|^\w+\s*[,/:]?\s*\d+[,.]\d/.test(f))result.push(['age',n],['sex',gender(m?m[2]:r[1])])
 }
 if(!fromReport&&!m&&!r){
 let a=f.match(/^(?:hasta(?:miz)?[ ,:]*)?(\d{1,3})\s*yas(?:inda|indaki)?\b/);
 if(a&&+a[1]>0&&+a[1]<=120)result.push(['age',a[1]]);
 if(/^(kadin|erkek|bayan)(?: hasta)?$/.test(f))result.push(['sex',gender(f.split(' ')[0])]);
 }
 return result
}
function parseNote(raw){
 let found=new Map,last='',date='',ignored=0;
 function add(k,v,line){v=v.trim().replace(/[,;]$/,'').trim();if(!v||!names[k])return;
 if(['height','weight','bmi','age','mof','hip'].includes(k)){let m=v.match(/^%?\s*(\d+(?:[.,]\d+)?)\s*(?:%|kg|cm|yaş|yıl)?$/i);if(!m)return;v=m[1]}
 if(k==='age'&&(!Number.isInteger(+v)||+v<1||+v>120))return;
 if(k==='sex'){let x=fold(v);v=['k','kadin','bayan','f','female'].includes(x)?'Kadın':['e','erkek','m','male'].includes(x)?'Erkek':'';if(!v)return}
 if(/^d\d_0$/.test(k)){let m=v.replace(/−/g,'-').match(/^([+-]?\d+(?:[.,]\d+)?)(?:\s*\((\d*[.,]\d+|\d+)\))?$/);if(!m)return;if(m[2])add(k.replace('_0','_2'),m[2].replace(/^[.,]/,'0$&'),line);v=m[1]}
 if(/^l[0-9]/.test(k)&&!/[0-9]/.test(v))return;
 if(!found.has(k))found.set(k,new Map);let map=found.get(k);map.set(v,(date?date+' — ':'')+line)
 }
 let next='',first=true;
 function clinical(line,f){
  next='';
  const capture=(key,m)=>{if(m)add(key,line.slice(m.index,m.index+m[0].length),line)};
  if(first){
   first=false;
   const a=f.match(/^(\d{2,3})\s*[,;]\s*(?=[a-z])/);
   if(a&&+a[1]>=18&&+a[1]<=120)add('age',a[1],line)
  }
  const h=f.match(/^(hast|hastaliklar|op|ameliyatlar|kesilen(?: ilaclar)?|aktif yakinmasi|ilaclar)\s*[:=]\s*/);
  if(h){next=dict.get(h[1]);add(next,line.slice(h[0].length),line);return true}
  if(/^(soygecmis|aile oykusu|osteoporoz|kiriklar?)\s*:/.test(f)||/^(?:anne|baba)(?:de|da|['’]d[ae])?\s/.test(f)){
   for(const m of f.matchAll(/(?:anne|baba|ebeveyn)[^.;]{0,65}?kalca\s*(?:kirig[iı]?|kirik|fx)(?:\s*(?:[+-]|yok|var))?/g)){
    const who=m[0].startsWith('anne')?'Anne':m[0].startsWith('baba')?'Baba':'Ebeveyn';
    const sign=/(?:-|yok)$/.test(m[0])?'Yok':/(?:[+]|var)$/.test(m[0])?'Var':'';
    if(/bilinmiyor|suphe|[?]|degil/.test(f.slice(m.index).split(';')[0])||(!sign&&/yok|yoktur/.test(f.slice(m.index))))continue;
    add('family',who+' — '+(sign||'Var'),line)
   }
   if(!/^(soygecmis|aile oykusu|anne|baba)/.test(f)){
    for(const m of f.matchAll(/(?:^|[,;])\s*[^,;]*(?:\bfx\b|kirig[iı]?\b|kirik\b)[^,;]*/g)){
     if(/anne|baba|ebeveyn|aile|kardes|risk/.test(m[0]))continue;
     let desc=line.slice(m.index,m.index+m[0].length).replace(/^[,;]\s*|^[^:]+:\s*/g,'').trim();
     add('fx',desc,line)
    }
   }
   if(/^osteoporoz/.test(f)&&/sigara\s*[-−]/.test(f))add('smoke','Yok',line);
   return true
  }
  if(/^(?:gss\s*:|sigara\s*[-+−]|alkol\s*[-+−]|ui\s*[-+−]|fi\s*[-+−]|kabizlik\s*[-+−]|dusme\s*[-+−])/.test(f)){
   const signs={sigara:'smoke',alkol:'alcohol',dusme:'fall','dusme korkusu':'fear',ui:'urine',fi:'fecal',kabizlik:'constip'};
   for(const m of f.matchAll(/\b(sigara|alkol|dusme korkusu|dusme|ui|fi|kabizlik)\s*([+−-])(?:\s*\([^)]*\))?/g)){
    let qual=m[0].indexOf('(');add(signs[m[1]],(m[2]==='+'?'Var':'Yok')+(qual<0?'':' '+line.slice(m.index+qual,m.index+m[0].length)),line)
   }
   capture('balance',f.match(/(?:ara sira |sik sik )?(?:bas donmesi|denge bozuklugu)[^.]+/));
   if(!f.includes(':')||/^gss/.test(f))return true
  }
  const rudb=f.match(/\brudb\s*[:=]?\s*([+−-]|yok|var)(?=\s|[.,;]|$)/);
  if(rudb)add('rudb',/^(?:var|\+)$/.test(rudb[1])?'Var':'Yok',line);
  if(/^(?:istah|kilo|ons|beslenme|daha once ons|gss)\b/.test(f)){
   const ons=f.match(/(?:^|[.;,]\s*)([^.;,]*\bons\b[^.;]*)/);
   if(ons)add('ons',line.slice(ons.index+ons[0].length-ons[1].length,ons.index+ons[0].length),line)
  }
  if(/\bboy\b|^kisalma/.test(f))capture('shortening',f.match(/(?:belirgin |hafif |ileri )?(?:boy(?:da)?\s+)?kisalma(?:si)?\s*(?:[:=]\s*)?(?:yok|var|[+−-]|\d+(?:[.,]\d+)?\s*cm)/));
  const ger=f.match(/^(uyku|anhedoni|gorme|isitme|istah|kbb)\s*:\s*/);
  if(ger){
   let k={uyku:'sleep',anhedoni:'mood',gorme:'vision',isitme:'hearing',istah:'app',kbb:'hearing'}[ger[1]];
   const v=line.slice(ger[0].length);
   const value=k==='app'?v.split(/[,;]/)[0]:k==='sleep'&&rudb?v.replace(/\bRUDB\s*[:=]?\s*([+−-]|yok|var)(?=\s|[.,;]|$)/i,'').trim():v;
   add(k,value,line)
  }
  if(/^cigneme|^dislerde/.test(f))add('oral',line,line);
  const change=f.match(/kilo\s*:\s*([^.;]*?(?:dusmus|azalmis|kaybetmis|vermis))/);
  if(change){
   add('loss',line.slice(change.index,change.index+change[0].length).split(':').slice(1).join(':'),line);
   const now=change[1].match(/(\d+(?:[.,]\d+)?)\s*kg(?:['’]?(?:ye|ya|a|e))?\s*(?:dusmus|azalmis)/);
   if(now)add('weight',now[1],line)
  }
  const height=f.match(/\bboy\s*:\s*(\d{2,3}(?:[.,]\d+)?)\b/);if(height)add('height',height[1],line);
  if(/^e?gya\b/.test(f)&&!/\bmna|mmse|mini-cog/.test(f)){
   for(const m of f.matchAll(/\b(e?gya)\s*[:=]?\s*([^,;]+?)(?=\s+e?gya\b|[,;]|$)/g))add(m[1]==='gya'?'adl':'iadl',line.slice(m.index+m[0].length-m[2].length,m.index+m[0].length),line);
   return true
  }
  const dx=f.match(/^([a-z]+\s+\d{4}|\d{1,2}[./-](?:\d{1,2}[./-])?\d{4})\s+dxa\s*(?:\(([^)]+)\))?/);
  if(dx){add('dxdate',line.slice(0,dx[1].length),line);if(dx[2])add('device',line.match(/\(([^)]+)\)/)[1],line)}
  if(/^lab\s*:/.test(f)&&/[,;]\s*[a-z]/.test(f)){
   for(const part of line.split(/[,;](?!\d)/)){
    const frag=part.replace(/^\s*lab\s*:\s*/i,'').split(/\.\s+(?=[a-zA-ZÇĞİÖŞÜçğıöşü])/);
    for(const field of frag){
     const ggt=fold(field).match(/^ggt\s*:\s*(\d+(?:[.,]\d+)?)/);if(ggt)add('l23_0','GGT '+ggt[1],line);
     const m=fold(field).match(/^([^:]+):\s*([<>]?\s*\d+(?:[.,]\d+)?)(?:\s|$)/);
     if(m&&/^l\d+_0$/.test(dict.get(m[1])))add(dict.get(m[1]),field.split(':')[1].split('(')[0],line)
    }
   }
   return true
  }
  return false
 }

 for(let rawLine of raw.split(/\r?\n/)){
 let line=rawLine.trim().replace(/^[•*]\s*/,''),f=fold(line);if(!line){if(!['hx','chief'].includes(last))last='';continue}
 if(sensitive(line)){for(let [k,v] of demographics(line,true))add(k,v,names[k]+' '+v);last='';ignored++;continue}
 let dt=f.match(/^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}/);if(dt){date=dt[0];last=''}
 const demo=demographics(line);let basic=demo.length>0;
 for(let [k,v] of demo)add(k,v,line);
 if(basic)last='';
 if(last==='hx'&&/^(?:[>↳◦-]\s+|(?:19|20)\d{2}['’]|greft |pra |takip |tedavi |haftada )/.test(f)){
  const map=found.get('hx');
  if(map?.size){const [old,src]=[...map].at(-1);map.delete(old);map.set(old+'\n'+line,src+' / '+line);continue}
 }
 if(clinical(line,f)){last=next;continue}
 const reg=line.match(/^(L[1-4](?:\s*[-–]\s*L?4(?:\s+total)?)?|femur\s+boy(?:nu|un)|femur\s+total|total\s+femur|total\s+kalça|ön\s*kol)\b\s*[:=]?\s*(.*)$/iu);
 if(reg&&/(?:bmd|kmy)\b/.test(fold(reg[2]))){
  const index=region(reg[1],'dxall'),tail=fold(reg[2]).replace(/[−–]/g,'-');
  if(index>=0){
   const score=tail.match(/(?:^|\bt[- ]?s(?:koru?|core)\s*[:=]?\s*)([+-]?\d+(?:[.,]\d+)?)(?![.,]\d)/);
   const bmd=tail.match(/\b(?:bmd|kmy)\s*[:=]?\s*(\d[.,]\d+)/);
   if(score)add('d'+index+'_0',score[1],line);
   if(bmd)add('d'+index+'_2',bmd[1],line);
   if(score||bmd){last='';continue}
  }
 }
 if(/^(?:ila[cç]lar|kullandigi ilaclar|ilaclari|tedavi)\s*[:=]/.test(f)){let sep=line.search(/[:=]/);last='med';add(last,line.slice(sep+1),line);continue}
 let hits=[...f.matchAll(matcher)].filter(m=>{
 let key=dict.get(m[1]);
 // İlaç dozlarındaki mg ve benzeri kısaltmalar tetkik değildir.
 if(m[1]==='mg'&&m.index>0&&!/[:=]/.test(m[0])&&/\d\s*$/.test(f.slice(0,m.index)))return false;
 
 if(headingsOnly.has(last)&&m.index>0&&!/[:=]/.test(m[0]))return false;
 return true
});
 if(!hits.length){
 if(dict.has(f)&&$(dict.get(f)).tagName==='TEXTAREA'){last=dict.get(f);continue}
 if(/^[^:]{1,40}:|^(?:fm|nm|plan|lab|tetkik|gss|dxa|frax|kontrol|takip)\b/.test(f))last='';
 if(last&&headingsOnly.has(last)&&!basic){let map=found.get(last);if(map?.size){let [k,s]=[...map].at(-1);map.delete(k);map.set(k+(/^[>↳◦•*-]/.test(rawLine.trim())?'\n':' ')+line,s+' / '+line)}else add(last,line,line)}
 else if(!basic)ignored++;continue}
 last='';
 hits.forEach((m,j)=>{let k=dict.get(m[1]),v=line.slice(m.index+m[0].length,hits[j+1]?.index).trim();
 if((k==='hip'||k==='mof')&&!f.includes('frax')&&!f.includes('%')&&!m[1].includes('risk')&&m[1]!=='mof')return;
 if(k==='cog')v=m[1].toUpperCase()+' '+v;
 if($(k).tagName==='TEXTAREA'&&j===hits.length-1)last=k;
 add(k,v,line)})
 }
 return {found,ignored}
}
let prior=[],choices=[];
function invalidate(){choices=[];$('review').replaceChildren();$('apply').disabled=true;put('notice','')}
$('raw').oninput=invalidate;$('erase').onclick=()=>{$('raw').value='';invalidate()};
$('scan').onclick=()=>{
 invalidate();let {found,ignored}=parseNote(val('raw'));let conflicts=0;
 for(let [k,map] of found){
 let conflict=map.size>1||!!val(k)||[...map.keys()].some(t=>t.length>480);if(conflict)conflicts++;
 for(let [v,source] of map){let l=el('label',$('review'),'','review'),a=el('input',l);a.type='checkbox';a.checked=!conflict;choices.push({a,k,v,old:val(k)});
 a.onchange=()=>{if(a.checked)for(let c of choices)if(c.k===k&&c.a!==a)c.a.checked=false};
 el('strong',l,' '+names[k]+' — ');el('span',l,v);el('small',l,(conflict?'Seçim gerekli. '+(val(k)?'Mevcut değer: '+val(k)+'. ':''):'')+source)}
 }
 $('apply').disabled=!choices.length;put('notice',found.size+' alan bulundu. '+conflicts+' alan seçim gerektiriyor. '+ignored+' satır atlandı. Kaynak satırlarını kontrol edin. Tanınmayan içerik aktarılmaz.')
};
$('apply').onclick=()=>{
 let chosen=choices.filter(c=>c.a.checked);if(!chosen.length)return;
 if(chosen.some(c=>val(c.k)!==c.old)){put('notice','Form değişti. Notu tekrar tarayın.');return}
 if(chosen.some(c=>gssKeys.includes(c.k)))gss.open=true;
 prior=chosen;for(let c of chosen)$(c.k).value=c.v;
 invalidate();$('undo').disabled=false;put('notice',prior.length+' alan forma ve sunuma aktarıldı.');changed()
};
$('undo').onclick=()=>{for(let c of prior)if(val(c.k)===c.v)$(c.k).value=c.old;prior=[];invalidate();$('undo').disabled=true;put('notice','Son aktarım geri alındı. Sonraki elle girişler korundu.');changed()};
