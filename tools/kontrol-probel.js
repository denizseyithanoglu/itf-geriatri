/* Local, rule-based formatting of previous notes. No diagnosis or dose inference.
   Source, preview and review controls deliberately have no data-save attribute. */
"use strict";
(()=>{
 const headings={
  patient:["Hasta","ad","hasta adı","hasta adı soyadı","adı soyadı","ad soyad"],
  tc:["T.C. Kimlik No","tc","tc kimlik no","tckn"],
  demographics:["Yaş/Cinsiyet","y/c"],education:["Eğitim","eğitim durumu","öğrenim durumu"],
  job:["Meslek","iş","mesleği","iş durumu","meslek / iş durumu"],
  extra:["Ek notlar","ek"],complaint:["AKTİF ŞİKAYETLER","aktif şikayet","şikayetleri","şikayet","şikayeti","yakınma","yakınması","aktif yakınma","aktif yakınması","başvuru nedeni","şik"],
  history:["Hikayesi","öykü","öyküsü","anamnez","hikaye"],
  diseases:["Hast","hastalıklar","hastalıkları","bilinen hastalıklar","tanılar","tanı","ek hastalıklar","özgeçmiş","öz geçmiş","özg","kh"],
  surgery:["Ameliyatlar","ameliyat","op","operasyonlar","operasyon öyküsü","cerrahi öykü"],
  family:["Soygeçmiş","soy geçmiş"],allergy:["Alerji","allerji","ilaç alerjisi"],
  habits:["Alışkanlıklar","alışk"],smoke:["Sigara"],alcohol:["Alkol"],
  meds:["Kİ","k.i.","k.İ","kullandığı ilaçlar","kullandığı ilaç","kullanılan ilaçlar","mevcut ilaçları","ilaçları","ilaç","ilaçlar","düzenli ilaçları","sürekli kullandığı ilaçlar"],
  vaccines:["AŞILAR","aşı","aşılama","aşılamalar","aşı durumu","aşı öyküsü"],
  screening:["TARAMALAR","tarama","tar","kanser taramaları"],
  bone:["Osteoporoz","osteoporoz ve dişler","osteoporoz, kırık, dişler ve tedaviler","kemik/diş","osteoporoz sorgusu"],
  gss:["GSS","gs","geriatrik sorgu","geriatrik sistem sorgusu","sistem sorgusu","geriatrik değerlendirme"],
  exam:["FM","fizik muayene","fizik muayene bulguları"],neuro:["NM","nörolojik muayene"],
  labs:["TETKİKLER","laboratuvar ve tetkikler","lab/tet","laboratuvar","lab","tetkik","laboratuvar sonuçları","tahliller"],
  follow:["TAKİP","izlem","önceki önerilerin değerlendirilmesi"],
  plan:["PLAN","öneriler","tedavi planı","plan ve öneriler","kontrol önerileri"]
 };
 const plain=s=>s.toLocaleLowerCase("tr-TR").replace(/ı/g,"i").normalize("NFD").replace(/\p{M}/gu,"");
 const fold=s=>plain(s).trim().replace(/\s+/g," ");
 const names=Object.keys(headings),lookup=new Map();
 for(const key of names)for(const name of headings[key])lookup.set(fold(name),key);
 // Whitespace is the only ignored difference in clinical values. Keep signs, case, units and dates.
 const same=s=>s.trim().replace(/[ \t]+/g," ");
 const dateToken="(\\d{4}-\\d{1,2}-\\d{1,2}|\\d{1,2}[./-]\\d{1,2}[./-](?:\\d{4}|\\d{2}))";
 const marker="(?:kontrol(?: muayenesi| tarihi)?|muayene tarihi|takip tarihi|poliklinik kontrolu|kontrol notu|basvuru tarihi)";
 const before=new RegExp("^"+marker+"\\s*[:\\-–—]?\\s*"+dateToken+"(?=$|\\s|[:\\-–—])");
 const after=new RegExp("^"+dateToken+"(?:\\s*[:\\-–—]?\\s*"+marker+"(?=$|\\s|[:\\-–—])|(?=\\s*[:\\-–—]?\\s*$))");
 const startsDate=new RegExp("^"+dateToken+"(?=$|\\s|[:\\-–—])");
 function visit(line,loose){
  // A date in an investigation, medication or vaccine line is not a visit marker.
  const s=fold(line),match=before.exec(s)||after.exec(s)||(loose&&startsDate.exec(s));
  if(!match){
   const bare=/^kontrol\s*:(?!\s*\d)/.exec(s);
   return bare?{date:"",tail:line.replace(/^[^:]+:/,"").trim()}:null;
  }
  let [d,m,y]=match[1].split(/[./-]/);
  if(d.length===4)[d,y]=[y,d];
  const year=y.length===2?2000+Number(y):Number(y);
  if(+m<1||+m>12||+d<1||+d>new Date(year,+m,0).getDate())return null;
  const date=d.padStart(2,"0")+"/"+m.padStart(2,"0")+"/"+(y.startsWith("20")&&y.length===4?y.slice(-2):y);
  const end=match[0].length;
  // Use the original string for the clinical text, even with variable spacing in the date heading.
  let i=0,n=0;
  while(n<end&&i<line.length){if(/\s/.test(line[i]))while(i<line.length&&/\s/.test(line[i]))i++;else i++;n++}
  return {date,tail:line.slice(i).replace(/^\s*(?:[:–—]|-(?!\d))?\s*/,"")};
 }
 // Recognise flattened clipboard headings without cutting subfields of normal sentences.
 const inline=/(?:^|[\s|])(?:kontrol tarihi|kontrol notu|y\/c|aktif sikayetler|aktif yakinma|sikayetleri|sik|hast|hastaliklar|tanilar|tani|ameliyatlar|op|alisk|ki|k\.i\.|kullandigi ilaclar|ilaclar|ilac|asilar|asi|taramalar|tarama|tar|kemik\/dis|osteoporoz|gss|gs|lab\/tet|tetkikler|takip|plan|egitim|meslek)\s*:/g;
 function splitInline(line){
  const normal=plain(line);
  if(!line.includes(":")||line.length!==normal.length)return [line];
  const matches=[...normal.matchAll(inline)];
  const legacy=normal.includes("kontrol tarihi:")&&normal.includes("y/c:");
  if(!legacy&&matches.length<2&&!line.includes("|"))return [line];
  let from=0;const parts=[];
  for(const hit of matches){
   if(!hit.index||/\bek$/i.test(normal.slice(Math.max(0,hit.index-3),hit.index)))continue;
   const left=line.slice(from,hit.index).replace(/\s*\|$/,"").trim();
   if(left)parts.push(/^egitim:/.test(fold(left))?left.replace(/,$/,""):left);
   from=hit.index+1;
  }
  parts.push(line.slice(from).trim());
  return parts;
 }
 function readHeading(line){
  const m=/^([^:：]{1,60})[:：]\s*(.*)$/.exec(line);
  const label=fold((m?m[1]:line).replace(/^\s*[•*#]\s*/,""));
  const key=lookup.get(label);
  if(!key||(!m&&(!["complaint","diseases","surgery","meds","vaccines","screening","bone","gss","labs","follow","plan","history","exam"].includes(key)||(label.length<3&&label!=="ki"))))return null;
  return {key,text:m?m[2]:""};
 }
 const title=k=>headings[k]?.[0]||"";
 function renderPart(part){
  const {key,value}=part;
  if(key==="free")return value;
  if(key==="labs")return title(key)+"\n"+value;
  if(key==="screening")return title(key)+":\n"+value;
  if(key==="follow"||key==="plan"){
   const lines=value.split("\n").filter(Boolean);
   const numbered=lines.every(s=>/^\s*\d{1,3}[.)-](?!\d)/.test(s));
   return title(key)+":\n"+lines.map((s,i)=>{
    // Preserve explicit numbers and numeric ranges rather than guessing a new dose.
    if(key==="plan"&&numbered)return s.replace(/^(\d{1,3})[.)-]\s*/,"$1- ");
    if(key==="plan"&&/^\d+[.)-](?!\d)/.test(s))return s;
    return (key==="plan"?(i+1)+"- ":"-")+s.replace(/^(?:[-•*](?!\d))\s*/,"");
   }).join("\n");
  }
  return title(key)+": "+value;
 }
 // These three sections also use subheadings in the printed report.
 const subheads={
  bone:/^(kirik|dis|dxa|dexa|bmd|t-skor|tedavi)/,
  vaccines:/^(pnomokok|kpa|pcv|ppsv|tetanoz|td|influenza|grip|zona|herpes|covid|hepatit)/,
  screening:/^(gastroskopi|endoskopi|kolonoskopi|rektosigmoidoskopi|ggk|toraks|abdominal aort|mamografi|pap|prostat|psa|goz dibi)/
 };
 function parse(raw,loose=false){
  const records=[],ids={tc:new Set(),patient:new Set()};
  let record,active,skipped=0,unclear=0,possibleDates=0;
  const finish=()=>{
   if(active){
    const value=active.lines.join("\n").trim();
    if(value){
     const key=active.key;
     if(key==="tc"||key==="patient")ids[key].add(fold(value));
     const sig=key+"\0"+same(value);
     if(record.seen.has(sig)&&(key!=="free"||value.length>=30))skipped++;
     else{
      record.parts.push({key,value,sig});record.seen.add(sig);
      if(key==="free")unclear++;
     }
    }else if(active.original)record.parts.push({key:"free",value:active.original,sig:active.original});
   }
   active=null;
  };
  const start=(date="",control=false)=>{
   finish();record={date,control,parts:[],seen:new Set()};records.push(record);
  };
  const begin=(key,text,original)=>{
   finish();
   if((key==="patient"||key==="tc")&&record.parts.some(p=>p.key===key||["gss","plan","follow","labs"].includes(p.key)))start();
   active={key,lines:text?[text]:[],original};
  };
  start();
  for(const rawLine of raw.normalize("NFC").split(/\r\n?|\n|\u2028|\u2029/)){
   const line=rawLine.trim();
   if(!line){if(active?.lines.length)finish();continue}
   if(/^(-{3,}|={3,}|_{3,})$/.test(line)){start();continue}
   for(let piece of splitInline(line)){
    const stamp=visit(piece,loose);
    if(stamp){
     start(stamp.date,true);
     piece=stamp.tail;
     if(!piece)continue;
    }else if(startsDate.test(piece))possibleDates++;
    const h=readHeading(piece);
    if(h){begin(h.key,h.text,piece);continue}
    const single=["tc","patient","education","job","demographics"];
    const unknown=/^[\p{L}][\p{L}\d .\/-]{1,60}[:：]/u.test(piece);
    const subhead=unknown&&subheads[active?.key]?.test(fold(piece));
    // Keep lists and wrapped lines intact, but route a separate sentence
    // after a diagnosis or operation to the unclassified text.
    const separate=["diseases","surgery"].includes(active?.key)&&active.lines.length&&
     !/[,;:/]$/.test(active.lines.at(-1))&&!/^[-•*\d]/.test(piece)&&/\s.+[.!?]$/.test(piece);
    if(!active||single.includes(active.key)&&active.lines.length||
       separate||(unknown&&!subhead&&active.key!=="free"&&active.lines.length&&!["gss","labs","exam","neuro","plan","follow"].includes(active.key))){
     begin("free",piece,"");
    }else active.lines.push(piece);
   }
  }
  finish();
  // A pasted sequence of our own reports can repeat the undated history
  // BEFORE each control date, even when identity fields are omitted.
  const profileStart=records[0].parts.find(p=>["education","complaint","diseases","meds"].includes(p.key))?.key;
  if(profileStart&&records[1]?.control){
   for(let i=1;i+1<records.length;i++){
    const r=records[i];
    if(!r.control||!records[i+1].control)continue;
    const end=r.parts.findIndex(p=>["gss","labs","follow","plan"].includes(p.key));
    const at=r.parts.findIndex((p,j)=>j>end&&p.key===profileStart);
    if(end<0||at<0)continue;
    const parts=r.parts.splice(at);
    r.seen=new Set(r.parts.map(p=>p.sig));
    records.splice(i+1,0,{date:"",control:false,parts,seen:new Set(parts.map(p=>p.sig))});
    i++;
   }
  }
  const rows=[],signatures=new Set(),versions=new Map(),dates=new Map();
  for(const r of records){
   if(!r.parts.length&&!r.control)continue;
   const sig=JSON.stringify([r.date,r.control,r.parts.map(p=>p.sig)]);
   if(signatures.has(sig)&&r.parts.length){skipped++;continue}
   signatures.add(sig);
   if(r.date)dates.set(r.date,(dates.get(r.date)||0)+1);
   rows.push(r);
  }
  // Equal complete sections may be shared only if present in every dated record.
  // Per-visit assessments, plans and medication lists always retain their dates.
  const visits=rows.filter(r=>r.control);
  // Our printed notes have history above the visit heading. Keep its date in
  // the comparison list even when only the history changes between printouts.
  const seenDates=new Map();
  for(const r of visits){
   if(!r.date||dates.get(r.date)===1)continue;
   const n=(seenDates.get(r.date)||0)+1;seenDates.set(r.date,n);r.caption=r.date+" ("+n+")";
  }
  for(let i=0;i+1<rows.length;i++){
   if(!rows[i].control&&rows[i+1].date&&!rows[i+2]?.control&&rows[i].parts.some(p=>p.key==="patient"||p.key===profileStart)){
    rows[i].caption=rows[i+1].caption||rows[i+1].date;
   }
  }
  const shared=[];
  if(visits.length>1&&visits.every(r=>r.date)){
   for(const p of visits[0].parts){
    if(!["diseases","surgery","family","allergy","education","job","vaccines","screening","bone"].includes(p.key))continue;
    if(visits.every(r=>r.seen.has(p.sig)&&r.parts.filter(q=>q.key===p.key).length===1)){
     shared.push(p);skipped+=visits.length-1;
    }
   }
  }
  const common=new Set(shared.map(p=>p.sig));
  let output="";
  const links=[],sections=[];
  function emit(r,idx){
   const date=r.caption||r.date||"Not "+(idx+1);
   const parts=r.parts.filter(p=>!r.control||!common.has(p.sig));
   for(const p of parts){
    if(p.key==="free"||p.key==="patient"||p.key==="tc")continue;
    if(!versions.has(p.key))versions.set(p.key,new Map());
    const map=versions.get(p.key);
    if(!map.has(p.sig))map.set(p.sig,{value:p.value,labels:new Set()});
    map.get(p.sig).labels.add(date);
   }
   // Keep unlabelled passages attached to their source context during ordering.
   const groups=[];
   for(const p of parts){
    if(p.key==="free"&&groups.length)groups.at(-1).parts.push(p);
    else groups.push({order:names.indexOf(p.key),parts:[p]});
   }
   groups.sort((a,b)=>a.order-b.order);
   const separated=["complaint","diseases","meds","vaccines","screening","bone","gss","labs","follow","plan"];
   const text=groups.map((g,i)=>(i&&separated.includes(g.parts[0].key)?"\n":"")+g.parts.map(renderPart).join("\n")).join("\n");
   const head=r.control?(r.date?r.date+" ":"")+"KONTROL:":"";
   if(!head&&!text)return;
   sections.push({date:r.caption||r.date||"",parts:groups.flatMap(g=>g.parts)});
   if(output)output+="\n\n";
   if(head)links.push({date,at:output.length,len:head.length});
   output+=[head,text].filter(Boolean).join("\n");
  }
  if(shared.length)emit({parts:shared,date:"Tüm kontroller"},0);
  rows.forEach(emit);
  return {output,versions,links,sections,skipped,unclear,possibleDates,ids,shared:shared.length,
   sameDate:[...dates].some(([,count])=>count>1),mixed:ids.patient.size>1||ids.tc.size>1};
 }
 function init(){
  const get=id=>document.getElementById(id);
  const el=id=>get("probel"+id),src=el("Source"),out=el("Result");
  // Make room for the preview without changing the Post-it contents or its saved position.
  const scratch=get("scratchToggle");
  let reopen=false;
  el("Panel").addEventListener("toggle",()=>{
   const expanded=scratch.getAttribute("aria-expanded")==="true";
   if(el("Panel").open){
    reopen=expanded;
    if(expanded)scratch.click();
   }else if(reopen&&!expanded)scratch.click();
  });
  scratch.addEventListener("click",event=>{if(event.isTrusted)reopen=false});
  if(location.hash==="#probelPanel")el("Panel").open=true;
  const pair=(tr,ar)=>window.FollowupArabic?.pair(tr,ar)||tr;
  const say=(tr,ar,alert=false)=>{
   el("Status").dataset.alert=String(alert);
   window.FollowupArabic.status(el("Status"),tr,ar);
  };
  function item(parent,tag,text,cls){
   const n=document.createElement(tag);
   if(cls)n.className=cls;
   if(text)n.textContent=text;
   parent.append(n);return n;
  }
  let dirty=false,stale=true,undo=[],candidates=[],sourceIds=null,reviewData=null;
  function actions(){
   const disabled=stale||!out.value.trim();
   el("Copy").disabled=el("Choose").disabled=disabled;
   el("Quick").disabled=stale?(!src.value.trim()||!!sourceIds?.mixed):disabled;
   el("Undo").hidden=!undo.length;
  }
  function closeReview(){
   candidates=[];
   el("Review").hidden=true;
   el("Choose").setAttribute("aria-expanded","false");
   el("Choices").replaceChildren();el("Apply").disabled=true;
  }
  function resetStats(){
   el("Summary").hidden=true;el("Visits").replaceChildren();el("Versions").replaceChildren();
   el("Stats").textContent=el("Warnings").textContent="";
   el("Diff").open=false;
  }
  function staleInput(){
   closeReview();resetStats();reviewData=null;sourceIds=null;stale=true;actions();out.disabled=true;
   say(out.value?"Kaynak değişti. Notları yeniden düzenleyin.":"",out.value?"تغير النص الأصلي. أعد تنظيم الملاحظات.":"");
  }
  function compare(box,rows){
   // Highlight only the different middle span. No similarity-based deletion.
   const values=rows.map(r=>r.value.split(/(\s+)/));
   const first=values[0];
   let left=0,right=0;
   while(left<first.length&&values.every(v=>v[left]===first[left]))left++;
   while(right<first.length-left&&values.every(v=>v.length>left+right&&v.at(-1-right)===first.at(-1-right)))right++;
   rows.forEach((row,i)=>{
    const line=item(box,"p",[...row.labels].join(", ")+"\n"),v=values[i];
    line.append(v.slice(0,left).join(""));
    const changed=v.slice(left,v.length-right).join("");
    if(changed)item(line,"mark",changed);
    line.append(v.slice(v.length-right).join(""));
   });
  }
  function showStats(result){
   const {versions,links,skipped,unclear,possibleDates,sameDate,shared}=result;
   const changes=[...versions].filter(([,map])=>map.size>1);
   el("Summary").hidden=false;
   el("Stats").textContent=pair(links.length+" kontrol · "+skipped+" tekrar birleştirildi · "+changes.length+" bölümde farklı kayıt",
    "زيارات المتابعة "+links.length+"، التكرارات المدمجة "+skipped+"، الأقسام المختلفة "+changes.length);
   for(const {date,at,len} of links){
    const b=item(el("Visits"),"button",date,"btn");
    b.type="button";
    b.onclick=()=>{
     out.focus();out.setSelectionRange(at,at+len);
     const line=getComputedStyle(out);
     const ruler=document.createElement("div");
     ruler.style.cssText="position:fixed;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;top:0;left:0";
     ruler.style.width=(out.clientWidth-parseFloat(line.paddingLeft)-parseFloat(line.paddingRight))+"px";
     ruler.style.font=line.font;ruler.style.lineHeight=line.lineHeight;
     ruler.textContent=out.value.slice(0,at)+"X";
     el("Panel").append(ruler);out.scrollTop=Math.max(0,ruler.offsetHeight-2*parseFloat(line.lineHeight));ruler.remove();
    };
   }
   const warnings=[];
   if(sameDate)warnings.push(pair("Aynı tarihte farklı notlar var. İkisi de korundu.","هناك سجلات مختلفة في التاريخ نفسه وتم الاحتفاظ بها."));
   if(shared)warnings.push(pair("Tüm kontrollerde aynı olan "+shared+" bölüm başa alındı.","الأقسام المتطابقة في كل الزيارات في بداية النص."));
   if(possibleDates)warnings.push(pair("Başlıksız tarihleri gözden geçirin. Gerekirse tarih seçeneğini açın.","راجع التواريخ بلا عناوين. يمكنك تفعيل خيار التواريخ."));
   if(!links.length)warnings.push(pair("Kontrol başlığı bulunamadı. Tarih eklenmedi.","لم يُعثر على عنوان متابعة ولم يُضف تاريخ."));
   if(unclear)warnings.push(pair("Başlığı tanınmayan metinleri de korudum. Kaynakla karşılaştırın.","حُفظ النص غير المصنف أيضًا. راجعه مع الأصل."));
   el("Warnings").textContent=warnings.join(" ");
   el("Diff").hidden=!changes.length;
   for(const [k,map] of changes){
    const box=item(el("Versions"),"div","","pr-variant");item(box,"strong",title(k));
    compare(box,[...map.values()]);
   }
  }
  function run(){
   if(!src.value.trim()){say("Önce notları yapıştırın.","ألصق الملاحظات أولًا.",true);src.focus();return}
   if(dirty&&!window.confirm(pair("Önizlemedeki düzenlemeler değiştirilecek. Devam edilsin mi?","سيتم استبدال تعديلات المعاينة. هل تريد المتابعة؟")))return;
   const r=parse(src.value,el("Dates").checked);
   closeReview();resetStats();sourceIds={...r.ids,mixed:r.mixed};
   dirty=false;stale=r.mixed||!r.output;out.value=stale?"":r.output;out.disabled=stale;actions();
   // The compact preview moves common history above the dates. Keep the
   // original provenance until the clinician explicitly edits that preview.
   reviewData=stale?null:r;
   if(r.mixed){say("Farklı hasta adları veya kimlik numaraları bulundu. Notları hasta başına ayrı düzenleyin.","توجد أسماء أو أرقام هوية مختلفة. نظّم ملاحظات كل مريض على حدة.",true);return}
   if(stale){say("Metin bulunamadı.","لم يتم العثور على نص.",true);return}
   showStats(r);say("Önizleme hazır. Form değişmedi.","المعاينة جاهزة. لم يتغير النموذج.");
  }
  // Only narrative history fields are eligible. Never set identity, today's findings,
  // measurements, answers, visit date or current plan from historical text.
  const targets=[
   ["education","education","Eğitim durumu","المستوى التعليمي"],
   ["job","occupation","Meslek","المهنة"],
   ["diseases","diseasesNarrative","Hastalıklar","الأمراض"],
   ["surgery","surgeriesNarrative","Ameliyatlar","العمليات"],
   ["meds","medicationsNarrative","İlaçlar · Güncel dozları doğrulayın","الأدوية، تحقّق من الجرعات الحالية"],
   ["vaccines","vaccinesOther","Diğer aşılar / Ek not","ملاحظات التطعيمات"],
   ["screening","screeningOther","Diğer taramalar / Ek not","ملاحظات الفحوصات"],
   ["bone","osteoporosisOther","Osteoporoz / Diğer notlar","هشاشة العظام، ملاحظات أخرى"],
   ["plan","followupNarrative","Önceki plan → TAKİP","الخطة السابقة إلى المتابعة"]
  ];
  function mismatch(r){
   return r.mixed||[["tc","tc"],["patient","patientName"]].some(([k,id])=>{
    const current=fold(get(id).value);
    return current&&[sourceIds?.[k],r.ids[k]].some(set=>set?.size&&!set.has(current));
   });
  }
  function choose(){
   if(!el("Review").hidden){closeReview();return}
   if(stale)return;
   const r=reviewData||parse(out.value);
   if(mismatch(r)){say("Hasta bilgileri eşleşmiyor. Aktarım yapılmadı.","بيانات المريض غير متطابقة. لم يتم النقل.",true);return}
   closeReview();
   let occupied=0;
   for(const [key,id,tr,ar] of targets){
    const rows=r.versions.get(key);
    if(!rows)continue;
    if(get(id).value.trim()){occupied++;continue}
    const group=item(el("Choices"),"fieldset");
    item(group,"legend",pair(tr,ar));
    for(const row of rows.values()){
     const date=[...row.labels].join(", ");
     if((key==="education"||key==="job")&&row.value.includes("\n"))continue;
     const value=key==="plan"?"Önceki plan ("+date+"): "+row.value.split("\n").join(" / "):row.value;
     const label=item(group,"label","","pr-choice");
     const check=item(label,"input");check.type="checkbox";check.autocomplete="off";
     item(label,"span",(key==="plan"?"":date+"\n")+value);
     candidates.push({check,id,value});
     check.onchange=()=>{
      if(check.checked)for(const other of candidates)if(other.id===id&&other.check!==check)other.check.checked=false;
      el("Apply").disabled=!candidates.some(c=>c.check.checked);
     };
    }
    if(!group.querySelector("input"))group.remove();
   }
   if(!candidates.length){
    say(occupied?"Uygun alanlar zaten dolu. Mevcut bilgiler korunuyor.":"Aktarılabilecek bir başlık bulunamadı. Metni düzenleyip kopyalayabilirsiniz.",
     occupied?"الحقول المناسبة ممتلئة. تم الاحتفاظ بالمعلومات الحالية.":"لا توجد عناوين قابلة للنقل. يمكنك تعديل النص ونسخه.",true);return;
   }
   el("Choose").setAttribute("aria-expanded","true");el("Review").hidden=false;
   say(occupied?occupied+" dolu alan atlandı.":"Yalnızca seçilen alanlar değişir.",occupied?"تم تجاوز الحقول الممتلئة.":"تتغير الحقول المحددة فقط.");
   el("Review").scrollIntoView({block:"nearest"});
  }
  function refresh(){
   // Refresh exactly once for the batch, without simulating input in unrelated fields.
   renderNote();saveDraft();
  }
  function commit(chosen){
   undo=chosen.map(({id,value})=>({id,value,old:get(id).value}));
   for(const x of undo)get(x.id).value=x.value;
   closeReview();refresh();actions();
  }
  function quickTransfer(){
   // One click works after paste, or on the clinician's edited preview.
   if(stale)run();
   if(stale||!out.value.trim())return;
   const r=reviewData||parse(out.value);
   if(mismatch(r)){
    say("Hasta bilgileri eşleşmiyor. Aktarım yapılmadı.","بيانات المريض غير متطابقة. لم يتم النقل.",true);return;
   }
   const chosen=[],handled=new Set(["tc","patient"]);
   for(const [key,id] of targets){
    const variants=r.versions.get(key);
    // Never guess between conflicting values. Prior plans stay with their visit.
    if(key==="plan"||variants?.size!==1)continue;
    const {value,labels}=variants.values().next().value;
    if((key==="education"||key==="job")&&value.includes("\n"))continue;
    if(key==="meds"){
     if(r.links.length>1&&r.links.some(l=>labels.has(l.date))&&!r.links.every(l=>labels.has(l.date)))continue;
     // An unstructured continuation might qualify a prior prescription.
     // Keep the full passage together in history for manual review.
     if(value.split("\n").slice(1).some(line=>!/^[-•*]|^\d+[.)-]\s/.test(line)&&
       !/\d\s*(?:mg|mcg|µg|ml|iu|ünite|g\b|[x×]\s*\d)/iu.test(line)))continue;
    }
    const current=get(id).value;
    if(!current.trim())chosen.push({id,value});
    else if(same(current)!==same(value))continue;
    handled.add(key);
   }
   const blocks=[];
   for(const {date,parts} of r.sections){
    const lines=[];
    for(const p of parts){
     if(handled.has(p.key))continue;
     if(p.key==="plan")lines.push("Önceki plan: "+p.value.split("\n").join(" / "));
     else if(p.key==="follow")lines.push(p.value);
     else if(p.key==="complaint")lines.push("Önceki şikâyetler: "+p.value);
     else lines.push(renderPart(p));
    }
    if(!lines.length)continue;
    // A history block above a visit may already carry its following date.
    const previous=blocks.at(-1);
    if(date&&previous?.date===date)previous.lines.push(...lines);
    else blocks.push({date,lines});
   }
   const existing=get("followupNarrative").value;
   const additions=blocks.map(({date,lines})=>{
    const heading=!date?"Önceki not:":date==="Tüm kontroller"?date+" ("+r.links.map(l=>l.date).join(", ")+"):":date+" KONTROL:";
    return [heading,...lines].join("\n");
   }).filter(block=>!("\n"+existing.trim()+"\n").includes("\n"+block+"\n"));
   if(additions.length){
    const joiner=existing.trim()?(existing.endsWith("\n")?"\n":"\n\n"):"";
    chosen.push({id:"followupNarrative",value:existing+joiner+additions.join("\n\n")});
   }
   if(!chosen.length){
    say("Eklenecek yeni bilgi yok. Form değişmedi.","لا توجد معلومات جديدة لإضافتها. لم يتغير النموذج.");return;
   }
   const count=chosen.length-(additions.length?1:0);
   commit(chosen);
   const message=[count?count+" boş alan dolduruldu.":"",additions.length?"Kalan metin TAKİP sonuna eklendi.":""].filter(Boolean).join(" ");
   say(message+" Aktarılan bilgileri doğrulayın.",
    "عُبّئ "+count+" من الحقول الفارغة. "+(additions.length?"أُضيف باقي النص في نهاية المتابعة. ":"")+"تحقّق من البيانات المنقولة.");
  }
  function apply(){
   const chosen=candidates.filter(c=>c.check.checked);
   if(!chosen.length||stale)return;
   if(mismatch(parse(out.value))||chosen.some(c=>get(c.id).value.trim())){
    closeReview();say("Form değişti. Alanları yeniden seçin. Hiçbir bilgi aktarılmadı.","تغير النموذج. أعد اختيار الحقول. لم يتم النقل.",true);return;
   }
   const count=chosen.length;
   commit(chosen);
   say(count+" alan aktarıldı. Formu kontrol edin.","تم نقل "+count+" من الحقول. راجع النموذج.");
  }
  el("Undo").onclick=()=>{
   let kept=0;
   for(const x of undo){if(get(x.id).value===x.value)get(x.id).value=x.old;else kept++}
   undo=[];closeReview();refresh();actions();
   say(kept?"Sonradan düzenlediğiniz alanlar korundu. Diğerleri geri alındı.":"Son aktarım geri alındı.",
    kept?"تم الاحتفاظ بالحقول المعدلة لاحقًا والتراجع عن الباقي.":"تم التراجع عن آخر عملية نقل.");
  };
  el("Copy").onclick=async()=>{
   if(stale||!out.value.trim())return;
   if(parse(out.value).mixed){say("Farklı hasta bilgileri bulundu. Metni kontrol edin.","تم العثور على بيانات مختلفة. تحقق من النص.",true);return}
   if(await window.FormOutput.copyPlainText(out.value))say("Düzenlenen metin kopyalandı.","نُسخ النص المنظم.");
   else{out.focus();out.select();say("Metin seçildi. Klavyeden kopyalayın.","تم تحديد النص. انسخه من لوحة المفاتيح.",true)}
  };
  el("Clear").onclick=()=>{
   if(dirty&&!window.confirm(pair("Önceki notlar ve düzenlenen önizleme temizlensin mi?","هل تريد مسح الملاحظات والمعاينة؟")))return;
   src.value=out.value="";el("Dates").checked=false;dirty=false;sourceIds=null;
   staleInput();say("Önceki notlar temizlendi. Takip formu korunuyor.","مُسحت الملاحظات السابقة. بقي النموذج كما هو.");src.focus();
  };
  src.addEventListener("input",staleInput);
  el("Dates").onchange=staleInput;
  out.addEventListener("input",()=>{
   dirty=true;reviewData=null;closeReview();resetStats();actions();
   say("Elle düzenlenen metin kopyalanır. Aktarım seçimlerini bu metinden yapabilirsiniz.","سيُنسخ النص المعدل يدويًا ويمكن اختيار الحقول منه.");
  });
  el("Run").onclick=run;el("Quick").onclick=quickTransfer;el("Choose").onclick=choose;el("Apply").onclick=apply;el("Cancel").onclick=closeReview;
  actions();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
 else init();
})();
