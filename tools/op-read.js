'use strict';
// The script asset contains only compressed OCR dependencies. No image fetches.
const scanKeys=['lum','fem','dxall','blood','frax'];
async function localReader(data,english){
 if(!globalThis.boardEngine)await new Promise((resolve,reject)=>{
  const js=document.createElement('script');js.src='op-engine.js';js.onload=resolve;js.onerror=reject;document.head.append(js)
 });
 const unpack=async str=>new Response(new Blob([bytes(str)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 if(english&&!globalThis.boardEnglish)await new Promise((resolve,reject)=>{const js=document.createElement("script");js.src="op-dxa-engine.js";js.onload=resolve;js.onerror=reject;document.head.append(js)});
 const [core,lang]=await Promise.all([boardEngine[0],english?boardEnglish:boardEngine[1]].map(unpack));
 const job=`
 self.onmessage=async ({data})=>{
 try{
 const m=await TesseractCore({printErr:()=>{}}),api=new m.TessBaseAPI();
 m.FS.writeFile('tur.traineddata',new Uint8Array(data.lang));
 m.FS.writeFile('/cfg','');
 if(api.Init(null,'tur',1,'/cfg'))throw Error();
 api.SetVariable('tessedit_pageseg_mode','6');
 m.FS.writeFile('/input',new Uint8Array(data.png));
 if(api.SetImageFile(1,0)===1)throw Error();
 api.Recognize(null);
 self.postMessage({tsv:api.GetTSVText()});
 }catch{self.postMessage({failed:true})}
 };`;
 const url=URL.createObjectURL(new Blob([core,'\n',job],{type:'text/javascript'}));
 const worker=new Worker(url);URL.revokeObjectURL(url);
 try{return await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('timeout')),90000);
  worker.onerror=()=>{clearTimeout(timer);reject(Error())};
  worker.onmessage=({data})=>{clearTimeout(timer);data.failed?reject(Error()):resolve(data.tsv)};
  worker.postMessage({png:data,lang},[data,lang])
 })}finally{worker.terminate()}
}
async function readTable(c,english=false){
 const input=document.createElement('canvas'),scale=Math.min(5,Math.max(1,(english?2750:2350)/c.width),3100/c.height);
 input.width=Math.round(c.width*scale);input.height=Math.round(c.height*scale);
 const g=input.getContext('2d');g.fillStyle='white';g.fillRect(0,0,input.width,input.height);
 g.imageSmoothingQuality='high';g.filter='grayscale(1) contrast(1.15)';g.drawImage(c,0,0,input.width,input.height);
 if(english&&scale>2){
 const temp=document.createElement('canvas');temp.width=input.width;temp.height=input.height;
 const ctx=temp.getContext('2d');ctx.filter='blur(3px)';ctx.drawImage(input,0,0);
 const raw=g.getImageData(0,0,input.width,input.height),b=ctx.getImageData(0,0,input.width,input.height).data;
 for(let i=0;i<b.length;i+=4)raw.data[i]=raw.data[i+1]=raw.data[i+2]=raw.data[i]*2.15-b[i]*1.15;
 g.putImageData(raw,0,0)
 }
 const img=await new Promise(resolve=>input.toBlob(resolve));
 const report=await localReader(await img.arrayBuffer(),english),lines=new Map();
 for(let l of report.split('\n')){
  const r=l.split('\t');if(r[0]!=='5'||!r[11]?.trim())continue;
  let id=r.slice(1,5).join('-');if(!lines.has(id))lines.set(id,[]);
  lines.get(id).push({txt:r[11].trim(),x:+r[6]/scale,y:+r[7]/scale,w:+r[8]/scale,h:+r[9]/scale,conf:+r[10]})
 }
 return [...lines.values()].map(words=>({words,text:words.map(t=>t.txt).join(' '),y:Math.min(...words.map(t=>t.y)),end:Math.max(...words.map(t=>t.y+t.h))}))
}
const cleanOCR=s=>fold(s).replace(/[−–—]/g,'-').replace(/\s+/g,' ').replace(/25[- ]0h/g,'25-oh');
const tests=labAlias.flatMap((aliases,i)=>aliases.split('|').map(a=>[cleanOCR(a),i]));
for(const [i,s] of [[2,'e-gfr|ckd epi'],[5,'düzeltilmiş kalsiyum|düzeltilmiş ca'],[8,'25-oh vitamin d|25 oh vitamin d|25-hidroksi vitamin d|vitamin d (25-oh)|25(oh) vitamin d|25 oh d vitamini'],[9,'parathormon|intakt pth'],[10,'alkalen fosfataz'],[18,'esr'],[21,'açlık kan şekeri'],[23,'kcft']])for(let a of s.split('|'))tests.push([cleanOCR(a),i]);
tests.sort((a,b)=>b[0].length-a[0].length);
function labCandidate(row){
 const text=cleanOCR(row.text).replace(/^[^a-z0-9β]+/,'');
 const match=tests.find(([s])=>text.startsWith(s)&&/^[\s:(=]/.test(text.slice(s.length)));
 if(!match)return;
 let tail=row.text.trim().replace(/^[^a-zA-Z0-9üÜşŞçÇöÖğĞİıβ]+/,'').slice(match[0].length).replace(/[−–—]/g,'-').trim();
 tail=tail.replace(/^(?:\((?:serum|plazma|serum\/plazma|kan)\)|serum)\s*/i,'').replace(/^[:=\s]+/,'');
 const m=tail.match(/^(?:[HL↑↓*]\s*)?([<>≤≥]?\s*[+-]?\d+(?:[,.]\d+)?)(?![\d.,])(?:\s*[HL↑↓*])?\s*(.*)$/i);
 if(!m||/^\s*-\s*\d/.test(m[2]))return;
 const ref=m[2].match(/(?:^|[ (])((?:[<>≤≥]=?\s*)?\d+(?:[.,]\d+)?\s*-\s*\d+(?:[.,]\d+)?|[<>≤≥]=?\s*\d+(?:[.,]\d+)?)(?:\s|\)|$)/);
 let unit=(ref?m[2].replace(ref[0],' '):m[2]).trim().replace(/^[() ]+|[() ]+$/g,'');
 if(!/^(?:%|[µμa-zA-Zİı]+(?:\s*\/\s*[\w.µμ²]+){0,3})$/.test(unit))unit='';
 return {row,index:match[1],values:[m[1].trim()+(unit?' '+unit:''),ref?ref[1]:'']};
}
function region(text,key){
 let s=cleanOCR(text).replace(/^[|:\s]+/,'').replace(/^(?:(?:sol|sag|left|right|lt|rt)\.?\s+)+/,'').replace(/^[il1]\s*([1-4ilz])(?=\b|[.-])/,(_,n)=>'l'+({z:'2',i:'1',l:'1'}[n]||n));
 if(/^l1(?:\s*[.-]\s*l?|\s+l)4\b/.test(s)||/^lomber\s*(?:total|toplam)/.test(s))return 4;
 if(/^l\d(?:\s*[.-]\s*l?|\s+l)\d/.test(s))return -1;
 let m=s.match(/^l([1-4])\b/);if(m)return +m[1]-1;
 if(/^(?:femur boy(?:nu|un)|boyun|femoral neck|neck|femur neck|femur boyu|fem\. boyun)\b/.test(s))return 5;
 if(/^(?:(?:toplam|total)\s*(?:kalca|hip|femur)|(?:femur|hip|kalca)\s*(?:toplam|total))\b/.test(s)||key==='fem'&&/^(?:total|toplam)\b/.test(s))return 6;
 if(/^(?:on kol|onkol|forearm|radius|1\/3 rad|33% rad)\b/.test(s))return 7;
 return -1
}
function reportInfo(rows){
 const items=[],seen=new Set();
 function add(id,value,row){
 const v=value.trim().replace(/^[\s:|=-]+|[\s|;]+$/g,'');
 if(!v||v.length>85||sensitive(v)||seen.has(id+v))return;
 seen.add(id+v);items.push({id,v,row})
 }
 for(let row of rows){
 const raw=row.text.trim(),t=cleanOCR(raw);
 for(let [k,v] of demographics(raw,true))add(k,v,row);
 const date=t.match(/\b(?:scan date|exam date|test date|study date|performed on|examination date|acquisition date|date of scan|date of exam|measurement date|tarih(?:i)?|cekim tarihi|tetkik tarihi|inceleme tarihi|olcum tarihi|dxa tarihi|date)\s*[:=]?\s*(\d{1,4}[.\/-]\d{1,2}[.\/-]\d{1,4}|\d{1,2}\s+[a-z]+\s+\d{4}|[a-z]+\s+\d{1,2},?\s+\d{4})\b/);
 if(date&&!/dogum|birth|dob\b/.test(t.slice(Math.max(0,date.index-15),date.index)))add('dxdate',date[1],row);
 if(sensitive(raw))continue;
 const inst=t.match(/(?:^|\s)(?:institution(?: name)?|hospital(?: name)?|site name|facility|center|merkez(?: adi)?|hastane(?: adi)?|cekim yeri|kurum(?: adi)?)\s*[:=]\s*/);
 if(inst)add('center',raw.slice(inst.index+inst[0].length).split(/\s*\||\s{2,}|\s+(?:Age|Sex|Gender|Cihaz|Model|Device|Scan Date|Yaş|Cinsiyet)\s*:/i)[0],row);
 else if(/(?:hastanesi|hastanes[i1]|tip fakultesi|universitesi|university hospital|medical center|goruntuleme merkezi)\s*$/.test(t))add('center',raw,row);
 const device=t.match(/\b(?:cihaz(?: adi| modeli)?|device|scanner|model|manufacturer|system|densitometer|scanner model)\s*[:=]\s*/);
 const brand=t.match(/\b(?:hologic|ge lunar|lunar|stratos(?: dr)?|horizon|discovery|prodigy|norland|medix|dms|idxa|explorer|qdr)\b/);
 if(device||brand){
 let value=raw.slice(device?device.index+device[0].length:brand.index).split(/\||\b(?:Serial|S\/N|SN|Seri|ID|Operator|Sex|Age|Yaş|Tarih|Merkez|Cinsiyet|Scan Date|Software)\b/i)[0];
 if(value.length<60)add('device',value,row)
 }
 }
 return items
}
function candidateNumber(raw,isBmd){
 let first=raw.replace(/[−–—]/g,'-').replace(/^\s*([+-])\s*/,'$1').split(/[()%]/)[0].trim();
 if(!isBmd&&/^[+]?\d/.test(first)&&/\(\s*[-−]/.test(raw))return '';
 if(isBmd&&/^[01]\d{3}$/.test(first))return first[0]+','+first.slice(1);
 if(isBmd)return /^[012][.,]\d{2,4}$/.test(first)?first:'';
 if(/^[+-]?\d[.,]\d{1,2}$/.test(first))return first;
 // Never insert a decimal or infer a sign on an ambiguous score.
 return ''
}
function proposals(rows,key){
 if(key==='blood')return rows.map(labCandidate).filter(Boolean);
 let headers=[],out=[];
 for(const row of rows){
 const words=row.words,cols=[];
 for(let w of words){
 let token=cleanOCR(w.txt),col=/^(?:bmd|kmy)/.test(token)?2:/^t(?:$|[ -]?s|[ -]?p)/.test(token)?0:/^z(?:$|[ -]?s|[ -]?p)/.test(token)?1:-1;
 if(col!==-1||/^(bmc|alan|area|b[ae]mc|bac|roi|region|bolge)/.test(token))cols.push({col,x:w.x})
 }
 if(new Set(cols.filter(x=>x.col>=0).map(x=>x.col)).size>=2&&!/\d[.,]\d/.test(row.text)){headers=cols;continue}
 let index=region(row.text,key);if(index<0)continue;
 let values=['','',''];
 if(headers.length){
 let buckets=headers.map(()=>[]);
 for(let w of words){let k=headers.reduce((best,h,i)=>Math.abs(h.x-w.x)<Math.abs(headers[best].x-w.x)?i:best,0);
 if(Math.abs(headers[k].x-w.x)<Math.max(30,w.h*4))buckets[k].push(w.txt)}
 headers.forEach(({col},j)=>{if(col>=0)values[col]=candidateNumber(buckets[j].join(' '),col===2)})
 }
 for(const m of cleanOCR(row.text).matchAll(/\b(t[ -]?s(?:koru?|core)|z[ -]?s(?:koru?|core)|bmd|kmy)\s*[:=]?\s*([+-]?\d+[.,]\d+)/g)){
 let k=m[1][0]==='t'?0:m[1][0]==='z'?1:2;values[k]=candidateNumber(m[2],k===2)
 }
 // A faint leading minus is easily lost in a small scan.
 if(row.end-row.y<14)for(let col of [0,1])if(!/^[+-]/.test(values[col]))values[col]='';
 if(!headers.length&&!values.some(Boolean)&&!/\d[.,]\d/.test(row.text))continue;
 if(!headers.length&&!values.some(Boolean)&&/^(?:sol|sag|left|right)\s+femur\s+boyun/i.test(cleanOCR(row.text)))continue;
 out.push({row,index,values})
 }
 return out
}
const reader=el('dialog',document.body);reader.id='ocrCheck';
const toolbar=el('div',reader,'','row');
const title=el('strong',toolbar),cancel=el('button',toolbar,'Vazgeç'),approve=el('button',toolbar,'Seçtiklerimi tabloya aktar','main');
approve.id='ocrApprove';
const info=el('output',reader);info.setAttribute('aria-live','polite');
const bodyOCR=el('div',reader);
let reading=null,previousRead=[];
const restore=el('button',document.querySelector('footer div'),'Görüntü aktarımını geri al');
restore.hidden=true;
restore.onclick=()=>{
 let n=0;for(let c of previousRead)if(val(c.id)===c.after){$(c.id).value=c.before;n++}
 previousRead=[];restore.hidden=true;changed();put('status',n+' hücre geri alındı. Sonraki değişiklikler korundu.')
};
let scanQueue=[];
function nextPhoto(){
 if(reader.open||reading)return;
 while(scanQueue.length){const k=scanQueue.shift();if(pics[k]){readPhoto(k);return}}
}
function syncReaders(reset=false){
 if(reset){previousRead=[];restore.hidden=true;scanQueue=[]}
 for(const id of slots){
  const gallery=$('gallery_'+id);gallery.replaceChildren();
  photoKeys(id).forEach((key,i)=>{
   const card=el('div',gallery),im=el('img',card,'','preview');im.src=pics[key].toDataURL();im.alt=photoLabels[id]+' '+(i+1);
   const row=el('div',card,'','row');
   if(scanKeys.includes(id)){
    const btn=el('button',row,'Görüntüyü oku','main');btn.type='button';btn.id='read_'+key;btn.onclick=()=>readPhoto(key)
   }
   const clear=el('button',row,'Kaldır');clear.type='button';clear.id='clear_'+key;
   clear.onclick=()=>{delete pics[key];scanQueue=scanQueue.filter(k=>k!==key);changed();syncReaders()}
  })
 }
 if(reading&&(reset||reading.source!==pics[reading.key]))reader.close()
}
cancel.onclick=()=>reader.close();
reader.onclose=()=>{reading=null;bodyOCR.replaceChildren();info.textContent='';nextPhoto()};
function fraxInfo(rows,source){
 const out=[];
 for(const row of rows){
  const f=fold(row.text);
  const add=(id,v)=>{if(v&&!out.some(t=>t.id===id&&t.v===v))out.push({id,v,row})};
  const age=f.match(/\b(?:yas|age)\s*[:=]?\s*([4-8]\d|90)\b/);
  if(age){add('fa',age[1]);if(!val('age'))add('age',age[1])}
  if(/\b(?:bmd|kmy)\s+ile\b|with bmd/.test(f))add('bmd','Evet');
  if(/\b(?:bmd|kmy)\s*(?:olmadan|yok|siz)\b|without bmd/.test(f))add('bmd','Hayır');
  for(const [id,rx] of [['mof',/(?:ma[jy]or osteo\w*|major op)(?:\s+(?:kirik|fracture))?\s*[:=]?\s*%?\s*(\d+(?:[.,]\d+)?)\s*(?:%|x|$)/],['hip',/(?:kalca kirigi|hip fracture)\s*[:=]?\s*%?\s*(\d+(?:[.,]\d+)?)\s*(?:%|x|$)/],['bmi',/\bbm[i!1]\s*:?\s*(\d+[.,]\d+)/],['weight',/agirlik\s*kg\s*(\d+(?:[.,]\d+)?)/],['height',/\bboy\s*cm\s*(\d{2,3})/]]){
   if(id==='hip'&&/ebeveyn|parent/.test(f))continue;
   const m=f.match(rx);if(m)add(id,m[1])
  }
  // Only recognize a coloured selection immediately before one of the two labels.
  const choices=row.words.filter(w=>/^(kadin|erkek)$/.test(fold(w.txt)));
  if(choices.length===2){
   const chosen=choices.filter(w=>{
    const h=Math.round(w.h),x=Math.round(w.x-h*1.45),y=Math.round(w.y);if(x<0||h<5)return false;
    const data=source.getContext('2d').getImageData(x,y,Math.ceil(h*1.4),h).data;
    let count=0;for(let i=0;i<data.length;i+=4)if(data[i+1]>data[i]+65&&data[i+2]>data[i]+65)count++;
    return count>h*h*.22
   });
   if(chosen.length===1)add('sex',fold(chosen[0].txt)==='erkek'?'Erkek':'Kadın')
  }
 }
 return out
}
function showCandidates(state,rows){
 const {key,source}=state,type=baseKey(key),isLab=type==='blood',frax=type==='frax',options=isLab?labs:areas;
 const headings=isLab?['Sonuç ve birim','Referans aralığı']:['T-skoru','BMD (g/cm²)'];
 const boxes=[],raw=frax?[]:proposals(rows,type),meta=frax?fraxInfo(rows,source):isLab?[]:reportInfo(rows);
 const intro=el('p',bodyOCR,frax?'Aşağıdaki sonuçları kaynak görüntüyle karşılaştırıp onaylayın. Eksik değerleri 07 bölümüne elle yazabilirsiniz.':'Görüntüdeki satırı öneriyle karşılaştırın. Eksi işaretlerini, virgülleri, birimleri ve doğru satırı kontrol edin. Yalnızca doğruladığınız hücreleri işaretleyin. Boş önerileri elle tamamlayabilirsiniz.');
 const original=el('details',bodyOCR);el('summary',original,'Tam görüntüyü ve okunan metni göster');
 original.open=frax;let full=el('img',original);full.src=source.toDataURL();full.alt='Kaynak görüntü';full.style.width='100%';
 el('pre',original,rows.map(r=>r.text).join('\n')).style.whiteSpace='pre-wrap';
 const cards=el('div',bodyOCR);
 function refresh(){
 let checked=boxes.filter(b=>b.box.checked);
 approve.disabled=!checked.length;approve.textContent=checked.length?'Seçilen '+checked.length+' hücreyi aktar':'Seçtiklerimi tabloya aktar';
 info.textContent=frax?meta.length+' öneri bulundu. Yalnızca işaretledikleriniz aktarılacak.':raw.length+' satır'+(isLab?'':' ve '+meta.length+' rapor bilgisi')+' eşleşti. Yalnızca işaretlediğiniz alanlar aktarılacak.'
 }
 if(meta.length){
 let area=el('section',bodyOCR);bodyOCR.insertBefore(area,cards);el('h3',area,frax?'FRAX sonuçları':'DXA rapor bilgileri');
 el('p',area,frax?'Yaşı, işaretli cinsiyeti ve iki yüzdeyi görüntüden doğrulayın. FRAX yaşı ile güncel yaş farklı olabilir.':'Rapor yaşı çekim tarihine ait olabilir. Güncel yaş ile aynıysa seçin.');
 for(let {id,v,row} of meta){
 let cell=el('div',area,'','review'),l=el('label',cell),box=el('input',l);box.type='checkbox';el('span',l,' '+names[id]);
 let input=el($(id).options?'select':'input',cell);if($(id).options)for(const opt of $(id).options)el('option',input,opt.text).value=opt.value;
 input.value=v;input.autocomplete='off';input.setAttribute('aria-label','Rapordan '+names[id]);
 let before=val(id);el('small',cell,(before?'Mevcut değer: '+before+' / ':'')+'Kaynak: '+(sensitive(row.text)?v:row.text));
 boxes.push({id,input,box,before,meta:true});box.onchange=refresh;input.oninput=()=>{box.checked=false;refresh()}
 }
 }
 function add({row,index,values}){
 let card=el('article',cards),head=el('div',card,'','row'),menu=el('select',head);menu.setAttribute('aria-label','Hedef satır');options.forEach((s,i)=>el('option',menu,s).value=i);menu.value=index;
 if(row){
 let y=Math.max(0,Math.floor(row.y-0.35*(row.end-row.y))),h=Math.min(source.height-y,Math.ceil(1.7*(row.end-row.y)));
 let scroll=el('div',card,'','scroll'),strip=el('canvas',scroll);strip.width=source.width;strip.height=h;strip.getContext('2d').drawImage(source,0,y,strip.width,h,0,0,strip.width,h);
 strip.style.minWidth=Math.min(930,Math.max(590,source.width*32/h))+'px';
 el('small',card,'Okunan satır — '+row.text);
 if(!isLab&&values[2]&&!row.text.includes(values[2])&&!row.text.includes(values[2].replace(',','.')))el('small',card,'KMY için ondalık ayraç önerildi. Konumunu görüntüden doğrulayın.');
 if(row.end-row.y<14||row.words.some(w=>w.conf<55)){
  const warning=el('strong',card,'Düşük okuma güveni. İşaretleri ve tüm rakamları tek tek doğrulayın.');warning.style.color='#853d10';warning.style.fontSize='14px';
 }
 }
 const grid=el('div',card,'','grid');
 const fields=headings.map((label,j)=>{
 const cell=el('div',grid),l=el('label',cell),box=el('input',l);box.type='checkbox';el('span',l,' '+label);
 const input=el('input',cell);let column=(!isLab&&j===1)?2:j;input.value=values[column]||'';input.placeholder='Elle girin';input.autocomplete='off';input.setAttribute('aria-label',label);
 const note=el('small',cell),item={input,box,note,j:column};boxes.push(item);
 box.onchange=refresh;input.oninput=()=>{box.checked=false;refresh()};return item
 });
 function target(){for(let b of fields){
 b.id=(isLab?'l':'d')+menu.value+'_'+b.j;b.before=val(b.id);b.box.checked=false;
 b.note.textContent=b.before?'Mevcut değer: '+b.before+' (seçerseniz değişir)':''
 }refresh()}
 menu.onchange=target;target()
 }
 if(isLab)raw.forEach(add);
 else if(!frax)areas.forEach((name,index)=>{const matches=raw.filter(r=>r.index===index);if(matches.length)matches.forEach(add);else add({index,values:[]})});
 let extra=el('button',bodyOCR,'Satır ekle');extra.hidden=frax;extra.onclick=()=>{add({index:0,values:[]});cards.lastChild.scrollIntoView({block:'center'})};refresh();
 approve.onclick=()=>{
 if(state!==reading||pics[key]!==source)return;
 const edits=boxes.filter(b=>b.box.checked).map(b=>({...b,after:b.input.value.trim()}));
 if(!edits.length)return;
 if(new Set(edits.map(e=>e.id)).size!==edits.length){info.textContent='Aynı hücreye birden fazla sonuç seçildi. Her hücre için tek değer seçin.';return}
 for(let e of edits){
 if(val(e.id)!==e.before){info.textContent='Form değişti. Görüntüyü tekrar okuyun.';return}
 const valid=e.meta?e.after.length>0&&e.after.length<=85&&!sensitive(e.after)&&(e.id!=='age'||(/^\d{1,3}$/.test(e.after)&&+e.after>0&&+e.after<=120)):isLab?/\d/.test(e.after)&&e.after.length<65&&!sensitive(e.after):e.j===2?/^\d[.,]\d{1,5}$/.test(e.after):/^[+−-]?\d{1,2}([.,]\d{1,3})?$/.test(e.after);
 if(!valid||(['hip','mof','bmi','height','weight','fa'].includes(e.id)&&(!/^\d+(?:[.,]\d+)?$/.test(e.after)||(['hip','mof'].includes(e.id)&&Number(e.after.replace(',','.'))>100)||(e.id==='fa'&&!/^([4-8]\d|90)$/.test(e.after))))){info.textContent='Seçilen değeri kontrol edin: '+names[e.id];e.input.focus();return}
 }
 const n=edits.filter(e=>e.before&&e.before!==e.after).length;
 if(n&&!confirm(n+' dolu hücre değişecek. Seçtiğiniz değerler aktarılsın mı?'))return;
 previousRead=edits.map(({id,before,after})=>({id,before,after}));
 for(let e of previousRead)$(e.id).value=e.after;
 restore.hidden=false;changed();reader.close();let table=$(edits[0].id).closest('details');table.open=true;table.scrollIntoView({block:'start'});
 put('status',edits.length+' hücre aktarıldı. Sunumdan önce kontrol edin.')
 }
}
async function readPhoto(key){
 const source=pics[key];if(!source)return;
 const state={key,source};reading=state;
 bodyOCR.replaceChildren();title.textContent=baseKey(key)==='frax'?'FRAX sonucunu kontrol et':baseKey(key)==='blood'?'Kan sonuçlarını kontrol et':'DXA ölçümlerini kontrol et';
 info.textContent='Görüntü bu cihazda okunuyor. İlk kullanımda okuma motoru yüklenir.';
 approve.disabled=true;approve.textContent='Seçtiklerimi tabloya aktar';approve.onclick=null;reader.showModal();reader.scrollTop=0;
 try{let rows=await readTable(source,!['blood','frax'].includes(baseKey(key)));
 if(reading===state&&source===pics[key])showCandidates(state,rows)
 }catch{if(reading===state)info.textContent='Görüntü okunamadı. Daha net bir PNG veya JPEG deneyin. İlk kullanımda internet bağlantısını kontrol edin.'}
}
syncReaders();
