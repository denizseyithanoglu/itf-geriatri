"use strict";
FormOutput.configurePrint(()=>({date:document.getElementById("visitDate")?.value,name:document.getElementById("patientName")?.value,form:document.getElementById("noteMode")?.value==="summary"?"KontrolTakip-Özet":"KontrolTakip-Detaylı"}));
/* İTF Geriatri — single-page control/follow-up note. All draft content stays
   in sessionStorage for this tab; no network calls or patient-data uploads. */
const DRAFT_KEY="itf_geriatri_kontrol_takip_session_v1";
const $=id=>document.getElementById(id);
const ui=window.FollowupArabic || {
 init(){}, pair:tr=>tr, status(el,tr){el.textContent=tr}
};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=id=>String($(id)?.value??"").trim();
const populated=s=>String(s??"").trim()!=="";
const SCREENINGS=[
 ["gastroscopy","Gastroskopi / Endoskopi"],
 ["colonoscopy","Kolonoskopi"],
 ["thorax","Toraks BT"],
 ["aaa","Abdominal Aort Anevrizması"],
 ["mammography","Mamografi","Kadın"],
 ["pap","Pap-smear","Kadın"],
 ["prostate","Prostat","Erkek"]
];
const VACCINES=[
 ["pneumococcal","Pnömokok"],
 ["tetanus","Tetanoz"],
 ["influenza","İnfluenza"],
 ["zoster","Herpes Zoster"]
];
// Clinical order is row-major. Existing field IDs are preserved for draft restoration.
const GERIATRIC=[
 ["fall","Düşme (son 6 ay içinde)","binary"],
 ["fear","Düşme Korkusu","binary"],
 ["cane","Baston Kullanımı","binary"],
 ["dizziness","Baş Dönmesi","binary"],
 ["orthostasis","Ortostatizm","binary"],
 ["homeBP","Evde TA","text"],
 ["appetite","İştah","appetite"],
 ["height","Boy (cm)","measure"],
 ["weight","Kilo (kg)","measure"],
 ["loss","Kilo Kaybı","binary"],
 ["chew","Çiğneme Güçlüğü","binary"],
 ["swallow","Yutma Güçlüğü","binary"],
 ["urinary","Üriner İnkontinans","binary"],
 ["fecal","Fekal İnkontinans","binary"],
 ["constipation","Kabızlık","binary"],
 ["sleep","Uyku Bozukluğu","binary"],
 ["rbd","REM Uyku Davranış Bozukluğu","binary"],
 ["memory","Unutkanlık (yeni başlangıç / son 6 ayda artış)","binary"],
 ["anhedonia","Anhedoni","binary"],
 ["adl","GYA (/6)","measure"],
 ["iadl","EGYA (/8)","measure"],
 ["vision","Görme Sorunu","problem"],
 ["hearing","İşitme Sorunu","problem"]
];
const GERIATRIC_GROUPS=[
 ["fall","fear","cane","dizziness","orthostasis","homeBP"],
 ["appetite","anthropometry","loss","chew","swallow","urinary"],
 ["fecal","constipation","sleep","rbd","memory","anhedonia"],
 ["dailyFunction","vision","hearing"]
];
const STATUS_OPTIONS=["","Var","Yok","Yapıldı","Yapılmadı","Önerildi","Reddetti","Bilinmiyor"];
const REPEATS={
 diseases:{container:"diseasesRows",columns:[["name","Hastalık / Tanı","text"],["date","Tanı Tarihi / Yıl","text"]]},
 surgeries:{container:"surgeriesRows",columns:[["name","Ameliyat","text"],["date","Tarih / Yıl","text"]]},
 medications:{container:"medicationsRows",columns:[["name","İlaç Adı","text"],["dose","Doz / Kullanım Sıklığı","text"]]},
 followup:{container:"followupRows",columns:[["recommendation","Önceki Öneri","text"],["status","Durum","select",["","Yapıldı","Yapılmadı","Kısmen","Reddetti","Bekliyor"]],["result","Sonuç / Açıklama","text"]]},
 labs:{container:"labsRows",columns:[["test","Parametre / Tetkik","text"],["value","Sonuç / Değer","text"],["detail","Tarih / Ek Açıklama","text"]]},
 plan:{container:"planRows",columns:[["type","Plan Türü","select",["","Öneri","Tetkik","Yönlendirme","İlaç Düzenlemesi","Kontrol","Diğer"]],["note","Plan Maddesi / Detay","text"]]}
};
const GROUPS=[];
let changing=false,saveTimer=0,toastTimer=0;
function options(values,chosen){
 return values.map((v,i)=>'<option value="'+esc(v)+'"'+(String(chosen??"")===v?' selected':'')+'>'+
  (i===0&&!v?"Seçiniz":esc(v))+'</option>').join("");
}
function addRow(group,values={}){
 const cfg=REPEATS[group],container=$(cfg.container);
 if(!container)return null;
 const row=document.createElement("div");
 row.className="repeat-row";row.dataset.group=group;
 row.innerHTML='<strong class="repeat-num"></strong>'+
  cfg.columns.map(([key,label,type,choices])=>
   '<label class="repeat-cell"><span>'+esc(label)+'</span>'+
   (type==="select"?'<select data-col="'+key+'">'+options(choices,values[key])+'</select>':
    '<input type="text" data-col="'+key+'" value="'+esc(values[key]||"")+'" autocomplete="off"'+
    ' placeholder="'+(key==="date"?"Yıl / tarih":key==="dose"?"Örn. 1x20 mg":key==="value"?"Örn. 11,8 g/dL":"")+'">')+
   '</label>').join("")+
  '<button type="button" class="remove-btn no-print" data-remove aria-label="Bu satırı kaldır">Sil</button>';
 container.appendChild(row);renumber(group);return row;
}
function renumber(group){
 const rows=[...$(REPEATS[group].container).querySelectorAll(".repeat-row")];
 rows.forEach((row,i)=>{
  row.querySelector(".repeat-num").textContent=(i+1)+".";
  const btn=row.querySelector("[data-remove]");
  if(btn)btn.hidden=rows.length===1&&!rowHasContent(row);
 });
}
function rowValues(row){
 const values={};row.querySelectorAll("[data-col]").forEach(input=>values[input.dataset.col]=input.value.trim());
 return values;
}
function rowHasContent(row){return Object.values(rowValues(row)).some(populated)}
function records(group){
 return [...$(REPEATS[group].container).querySelectorAll(".repeat-row")]
  .map(rowValues).filter(r=>Object.values(r).some(populated));
}
function buildStatusItems(container,items,prefix){
 const root=$(container);
 root.innerHTML=items.map(([id,label,sex])=>
  '<div class="status-card" data-sex="'+(sex||"")+'" data-card="'+prefix+'_'+id+'">'+
  '<strong>'+esc(label)+'</strong>'+
  answerButtons(prefix+"_"+id+"_status",label,["Yok","Var","Reddetti"])+
  '<input id="'+prefix+'_'+id+'_note" data-save type="text" autocomplete="off"'+
  ' placeholder="Tarih, sonuç veya ek not" aria-label="'+esc(label)+' ayrıntısı"></div>').join("");
}
function answerButtons(key,label,opts){
 return '<div class="answer-buttons" role="group" aria-label="'+esc(label)+'">'+
  '<input id="'+key+'" type="hidden" data-save value="">'+
  opts.map(choice=>'<button type="button" data-answer-target="'+key+'" data-answer-value="'+esc(choice)+'"'+
   ' aria-pressed="false">'+esc(choice)+'</button>').join("")+
  '</div>';
}
function updateAnswerButtons(){
 document.querySelectorAll("[data-answer-target]").forEach(button=>{
  const selected=val(button.dataset.answerTarget)===button.dataset.answerValue;
  button.setAttribute("aria-pressed",String(selected));
 });
 document.querySelectorAll("[data-sex-option]").forEach(button=>{
  button.setAttribute("aria-pressed",String(val("sex")===button.dataset.sexOption));
 });
}
function buildGeriatric(){
 const root=$("geriatricCards");
 const byKey=Object.fromEntries(GERIATRIC.map(item=>[item[0],item]));
 const card=(id)=>{
  if(id==="anthropometry")return '<div class="geriatric-item anthropometry"><strong>Boy / Kilo / BKİ</strong><div class="anthro-fields">'+
   '<label>Boy (cm)<input id="height" data-save type="number" min="0" step="0.1" placeholder="cm"></label>'+
   '<label>Kilo (kg)<input id="weight" data-save type="number" min="0" step="0.1" placeholder="kg"></label>'+
   '<label>BKİ (kg/m²)<output id="bmiValue" aria-live="polite">—</output></label></div></div>';
  if(id==="dailyFunction")return '<div class="geriatric-item geriatric-function"><strong>GYA / EGYA</strong>'+
   '<div class="function-scores">'+
   '<label>GYA<input id="adl" data-save type="number" inputmode="numeric" min="0" max="6" step="1" placeholder="0–6" aria-label="GYA puanı 0 ile 6 arası"></label>'+
   '<label>EGYA<input id="iadl" data-save type="number" inputmode="numeric" min="0" max="8" step="1" placeholder="0–8" aria-label="EGYA puanı 0 ile 8 arası"></label>'+
   '</div></div>';
  const [key,label,kind]=byKey[id];
  if(kind==="measure"){
   const bounds={height:'min="0" step="0.1"',weight:'min="0" step="0.1"',
    adl:'min="0" max="6" step="1"',iadl:'min="0" max="8" step="1"'};
   return '<label class="geriatric-item geriatric-measure"><strong>'+esc(label)+'</strong>'+
    '<input type="number" id="'+key+'" data-save '+bounds[key]+' placeholder="'+
    (key==="height"?"cm":key==="weight"?"kg":key==="adl"?"0–6":"0–8")+'"></label>';
  }
  if(kind==="text"){
   return '<div class="geriatric-item geriatric-free home-vitals">'+
    '<label><strong>'+esc(label)+'</strong><input type="text" data-save id="ger_'+key+'_note" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="130/80"></label>'+
    '<label><strong>Nabız (/dk)</strong><input type="number" id="homePulse" data-save min="30" max="300" step="1" inputmode="numeric" placeholder="/dk"></label></div>';
  }
  const choices=kind==="appetite"?["İyi","Orta","Kötü"]:
   kind==="problem"?["Yok","Var"]:["Evet","Hayır"];
  return '<div class="geriatric-item" data-question="'+key+'"><strong>'+esc(label)+'</strong>'+
   '<div class="question-line">'+answerButtons("ger_"+key+"_status",label,choices)+
   '<input id="ger_'+key+'_note" data-save autocomplete="off" type="text" placeholder="Açıklama" aria-label="'+esc(label)+' açıklaması"></div></div>';
 };
 root.innerHTML=GERIATRIC_GROUPS.map(keys=>
  '<div class="geriatric-row">'+keys.map(card).join("")+'</div>').join("");
}

function syncScreeningSex(){
 const sex=val("sex");
 document.querySelectorAll("#screeningCards [data-sex]").forEach(card=>{
  const required=card.dataset.sex;
  const inactive=!!required&&sex!==required;
  card.dataset.inactive=String(inactive);
  card.querySelectorAll("input,select,button").forEach(input=>input.disabled=Boolean(sex&&inactive));
 });
}
function capture(){
 const fields={};
 document.querySelectorAll("[data-save]").forEach(el=>fields[el.id]=el.value);
 const groups={};
 GROUPS.forEach(group=>groups[group]=records(group));
 return {version:1,savedAt:Date.now(),fields,groups};
}
function saveDraft(manual=false){
 if(changing)return false;
 try{
  sessionStorage.setItem(DRAFT_KEY,JSON.stringify(capture()));
  const when=new Date().toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});
  ui.status($("saveStatus"),"✓ Geçici taslak kaydedildi · "+when,"حُفظت المسودة مؤقتًا في "+when);
  if(manual)notify(ui.pair("Taslak bu tarayıcı sekmesinde kaydedildi.","حُفظت المسودة في علامة التبويب هذه."));
  return true;
 }catch(e){
  ui.status($("saveStatus"),"⚠ Taslak kaydedilemedi — PDF / not kopyalama seçeneğini kullanın.","تعذّر حفظ المسودة. استخدم ملف PDF أو انسخ الملاحظة.");
  if(manual)notify(ui.pair("Geçici depolama kullanılamıyor.","التخزين المؤقت غير متاح."),true);
  return false;
 }
}
function loadDraft(){
 let draft;
 try{draft=JSON.parse(sessionStorage.getItem(DRAFT_KEY)||"null")}catch(e){return false}
 if(!draft||draft.version!==1||!draft.fields||!draft.groups)return false;
 changing=true;
 try{
  Object.entries(legacyDraftFields(draft)).forEach(([id,value])=>{
   const el=$(id);if(el?.hasAttribute("data-save"))el.value=String(value??"");
  });
  GROUPS.forEach(group=>{
   const root=$(REPEATS[group].container);root.replaceChildren();
   const rows=Array.isArray(draft.groups[group])?draft.groups[group].slice(0,120):[];
   if(rows.length)rows.forEach(values=>addRow(group,values));
   else addRow(group);
  });
  ui.status($("saveStatus"),"✓ Önceki geçici taslak geri yüklendi","استُعيدت المسودة السابقة.");
 }finally{changing=false}
 return true;
}
function appendLegacyNotes(base,items){
 return [String(base||"").trim(),...items.filter(populated)].filter(Boolean).join("\n");
}
function legacyDraftFields(draft){
 const fields={...(draft.fields||{})},groups=draft.groups||{};

 for(const group of ["diseases","surgeries","medications"]){
  const target=group+"Narrative";
  if(!(target in fields)){
   const entries=(Array.isArray(groups[group])?groups[group]:[]).map(x=>[x.name,x.date,x.dose].filter(populated).join(" — ")).filter(Boolean);
   fields[target]=group==="medications"?numberedPlan(entries):entries.join("\n");
  }
 }
 if(fields.vax_covid_status||fields.vax_covid_note){
  fields.vaccinesOther=appendLegacyNotes(fields.vaccinesOther,["COVID-19: "+[fields.vax_covid_status,fields.vax_covid_note].filter(populated).join(" — ")]);
 }
 for(const [id] of VACCINES){
  const key="vax_"+id+"_status",note="vax_"+id+"_note";
  if(fields[key]&&!["Yok","Var","Reddetti"].includes(fields[key])){
   fields[note]=appendLegacyNotes(fields[note],["Önceki durum: "+fields[key]]);
   fields[key]="";
  }
 }

 if(!("patientExtra" in fields)){
  fields.patientExtra=appendLegacyNotes("",[
   fields.literacy?"Önceki eğitim: "+fields.literacy:"",
   fields.household?"Önceki yaşam: "+fields.household:""
  ]);
 }
 for(const name of ["vision","hearing"]){
  const target="ger_"+name+"_note";
  if(!fields[target]&&fields[name])fields[target]=fields[name];
 }
 for(const [id,,kind] of GERIATRIC){
  const key="ger_"+id+"_status";
  if(!["binary","problem"].includes(kind))continue;
  if(kind==="binary"){
   if(fields[key]==="Var")fields[key]="Evet";
   else if(fields[key]==="Yok")fields[key]="Hayır";
   else if(fields[key]==="Bilinmiyor")fields[key]="";
  }else if(fields[key]==="Bilinmiyor")fields[key]="";
 }
 if(fields.ger_appetite_status==="Var"||fields.ger_appetite_status==="Yok"){
  fields.ger_appetite_note=appendLegacyNotes(fields.ger_appetite_note,[
   "Önceki kayıt: "+fields.ger_appetite_status
  ]);
  fields.ger_appetite_status="";
 }
 if(!fields.labNarrative){
  const prior=Array.isArray(groups.labs)?groups.labs:[];
  fields.labNarrative=appendLegacyNotes("",[
   ...prior.map(x=>[x.test,x.value,x.detail].filter(populated).join(" — ")),
   fields.labNote||""
  ]);
 }
 if(!fields.followupNarrative){
  const prior=Array.isArray(groups.followup)?groups.followup:[];
  fields.followupNarrative=prior.map(x=>[x.recommendation,x.status,x.result].filter(populated).join(" — ")).filter(Boolean).join("\n");
 }
 if(!fields.planNarrative){
  const prior=Array.isArray(groups.plan)?groups.plan:[];
  const items=prior.map(x=>[x.type,x.note].filter(populated).join(": ")).filter(Boolean);
  if(fields.nextVisit)items.push("Kontrol: "+fields.nextVisit);
  fields.planNarrative=numberedPlan(items);
 }
 return fields;
}
function planItems(str){
 return String(str||"").split(/\r?\n/).map(s=>s.replace(/^\s*(?:\d{1,3}[.)-](?!\d)|[•*]|-(?!\d))\s*/,"").trim()).filter(Boolean);
}
function numberedPlan(lines){
 return lines.map((line,i)=>(i+1)+". "+line).join("\n");
}
function ensureFirstNumber(area){
 if(!area.value.trim()||/^\s*\d+(?:[.)-]|$)/.test(area.value))return;
 const start=area.selectionStart,end=area.selectionEnd;
 area.value="1. "+area.value;
 area.setSelectionRange(start+3,end+3);
}
function addPlanOnEnter(event){
 if(event.key!=="Enter"||event.shiftKey||event.ctrlKey||event.metaKey||event.isComposing)return;
 const area=event.target;
 if(!["planNarrative","medicationsNarrative","scratchText"].includes(area?.id))return;
 event.preventDefault();
 const before=area.value.slice(0,area.selectionStart),after=area.value.slice(area.selectionEnd);
 const previous=planItems(before).length;
 if(!previous&&before.trim()===""){
  area.value="1. "+after;area.setSelectionRange(3,3);
 }else{
  const next=previous+1;
  const insertion="\n"+next+". ";
  const at=area.selectionStart;
  area.setRangeText(insertion,area.selectionStart,area.selectionEnd,"end");
 }
 area.dispatchEvent(new Event("input",{bubbles:true}));
}
function pendingScratchItems(scratch,current){
 const available=new Map();
 for(const line of current){
  const key=line.toLocaleLowerCase("tr-TR");
  available.set(key,(available.get(key)||0)+1);
 }
 return scratch.filter(line=>{
  const key=line.toLocaleLowerCase("tr-TR"),remaining=available.get(key)||0;
  if(remaining){available.set(key,remaining-1);return false}
  return true;
 });
}
function updateScratchStatus(){
 const area=$("scratchText"),status=$("scratchStatus");
 if(!area||!status)return;
 const draft=planItems(area.value);
 if(!draft.length){ui.status(status,"Geçici not","ملاحظة مؤقتة");return}
 const awaiting=pendingScratchItems(draft,planItems(val("planNarrative"))).length;
 if(awaiting)ui.status(status,awaiting+" / "+draft.length+" not PLAN'a aktarılmayı bekliyor","بانتظار النقل إلى الخطة "+awaiting+" من "+draft.length);
 else ui.status(status,"✓ "+draft.length+" / "+draft.length+" not PLAN'a aktarıldı","نُقلت جميع الملاحظات إلى الخطة");
}
function transferScratchToPlan(){
 const scratch=planItems(val("scratchText"));
 if(!scratch.length){updateScratchStatus();return 0}
 const current=planItems(val("planNarrative"));
 const pending=pendingScratchItems(scratch,current);
 if(pending.length){
  $("planNarrative").value=numberedPlan([...current,...pending]);
  renderNote();saveDraft();
 }
 updateScratchStatus();
 return pending.length;
}
/* Draggable Post-it: position belongs to this browser tab, not the patient draft. */
const SCRATCH_POSITION_KEY="itf_geriatri_kontrol_postit_position_v1";
function initScratchDrag(panel){
 const handle=$("scratchDragHandle");
 const margin=8;
 const clamp=(value,max)=>Math.max(margin,Math.min(value,Math.max(margin,max)));
 const place=(left,top)=>{
  panel.style.left=clamp(left,window.innerWidth-panel.offsetWidth-margin)+"px";
  panel.style.top=clamp(top,window.innerHeight-panel.offsetHeight-margin)+"px";
  panel.style.right="auto";panel.style.bottom="auto";
 };
 const keepVisible=()=>{
  if(panel.style.left)place(parseFloat(panel.style.left),parseFloat(panel.style.top));
 };
 const persist=()=>{
  if(!panel.style.left)return;
  try{sessionStorage.setItem(SCRATCH_POSITION_KEY,JSON.stringify({
   left:parseFloat(panel.style.left),top:parseFloat(panel.style.top)
  }))}catch(_){}
 };
 try{
  const saved=JSON.parse(sessionStorage.getItem(SCRATCH_POSITION_KEY)||"null");
  if(saved&&Number.isFinite(saved.left)&&Number.isFinite(saved.top))place(saved.left,saved.top);
 }catch(_){}
 let drag=null;
 handle.addEventListener("pointerdown",event=>{
  if(event.button!==0||drag)return;
  event.preventDefault();
  const rect=panel.getBoundingClientRect();
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
  handle.setPointerCapture(event.pointerId);
  panel.dataset.dragging="true";
 });
 handle.addEventListener("pointermove",event=>{
  if(!drag||event.pointerId!==drag.id)return;
  place(drag.left+event.clientX-drag.x,drag.top+event.clientY-drag.y);
 });
 const finish=event=>{
  if(!drag||event.pointerId!==drag.id)return;
  drag=null;
  delete panel.dataset.dragging;
  if(handle.hasPointerCapture(event.pointerId))handle.releasePointerCapture(event.pointerId);
  persist();
 };
 handle.addEventListener("pointerup",finish);
 handle.addEventListener("pointercancel",finish);
 handle.addEventListener("lostpointercapture",event=>{
  if(drag&&drag.id===event.pointerId){drag=null;delete panel.dataset.dragging;persist()}
 });
 handle.addEventListener("keydown",event=>{
  if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key))return;
  event.preventDefault();
  const step=event.shiftKey?30:10;
  const rect=panel.getBoundingClientRect();
  const dx=event.key==="ArrowRight"?step:event.key==="ArrowLeft"?-step:0;
  const dy=event.key==="ArrowDown"?step:event.key==="ArrowUp"?-step:0;
  place(rect.left+dx,rect.top+dy);
  persist();
 });
 window.addEventListener("resize",keepVisible);
 return keepVisible;
}
function initScratchAndPlan(){
 const panel=$("scratchNote"),toggle=$("scratchToggle"),content=$("scratchContent");
 const setExpanded=expanded=>{
  panel.dataset.collapsed=String(!expanded);
  toggle.setAttribute("aria-expanded",String(expanded));
  $("scratchChevron").textContent=expanded?"−":"+";
  content.hidden=!expanded;
 };
 setExpanded(!document.documentElement.classList.contains("followup-ar")&&!window.matchMedia?.("(max-width: 700px)")?.matches);
 const keepScratchVisible=initScratchDrag(panel);
 toggle.onclick=()=>{
  setExpanded(toggle.getAttribute("aria-expanded")!=="true");
  keepScratchVisible();
 };
 $("scratchTransfer").onclick=()=>{
  const count=transferScratchToPlan();
  if(count)notify(ui.pair(count+" muayene notu PLAN bölümüne aktarıldı.","عدد الملاحظات المنقولة إلى الخطة "+count));
  else if(!val("scratchText"))notify(ui.pair("Post-it üzerinde henüz not bulunmuyor.","لا توجد ملاحظات بعد."),true);
  else notify(ui.pair("Bu notlar zaten PLAN bölümünde bulunuyor.","هذه الملاحظات موجودة بالفعل في الخطة."));
 };
 updateScratchStatus();
}

function calculateBMI(height,weight){
 const h=Number(String(height).replace(",",".")),w=Number(String(weight).replace(",","."));
 if(!Number.isFinite(h)||!Number.isFinite(w)||h<=0||w<=0)return "";
 return (w/((h/100)**2)).toFixed(1);
}
function updateBMI(){
 const output=$("bmiValue");
 if(output)output.textContent=calculateBMI(val("height"),val("weight")).replace(".",",")||"—";
}
// Build both reports from fields. Never abbreviate or split the completed note.
const EMPTY_NOTE="Henüz veri girilmedi. Formu doldurdukça klinik not burada oluşacaktır.";
const joinValues=(values,separator=", ")=>values.filter(populated).join(separator);
const fieldLine=(label,value)=>populated(value)?label+": "+value:"";
const sentence=value=>value&&!/[.!?…]$/.test(value)?value+".":value;
const signs={Evet:"+",Hayır:"-",Var:"+",Yok:"-"};
function withDetail(text,note){
 return text&&note?text+" ("+note+")":text||note;
}
function visitHeading(){
 const date=val("visitDate");
 return (date?date.replace(/^\d{2}(\d\d)-(\d\d)-(\d\d)$/,"$3/$2/$1")+" ":"")+"KONTROL:";
}
function vaccineLines(detailed){
 const given=[],other=[];
 for(const [id,name] of VACCINES){
  const status=val("vax_"+id+"_status"),note=val("vax_"+id+"_note");
  if(!status&&!note)continue;
  const label=id==="zoster"?"Zona":name;
  if(!status){other.push(fieldLine(label,note));continue}
  if(status!=="Var"){
   const answer=status==="Yok"?"yok":status==="Reddetti"?"reddedildi":status;
   other.push(withDetail(label+" aşısı "+answer,note));
   continue;
  }
  // Reorder only an entire, unambiguous list of vaccine names and dates.
  const parts=note.split(/,\s*/);
  const doses=parts.map(part=>part.match(/^((?:\d{2}\.\d{2}\.)?\d{4})\s+(KPA-?\d+|PPSV-?\d+|PCV-?\d+|Tdap|Td)$/i));
  if((id==="pneumococcal"||id==="tetanus")&&doses.every(m=>m&&
      (id==="tetanus"?/^Td/i.test(m[2]):/^(KPA|PPSV|PCV)/i.test(m[2])))){
   given.push(...doses.map(([,date,product])=>product+" ("+date+")"));
  }else if(/^(?:\d{2}\.\d{2}\.)?\d{4}$/.test(note)){
   given.push(withDetail(!detailed&&id==="influenza"&&given.length?"influenza":label,note));
  }else{
   given.push(withDetail(label+" aşısı var",note));
  }
 }
 const separator=detailed?"\n":" ";
 const positives=detailed?given.map(sentence).join("\n"):sentence(given.join(", "));
 return joinValues([positives,joinValues([...other.map(sentence),val("vaccinesOther")],separator)],"\n");
}
function screeningLines(detailed){
 const lines=[];
 for(const [id,name,sex] of SCREENINGS){
  if(sex&&val("sex")&&val("sex")!==sex)continue;
  const status=val("screen_"+id+"_status"),note=val("screen_"+id+"_note");
  if(!status&&!note)continue;
  let label=({gastroscopy:"Endoskopi",aaa:"Abdominal aort taraması",prostate:"Prostat taraması"})[id]||name;
  if(status==="Var"&&note){
   // The selection describes whether the test was done, not its result.
   const dated=note.match(/^((?:\d{2}\.\d{2}\.)?(?:19|20)\d\d)(?:\s+(.+))?$/);
   let detail=dated?dated[2]||"":note;
   if(!detailed&&id==="prostate"&&/^PSA\s+/i.test(detail)){
    label="PSA";detail=detail.replace(/^PSA\s+/i,"");
   }
   lines.push(sentence(dated?joinValues([withDetail(label,dated[1]),detail]," "):fieldLine(label,detail)));
  }else if(status){
   const answer=({Yok:"yok",Var:"yapılmış",Reddetti:"reddedildi"})[status]||status;
   lines.push(joinValues([sentence(label+" "+answer),sentence(note)]," "));
  }else lines.push(fieldLine(label,note));
 }
 return joinValues([...lines,val("screeningOther")],"\n");
}
function geriatricLines(){
 const entries={};
 for(const [id,name,kind] of GERIATRIC){
  if(kind==="measure"){
   const value=val(id);
   if(!value)continue;
   if(id==="height")entries[id]="Boy "+value+" cm";
   if(id==="weight")entries[id]="Kilo "+value.replace(".",",")+" kg";
   if(id==="adl")entries[id]="GYA "+value+"/6";
   if(id==="iadl")entries[id]="EGYA "+value+"/8";
   continue;
  }
  const status=val("ger_"+id+"_status"),note=val("ger_"+id+"_note");
  if(!status&&!note)continue;
  if(id==="homeBP"){entries[id]="Evde TA "+note+" mmHg";continue}
  // A note alone may describe a different interval than the six-month question.
  if(!status&&id==="fall"){entries[id]=/düşme/i.test(note)?note:"Düşme öyküsü: "+note;continue}
  const label=({fall:"Düşme (son 6 ay)",fear:"Düşme korkusu",cane:"Baston kullanımı",
   dizziness:"Baş dönmesi",loss:"Kilo kaybı",chew:"Çiğneme güçlüğü",swallow:"Yutma güçlüğü",
   urinary:"Üriner inkontinans",fecal:"Fekal inkontinans",sleep:"Uyku bozukluğu",
   rbd:"REM uyku davranış bozukluğu",memory:"Unutkanlık (yeni veya son 6 ayda artış)",
   vision:"Görme sorunu",hearing:"İşitme sorunu"})[id]||name;
  if(!status){entries[id]=fieldLine(label,note);continue}
  const answer=signs[status]||status;
  entries[id]=withDetail(label+" "+answer,note);
 }
 const bmi=calculateBMI(val("height"),val("weight"));
 if(bmi)entries.bmi="BKİ "+bmi.replace(".",",")+" kg/m²";
 if(val("homePulse"))entries.pulse="Nabız "+val("homePulse")+"/dk";
 const row=(...ids)=>joinValues(ids.map(id=>entries[id]));
 const observations=row("fear","dizziness","orthostasis","homeBP","pulse");
 const first=entries.fall&&!val("ger_fall_status")
  ?joinValues([sentence(entries.fall),observations]," ")
  :joinValues([entries.fall,observations]);
 return joinValues([
  first, row("cane"),row("height","weight","bmi"),row("appetite","loss"),
  row("chew","swallow"),row("urinary","fecal"),row("constipation"),
  row("sleep","rbd"),row("memory","anhedonia"),row("vision","hearing"),
  row("adl","iadl"),val("geriatricOther")
 ],"\n");
}
function clinicalNote(detailed){
 const blocks=[];
 const block=(...lines)=>{
  const text=joinValues(lines,"\n");
  if(text)blocks.push(text);
 };
 const labelled=(label,id)=>fieldLine(label,val(id));
 const demo=joinValues([val("age")&&val("age")+" yaş",val("sex")]);
 const social=joinValues([labelled("Eğitim","education"),labelled("Meslek","occupation")],detailed?"\n":", ");
 block(labelled("T.C. Kimlik No","tc"),labelled("Hasta","patientName"),demo,social,val("patientExtra"));
 block(labelled("AKTİF ŞİKAYETLER","chiefComplaint"));
 const habits=joinValues(["smoking","alcohol"].map((id,i)=>
  fieldLine(i?"Alkol":"Sigara",withDetail(val(id),val(id+"Note")))),detailed?"\n":", ");
 block(labelled("Hast","diseasesNarrative"),labelled("Ameliyatlar","surgeriesNarrative"),habits);
 const meds=planItems(val("medicationsNarrative"));
 block(fieldLine("Kİ",meds.join(detailed?"\n":", ")));
 block(fieldLine("AŞILAR",vaccineLines(detailed)));
 const screenings=screeningLines(detailed);
 if(screenings)block("TARAMALAR:",screenings);
 const dental=joinValues([val("teeth"),val("teethNote")]);
 const caries=signs[val("dentalCaries")];
 const bone=joinValues([val("osteoporosis"),labelled("Kırık öyküsü","fractureHistory"),
  fieldLine("Dişler",dental),caries&&"Diş çürüğü "+caries,
  labelled("Tedaviler","treatments"),val("osteoporosisOther")],"\n");
 if(bone)block("Osteoporoz:"+(val("osteoporosis")?" ":"\n")+bone);
 const gss=geriatricLines();
 const followup=planItems(val("followupNarrative")),plan=planItems(val("planNarrative"));
 if(!blocks.length&&!gss&&!val("labNarrative")&&!followup.length&&!plan.length)return EMPTY_NOTE;
 block(visitHeading(),fieldLine("GSS",gss));
 if(val("labNarrative"))block("TETKİKLER",val("labNarrative"));
 if(followup.length)block("TAKİP:",...followup.map(line=>"-"+line));
 if(plan.length)block("PLAN:",...plan.map((line,i)=>(i+1)+"- "+line));
 return blocks.join("\n\n");
}
function generateSummaryNote(){return clinicalNote(false)}
function generateNote(){return clinicalNote(true)}
function selectedNote(){
 return val("noteMode")==="summary"?generateSummaryNote():generateNote();
}
function renderNote(){
 updateBMI();
 const text=selectedNote();
 $("noteContent").textContent=text;
 if($("noteCount"))ui.status($("noteCount"),text.length+" karakter","عدد الأحرف "+text.length);
}
function notify(message,error=false){
 const root=$("toast");
 root.textContent=message;root.dataset.error=String(error);root.hidden=false;
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>{root.hidden=true},3500);
}
function setNoteMode(mode){
 $("noteMode").value=mode;
 renderNote();
}
async function copySummaryNote(){
 setNoteMode("summary");
 const text=$("noteContent").textContent;
 if(text===EMPTY_NOTE){notify(ui.pair("Önce formu doldurun.","املأ النموذج أولًا."),true);return}
 const success=await FormOutput.copyPlainText(text);
 notify(success?ui.pair("Özet kontrol notu panoya kopyalandı.","نُسخ ملخص المتابعة إلى الحافظة."):
  ui.pair("Kopyalama başarısız. Özet notu seçip kopyalayabilirsiniz.","تعذّر النسخ. يمكنك تحديد الملخص ونسخه يدويًا."),!success);
}
function printSelectedNote(mode){
 setNoteMode(mode);
 FormOutput.print();
}
function requestReset(){
 if(!window.confirm(ui.pair("Bütün Kontrol / Takip Formu ve bu sekmedeki geçici taslak sıfırlanacak. Emin misiniz?","سيُمسح النموذج بالكامل مع المسودة المؤقتة في علامة التبويب هذه. هل أنت متأكد؟")))return;
 try{sessionStorage.removeItem(DRAFT_KEY);sessionStorage.removeItem(SCRATCH_POSITION_KEY)}catch(e){}
 window.location.reload();
}
function resetSection(section){
 if(!section)return;
 const title=section.querySelector("h2")?.firstChild?.textContent||"Bu bölüm";
 if(!window.confirm(ui.pair(title+" bölümündeki bilgiler sıfırlanacak. Emin misiniz?","ستُمسح بيانات هذا القسم. هل أنت متأكد؟")))return;
 clearTimeout(saveTimer);
 section.querySelectorAll("[data-save]").forEach(field=>{
  if(field.type==="checkbox"||field.type==="radio")field.checked=false;
  else field.value="";
  field.setCustomValidity?.("");
 });
 syncScreeningSex();updateAnswerButtons();updateScratchStatus();
 renderNote();saveDraft();
 notify(ui.pair(title+" bölümü sıfırlandı.","مُسحت بيانات القسم."));
}
function setDefaultVisitDate(now=new Date()){
 if(val("visitDate"))return;
 $("visitDate").value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
}
function formatHomeBP(value,inputType=""){
 if(inputType.startsWith("delete")||value.includes("/"))return value;
 if(!/^\d{2,3}$/.test(value))return value;
 const systolic=Number(value);
 return systolic>=40&&systolic<=240?value+"/":value;
}
function homeBPError(value){
 if(!value.trim())return "";
 const parts=value.trim().split("/");
 if(!/^\d{2,3}$/.test(parts[0])||Number(parts[0])<40||Number(parts[0])>240)
  return ui.pair("Sistolik değer 40–240 mmHg arasında olmalıdır.","يجب أن يكون الضغط الانقباضي بين 40 و240 ملم زئبق.");
 if(parts.length!==2||!/^\d{2,3}$/.test(parts[1])||Number(parts[1])<10||Number(parts[1])>140)
  return ui.pair("Diyastolik değer 10–140 mmHg arasında olmalıdır.","يجب أن يكون الضغط الانبساطي بين 10 و140 ملم زئبق.");
 return "";
}
function initHomeBP(){
 const pulse=$("homePulse");
 pulse.addEventListener("change",()=>{if(!pulse.checkValidity())pulse.reportValidity()});
 const field=$("ger_homeBP_note");
 field.addEventListener("input",event=>{
  if(event.isComposing)return;
  const atEnd=field.selectionStart===field.value.length&&field.selectionEnd===field.value.length;
  if(atEnd){
   const formatted=formatHomeBP(field.value,event.inputType||"");
   if(formatted!==field.value){field.value=formatted;field.setSelectionRange(formatted.length,formatted.length)}
  }
  field.setCustomValidity(homeBPError(field.value));
 });
 field.addEventListener("change",()=>{
  field.setCustomValidity(homeBPError(field.value));
  if(field.validationMessage)field.reportValidity();
 });
}
function init(){
 buildStatusItems("screeningCards",SCREENINGS,"screen");
 buildStatusItems("vaccineCards",VACCINES,"vax");
 $("cariesButtons").innerHTML=answerButtons("dentalCaries","Diş çürüğü",["Var","Yok"]);
 buildGeriatric();
 ui.init();
 initHomeBP();
 ["adl","iadl"].forEach(id=>{
  const score=$(id);
  score.addEventListener("change",()=>{
   if(score.value&&!score.checkValidity())score.reportValidity();
  });
 });
 GROUPS.forEach(group=>addRow(group));
 loadDraft();
 setDefaultVisitDate();
 syncScreeningSex();updateAnswerButtons();
 renderNote();initScratchAndPlan();
 ["planNarrative","medicationsNarrative","scratchText"].forEach(id=>{
  const area=$(id);
  area.addEventListener("input",event=>{if(!event.isComposing)ensureFirstNumber(area)});
  area.addEventListener("keydown",addPlanOnEnter);
 });
 document.addEventListener("input",event=>{
  if(!event.target.closest(".form-paper")&&event.target.id!=="scratchText")return;
  clearTimeout(saveTimer);
  renderNote();updateScratchStatus();
  saveTimer=setTimeout(()=>saveDraft(),320);
 });
 document.addEventListener("change",event=>{
  if(!event.target.closest(".form-paper"))return;
  if(event.target.id==="sex")syncScreeningSex();
  updateAnswerButtons();updateScratchStatus();
  renderNote();saveDraft();
 });
 document.getElementById("screeningCards").addEventListener("focusin",event=>{
  const card=event.target.closest("[data-sex]");
  if(card?.dataset.sex&&!val("sex")){
   $("sex").value=card.dataset.sex;
   syncScreeningSex();updateAnswerButtons();saveDraft();renderNote();
  }
 });
 document.addEventListener("click",event=>{
  const reset=event.target.closest("[data-reset-section]");
  if(reset){resetSection(reset.closest(".form-section"));return}
  const sexChoice=event.target.closest("[data-sex-option]");
  if(sexChoice){
   const value=sexChoice.dataset.sexOption;
   $("sex").value=val("sex")===value?"":value;
   syncScreeningSex();updateAnswerButtons();renderNote();saveDraft();return;
  }
  const answer=event.target.closest("[data-answer-target]");
  if(answer&&!answer.disabled){
   const key=answer.dataset.answerTarget,input=$(key);
   if(!input)return;
   input.value=input.value===answer.dataset.answerValue?"":answer.dataset.answerValue;
   updateAnswerButtons();renderNote();saveDraft();return;
  }
  const add=event.target.closest("[data-add]");
  if(add){const row=addRow(add.dataset.add);row?.querySelector("input,select")?.focus();saveDraft();return}
  const del=event.target.closest("[data-remove]");
  if(del){
   const row=del.closest(".repeat-row"),group=row?.dataset.group;
   if(!row||!group)return;
   row.remove();
   if(!$(REPEATS[group].container).querySelector(".repeat-row"))addRow(group);
   renumber(group);renderNote();saveDraft();
  }
 });
 $("saveDraft").onclick=()=>saveDraft(true);
 $("printSummaryNote").onclick=()=>printSelectedNote("summary");
 $("copySummaryNote").onclick=copySummaryNote;
 $("printDetailedNote").onclick=()=>printSelectedNote("detailed");
 $("resetForm").onclick=requestReset;
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
else init();
