"use strict";
FormOutput.configurePrint(()=>({date:document.getElementById("basvuru")?.value,name:document.getElementById("ad")?.value,form:document.body.classList.contains("printing-summary")?"İlkMuayene-Özet":"İlkMuayene-Detaylı"}));
const DATA={"history":[["Göz",["Katarakt","Glokom","Makular Dejenerasyon"]],["Kardiyovasküler",["KAH (Koroner Arter Hastalığı)","MI (Miyokard İnfarktüsü)","HT (Hipertansiyon)","AF (Atriyal Fibrillasyon)","Aritmi – Diğer","KKY (Konjestif Kalp Yetmezliği)"]],["Pulmoner",["Astım","KOAH (Kronik Obstrüktif Akciğer Hastalığı)","Pulmoner Emboli","Tekrarlayan Pnömoni"]],["Üriner",["KBH (Kronik Böbrek Hastalığı)","BPH (Benign Prostat Hiperplazisi)","Nefrolitiazis","Tekrarlayan İYE (İdrar Yolu Enfeksiyonu)"]],["Nöro/Psikiyatrik",["İskemik SVH (İskemik Serebrovasküler Hastalık)","Hemorajik SVH (Hemorajik Serebrovasküler Hastalık)","Epilepsi","Parkinson","Alzheimer Demans","Vasküler Demans","Frontotemporal Demans","Lewy Cisimcikli Demans","Demans – Diğer","Depresyon","Anksiyete"]],["Gastrointestinal",["Peptik Ülser","Reflü","Kronik Karaciğer Hastalığı","Kolelitiazis"]],["Endokrin",["T2DM (Tip 2 Diyabetes Mellitus)","T1DM (Tip 1 Diyabetes Mellitus)","Hipertiroidi","Hipotiroidi","Guatr"]],["Lokomotor",["Osteoartrit","Osteoporoz","RA (Romatoid Artrit)","PMR (Polimyalji Romatika)","Dev Hücreli Arterit"]],["Onkoloji / Hematoloji",["MGUS (Önemi Belirsiz Monoklonal Gammopati)","Akciğer Ca","Kolon Ca","Meme Ca","Prostat Ca","Endometrium Ca","Over Ca"]]],"family":["Demans","Hipertansiyon","DM","SVO","Depresyon","Hiperlipidemi","KAH","Annede Osteoporoz","Anne / Babada Kalça Kırığı (osteoporotik / hafif travma)"],"vaccines":["İnfluenza","Pnömokok","Tetanoz-Difteri-Aselüler Boğmaca (Tdap)","Herpes Zoster","RSV"],"screens":["Mamografi","GGK","Rektosigmoidoskopi","Kolonoskopi","sPSA / PSA","Kemik Mineral Yoğunluk Ölçümü (T skorları)","Pap Smear","Abdominal US (AAA Taraması)"],"symptoms":[["Halsizlik","Kilo Kaybı","Ateş","İştahsızlık","Ağrı","Baş Ağrısı","Bel Ağrısı","Eklem Ağrısı","Ağrının Şiddeti (0–10)","Baş Dönmesi","Göğüs Ağrısı","Çarpıntı","Ortopne","Öksürük","Nefes Darlığı","PND","Balgam","Hemoptizi","Protez Öyküsü","Kalça Dışı Kırık"],["Cinsel İlişki","Empotans","Erektil Disfonksiyon","Ejekülasyon Sorunu","Üriner İnkontinans","Kaç Kez","Sıkışma","Stres (Öksürme, Ikınma)","Gece","BPH Semptomları","Kesik Kesik İdrar","Sık İdrar","Çatallanma","Tam Boşaltamama Hissi","İdrar Debisinde Azalma","Yürüme Sorunu","Baston Kullanımı","Düşme Öyküsü","Kalça-Femur Kırığı","Dekübit Riski"],["Kasık Ağrısı","Dizüri","Tremor","Noktüri","Polidipsi","Poliüri","Dispepsi","Boyda Kısalma","Fekal İnkontinans","İnatçı Kabızlık","Sık İshal","Kusma","Bulantı","Gaz","Şişkinlik","Karın Ağrısı","Memede Kitle","Memede Akıntı","Memede Ağrı","Diğer"]],"cognition":[["İlaç Takibinde Zorlanma","Hobilere İlgide Azalma","Kelime Bulma Güçlüğü","İsimleri Unutma","İnsanları Karıştırma","Torun Adları","Gazete, Kitap, TV Takibinde Sorun","Eşya Kaybetme"],["Hesap, Alışveriş","Aynı Konuları Tekrar Tekrar Sorma","Yeni Olayları Hatırlayamama","Kişilik Değişikliği","Yolları Karıştırma","Kaybolma","Adresleri Unutma","Evde Odaları Karıştırma","Afazi","Apraksi","Agnozi"]],"behavior":["Halüsinasyon","Sanrı","Anksiyete","Ajitasyon","Uyku Sorunu","Amaçsız Gezinme"],"mood":["Uyku Süresi","Uykuyu Başlatmada Güçlük","Uykuyu Sürdürmede Güçlük","Uyanma Sebebi","Sık Ağlama","İsteksizlik","Can Sıkıntısı","Somatik Yakınmalarda Artış","Ölüm İsteği","İntihar Düşüncesi"],"exam":[["Genel Durum",["Şuur","Kooperasyon","Oryantasyon","Ödem","İkter","Siyanoz","LA","Solukluk"]],["Baş ve Boyun",["Pupiller","Ağız İçi","LAP","Karotis Üfürümü","Tiroid"]],["Kardiyovasküler Sistem",["Sağ Kol Tansiyon","Sol Kol Tansiyon","Ortostatik Hipotansiyon","Nabız","S1","S2","Ek Ses","Üfürüm","Boyun Venöz Dolgunluk","Pretibial Ödem","Nabızlar"]],["Solunum Sistemi",["Ral","Ronküs","Siyanoz","Solunum Sayısı"]],["Batın",["Hepatomegali","Splenomegali","Traube Alanı","Asit","Hassasiyet","Defans","Rebound","Kitle"]],["Meme Muayenesi",["Aksiller LAP","Meme Muayenesi"]],["Lokomotor Sistem",["Ekstremite Uzunluğu Simetrisi","Deformite","Hareket Kısıtlılığı","Artrit","Artralji"]]],"neuro":[["Motor",["Üst Ekstremite","Alt Ekstremite"]],["Duyu",["Yüzeyel","Derin"]],["Patolojik Refleksler",["Mayerson","Palmomental Refleks","Yakalama Refleksi","Babinski (Taban Deri Refleksi)","Romberg"]],["Ekstrapiramidal Bulgular",["Bradikinezi","Rijidite","Alt Beden Yarısı Parkinsonizmi","İstirahat Tremoru","Postural Tremor","İntentional Tremor","Postural İnstabilite"]],["Göz Hareketleri",["Horizontal Bakış Kısıtlılığı","Vertikal Bakış Kısıtlılığı","Nistagmus"]],["Serebellar Testler",["Disdiadokinezi","Ataksi","Dizartri","Ardışık Hareketler"]]]};
const LEGACY_HISTORY=[["Göz",["Katarakt","Glokom","Makular Dejenerasyon"]],["Kardiyovasküler",["KAH","MI","Bypass Öyküsü","Hipertansiyon","Aritmi","Kalp Yetmezliği"]],["Üriner",["Böbrek Hastalığı","Prostat Hastalığı","Sık İYE"]],["Pulmoner",["Bronşiyal Astım","KOAH"]],["Gastrointestinal",["Peptik Ülser","Karaciğer Hastalığı","Kolelitiyazis"]],["Lokomotor",["Osteoartrit","Osteoporoz","Fraktür"]],["Nöro-Psikiyatrik",["SVO","Parkinson","Epilepsi","Demans","Depresyon"]],["Endokrin",["Hipertiroidi","Hipotiroidi","Guatr","DM"]],["Diğer",["Kanser"]]];
const LEGACY_TO_NEW={
 "oz_0_0":"dx_0_0","oz_0_1":"dx_0_1","oz_0_2":"dx_0_2",
 "oz_1_0":"dx_1_0","oz_1_1":"dx_1_1","oz_1_3":"dx_1_2","oz_1_4":"dx_1_4","oz_1_5":"dx_1_5",
 "oz_2_0":"dx_3_0","oz_2_1":"dx_3_1","oz_2_2":"dx_3_3",
 "oz_3_0":"dx_2_0","oz_3_1":"dx_2_1",
 "oz_4_0":"dx_5_0","oz_4_1":"dx_5_2","oz_4_2":"dx_5_3",
 "oz_5_0":"dx_7_0","oz_5_1":"dx_7_1",
 "oz_6_1":"dx_4_3","oz_6_2":"dx_4_2","oz_6_3":"dx_4_8","oz_6_4":"dx_4_9",
 "oz_7_0":"dx_6_2","oz_7_1":"dx_6_3","oz_7_2":"dx_6_4"
};
const SURGERY_OPTIONS=[
"Katarakt ameliyatı","Koroner bypass (CABG)","Kalp kapak ameliyatı","Kalp pili / ICD implantasyonu",
"Kalça protezi","Diz protezi","Kalça kırığı cerrahisi","Omurga ameliyatı",
"Kolesistektomi","Apendektomi","Kasık / karın fıtığı ameliyatı","Prostatektomi / TUR-P",
"Histerektomi","Ooferektomi","Tiroidektomi","Bağırsak / kolon cerrahisi",
"Meme cerrahisi (mastektomi / lumpektomi)","Böbrek cerrahisi","Diğer ameliyat"
];
const STORE="itf_ilk_muayene_v1_session";
const LABELS=["Başvuru ve Anamnez","Soygeçmiş ve Koruyucu Hekimlik","Sistem, Biliş ve Duygudurum","Fizik Muayene ve Ön Tanılar"];
let step=0,confirmed={},toastTimer,entrySequence=0,riskOverrides={};
const byId=id=>document.getElementById(id);
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function f(id,label,type="text",cls="",placeholder=""){
 return '<div class="field '+cls+'"><label for="'+id+'">'+esc(label)+'</label><input data-field id="'+id+'" type="'+type+'"'+(type==="number"?' step="any" inputmode="decimal"':"")+' placeholder="'+esc(placeholder)+'" autocomplete="off"></div>';
}
function area(id,label,cls="",rows=3){return '<div class="field '+cls+'"><label for="'+id+'">'+esc(label)+'</label><textarea data-field id="'+id+'" rows="'+rows+'" autocomplete="off"></textarea></div>';}
function block(title,html){
 return '<section class="block"><div class="block-heading"><h3>'+esc(title)+'</h3>'+
 '<button type="button" class="reset-section" data-reset-section aria-label="'+esc(title)+' bölümünü sıfırla" title="Yalnızca bu bölümdeki yanıtları sil">Bölümü Sıfırla</button></div>'+
 '<div class="block-inner">'+html+'</div></section>';
}
function checks(list,prefix,layout=""){return '<div class="bullets '+layout+'">'+list.map((name,i)=>check(name,prefix+'_'+i)).join("")+'</div>';}
function check(label,key){
 return '<div class="checknote"><label class="check-head" for="'+key+'"><input type="checkbox" id="'+key+'" data-field> <span>'+esc(label)+'</span></label><input class="note-input" type="text" id="'+key+'_note" data-field aria-label="'+esc(label)+' — açıklama" placeholder="Not / bulgu..." autocomplete="off"></div>';
}
function grouped(items,prefix){
 return items.map((group,i)=>'<div class="group"><h4>'+esc(group[0])+'</h4>'+checks(group[1],prefix+'_'+i)+'</div>').join("");
}
function radio(name,label,choices){
 return '<div class="field"><span class="field-label">'+esc(label)+'</span><div class="radio-line">'+choices.map((text,i)=>
  '<label><input type="radio" data-field name="'+name+'" value="'+esc(text)+'" aria-label="'+esc(text)+'">'+esc(text)+'</label>').join('')+'</div></div>';
}
function datedRows(items,prefix,order=null){
 return '<div class="preventive-grid">'+(order||items.map((_,i)=>i)).map(i=>
  screeningField(items[i],prefix+'_'+i+'_date',prefix+'_'+i+'_result')).join("")+'</div>';
}
const PREVENTIVE_REPEAT={asi_1:2,asi_3:2,endo:3,tarama_3:3,tarama_0:3};
function preventiveInput(id,label,placeholder="",listId=""){
 return '<div class="field"><label for="'+id+'">'+esc(label)+'</label>'+
  '<input id="'+id+'" type="text" data-field autocomplete="off"'+
  (listId?' list="'+listId+'"':"")+' placeholder="'+esc(placeholder)+'"></div>';
}
function preventiveRepeatField(statusId,index,productList){
 return '<div class="preventive-extra-row" data-preventive-extra="'+index+'" hidden>'+
  '<input type="checkbox" id="'+statusId+'_extra'+index+'" data-field class="preventive-extra-enabled" hidden>'+
  '<div class="preventive-extra-heading"><strong>'+index+'. '+(statusId.startsWith("asi_")?"doz":"test")+'</strong>'+
  '<button type="button" class="preventive-remove-extra" data-remove-preventive="'+index+'">Sil</button></div>'+
  '<div class="preventive-extra-fields">'+
   preventiveInput(statusId+'_date'+index,"Tarih / Yıl","örn. 2023")+
   preventiveInput(statusId+'_result'+index,"Ek Not / Sonuç","Rapor / biyopsi / aşı bilgisi",productList)+
  '</div></div>';
}
function screeningField(label,dateId,resultId){
 const statusId=dateId.replace(/_date$/,"")+"_status";
 const prefix=statusId.replace(/_status$/,"");
 const limit=PREVENTIVE_REPEAT[prefix]||1;
 const vaccine=prefix==="asi_1";
 const productList=vaccine?'pneumococcalChoices':"";
 return '<div class="preventive-item" data-preventive-item data-status-name="'+esc(statusId)+'"'+
  (limit>1?' data-preventive-repeat="'+limit+'"':"")+'>'+
 '<div class="preventive-title">'+esc(label)+'</div>'+
 '<div class="preventive-status" role="radiogroup" aria-label="'+esc(label)+' durumu">'+
 '<label class="preventive-status-choice no"><input type="radio" data-field data-preventive-choice name="'+statusId+'" id="'+statusId+'_no" value="Yok"><span>Yok</span></label>'+
 '<label class="preventive-status-choice yes"><input type="radio" data-field data-preventive-choice name="'+statusId+'" id="'+statusId+'_yes" value="Var"><span>Var</span></label></div>'+
 '<div class="preventive-fields" hidden>'+
  preventiveInput(dateId,(limit>1?"1. "+(prefix.startsWith("asi_")?"doz":"test")+" — ":"")+"Tarih / Yıl","örn. 2023")+
  preventiveInput(resultId,"Ek Not / Sonuç","Rapor / biyopsi / aşı bilgisi",productList)+
 '</div>'+
 (vaccine?'<datalist id="pneumococcalChoices"><option value="Prevenar-20"><option value="KPA-13"><option value="PPSV23"></datalist>':"")+
 (limit>1?'<div class="preventive-extra-list">'+
  Array.from({length:limit-1},(_,i)=>preventiveRepeatField(prefix,i+2,productList)).join("")+
  '</div><div class="preventive-add-wrapper" hidden>'+
  '<button class="action preventive-add-extra" type="button" data-add-preventive>+ 2. '+(vaccine||prefix==="asi_3"?"Doz":"Test")+' Ekle</button></div>':"")+
 '</div>';
}
function updatePreventiveRepeaters(){
 document.querySelectorAll("[data-preventive-repeat]").forEach(card=>{
  const checked=card.querySelector('input[data-preventive-choice][value="Var"]')?.checked;
  const max=Number(card.dataset.preventiveRepeat)||1;
  const rows=Array.from(card.querySelectorAll("[data-preventive-extra]"));
  rows.forEach(row=>{row.hidden=!checked||!row.querySelector(".preventive-extra-enabled")?.checked;});
  const next=rows.find(row=>!row.querySelector(".preventive-extra-enabled")?.checked);
  const wrapper=card.querySelector(".preventive-add-wrapper");
  const add=card.querySelector("[data-add-preventive]");
  if(wrapper)wrapper.hidden=!checked||!next;
  if(add&&next){
   const number=Number(next.dataset.preventiveExtra);
   add.textContent="+ "+number+". "+(card.dataset.statusName.startsWith("asi_")?"Doz":"Test")+" Ekle";
  }
 });
}
function addPreventiveExtra(card){
 const row=Array.from(card?.querySelectorAll("[data-preventive-extra]")||[])
  .find(item=>!item.querySelector(".preventive-extra-enabled")?.checked);
 if(!row)return;
 row.querySelector(".preventive-extra-enabled").checked=true;
 updatePreventiveRepeaters();save();
 row.querySelector('input[id*="_date"]')?.focus();
}
function removePreventiveExtra(button){
 const card=button.closest("[data-preventive-item]");
 const row=button.closest("[data-preventive-extra]");
 if(!card||!row)return;
 // Removing dose/test 2 also clears test 3, retaining a consecutive sequence.
 const index=Number(row.dataset.preventiveExtra);
 card.querySelectorAll("[data-preventive-extra]").forEach(item=>{
  if(Number(item.dataset.preventiveExtra)<index)return;
  const checked=item.querySelector(".preventive-extra-enabled");
  if(checked)checked.checked=false;
  item.querySelectorAll('input[data-field]:not([type="checkbox"])').forEach(el=>el.value="");
 });
 updatePreventiveRepeaters();save();
}
function preventiveCardSummary(card){
 const title=card.querySelector(".preventive-title")?.textContent.trim()||"Tarama";
 const selection=card.querySelector('input[data-preventive-choice]:checked');
 if(!selection)return "";
 if(selection.value==="Yok")return title+": Yok";
 const parts=[];
 const normal=Array.from(card.querySelectorAll(":scope > .preventive-fields input[data-field]")).map(input=>{
  const value=String(input.value||"").trim();
  const label=input.closest(".field")?.querySelector("label")?.textContent.trim()||"Bilgi";
  return value?label+": "+value:"";
 }).filter(Boolean);
 if(normal.length)parts.push(normal.join(", "));
 card.querySelectorAll(".preventive-extra-row").forEach(row=>{
  if(!row.querySelector(".preventive-extra-enabled")?.checked)return;
  const index=row.dataset.preventiveExtra;
  const date=row.querySelector('input[id$="_date'+index+'"]')?.value.trim()||"";
  const note=row.querySelector('input[id$="_result'+index+'"]')?.value.trim()||"";
  if(date||note)parts.push(index+". "+(card.dataset.statusName.startsWith("asi_")?"doz":"test")+": "+[date,note].filter(Boolean).join(", "));
 });
 return title+": Var"+(parts.length?" ("+parts.join("; ")+")":"");
}
function syncPreventiveFields(){
 document.querySelectorAll("[data-preventive-item]").forEach(item=>{
  const yes=item.querySelector('input[data-preventive-choice][value="Var"]');
  const details=item.querySelector(".preventive-fields");
  if(details)details.hidden=!yes?.checked;
 });
 updatePreventiveRepeaters();syncColonoscopyAlternatives();syncDxaFields();
}
function migratePreventiveChoices(values){
 // Older drafts had only dates and notes. Preserve them by marking Var.
 const out={...(values||{})};
 document.querySelectorAll("[data-preventive-item]").forEach(item=>{
  const status=item.dataset.statusName;
  if(!status||out[status+"_yes"]===true||out[status+"_no"]===true)return;
  const keys=Array.from(item.querySelectorAll(".preventive-fields [data-field]")).map(el=>el.id);
  if(keys.some(id=>String(out[id]??"").trim()!==""))out[status+"_yes"]=true;
 });
 return out;
}
function selectField(id,label,options,noteId=null){
 return '<div class="field"><label for="'+id+'">'+esc(label)+'</label>'+
 '<select id="'+id+'" data-field><option value="">Seçiniz</option>'+
 options.map(x=>'<option>'+esc(x)+'</option>').join("")+'</select></div>'+
 (noteId?f(noteId,label+" — açıklama","text","", "Açıklama / detay"):"");
}
function historyOptionList(){
 return '<details class="medical-history-disclosure disease-catalog" id="historyCatalog" open>'+
 '<summary>Hastalık listesi · Kategorilere göre seçim <span id="historyCount"></span></summary>'+
 '<div class="history-catalog-content">'+
 DATA.history.map((group,i)=>'<fieldset class="disease-group"><legend>'+esc(group[0])+'</legend><div class="disease-options">'+
  group[1].map((name,j)=>{
   const id="dx_"+i+"_"+j;
   return '<label class="disease-option" for="'+id+'"><input type="checkbox" data-field id="'+id+'">'+
    '<span class="disease-name">'+esc(name)+'</span></label>';
  }).join("")+'</div></fieldset>').join("")+'</div></details>';
}

const FAMILY_CONDITIONS=["DM","HT","HL","Koroner Arter Hastalığı","SVO","KBH","Demans","Depresyon","Osteoporoz","Osteoporotik Kırık"];
function familySection(){
 return '<div class="family-columns">'+["Anne","Baba"].map((parent,p)=>
  '<fieldset class="family-parent"><legend>'+parent+'</legend><div class="family-choices">'+
  FAMILY_CONDITIONS.map((name,i)=>{
   const id="fam_"+(p===0?"m":"f")+"_"+i;
   return '<label class="family-choice" for="'+id+'"><input id="'+id+'" type="checkbox" data-field>'+
    '<span>'+esc(name)+'</span></label>';
  }).join("")+'</div></fieldset>').join("")+'</div>'+
  area("familyExtra","Soygeçmiş Ek Açıklama","",2);
}
function sexScreening(sex,markup){
 return '<div class="sex-screen" data-sex-screen="'+sex+'" data-inactive="true">'+
  '<div class="sex-screen-title">'+sex+' hastalara yönelik taramalar</div>'+
  markup+'</div>';
}
function screeningWide(label,dateId,resultId){
 return screeningField(label,dateId,resultId).replace('class="preventive-item"','class="preventive-item screening-wide"');
}
function dxaSection(){
 return '<div class="dxa-section">'+
  '<div class="preventive-item dxa-status-card"><div class="preventive-title">DXA Ölçümü</div>'+
  '<div class="preventive-status" role="radiogroup" aria-label="DXA ölçümü yapıldı mı">'+
  '<label class="preventive-status-choice"><input type="radio" data-field name="tarama_5_status" id="tarama_5_status_no" value="Yok"><span>Yok</span></label>'+
  '<label class="preventive-status-choice"><input type="radio" data-field name="tarama_5_status" id="tarama_5_status_yes" value="Var"><span>Var</span></label></div></div>'+
  '<div id="dxaDetails" hidden><div id="dxaList" class="dxa-list"></div>'+
  '<div class="dxa-actions"><button type="button" class="action" id="addDxa" data-add-dxa>+ DXA Ölçümü Ekle</button></div>'+
  '</div></div>';
}

let dxaSequence=0;
const DXA_FIELDS=[
 ["date","Tarih / Yıl"],
 ["device","Çekim Yeri / Cihaz"],
 ["lumbar_t","T-skoru"],["lumbar_bmd","BMD (g/cm²)"],
 ["neck_t","T-skoru"],["neck_bmd","BMD (g/cm²)"],
 ["hip_t","T-skoru"],["hip_bmd","BMD (g/cm²)"]
];
function makeDxaEntry(explicitId=null){
 const list=byId("dxaList");if(!list)return;
 const id=explicitId===null?++dxaSequence:Number(explicitId);
 if(!Number.isSafeInteger(id)||id<1)return;
 dxaSequence=Math.max(dxaSequence,id);
 if(list.querySelector('[data-dxa-id="'+id+'"]'))return;
 const entry=document.createElement("div");
 entry.className="dxa-entry";entry.dataset.dxaId=String(id);
 const field=(key,label)=>{
  return '<div class="field dxa-field dxa-'+key+'"><label for="dxa_'+id+'_'+key+'">'+esc(label)+'</label>'+
   '<input type="text" data-field id="dxa_'+id+'_'+key+'" autocomplete="off"'+
   (key.endsWith("_t")?' placeholder="T-skoru"':key.endsWith("_bmd")?' placeholder="BMD"':"")+'></div>';
 };
 const pair=(heading,t,bmd)=>'<fieldset class="dxa-metric-group"><legend>'+heading+'</legend>'+
  '<div class="dxa-pair">'+field(t,"T-skoru")+field(bmd,"BMD (g/cm²)")+'</div></fieldset>';
 entry.innerHTML='<div class="dxa-entry-heading"><strong class="dxa-index"></strong>'+
  '<button type="button" class="dxa-remove" data-remove-dxa>Sil</button></div>'+
  '<div class="dxa-entry-grid">'+field("date","Tarih / Yıl")+field("device","Çekim Yeri / Cihaz")+
  '<div class="dxa-metrics">'+
   pair("L1–4 total","lumbar_t","lumbar_bmd")+
   pair("Femur boyun","neck_t","neck_bmd")+
   pair("Femur total","hip_t","hip_bmd")+
  '</div></div>'+
  '<div class="field dxa-note"><label for="dxa_'+id+'_note">Ek Not</label>'+
  '<textarea rows="2" data-field id="dxa_'+id+'_note" placeholder="Cihaz, ölçüm, rapor veya klinik not..."></textarea></div>';
 list.appendChild(entry);numberDxaEntries();
}
function numberDxaEntries(){
 Array.from(byId("dxaList")?.querySelectorAll(".dxa-entry")||[]).forEach((entry,i)=>{
  entry.querySelector(".dxa-index").textContent=(i+1)+". DXA Ölçümü";
  const remove=entry.querySelector("[data-remove-dxa]");
  if(remove){remove.hidden=i===0;remove.disabled=i===0;}
 });
}
function dxaIds(){return Array.from(byId("dxaList")?.querySelectorAll(".dxa-entry")||[]).map(entry=>Number(entry.dataset.dxaId));}
function resetDxaEntries(){byId("dxaList")?.replaceChildren();}
function dxaSummaries(){
 return Array.from(byId("dxaList")?.querySelectorAll(".dxa-entry")||[]).map((entry,i)=>{
  const id=entry.dataset.dxaId;
  const field=key=>byId("dxa_"+id+"_"+key)?.value.trim()||"";
  const parts=[];
  if(field("date"))parts.push("Tarih: "+field("date"));
  if(field("device"))parts.push("Cihaz/Yer: "+field("device"));
  for(const [label,t,bmd] of [["L1–4 total","lumbar_t","lumbar_bmd"],
    ["Femur boyun","neck_t","neck_bmd"],["Femur total","hip_t","hip_bmd"]]){
   const v=[field(t)?"T-skoru "+field(t):"",field(bmd)?"BMD "+field(bmd):""].filter(Boolean);
   if(v.length)parts.push(label+": "+v.join(", "));
  }
  if(field("note"))parts.push("Not: "+field("note"));
  return parts.length?(i+1)+". ölçüm ("+parts.join("; ")+")":"";
 }).filter(Boolean);
}
function syncDxaFields(){
 const yes=byId("tarama_5_status_yes")?.checked;
 const detail=byId("dxaDetails");
 if(detail)detail.hidden=!yes;
 if(yes&&!dxaIds().length)makeDxaEntry();
}
function syncColonoscopyAlternatives(){
 const container=byId("colonoscopyAlternatives");
 if(container)container.hidden=!byId("tarama_3_status_no")?.checked;
}
function setSexFromScreen(el){
 const card=el?.closest?.("[data-sex-screen]");
 if(!card||sexValue())return;
 const wanted=card.dataset.sexScreen;
 const radio=document.querySelector('input[name="cinsiyet"][value="'+wanted+'"]');
 if(radio){radio.checked=true;updateSexSpecific();}
}
function onRiskOrHabitsChanged(target){
 const name=target.name||"";
 if(name==="sigaraDurum"||name==="alkolDurum"){
  const id=name==="sigaraDurum"?"osteoSmoke":"osteoAlcohol";
  riskOverrides[id]=false;
 }else if(target.id==="osteoSmoke"||target.id==="osteoAlcohol"){
  riskOverrides[target.id]=true;
  const name=target.id==="osteoSmoke"?"sigaraDurum":"alkolDurum";
  const positive=target.id==="osteoSmoke"?"Aktif kullanıyor":"Var";
  const negative=target.id==="osteoSmoke"?"Hiç kullanmadı":"Yok";
  const current=selectedRadio(name);
  const option=target.checked?positive:current===positive?negative:null;
  if(option){
   const radio=Array.from(document.querySelectorAll('input[name="'+name+'"]')).find(el=>el.value===option);
   if(radio)radio.checked=true;
  }
 }
}
function migrateOtherVaccines(values,version){
 if(version>=8)return values;
 const out={...(values||{})};
 const previous=[out.asi_5_date,out.asi_5_result].map(x=>String(x||"").trim()).filter(Boolean);
 if(previous.length)out.otherVaccines=[out.otherVaccines,"Önceki diğer aşı: "+previous.join(" — ")].filter(Boolean).join("\n");
 else if(out.asi_5_status_yes===true)out.otherVaccines=[out.otherVaccines,"Önceki kayıtta diğer aşı: Var"].filter(Boolean).join("\n");
 return out;
}
function migrateHistoryAndDxa(values,version){
 const out={...(values||{})};
 if(version<7){
  const oldNames=["Demans","HT","DM","SVO","Depresyon","HL","Koroner Arter Hastalığı","Annede Osteoporoz","Anne/Babada Kalça Kırığı"];
  const history=[];
  oldNames.forEach((name,i)=>{
   if(out["aile_"+i]===true)history.push(name+(out["aile_"+i+"_note"]?" ("+out["aile_"+i+"_note"]+")":""));
   else if(String(out["aile_"+i+"_note"]||"").trim())history.push(name+": "+out["aile_"+i+"_note"]);
  });
  if(history.length)out.familyExtra=[out.familyExtra,"Önceki soygeçmiş (ebeveyn belirtilmemiş): "+history.join(", ")].filter(Boolean).join("\n");
  if(out.aile_8===true&&!out.osteoParent)out.osteoParent=true;
  // The previous DXA had a single date and note; transfer to measurement 1.
  if((out.tarama_5_date||out.tarama_5_result)&&out.tarama_5_status_no!==true){
   out.tarama_5_status_yes=true;
   out.dxa_1_date=out.tarama_5_date||"";
   out.dxa_1_note=out.tarama_5_result||"";
  }
 }
 return out;
}
function riskQuestion(id,label){
 return '<div class="risk-row"><label class="risk-choice" for="'+id+'"><input type="checkbox" id="'+id+'" data-field> '+esc(label)+'</label>'+
 f(id+"_note","Açıklama / tarih")+'</div>';
}

// Page 3: group existing symptom checkboxes by clinical theme without changing
// their IDs, so previously saved responses and notes still restore correctly.
const MICTURITION_SYMPTOMS=new Set([
 "Üriner İnkontinans","Kaç Kez","Sıkışma","Stres (Öksürme, Ikınma)","Gece",
 "BPH Semptomları","Kesik Kesik İdrar","Sık İdrar","Çatallanma",
 "Tam Boşaltamama Hissi","İdrar Debisinde Azalma","Kasık Ağrısı",
 "Dizüri","Noktüri","Polidipsi","Poliüri"
]);
const DEFECATION_SYMPTOMS=new Set(["Fekal İnkontinans","İnatçı Kabızlık","Sık İshal"]);
// Exact clinical order requested for the eight rows of the system review.
// The former ss_ identifiers remain unchanged for old patient drafts.
const SYSTEM_REVIEW_ROWS=[
 [
  ["ss_0_0","Halsizlik"],["ss_0_2","Ateş"],
  ["ss_new_night_sweats","Gece Terlemesi"],["ss_0_3","İştahsızlık"],
  ["ss_0_1","Kilo Kaybı"],["ss_new_chew_swallow","Çiğneme / Yutma Sorunu"]
 ],
 [
  ["ss_0_5","Baş Ağrısı"],["ss_0_6","Bel Ağrısı"],
  ["ss_0_7","Eklem Ağrısı"],["ss_0_4","Diğer Ağrılar"],
  ["ss_0_8","Ağrının Şiddeti (0–10)"],
  ["ss_new_restless_legs","Huzursuz Bacak"]
 ],
 [
  ["ss_0_9","Baş Dönmesi"],["ss_new_orthostasis","Ortostatizm"],
  ["ss_0_10","Göğüs Ağrısı"],["ss_0_11","Çarpıntı"],
  ["ss_0_14","Nefes Darlığı"],["ss_0_12","Ortopne"]
 ],
 [
  ["ss_0_13","Öksürük"],["ss_0_16","Balgam"],
  ["ss_0_17","Hemoptizi"],["ss_0_15","Paroksismal Noktürnal Dispne"],
  ["ss_new_allergic_rhinitis","Alerjik Rinit"],["ss_new_nasal_congestion","Nazal Konjesyon"]
 ],
 [
  ["ss_2_12","Bulantı"],["ss_2_11","Kusma"],
  ["ss_2_13","Gaz"],["ss_2_14","Şişkinlik"],
  ["ss_2_15","Karın Ağrısı"],["ss_2_6","Dispepsi"]
 ],
 [
  ["ss_1_17","Düşme"],["ss_new_fear_falling","Düşme Korkusu"],
  ["ss_1_18","Kalça-Femur Kırığı"],["ss_0_19","Kalça Dışı Kırık"],
  ["ss_0_18","Protez Öyküsü"],["ss_2_7","Boyda Kısalma"]
 ],
 [
  ["ss_1_15","Yürüme Sorunu"],["ss_new_balance","Denge Bozukluğu"],
  ["ss_2_2","Tremor"],["ss_new_muscle_loss","Kas Erimesi"],
  ["ss_1_16","Baston Kullanımı"],["ss_1_19","Dekübit Riski"]
 ],
 [
  ["ss_1_0","Cinsel İlişki"],["ss_1_2","Erektil Disfonksiyon"],
  ["ss_1_3","Ejakülasyon Sorunu"],["ss_new_painful_intercourse","Ağrılı İlişki"],
  ["breast_group","Memede Ağrı / Akıntı / Kitle"]
 ]
];
const BREAST_SYMPTOMS=[
 ["ss_2_18","Ağrı"],["ss_2_17","Akıntı"],["ss_2_16","Kitle"]
];
function systemSymptomGroups(){
 const all=DATA.symptoms.flatMap((group,i)=>group.map((name,j)=>({
  name,id:"ss_"+i+"_"+j
 })));
 const used=new Set(SYSTEM_REVIEW_ROWS.flat().map(item=>item[0]));
 BREAST_SYMPTOMS.forEach(([id])=>used.add(id));
 // Empotans was merged with Erektil Disfonksiyon. The old "Diğer"
 // checkbox is now a free-text note, preserving its existing _note ID.
 used.add("ss_1_1");used.add("ss_2_19");
 return {
  rows:SYSTEM_REVIEW_ROWS,
  remaining:all.filter(x=>!used.has(x.id)&&
   !MICTURITION_SYMPTOMS.has(x.name)&&!DEFECATION_SYMPTOMS.has(x.name)),
  urine:all.filter(x=>MICTURITION_SYMPTOMS.has(x.name)),
  bowel:all.filter(x=>DEFECATION_SYMPTOMS.has(x.name))
 };
}
function breastSymptomsTile(){
 return '<fieldset class="symptom-breast-group"><legend>Memede Ağrı / Akıntı / Kitle</legend>'+
  '<div class="symptom-breast-choices">'+BREAST_SYMPTOMS.map(([id,label])=>
   '<div class="symptom-breast-choice">'+check(label,id)+'</div>').join("")+
  '</div></fieldset>';
}
function systemReviewRows(groups){
 return '<div class="symptom-review-rows">'+groups.rows.map((row,i)=>
  '<div class="symptom-review-row" data-review-row="'+(i+1)+'">'+
  row.map(([id,label])=>id==="breast_group"?breastSymptomsTile():check(label,id)).join("")+
  '</div>').join("")+
  (groups.remaining.length?
   '<div class="symptom-review-remaining"><h4>Diğer Mevcut Sorgular</h4>'+
    '<p class="field-help">Önceki kayıtlarda bulunan, yeni sekiz satırda henüz konumlandırılmamış sorular.</p>'+
    '<div class="symptom-review-row">'+groups.remaining.map(x=>check(x.name,x.id)).join("")+'</div></div>':"")+
  '<div class="symptom-review-other">'+area("ss_2_19_note","Diğer Sistem Sorgusu / Ek Not","",3)+'</div>'+
  '</div>';
}
function migrateOldImpotence(values){
 const out={...(values||{})};
 // Retain the meaning of a formerly checked "Diğer" box even if no
 // explanatory note had been entered in older saved drafts.
 if(out.ss_2_19===true&&!String(out.ss_2_19_note||"").trim())
  out.ss_2_19_note="Diğer (önceki formda işaretlenmiş)";
 delete out.ss_2_19;
 if(out.ss_1_1===true)out.ss_1_2=true;
 const note=String(out.ss_1_1_note||"").trim();
 if(note){
  const existing=String(out.ss_1_2_note||"").trim();
  out.ss_1_2_note=[existing,note].filter(Boolean).join("; ");
 }
 delete out.ss_1_1;delete out.ss_1_1_note;
 return out;
}
function symptomGrid(items){
 return '<div class="symptom-six-grid">'+items.map(x=>check(x.name,x.id)).join("")+'</div>';
}
function eliminationSection(groups){
 return '<div class="elimination-group"><h4>Miksiyon (İdrar Yapma) Sorgusu</h4>'+
  symptomGrid(groups.urine)+'</div>'+
  '<div class="elimination-group"><h4>Defekasyon (Dışkılama) Sorgusu</h4>'+
  symptomGrid(groups.bowel)+'</div>';
}
function sleepSection(){
 const questions=[
  ["Uyku Sorunu","dav_4"],
  [DATA.mood[1],"duygu_1"],
  [DATA.mood[2],"duygu_2"],
  [DATA.mood[3],"duygu_3"],
  [DATA.mood[0],"duygu_0"],
  ["REM Uyku Davranış Bozukluğu","uykuRBD"]
 ];
 return '<div class="sleep-question-grid">'+
  questions.map(([name,id])=>check(name,id)).join("")+'</div>';
}
function twoColumns(arr,prefix){return '<div class="symptom-columns" style="grid-template-columns:repeat('+arr.length+',minmax(0,1fr))">'+arr.map((group,i)=>
 '<div class="checklist">'+group.map((label,j)=>check(label,prefix+'_'+i+'_'+j)).join('')+'</div>').join('')+'</div>';}

const ENTRY_META={
 diagnosis:{container:"diagnosisList",prefix:"diag",fields:[["name","Hastalık / Tanı","text"],["date","Tanı yılı / tarih","text"]]},
 medication:{container:"medicationList",prefix:"med",fields:[["name","İlaç adı","text"],["dose","Doz ve Kullanım Sıklığı","text"]]},
 surgery:{container:"surgeryList",prefix:"surg",fields:[["name","Geçirdiği ameliyat","text"],["date","Tarih / Yıl","text"]]},
 preliminary:{container:"preliminaryList",prefix:"prelim",fields:[["name","Ön Tanı","text"]]}
};
function makeEntry(type,explicitId=null,sourceOption=""){
 const conf=ENTRY_META[type];if(!conf)return;
 const id=explicitId===null?++entrySequence:Number(explicitId);
 if(!Number.isSafeInteger(id)||id<1)return;
 entrySequence=Math.max(entrySequence,id);
 const list=byId(conf.container);if(list.querySelector('[data-entry-id="'+id+'"]'))return;
 const row=document.createElement("div");row.className="dynamic-entry";
 row.dataset.entryType=type;row.dataset.entryId=String(id);
 if(type==="surgery"&&sourceOption)row.dataset.surgerySource=sourceOption;
 const fields=conf.fields.map(([field,label,inputType])=>{
  return '<div class="field entry-field-'+field+'"><label for="'+conf.prefix+'_'+id+'_'+field+'">'+esc(label)+'</label>'+
  '<input id="'+conf.prefix+'_'+id+'_'+field+'" data-field type="'+inputType+'" autocomplete="off"'+
  ' placeholder="'+(field==="name"?(type==="diagnosis"?"Tanı / hastalık":type==="medication"?"İlaç adı":type==="preliminary"?"Ön tanı":"Ameliyat adı"):field==="date"?"Yıl / tarih / Hatırlamıyor":field==="dose"?"örn. 2x1000 mg veya 1x10/40 mg":"")+'"></div>';
 }).join("");
 row.innerHTML='<div class="entry-body"><strong class="entry-title" aria-label="Kayıt numarası"></strong>'+
 '<div class="entry-fields '+(type==="medication"?"entry-med":type==="surgery"?"entry-surgery":"")+'">'+
 fields+'</div><button type="button" class="entry-remove" data-remove-entry aria-label="Bu kaydı sil">Sil</button></div>';
 list.appendChild(row);updateEntryNumbers(type);
}
function updateEntryNumbers(type){
 const list=byId(ENTRY_META[type].container);
 const rows=Array.from(list.querySelectorAll(".dynamic-entry"));
 const start=type==="diagnosis"?checkedDiseases().length:0;
 rows.forEach((row,i)=>{row.querySelector(".entry-title").textContent=(i+1+start)+".";});
 const empty=list.parentElement.querySelector(".entry-empty");if(empty)empty.hidden=rows.length!==0;
 const filled=rows.filter(row=>row.querySelector('input[id$="_name"]')?.value.trim()).length;
 const selected=type==="diagnosis"?selectedHistory().length:0;
 const count=byId(type==="diagnosis"?"diagnosisCount":type==="medication"?"medicationCount":type==="surgery"?"surgeryCount":null);
 if(count)count.textContent=String(filled+selected);
 rows.forEach((row,i)=>{
  const remove=row.querySelector("[data-remove-entry]");
  if(remove){remove.hidden=i===0;remove.disabled=i===0;}
 });
}
function removeEntries(type){byId(ENTRY_META[type].container).replaceChildren();updateEntryNumbers(type);}
function entryIds(type){
 return Array.from(byId(ENTRY_META[type].container).querySelectorAll(".dynamic-entry")).map(row=>Number(row.dataset.entryId));
}
function surgeryLinks(){
 return Array.from(byId("surgeryList").querySelectorAll(".dynamic-entry"))
  .filter(row=>row.dataset.surgerySource)
  .map(row=>({id:Number(row.dataset.entryId),source:row.dataset.surgerySource}));
}
function surgeryOptionList(){
 return '<details class="medical-history-disclosure disease-catalog surgery-catalog" id="surgeryCatalog" open>'+
 '<summary>Ameliyat listesinden seçin</summary><div class="history-catalog-content">'+
 '<fieldset class="disease-group"><legend>Geçirdiği Ameliyatlar</legend><div class="disease-options">'+
 SURGERY_OPTIONS.map((name,i)=>'<label class="disease-option" for="surgeryPick_'+i+'">'+
 '<input type="checkbox" id="surgeryPick_'+i+'" data-field data-surgery-choice>'+
 '<span class="disease-name">'+esc(name)+'</span></label>').join("")+
 '</div></fieldset></div></details>';
}
function entrySection(type){
 const noun=type==="diagnosis"?"Hastalık":type==="medication"?"İlaç":"Ameliyat";
 const id=ENTRY_META[type].container,output=type==="diagnosis"?"diagnosisCount":type==="medication"?"medicationCount":"surgeryCount";
 const toggle=type==="diagnosis"?'<button type="button" class="action entry-catalog-toggle" data-toggle-disease-list aria-controls="historyCatalog" aria-expanded="true">Hastalık Listesinden Seçip Ekle</button>':
  type==="surgery"?'<button type="button" class="action entry-catalog-toggle" data-toggle-surgery-list aria-controls="surgeryCatalog" aria-expanded="true">Ameliyat Listesinden Seç</button>':"";
 const colHeader=
 '<div class="entry-column-head" aria-hidden="true"><span></span>'+
 '<span>'+esc(type==="diagnosis"?"Hastalık / Tanı":type==="surgery"?"Geçirdiği Ameliyat":"İlaç Adı")+'</span>'+
 '<span>'+esc(type==="diagnosis"?"Tanı Tarihi":type==="surgery"?"Tarih / Yıl":"Doz / Kullanım Sıklığı")+'</span><span></span></div>';
 return '<div class="entry-section entry-section-'+type+'">'+colHeader+
 (type==="diagnosis"?'<div id="selectedDiagnosisList" class="selected-diagnoses" aria-live="polite"></div>':"")+
 '<div id="'+id+'" class="entry-list"></div>'+
 '<p class="entry-empty">Henüz '+noun.toLocaleLowerCase("tr-TR")+' eklenmedi.</p>'+
 '<div class="entry-footer"><div class="entry-stat"><span>'+noun+' Sayısı</span><output id="'+output+'">0</output></div>'+
 '<div class="entry-buttons">'+toggle+
 '<button class="action entry-add" type="button" data-add-entry="'+type+'">+ '+noun+' Ekle</button></div></div></div>';
}
function preliminarySection(){
 return '<div class="preliminary-entry-section">'+
  '<div class="preliminary-column-heading"><span></span><strong>Ön Tanı</strong><span></span></div>'+
  '<div id="preliminaryList" class="entry-list preliminary-list"></div>'+
  '<div class="entry-buttons preliminary-actions"><button class="action entry-add" data-add-entry="preliminary" type="button">+ Ön Tanı Ekle</button></div>'+
  '</div>';
}
function printInstitutionHeader(page){
 return '<div class="print-institution-header" aria-hidden="true">'+
 '<img src="../assets/itf-geriatri-logo.webp" alt="" width="60" height="60">'+
 '<div class="print-institution-text">'+
 '<div class="institution-line">T.C. İSTANBUL ÜNİVERSİTESİ</div>'+
 '<div class="institution-main">İSTANBUL TIP FAKÜLTESİ</div>'+
 '<div class="institution-sub">İÇ HASTALIKLARI ANABİLİM DALI</div>'+
 '<div class="institution-sub">GERİATRİ BİLİM DALI</div>'+
 '<div class="form-heading">HASTA İLK DEĞERLENDİRME FORMU (KARTI)</div>'+
 '</div><div class="print-institution-number">İTF.HB.FR.168<br>Sayfa '+page+'/4</div></div>';
}

function build(){
 byId("page0").innerHTML=printInstitutionHeader(1)+
  '<div class="page-title"><h2>1. Hasta İlk Değerlendirme Formu</h2><small>İTF.HB.FR.168 • Sayfa 1/4</small></div>'+
  block("Başvuru ve Hasta Bilgileri",
   '<div class="patient-info">'+
    '<div class="patient-row patient-row-primary">'+
     '<div class="field"><label for="tc">T.C. Kimlik No</label><input id="tc" data-field type="text" inputmode="numeric" pattern="[0-9]{11}" maxlength="11" autocomplete="off" placeholder="11 haneli"></div>'+
     f("proto","Protokol No")+
     f("basvuru","Başvuru Tarihi","date")+
     '<div class="field">'+
      '<label for="dogumtarihi">Doğum Tarihi (Gün / Ay / Yıl)</label>'+
      '<input data-field id="dogumtarihi" type="date" lang="tr-TR" autocomplete="bday">'+
      '<input id="dogumyili" data-field type="hidden" value="">'+
      '<span class="legacy-birth-hint" id="legacyBirthHint" hidden></span>'+
     '</div>'+
    '</div>'+
    '<div class="patient-row patient-row-identity">'+
     f("ad","Hastanın Adı Soyadı")+
     '<div class="field field-calculated field-age"><label for="yas">Yaş</label><input data-field id="yas" type="text" inputmode="numeric" maxlength="3" size="3" readonly aria-label="Otomatik hesaplanan yaş" placeholder="—"></div>'+
     '<div class="field gender-field"><span class="field-label" id="genderTitle">Cinsiyet</span>'+
      '<div class="gender-options" role="group" aria-labelledby="genderTitle">'+
       '<label class="gender-choice female"><input data-field type="radio" name="cinsiyet" value="Kadın"><span class="gender-symbol" aria-hidden="true">♀</span> Kadın</label>'+
       '<label class="gender-choice male"><input data-field type="radio" name="cinsiyet" value="Erkek"><span class="gender-symbol" aria-hidden="true">♂</span> Erkek</label>'+
      '</div>'+
     '</div>'+
    '</div>'+
    '<div class="patient-row patient-row-contact">'+
     f("dogumyeri","Doğum Yeri")+
     area("adres","Adres","",2)+
     f("telefon","Telefon No","tel")+
    '</div>'+
    '<div class="patient-row patient-row-metrics">'+
     '<div class="field"><label for="egitim">Eğitim Durumu</label><select id="egitim" data-field>'+
       '<option value="">Seçiniz</option><option>Okuryazar Değil</option><option>Okuryazar</option>'+
       '<option>İlkokul</option><option>Ortaokul</option><option>Lise</option>'+
       '<option>Ön Lisans</option><option>Lisans</option><option>Yüksek Lisans</option><option>Doktora</option>'+
      '</select></div>'+
     f("meslegi","Mesleği")+
     f("boy","Boy (cm)","number","","cm")+
     f("kilo","Kilo (kg)","number","","kg")+
     '<div class="field field-calculated"><label for="bki">BKİ (kg/m²)</label><input id="bki" data-field type="text" readonly aria-label="Otomatik hesaplanan beden kitle indeksi" placeholder="—"></div>'+
    '</div>'+
    '<div class="patient-row" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))">'+
     '<div class="field"><label for="medeniDurum">Medeni Durum</label><select id="medeniDurum" data-field>'+
      '<option value="">Seçiniz</option><option>Evli</option><option>Dul</option><option>Boşanmış</option><option>Bekâr</option></select></div>'+
     f("evdeKimlerle","Evde Kimlerle Yaşıyor","text","","Örn. Yalnız, eşi ve kızıyla")+
    '</div>'+
   '</div>')+
  block("Tanılar ve Hastalıklar",
   entrySection("diagnosis")+
   historyOptionList()+
   area("diagnosisGeneralNote","Hastalıklar – Genel Ek Açıklama","",2)+
   '<div id="diagnosisPrintList" class="compact-print-list" aria-hidden="true"></div>')+
  block("Ameliyat Öyküsü",
   entrySection("surgery")+
   surgeryOptionList()+
   area("surgeryGeneralNote","Ameliyatlar – Ek Açıklama","",2)+
   '<p class="field-help">Ameliyatlar hastalık sayısına dahil edilmez. Aktif bir hastalık varsa Tanılar ve Hastalıklar bölümünde ayrıca belirtiniz.</p>'+
   '<div id="surgeryPrintList" class="compact-print-list" aria-hidden="true"></div>')+
  block("Alerjiler, Alışkanlıklar, Dişler ve Yardımcı Araçlar",
   '<div class="supplementary-rows">'+
    '<div class="supplementary-row">'+selectField("alerji","Alerji",["Yok","Var"],"alerjiNot")+'</div>'+
    '<div class="supplementary-habits"><h4>Sigara ve Alkol Kullanımı</h4><div class="habit-columns">'+
     '<div>'+radio("sigaraDurum","Sigara Kullanımı",["Hiç kullanmadı","Bıraktı","Aktif kullanıyor"])+
      f("sigaraMiktar","Miktar / süre / bırakma yılı")+'</div>'+
     '<div>'+radio("alkolDurum","Alkol Kullanımı",["Yok","Bıraktı","Var"])+
      f("alkolMiktar","Miktar / sıklık (örn. ünite/gün)")+'</div>'+
    '</div></div>'+
    '<div class="supplementary-row">'+selectField("disDurumu","Dişler",["Doğal dişler","Eksik diş","Parsiyel protez","Total protez","Diğer"],"disNot")+'</div>'+
    '<div class="supplementary-row">'+selectField("gozluk","Gözlük",["Yok","Var"],"gozlukNot")+'</div>'+
    '<div class="supplementary-row">'+selectField("isitmeCihazi","İşitme Cihazı",["Yok","Var","Var ama kullanmıyor"],"isitmeNot")+'</div>'+
   '</div>')+
  block("Kullandığı İlaçlar",
   entrySection("medication")+
   area("medicationGeneralNote","İlaçlar – Genel Ek Not","",2)+
   '<div id="medicationPrintList" class="compact-print-list" aria-hidden="true"></div>')+
  block("Anamnez",'<div class="fields two">'+
   area("sikayetler","Şikayetleri","span2",2)+
   area("hikaye","Hikayesi","span2",7)+'</div>');
 byId("page1").innerHTML=printInstitutionHeader(2)+
  '<div class="page-title"><h2>2. Soygeçmiş, Alışkanlıklar ve Koruyucu Hekimlik</h2><small>İTF.HB.FR.168 • Sayfa 2/4</small></div>'+
  block("Soygeçmiş",familySection())+
  block("Koruyucu Hekimlik",
   '<div class="preventive-subsection"><h4>İmmünizasyon (Aşılar)</h4>'+
    datedRows(DATA.vaccines,"asi",[1,0,2,3,4])+
    '<div class="other-vaccine">'+area("otherVaccines","Diğer Aşılar / Ek Not","",2)+'</div>'+
   '</div>'+
   '<div class="preventive-subsection"><h4>Taramalar</h4>'+
    '<div class="screening-primary">'+
    screeningWide("Endoskopi","endo_date","endo_result")+
    screeningWide("Kolonoskopi","tarama_3_date","tarama_3_result")+
    '</div>'+
    '<div id="colonoscopyAlternatives" class="colonoscopy-alternatives" hidden>'+
    '<h5>Kolonoskopi yapılmadığında alternatif taramalar</h5>'+
    '<div class="screening-alt-grid">'+
     screeningField("Gaitada Gizli Kan","tarama_1_date","tarama_1_result")+
     screeningField("Rektosigmoidoskopi","tarama_2_date","tarama_2_result")+
    '</div></div>'+
    '<div class="screening-standard-grid">'+
     screeningField("Toraks BT","toraksbt_date","toraksbt_result")+
     screeningField("Abdominal US (AAA Taraması)","tarama_7_date","tarama_7_result")+
    '</div>'+
    '<div class="screening-sex-grid">'+
     sexScreening("Kadın",
      screeningField("Pelvik Tarama (Pap-smear)","tarama_6_date","tarama_6_result")+
      screeningField("Mamografi","tarama_0_date","tarama_0_result"))+
     sexScreening("Erkek",screeningField("Prostat Taraması","tarama_4_date","tarama_4_result"))+
    '</div>'+
    '<div class="other-screenings">'+area("otherScreenings","Diğer Taramalar (tür, tarih ve sonuç)","",2)+'</div>'+
   '</div>')+
  block("Osteoporoz Sorgusu",
   '<p class="field-help">Soygeçmiş ve alışkanlıklar ile bağlantılıdır; osteoporoz sorgusu yanıtları ayrıca düzenlenebilir.</p>'+
   '<div class="risk-list osteo-risk-list">'+
    riskQuestion("osteoParent","Anne / babada kalça kırığı")+
    riskQuestion("osteoDental","Diş muayenesi yapıldı")+
    riskQuestion("osteoSmoke","Sigara kullanımı")+
    riskQuestion("osteoAlcohol","Alkol kullanımı")+
    riskQuestion("osteoFall","Düşme öyküsü")+
    riskQuestion("osteoFracture","Kırık öyküsü")+
    '</div>'+
    '<div class="sex-only female-menopause" data-sex-only="Kadın" hidden>'+
     '<label class="risk-choice"><input id="menopozSwitch" type="checkbox" data-field> Menopoz bilgisini ekle</label>'+
     '<div id="menopozDetail" hidden>'+f("menopozAge","Menopoz Yaşı","number","","Yaş")+'</div>'+
    '</div>'+
    '<div class="preventive-subsection"><h4>DXA Ölçümleri</h4>'+
     dxaSection()+
    '</div>');
 const symptomGroups=systemSymptomGroups();
 byId("page2").innerHTML=printInstitutionHeader(3)+
  '<div class="page-title"><h2>3. Sistem Sorgulaması, Uyku, Biliş ve Duygudurum</h2><small>İTF.HB.FR.168 • Sayfa 3/4</small></div>'+
  block("Sistem Sorgulaması",systemReviewRows(symptomGroups))+
  block("Miksiyon ve Defekasyon Sorgusu",eliminationSection(symptomGroups))+
  block("Uyku Sorgusu",sleepSection())+
  block("Unutkanlık ve Bilişsel Değerlendirme",
   '<div class="fields">'+
    radio("unutkanlik","Unutkanlık",["Var","Yok"])+
    radio("etki","Günlük hayatını etkiliyor mu?",["Evet","Hayır"])+
    radio("ilerleme","Son 6 ayda ilerleme var mı?",["Evet","Hayır"])+
    area("neunutuyor","Unutkanlık varsa neleri unutuyor, ne zamandır?","span3",2)+
   '</div>'+twoColumns(DATA.cognition,"kog")+
   '<div class="group" style="margin-top:12px"><h4>Ek Bilişsel / Davranışsal Bulgular</h4>'+
    DATA.behavior.map((name,i)=>name==="Uyku Sorunu"?"":check(name,"dav_"+i)).join("")+'</div>')+
  block("Duygudurum Değerlendirmesi",
   '<div class="bullets two">'+DATA.mood.slice(4)
    .map((name,i)=>check(name,"duygu_"+(i+4))).join("")+'</div>');
 byId("page3").innerHTML=printInstitutionHeader(4)+
  '<div class="page-title"><h2>4. Fizik Muayene ve Ön Tanılar</h2><small>İTF.HB.FR.168 • Sayfa 4/4</small></div>'+
  block("Fizik Muayene",grouped(DATA.exam,"fm"))+
  block("Nörolojik Muayene",
   grouped(DATA.neuro.slice(0,2),"nr")+
   '<div class="fields two">'+area("kraniyal","Kraniyal Sinirler","",2)+area("dtr","Derin Tendon Refleksleri","",2)+'</div>'+
   grouped(DATA.neuro.slice(2),"nrd"))+
  block("Ön Tanılar",preliminarySection())+
  block("Değerlendiren Hekim",f("hekim","Değerlendiren Hekim"));
}

function localToday(){
 const d=new Date();return [String(d.getFullYear()).padStart(4,"0"),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
function updateDerivedFields(){
 const birth=byId("dogumtarihi")?.value||"";
 const visit=byId("basvuru")?.value||localToday();
 let age="";
 if(/^\d{4}-\d{2}-\d{2}$/.test(birth)&&/^\d{4}-\d{2}-\d{2}$/.test(visit)){
  const [by,bm,bd]=birth.split("-").map(Number);
  const [vy,vm,vd]=visit.split("-").map(Number);
  const bdObj=new Date(by,bm-1,bd);
  const vdObj=new Date(vy,vm-1,vd);
  if(bdObj.getFullYear()===by&&bdObj.getMonth()===bm-1&&bdObj.getDate()===bd&&vdObj>=bdObj){
   age=String(vy-by-((vm<bm||(vm===bm&&vd<bd))?1:0));
  }
 }
 byId("yas").value=age;
 const height=Number(String(byId("boy")?.value||"").replace(",","."));
 const weight=Number(String(byId("kilo")?.value||"").replace(",","."));
 byId("bki").value=Number.isFinite(height)&&Number.isFinite(weight)&&height>0&&weight>0?
  (weight/Math.pow(height/100,2)).toFixed(2).replace(".",","):"";
 const legacy=byId("dogumyili"),hint=byId("legacyBirthHint");
 if(birth&&legacy.value)legacy.value="";
 hint.hidden=!!birth||!legacy.value.trim();
 if(!hint.hidden)hint.textContent="Önceki taslaktan doğum yılı: "+legacy.value+" (gün ve ay eksik)";
}

function sexValue(){return document.querySelector('input[name="cinsiyet"]:checked')?.value||"";}
function updateSexSpecific(){
 const gender=sexValue();
 document.querySelectorAll("[data-sex-only]").forEach(el=>el.hidden=el.dataset.sexOnly!==gender);
 document.querySelectorAll("[data-sex-screen]").forEach(card=>{
  const inactive=gender!==card.dataset.sexScreen;
  card.dataset.inactive=String(inactive);
  card.querySelectorAll("[data-field]").forEach(input=>input.disabled=!!gender&&inactive);
 });
 const panel=byId("menopozDetail");
 if(panel)panel.hidden=gender!=="Kadın"||!byId("menopozSwitch")?.checked;
}
function selectedRadio(name){return document.querySelector('input[name="'+name+'"]:checked')?.value||"";}
function syncOsteoporosisRisk(){
 const sources={
  osteoParent:!!(byId("fam_m_9")?.checked||byId("fam_f_9")?.checked),
  osteoSmoke:selectedRadio("sigaraDurum")==="Aktif kullanıyor",
  osteoAlcohol:selectedRadio("alkolDurum")==="Var"
 };
 for(const [id,value] of Object.entries(sources)){
  if(!riskOverrides[id]&&byId(id))byId(id).checked=value;
 }
}
// Manual rows own their dates and wording. Their checkmarks are derived, never saved as extra records.
function catalogKey(value){
 return value.toLocaleLowerCase("tr-TR").replace(/ı/g,"i").normalize("NFD")
  .replace(/\p{M}/gu,"").replace(/[().\s/–-]+/g,"");
}
const catalogAliases={
 "HT":["HTN","Arteriyel hipertansiyon","Esansiyel hipertansiyon","Hipertansiyon (HT)","Yüksek tansiyon"],
 "AF":["Atriyal fibrilasyon","Atrial fibrilasyon"],
 "MI":["Miyokard enfarktüsü","Kalp krizi"],
 "T2DM":["Tip 2 DM","DM tip 2","Tip 2 diyabet","Tip 2 diabetes mellitus"],
 "T1DM":["Tip 1 DM","DM tip 1","Tip 1 diyabet","Tip 1 diabetes mellitus"],
 "Apendektomi":["Appendektomi","Apandisit ameliyatı"],
 "Kolesistektomi":["Safra kesesi ameliyatı","Laparoskopik kolesistektomi"],
 "Prostatektomi / TUR-P":["TURP","Prostatektomi"],
 "Meme cerrahisi":["Mastektomi","Lumpektomi"],
 "Katarakt ameliyatı":["Katarakt operasyonu","Katarakt"],
 "Diz protezi":["Total diz protezi"],"Kalça protezi":["Total kalça protezi"]
};
function catalogTerms(label){
 const [,name,detail]=label.match(/^(.+?)(?: \((.+)\))?$/);
 return [label,name,detail,...(catalogAliases[name]||[])].filter(Boolean).map(catalogKey);
}
function syncManualChecks(){
 for(const [type,catalogId] of [["diagnosis","historyCatalog"],["surgery","surgeryCatalog"]]){
  const meta=ENTRY_META[type],list=byId(meta.container),catalog=byId(catalogId);
  if(!list||!catalog)continue;
  const keys=new Set();
  for(const row of list.querySelectorAll(".dynamic-entry")){
   const value=byId(meta.prefix+"_"+row.dataset.entryId+"_name")?.value||"";
   if(row.dataset.surgerySource){
    const original=byId(row.dataset.surgerySource);
    if(original&&catalogTerms(original.closest("label").querySelector(".disease-name").textContent).includes(catalogKey(value)))continue;
    if(original)original.checked=false;
    delete row.dataset.surgerySource;
   }
   if(value.trim())keys.add(catalogKey(value));
  }
  for(const box of catalog.querySelectorAll('input[type="checkbox"]')){
   if(box.checked&&!box.dataset.manualMatch)continue;
   const label=box.closest("label");
   const match=keys.size&&catalogTerms(label.querySelector(".disease-name").textContent).some(k=>keys.has(k));
   if(match){
    box.dataset.manualMatch="1";
    box.checked=box.disabled=true;
    label.title="Manuel kayıtta mevcut. Değiştirmek veya silmek için yukarıdaki satırı kullanın.";
   }else if(box.dataset.manualMatch){
    delete box.dataset.manualMatch;
    box.checked=box.disabled=false;
    label.removeAttribute("title");
   }
  }
 }
}
function checkedDiseases(){
 const catalog=byId("historyCatalog");if(!catalog)return [];
 return Array.from(catalog.querySelectorAll(".disease-option input:checked:not([data-manual-match])")).map(el=>({
  id:el.id,
  name:el.closest(".disease-option")?.querySelector(".disease-name")?.textContent.trim()||"Hastalık"
 }));
}
function selectedHistory(){
 return checkedDiseases().map(item=>{
  const date=byId("dxdate_"+item.id)?.value.trim()||"";
  return item.name+(date?" ("+date+")":"");
 });
}
function renderSelectedDiagnoses(){
 const list=byId("selectedDiagnosisList");if(!list)return;
 // Reuse entered dates whenever the list is rebuilt after an unrelated field changes.
 const dates=Object.fromEntries(Array.from(list.querySelectorAll("[data-disease-date]"))
  .map(input=>[input.id,input.value]));
 const selections=checkedDiseases();
 list.innerHTML=selections.map((item,i)=>{
  const id="dxdate_"+item.id;
  return '<div class="dynamic-entry catalog-diagnosis-row"><div class="entry-body">'+
   '<strong class="entry-title" aria-label="Kayıt numarası">'+(i+1)+'.</strong>'+
   '<div class="entry-fields">'+
   '<div class="field entry-field-name"><label for="catalog_name_'+item.id+'">Hastalık / Tanı</label>'+
   '<input type="text" id="catalog_name_'+item.id+'" value="'+esc(item.name)+'" readonly'+
   ' aria-label="'+esc(item.name)+' (hastalık listesinden seçildi)"></div>'+
   '<div class="field entry-field-date"><label for="'+id+'">Tanı Tarihi</label>'+
   '<input type="text" data-field data-disease-date id="'+id+'" value="'+esc(dates[id]||"")+'"'+
   ' placeholder="Yıl / tarih / Hatırlamıyor" autocomplete="off"'+
   ' aria-label="'+esc(item.name)+' tanı tarihi veya açıklaması"></div></div>'+
   '<button type="button" class="entry-remove" data-unselect-disease="'+esc(item.id)+'"'+
   ' aria-label="'+esc(item.name)+' seçimini sil" title="Seçimi sil">Sil</button></div></div>';
 }).join("");
 list.hidden=!selections.length;
}
function syncHistoryPicker(){
 const catalog=byId("historyCatalog");
 const toggle=document.querySelector("[data-toggle-disease-list]");
 if(!catalog||!toggle)return;
 toggle.setAttribute("aria-expanded",String(catalog.open));
 toggle.classList.toggle("is-open",catalog.open);
}

function syncSurgeryPicker(){
 const catalog=byId("surgeryCatalog");
 const toggle=document.querySelector("[data-toggle-surgery-list]");
 if(!catalog||!toggle)return;
 toggle.setAttribute("aria-expanded",String(catalog.open));
 toggle.classList.toggle("is-open",catalog.open);
}
function syncSurgeryDateInputs(){
 // A free-text date replaces the former "Hatırlamıyor" checkbox.
 // Preserve the call for saved drafts using the existing initialization flow.
}
function addSurgeryFromPicker(input){
 if(!input)return;
 const source=input.id;
 const list=byId("surgeryList");
 const rows=Array.from(list.querySelectorAll(".dynamic-entry"));
 const existing=rows.find(row=>row.dataset.surgerySource===source);
 if(input.checked){
  if(existing)return;
  const name=input.closest(".disease-option")?.querySelector(".disease-name")?.textContent.trim()||"Ameliyat";
  // Fill the initial blank line instead of leaving an empty numbered row above selected surgery.
  let row=rows.find(item=>{
   if(item.dataset.surgerySource)return false;
   const id=item.dataset.entryId;
   return !byId("surg_"+id+"_name")?.value.trim()&&
    !byId("surg_"+id+"_date")?.value.trim();
  });
  if(!row){makeEntry("surgery",null,source);row=list.querySelector('[data-entry-id="'+entrySequence+'"]');}
  else row.dataset.surgerySource=source;
  if(row)byId("surg_"+row.dataset.entryId+"_name").value=name;
 }else if(existing){
  existing.remove();
  if(!entryIds("surgery").length)makeEntry("surgery");
 }
 syncSurgeryDateInputs();refreshEntryCounts();
}

function dynamicList(type){
 const meta=ENTRY_META[type],list=byId(meta.container);if(!list)return [];
 return Array.from(list.querySelectorAll(".dynamic-entry")).map(row=>{
  const id=row.dataset.entryId;
  const name=byId(meta.prefix+"_"+id+"_name")?.value.trim()||"";
  if(!name)return "";
  if(type==="diagnosis"){
   const date=byId(meta.prefix+"_"+id+"_date")?.value.trim()||"";
   return name+(date?" ("+date+")":"");
  }
  if(type==="surgery"){
   const date=byId("surg_"+id+"_date")?.value.trim()||"";
   return name+" ("+(date||"Tarih belirtilmedi")+")";
  }
  if(type==="preliminary")return name;
  const dose=byId(meta.prefix+"_"+id+"_dose")?.value.trim()||"";
  return name+(dose?" "+dose:"");
 }).filter(Boolean);
}
function diagnosisNames(){return [...selectedHistory(),...dynamicList("diagnosis")];}
function updateCompactPrintLists(){
 for(const [id,label,values,countLabel] of [
  ["diagnosisPrintList","Hastalıklar",diagnosisNames(),"Hastalık sayısı"],
  ["medicationPrintList","İlaçlar",dynamicList("medication"),"İlaç sayısı"],
  ["surgeryPrintList","Ameliyatlar",dynamicList("surgery"),"Ameliyat sayısı"]]){
  const el=byId(id);
  if(el)el.textContent=values.length?
   label+": "+values.join(", ")+". "+countLabel+": "+values.length:
   (id==="diagnosisPrintList"?"Hastalık: Yok":id==="medicationPrintList"?"İlaç: Yok":"Ameliyat: Yok")+
   ". "+countLabel+": 0";
 }
}
function migrateOldValues(values){
 const out={...values};
 if(out.oz_8_1===true&&!out.alerji)out.alerji="Var";
 if(out.oz_8_1_note&&!out.alerjiNot)out.alerjiNot=out.oz_8_1_note;
 if(out.oz_8_2===true&&!out.disDurumu)out.disDurumu="Diğer";
 if(out.oz_8_2_note&&!out.disNot)out.disNot=out.oz_8_2_note;
 for(const key of Object.keys(out)){
  const match=key.match(/^med_(\d+)_frequency$/);if(!match||!String(out[key]||"").trim())continue;
  const doseKey="med_"+match[1]+"_dose";
  out[doseKey]=[out[doseKey],out[key]].filter(x=>String(x||"").trim()).join(" · ");
 }
 return out;
}
function migrateLegacyDraft(values){
 const out=migrateOldValues(values||{});
 const extraNotes=[],oldToManual=[];
 for(let i=0;i<LEGACY_HISTORY.length;i++){
  for(let j=0;j<LEGACY_HISTORY[i][1].length;j++){
   const key="oz_"+i+"_"+j;
   if(["oz_1_2","oz_8_1","oz_8_2"].includes(key))continue;
   const selected=values?.[key]===true,note=String(values?.[key+"_note"]||"").trim();
   if(!selected&&!note)continue;
   if(key==="oz_5_2"&&selected){out.osteoFracture=true;if(note)out.osteoFracture_note=note;continue;}
   const mapped=LEGACY_TO_NEW[key];
   if(selected&&mapped&&!note){out[mapped]=true;continue;}
   const name=mapped?(()=>{
    const [,category,index]=mapped.split("_").map((part,i)=>i?Number(part):part);
    return DATA.history[category]?.[1]?.[index]||LEGACY_HISTORY[i][1][j];
   })():LEGACY_HISTORY[i][1][j];
   if(selected)oldToManual.push({name,date:note});
   else extraNotes.push(name+": "+note);
  }
 }
 for(const item of oldToManual){
  makeEntry("diagnosis");
  const id=entrySequence;out["diag_"+id+"_name"]=item.name;
  if(item.date)out["diag_"+id+"_date"]=item.date;
 }
 for(const type of ["medication"]){
  for(const id of Array.from(byId("medicationList").querySelectorAll(".dynamic-entry")).map(row=>row.dataset.entryId)){
   const note=String(out["med_"+id+"_note"]||"").trim();
   if(note)extraNotes.push("İlaç "+(out["med_"+id+"_name"]||id)+": "+note);
  }
 }
 const diagNotes=extraNotes.filter(t=>!t.startsWith("İlaç "));
 const medNotes=extraNotes.filter(t=>t.startsWith("İlaç "));
 if(diagNotes.length)out.diagnosisGeneralNote=[out.diagnosisGeneralNote,...diagNotes].filter(Boolean).join("\n");
 if(medNotes.length)out.medicationGeneralNote=[out.medicationGeneralNote,...medNotes].filter(Boolean).join("\n");
 return out;
}

function migrateBeforeV5(values){
 const out={...values};
 if(out.dx_8_0===true){out.dx_8_1=true;out.dx_8_0=false;}
 const text=String(out.ameliyat||"").trim();
 if(text)out.surgeryGeneralNote=[out.surgeryGeneralNote,text].filter(Boolean).join("\n");
 if(out.oz_1_2===true){
  const src="surgeryPick_1";
  makeEntry("surgery",null,src);
  out[src]=true;out["surg_"+entrySequence+"_name"]=SURGERY_OPTIONS[1];
  if(out.oz_1_2_note)out["surg_"+entrySequence+"_date"]=String(out.oz_1_2_note);
 }
 return out;
}
function refreshEntryCounts(){
 syncManualChecks();
 renderSelectedDiagnoses();
 for(const type of ["diagnosis","medication","surgery","preliminary"])updateEntryNumbers(type);
 updateCompactPrintLists();syncHistoryPicker();syncSurgeryPicker();
}
function initializeFirstPageDefaults(){
 if(!byId("basvuru").value)byId("basvuru").value=localToday();
 for(const type of ["diagnosis","medication","surgery","preliminary"])if(!entryIds(type).length)makeEntry(type);
 updateDerivedFields();refreshEntryCounts();
}

function fieldsOnPage(i){return Array.from(byId("page"+i).querySelectorAll("[data-field]"));}
function readData(){
 const result={};
 document.querySelectorAll("[data-field]").forEach(el=>{
  const key=el.id||((el.type==="radio")?el.name+"::"+el.value:"");
  if(el.dataset.manualMatch)return;
  if(key)result[key]=el.type==="checkbox"||el.type==="radio"?el.checked:el.value;
 });
 return result;
}
function migrateLegacyPreliminary(values){
 const next={...(values||{})};
 for(let i=0;i<10;i++){
  const oldId="ontani_"+i,previous=String(next[oldId]||"").trim();
  if(previous){
   makeEntry("preliminary");
   next["prelim_"+entrySequence+"_name"]=previous;
  }
  delete next[oldId];
 }
 return next;
}
function convertLegacySurgeryDates(values){
 const output={...(values||{})};
 for(const [key,checked] of Object.entries(output)){
  if(!/^surg_\d+_unknown$/.test(key))continue;
  if(checked===true){
   const dateKey=key.replace(/_unknown$/,"_date");
   output[dateKey]="Hatırlamıyor";
  }
  delete output[key];
 }
 return output;
}
function hydrate(values){
 // Convert legacy surgical dates and infer Var for old vaccination/screening records.
 values=migrateOldImpotence(migratePreventiveChoices(convertLegacySurgeryDates(values)));
 // Preserve hearing-aid selections saved by the earlier radio-button layout.
 const earlierHearing=["Yok","Var","Var ama kullanmıyor"].find(option=>values?.["isitmeCihazi::"+option]===true);
 if(earlierHearing&&!values?.isitmeCihazi&&byId("isitmeCihazi"))byId("isitmeCihazi").value=earlierHearing;
 for(const [key,value] of Object.entries(values||{})){
  const el=key.includes("::")?document.querySelector('input[name="'+CSS.escape(key.split("::")[0])+'"][value="'+CSS.escape(key.split("::")[1])+'"]'):byId(key);
  if(!el||!el.hasAttribute("data-field"))continue;
  if(el.type==="checkbox"||el.type==="radio")el.checked=value===true;
  else el.value=String(value??"");
 }
 // Dynamic diagnosis-date inputs are created after their checkboxes are hydrated.
 renderSelectedDiagnoses();
 for(const [key,value] of Object.entries(values||{})){
  if(!/^dxdate_dx_\d+_\d+$/.test(key))continue;
  const date=byId(key);if(date)date.value=String(value??"");
 }
}
function signature(i){return JSON.stringify(fieldsOnPage(i).map(el=>[el.id||el.name+"::"+el.value,el.type==="checkbox"||el.type==="radio"?el.checked:el.value]));}
function pageHasData(i){return fieldsOnPage(i).some(el=>{
 if(el.id==="basvuru"||el.readOnly)return false;
 return el.type==="checkbox"||el.type==="radio"?el.checked:String(el.value||"").trim()!=="";
});}
function refreshTabs(){
 for(let i=0;i<4;i++){
  const t=byId("tab"+i),has=pageHasData(i),done=has&&confirmed[i]===signature(i);
  t.setAttribute("aria-selected",String(i===step));
  t.dataset.progress=done?"full":has?"partial":"empty";
  t.querySelector(".tab-state").textContent=done?"✓ Kaydedildi":has?"◐ Devam ediyor":"— Boş";
  const mobile=document.querySelector('[data-mobile-tab="'+i+'"]');
  if(mobile){
   mobile.dataset.progress=t.dataset.progress;
   mobile.setAttribute("aria-current",i===step?"step":"false");
  }
 }
 byId("prev").disabled=step===0;byId("next").disabled=step===3;
 const historyCount=byId("historyCount");
 if(historyCount){
  const selected=byId("historyCatalog").querySelectorAll("input:checked").length;
  historyCount.textContent=selected?"("+selected+" kayıtlı bulgu)":"";
 }
 byId("printSummaryBottom").textContent="Sekme Özeti Yazdır";
 byId("resetPageBottom").textContent="Sekmeyi Sıfırla";
 byId("markComplete").textContent="Sekmeyi Kaydet ve Geç";
}
function go(i){
 step=Math.max(0,Math.min(3,i));
 for(let j=0;j<4;j++){byId("page"+j).hidden=j!==step;byId("page"+j).setAttribute("aria-hidden",String(j!==step));}
 refreshTabs();byId("content").scrollIntoView({behavior:"auto",block:"start"});
}
let pendingResetAction=null;
function toast(message,bad=false){
 const el=byId("toast");if(!el)return;
 clearTimeout(toastTimer);
 el.textContent=message;
 el.dataset.kind=bad?"error":"success";
 el.hidden=false;
 toastTimer=setTimeout(()=>{el.hidden=true;},4200);
}
function saveFeedback(message,kind="success"){
 const el=byId("saveStatus");if(!el)return;
 el.textContent=message;el.dataset.kind=kind;
}
function save(manual=false){
 let saved=false;
 try{
  sessionStorage.setItem(STORE,JSON.stringify({version:8,values:readData(),entries:{
   diagnosis:entryIds("diagnosis"),medication:entryIds("medication"),surgery:entryIds("surgery"),
   preliminary:entryIds("preliminary"),dxa:dxaIds()
  },surgerySources:surgeryLinks(),riskOverrides,confirmed,active:step,savedAt:new Date().toISOString()}));
  saved=true;
 }catch(error){
  saveFeedback("⚠ Kaydedilemedi — tarayıcı depolaması kullanılamıyor.","error");
  toast("⚠ Taslak kaydedilemedi. Verileri kaybetmemek için yazdırın.",true);
 }
 if(saved&&manual){
  const when=new Date().toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"});
  saveFeedback("✓ Taslak kaydedildi · "+when,"success");
  toast("✓ Taslak başarıyla kaydedildi");
 }
 refreshTabs();
 return saved;
}
function requestReset(title,description,action){
 const dialog=byId("resetConfirmDialog");
 if(!dialog||typeof dialog.showModal!=="function"){
  if(window.confirm(title+": "+description+"\nSıfırlamayı onaylıyor musunuz?"))action();
  return;
 }
 if(dialog.open)dialog.close();
 byId("resetDialogTitle").textContent=title;
 byId("resetDialogDescription").textContent=description;
 pendingResetAction=action;
 dialog.showModal();
}
function setupResetDialog(){
 const dialog=byId("resetConfirmDialog");
 if(!dialog)return;
 const cancel=()=>{pendingResetAction=null;if(dialog.open)dialog.close();};
 byId("resetCancelFirst").addEventListener("click",cancel);
 byId("resetContinue").addEventListener("click",()=>{
  const action=pendingResetAction;
  pendingResetAction=null;
  if(dialog.open)dialog.close();
  if(typeof action==="function")action();
 });
 dialog.addEventListener("cancel",()=>{pendingResetAction=null;});
 dialog.addEventListener("close",()=>{pendingResetAction=null;});
 dialog.addEventListener("click",event=>{if(event.target===dialog)cancel();});
}
function resetSection(section){
 if(!section||!section.classList.contains("block"))return;
 const title=section.querySelector(".block-heading h3")?.textContent.trim()||"Bu bölüm";
 // Section reset is a quick local action: unlike tab/form reset it needs no confirmation.
 section.querySelectorAll("[data-field]").forEach(el=>{
  if(el.type==="checkbox"||el.type==="radio")el.checked=false;
  else if(el.tagName==="SELECT")el.selectedIndex=0;
  else el.value="";
 });
 if(section.querySelector("#diagnosisList")){removeEntries("diagnosis");makeEntry("diagnosis");}
 if(section.querySelector("#medicationList")){removeEntries("medication");makeEntry("medication");}
 if(section.querySelector("#surgeryList")){removeEntries("surgery");makeEntry("surgery");syncSurgeryDateInputs();}
 if(section.querySelector("#preliminaryList")){removeEntries("preliminary");makeEntry("preliminary");}
 if(section.querySelector("#osteoParent")){riskOverrides={};resetDxaEntries();}
 if(section.querySelector("#basvuru"))initializeFirstPageDefaults();
 syncPreventiveFields();
 updateDerivedFields();updateSexSpecific();syncOsteoporosisRisk();refreshEntryCounts();
 delete confirmed[step];
 save();
 saveFeedback("↺ “"+title+"” bölümü sıfırlandı.","reset");
 toast("↺ "+title+" bölümü sıfırlandı");
}
function resetPage(){
 const current=step;
 requestReset("Sekmeyi Sıfırla",(current+1)+". sekmedeki bütün yanıtlar silinecek. Diğer sekmeler korunacaktır.",()=>{
  fieldsOnPage(current).forEach(el=>{
   if(el.type==="checkbox"||el.type==="radio")el.checked=false;
   else if(el.tagName==="SELECT")el.selectedIndex=0;
   else el.value="";
  });
  if(current===0){
   for(const type of ["diagnosis","medication","surgery"])removeEntries(type);
   initializeFirstPageDefaults();
  }
  if(current===1){riskOverrides={};resetDxaEntries();}
  if(current===3){removeEntries("preliminary");makeEntry("preliminary");}
  syncPreventiveFields();
  updateDerivedFields();updateSexSpecific();syncOsteoporosisRisk();refreshEntryCounts();
  delete confirmed[current];
  save();
  saveFeedback("↺ "+(current+1)+". sekme sıfırlandı.","reset");
  toast("✓ "+(current+1)+". sekme sıfırlandı");
 });
}
function resetAll(){
 requestReset("Bütün Formu Sıfırla","Dört sekmenin tamamındaki bilgiler ve geçici taslak silinecek.",()=>{
  document.querySelectorAll("[data-field]").forEach(el=>{
   if(el.type==="checkbox"||el.type==="radio")el.checked=false;
   else if(el.tagName==="SELECT")el.selectedIndex=0;
   else el.value="";
  });
  for(const type of ["diagnosis","medication","surgery","preliminary"])removeEntries(type);
  confirmed={};riskOverrides={};resetDxaEntries();
  initializeFirstPageDefaults();syncPreventiveFields();updateSexSpecific();syncOsteoporosisRisk();refreshEntryCounts();
  try{sessionStorage.removeItem(STORE);}catch(error){}
  go(0);
  saveFeedback("↺ Bütün form sıfırlandı.","reset");
  toast("✓ Bütün form sıfırlandı");
 });
}

function formatSummaryValue(raw,type){
 const s=String(raw??"").trim();
 if(/^\d{4}-\d{2}-\d{2}$/.test(s)){const [y,m,d]=s.split("-");return d+"."+m+"."+y;}
 return s;
}
function summarizedBlockItems(block){
 if(block.querySelector(".family-columns")){
  const inputs=Array.from(block.querySelectorAll(".family-choice input:checked"));
  const parent=(key,label)=>inputs.filter(input=>input.id.startsWith("fam_"+key+"_")).map(input=>
    FAMILY_CONDITIONS[Number(input.id.split("_").at(-1))]||"Soygeçmiş");
  const lines=[];
  for(const [key,label] of [["m","Anne"],["f","Baba"]]){
   const selected=parent(key,label);
   if(selected.length)lines.push(label+": "+selected.join(", "));
  }
  const note=byId("familyExtra")?.value.trim()||"";
  if(note)lines.push("Soygeçmiş Ek Açıklama: "+note);
  return lines;
 }
 if(block.querySelector("#dxaList")){
  const results=[];
  block.querySelectorAll(".risk-row").forEach(row=>{
   const input=row.querySelector('input[type="checkbox"]');
   const title=row.querySelector(".risk-choice")?.textContent.trim()||"Bulgu";
   const note=row.querySelector(".field input")?.value.trim()||"";
   if(input?.checked||note)results.push(title+(input?.checked?": Var":": Not girildi")+(note?" ("+note+")":""));
  });
  const menopause=byId("menopozAge")?.value.trim()||"";
  if(byId("menopozSwitch")?.checked&&menopause)results.push("Menopoz yaşı: "+menopause);
  const dxa=byId("tarama_5_status_yes")?.checked?
    "DXA: Var"+(dxaSummaries().length?" — "+dxaSummaries().join(" | "):""):
    byId("tarama_5_status_no")?.checked?"DXA: Yok":"";
  if(dxa)results.push(dxa);
  return results.length?["Osteoporoz sorgusu: "+results.join("; ")]:[];
 }
 if(block.querySelector("#preliminaryList")){
  const values=dynamicList("preliminary");
  return values.length?["Ön Tanılar: "+values.join(", ")]:[];
 }
 if(block.querySelector("#surgeryList")){
  const values=dynamicList("surgery"),note=byId("surgeryGeneralNote")?.value.trim()||"";
  return ["Geçirdiği Ameliyatlar: "+(values.join(", ")||"Kayıt yok"),"Ameliyat sayısı: "+values.length,
   ...(note?["Ameliyatlarla ilgili ek açıklama: "+note]:[])];
 }
 if(block.querySelector("#diagnosisList")){
  const values=diagnosisNames(),note=byId("diagnosisGeneralNote")?.value.trim()||"";
  return [values.length?"Tanılar ve Hastalıklar: "+values.join(", "):"Hastalık: Yok",
   "Hastalık sayısı: "+values.length,...(note?["Genel açıklama: "+note]:[])];
 }
 if(block.querySelector("#medicationList")){
  const values=dynamicList("medication"),note=byId("medicationGeneralNote")?.value.trim()||"";
  return [values.length?"Kullandığı İlaçlar: "+values.join(", "):"İlaç: Yok",
   "İlaç sayısı: "+values.length,...(note?["Ek not: "+note]:[])];
 }
 const items=[];
 block.querySelectorAll(".checknote,.preventive-item,.risk-row,.risk-choice,.field").forEach(item=>{
  if(item.closest("[data-sex-only][hidden], #menopozDetail[hidden], [data-sex-screen][data-inactive='true'], #colonoscopyAlternatives[hidden]"))return;
  if(item.classList.contains("field")&&item.closest(".dynamic-entry,.risk-row,.preventive-item"))return;
  if(item.classList.contains("preventive-item")){
   if(!item.hasAttribute("data-preventive-item"))return;
   const title=item.querySelector(".preventive-title")?.textContent.trim()||"Tarama";
   const selection=item.querySelector('input[data-preventive-choice]:checked');
   if(!selection)return;
   const line=preventiveCardSummary(item);
   if(line)items.push(line);
  }else if(item.classList.contains("risk-row")){
   const checkbox=item.querySelector('input[type="checkbox"]');
   const title=item.querySelector(".risk-choice")?.textContent.trim()||"Osteoporoz";
   const note=item.querySelector('.field input')?.value.trim()||"";
   if(checkbox?.checked||note)items.push(title+": "+(checkbox?.checked?"Var":"Not girildi")+(note?" ("+note+")":""));
  }else if(item.classList.contains("risk-choice")){
   if(item.closest(".risk-row"))return;
   const checkbox=item.querySelector('input[type="checkbox"]');
   if(checkbox?.checked)items.push(item.textContent.trim());
  }else if(item.classList.contains("checknote")){
   const checkbox=item.querySelector('input[type="checkbox"]');
   const value=item.querySelector(".note-input")?.value.trim()||"";
   if(!checkbox?.checked&&!value)return;
   let label=item.querySelector(".check-head span")?.textContent.trim()||"Bulgu";
   if(item.closest(".symptom-breast-group"))label="Memede "+label;
   const group=item.closest(".group")?.querySelector("h4")?.textContent.trim();
   if(group)label=group+" — "+label;
   items.push(label+(checkbox?.checked?"": " (yalnızca not)")+(value?": "+value:""));
  }else if(item.classList.contains("field")){
   const label=(item.querySelector(":scope > label, :scope > .field-label")?.textContent||"").trim();
   const radios=Array.from(item.querySelectorAll('input[type="radio"]'));
   if(radios.length){
    const checked=radios.find(input=>input.checked);
    if(checked)items.push(label+": "+checked.value);
   }else{
    const values=Array.from(item.querySelectorAll('[data-field]:not([type="hidden"])'))
     .map(input=>formatSummaryValue(input.value,input.type)).filter(Boolean);
    if(values.length)items.push((label||"Bilgi")+": "+values.join(" · "));
    if(item.querySelector("#dogumyili")?.value.trim()&&!byId("dogumtarihi")?.value)
     items.push("Önceki taslaktan doğum yılı (gün ve ay bilinmiyor): "+byId("dogumyili").value.trim());
   }
  }
 });
 if(block.querySelector("#dxaList")){
  if(byId("tarama_5_status_yes")?.checked)items.push("DXA: Var",...dxaSummaries().filter(x=>!x.endsWith("DXA Ölçümü")));
  else if(byId("tarama_5_status_no")?.checked)items.push("DXA: Yok");
 }
 return items;
}
function makeSummaryNode(tag,txt,cls=""){
 const node=document.createElement(tag);node.textContent=txt;
 if(cls)node.className=cls;return node;
}
function summarySections(i){
 return Array.from(byId("page"+i).querySelectorAll(".block")).map(block=>({
  title:block.querySelector("h3")?.textContent?.trim()||"Değerlendirme",
  items:summarizedBlockItems(block)
 })).filter(section=>section.items.length);
}
// Probel clipboard output only. Keep the screen summary and print formats unchanged.
// Unanswered fields must never be turned into negative clinical findings.
function compactValue(value){
 const text=String(value??"").trim();
 const lower=text.toLocaleLowerCase("tr-TR");
 if(["yok","negatif","hayır","-"].includes(lower))return "-";
 if(["var","pozitif","evet","+"].includes(lower))return "+";
 return text;
}
function compactPair(label,value,attached=false){
 const v=compactValue(value);
 return !v?"":v==="+"||v==="-"?label+(attached?"":":")+v:label+": "+v;
}
function compactRaw(id){return byId(id)?.value.trim()||"";}
function compactGroup(label,items){
 const values=items.filter(Boolean);
 return values.length?label+": "+values.join(", "):"";
}
function compactNote(label,id){
 const note=compactRaw(id);
 return note?label+": "+note:"";
}
function compactEntryLine(label,values,note){
 // The form has no explicit none/not assessed toggle for these lists.
 // An entirely empty list is omitted rather than asserted negative.
 const entries=values.filter(Boolean);
 const value=entries.length?entries.join(", "):"";
 const line=value?label+(value==="+"||value==="-"?":":": ")+value:"";
 if(!line&&["-","+"].includes(compactValue(note)))return compactPair(label,note);
 return [line,note?(line?"Ek not: "+note:label+": "+note):""].filter(Boolean).join(". ");
}
function compactManualEntries(type){
 const meta=ENTRY_META[type];
 return entryIds(type).map(id=>{
  const name=compactValue(compactRaw(meta.prefix+"_"+id+"_name"));
  const detail=compactRaw(meta.prefix+"_"+id+"_"+(type==="medication"?"dose":"date"));
  if(!name)return detail?(type==="medication"?"İlaç adı belirtilmedi, doz: ":"Ad belirtilmedi, tarih: ")+detail:"";
  return name+(detail?(type==="medication"?" "+detail:" ("+detail+")"):"");
 }).filter(Boolean);
}
function compactFirstPage(){
 const education=compactRaw("egitim");
 const educationText=education&&["İlkokul","Ortaokul","Lise","Ön Lisans","Lisans","Yüksek Lisans","Doktora"].includes(education)?education+" mezunu":education;
 const demographics=[
  [compactRaw("yas"),sexValue().toLocaleLowerCase("tr-TR")].filter(Boolean).join(", "),
  [compactPair("Doğum yeri",compactRaw("dogumyeri")),educationText,compactRaw("meslegi"),compactRaw("medeniDurum"),compactPair("Evde kimlerle yaşıyor",compactRaw("evdeKimlerle"))].filter(Boolean).join(", ")
 ].filter(Boolean).join(". ");
 const metrics=[["Boy","boy"," cm"],["Kilo","kilo"," kg"],["BKİ","bki",""]].map(([label,id,unit])=>{
  const v=compactRaw(id);return v?label+": "+v+unit:"";
 }).filter(Boolean).join(", ");
 const diagnoses=checkedDiseases().map(({id,name})=>{
  // Catalog entries with a supplied abbreviation use that abbreviation.
  const short=name.match(/^([A-Z0-9ÇĞİÖŞÜ]+) \(/)?.[1]||name;
  const date=compactRaw("dxdate_"+id);return short+(date?" ("+date+")":"");
 }).concat(compactManualEntries("diagnosis"));
 const withNote=(label,value,noteId)=>{
  const note=compactRaw(noteId);
  const entry=compactPair(label,value);
  return entry?(entry+(note?" ("+note+")":"")):note?label+": "+note:"";
 };
 const habits=[
  withNote("Alerji",compactRaw("alerji"),"alerjiNot"),
  withNote("Sigara",selectedRadio("sigaraDurum"),"sigaraMiktar"),
  withNote("Alkol",selectedRadio("alkolDurum"),"alkolMiktar"),
  withNote("Dişler",compactRaw("disDurumu"),"disNot"),
  withNote("İşitme cihazı",compactRaw("isitmeCihazi"),"isitmeNot")
 ].filter(Boolean).join(", ");
 return [
  demographics,metrics,
  compactEntryLine("Tanılar",diagnoses,compactRaw("diagnosisGeneralNote")),
  compactEntryLine("Op",compactManualEntries("surgery"),compactRaw("surgeryGeneralNote")),
  habits,compactEntryLine("İlaçlar",compactManualEntries("medication"),compactRaw("medicationGeneralNote")),
  compactNote("Şikayetleri","sikayetler"),compactNote("Hikayesi","hikaye")
 ].filter(Boolean).join("\n");
}
function compactPreventive(card){
 if(card.closest("[data-sex-screen][data-inactive='true'], #colonoscopyAlternatives[hidden]"))return "";
 const status=card.querySelector("input[data-preventive-choice]:checked");
 if(!status||status.name==="asi_4_status")return ""; // RSV excluded.
 let title=card.querySelector(".preventive-title")?.textContent.trim()||"Tarama";
 if(status.name==="asi_2_status")title="Tdap";
 const sign=compactValue(status.value);
 if(sign==="-")return title+"-";
 const [date="",result=""]=Array.from(card.querySelectorAll(":scope > .preventive-fields input[data-field]")).map(input=>input.value.trim());
 const details=[date,result?(date?result:"Sonuç/not: "+result):""].filter(Boolean).join(", ");
 const parts=details?[details]:[];
 for(const row of card.querySelectorAll(".preventive-extra-row")){
  if(!row.querySelector(".preventive-extra-enabled")?.checked)continue;
  const date=row.querySelector('input[id*="_date"]')?.value.trim()||"";
  const note=row.querySelector('input[id*="_result"]')?.value.trim()||"";
  if(date||note)parts.push(row.dataset.preventiveExtra+". "+(status.name.startsWith("asi_")?"doz":"test")+": "+[date,note].filter(Boolean).join(", "));
 }
 return title+sign+(parts.length?" ("+parts.join("; ")+")":"");
}
function compactSecondPage(){
 const family=[];
 for(const [key,parent] of [["m","Anne"],["f","Baba"]]){
  const conditions=FAMILY_CONDITIONS.filter((_,i)=>byId("fam_"+key+"_"+i)?.checked);
  if(conditions.length)family.push(parent+" "+conditions.join(", "));
 }
 if(compactRaw("familyExtra"))family.push(compactRaw("familyExtra"));
 const vaccines=[],screens=[];
 for(const card of byId("page1").querySelectorAll("[data-preventive-item]")){
  const text=compactPreventive(card);
  if(text)(card.dataset.statusName.startsWith("asi_")?vaccines:screens).push(text);
 }
 if(compactRaw("otherVaccines"))vaccines.push("Diğer: "+compactRaw("otherVaccines"));
 if(compactRaw("otherScreenings"))screens.push("Diğer: "+compactRaw("otherScreenings"));
 const risks=[];
 for(const [id,label] of [["osteoParent","Anne/babada kalça kırığı"],["osteoDental","Diş muayenesi"],["osteoFall","Düşme öyküsü"],["osteoFracture","Kırık öyküsü"]]){
  const note=compactRaw(id+"_note"),checked=byId(id)?.checked;
  if(note)risks.push(checked&&!["-","+"].includes(compactValue(note))?label+"+ ("+note+")":compactPair(label,note,true));
  else if(checked)risks.push(label+"+");
 }
 if(sexValue()==="Kadın"&&byId("menopozSwitch")?.checked&&compactRaw("menopozAge"))
  risks.push("Menopoz yaşı: "+compactRaw("menopozAge"));
 const dxa=byId("tarama_5_status_yes")?.checked?
  "DXA+"+(dxaSummaries().length?": "+dxaSummaries().join("; "):""):
  byId("tarama_5_status_no")?.checked?"DXA-":"";
 return [compactGroup("Soygeçmiş",family),compactGroup("Aşılar",vaccines),compactGroup("Taramalar",screens),
  compactGroup("Osteoporoz",risks),dxa].filter(Boolean).join("\n");
}
const COMPACT_CLINICAL_LABELS={
 ss_0_8:"VAS",ss_1_5:"İnkontinans sıklığı",
 fm_0_2:"Oryantasyon",fm_2_0:"Sağ kol TA",fm_2_1:"Sol kol TA",fm_3_2:"Siyanoz (SS)",fm_3_3:"SS",
 nr_0_0:"Üst ekstremite motor",nr_0_1:"Alt ekstremite motor",nr_1_0:"Yüzeyel duyu",nr_1_1:"Derin duyu",
 nrd_0_3:"Babinski",nrd_1_6:"Postural instabilite"
};
function compactClinicalBlock(block){
 const items=[];
 block.querySelectorAll(".checknote,.field").forEach(item=>{
  if(item.classList.contains("checknote")){
   const checkbox=item.querySelector('input[type="checkbox"]');
   const note=item.querySelector(".note-input")?.value.trim()||"";
   if(!checkbox?.checked&&!note)return;
   const id=checkbox.id;
   let label=COMPACT_CLINICAL_LABELS[id]||item.querySelector(".check-head span")?.textContent.trim()||"Bulgu";
   if(item.closest(".symptom-breast-group"))label="Memede "+label;
   const lower=note.toLocaleLowerCase("tr-TR");
   if(id==="fm_0_0"&&lower==="açık")items.push("Şuur açık");
   else if(id==="fm_0_1"&&lower==="koopere")items.push("koopere");
   else if(note)items.push(compactPair(label,note,true));
   else items.push(label+"+");
  }else{
   const label=item.querySelector(":scope > label, :scope > .field-label")?.textContent.trim()||"Bilgi";
   const radio=item.querySelector('input[type="radio"]:checked');
   if(radio)items.push(compactPair(label,radio.value,true));
   else for(const input of item.querySelectorAll('[data-field]:not([type="radio"]):not([type="checkbox"]):not([type="hidden"])')){
    const value=input.value.trim();
    if(value)items.push(label+": "+value);
   }
  }
 });
 return items;
}
function compactClinicalPage(i){
 const labels=i===2?["Sistem sorgusu","Miksiyon/defekasyon","Uyku","Biliş","Duygudurum"]:["FM","NM"];
 return Array.from(byId("page"+i).querySelectorAll(".block")).slice(0,labels.length).map((block,index)=>
  compactGroup(labels[index],compactClinicalBlock(block))).filter(Boolean).join("\n");
}
function summaryAsText(i=null){
 const renderers=[compactFirstPage,compactSecondPage,()=>compactClinicalPage(2),()=>compactClinicalPage(3)];
 return (i===null?renderers:[renderers[i]]).map(render=>render()).filter(Boolean).join("\n\n");
}
async function copySummaryText(content){
 const success=await FormOutput.copySummary(content);
 toast(success?"✓ Özet panoya kopyalandı":"Özet kopyalanamadı; tarayıcının pano iznini kontrol edin.",!success);
}
function copyOneSummary(){return copySummaryText(summaryAsText(step));}
function buildPrintSummary(i=null){
 const sheet=byId("summaryPrintSheet");sheet.replaceChildren();
 sheet.appendChild(makeSummaryNode("h1",i===null?"Bütün Form Özeti":(i+1)+". Sekme Özeti — "+LABELS[i]));
 sheet.appendChild(makeSummaryNode("p","İTF Geriatri · Online İlk Muayene Formu · "+new Date().toLocaleString("tr-TR"),"summary-subtitle"));
 const meta=document.createElement("div");meta.className="summary-meta";
 const name=byId("ad")?.value.trim(),protocol=byId("proto")?.value.trim(),date=byId("basvuru")?.value;
 if(name)meta.appendChild(makeSummaryNode("span","Hasta: "+name));
 if(protocol)meta.appendChild(makeSummaryNode("span","Protokol: "+protocol));
 if(date)meta.appendChild(makeSummaryNode("span","Başvuru: "+formatSummaryValue(date,"date")));
 if(meta.children.length)sheet.appendChild(meta);
 let total=0;
 const numbers=i===null?[0,1,2,3]:[i];
 for(const num of numbers){
  if(i===null)sheet.appendChild(makeSummaryNode("h2",(num+1)+". "+LABELS[num],"summary-tab-heading"));
  for(const entry of summarySections(num)){
   total+=entry.items.length;
   const section=document.createElement("section");
   section.appendChild(makeSummaryNode(i===null?"h3":"h2",entry.title));
   const ul=document.createElement("ul");
   for(const value of entry.items)ul.appendChild(makeSummaryNode("li",value));
   section.appendChild(ul);sheet.appendChild(section);
  }
 }
 if(!total)sheet.appendChild(makeSummaryNode("p","Formda henüz girilmiş değerlendirme bulunmuyor.","summary-empty"));
 sheet.appendChild(makeSummaryNode("p","Yalnızca işaretlenen veya bilgi girilen alanlar listelenmiştir. Listelenmeyen bulgular normal veya negatif kabul edilmemelidir.","summary-note"));
}
function printSummary(i){
 if(!save())return;
 buildPrintSummary(i);
 document.body.classList.add("printing-summary");
 try{FormOutput.print();}
 catch(error){
  document.body.classList.remove("printing-summary");
  toast("Yazdırma başlatılamadı. Tarayıcı ayarlarını kontrol edin.",true);
 }
}
function printOneSummary(){printSummary(step);}
function printWholeForm(){
 if(!save())return;
 document.body.classList.remove("printing-summary");
 try{FormOutput.print();}
 catch(error){toast("Yazdırma başlatılamadı.",true);}
}
function renderWholeSummary(){
 const body=byId("wholeSummaryBody");
 body.replaceChildren();
 const heading=makeSummaryNode("p","İTF Geriatri — Online İlk Muayene Formu","summary-overview-heading");
 body.appendChild(heading);
 const name=byId("ad")?.value.trim();
 if(name)body.appendChild(makeSummaryNode("p","Hasta: "+name));
 for(let i=0;i<4;i++){
  const section=document.createElement("section");
  section.appendChild(makeSummaryNode("h3",(i+1)+". "+LABELS[i]));
  const entries=summarySections(i);
  if(!entries.length)section.appendChild(makeSummaryNode("p","Henüz doldurulmadı.","summary-empty"));
  for(const entry of entries){
   section.appendChild(makeSummaryNode("h4",entry.title));
   const ul=document.createElement("ul");
   for(const item of entry.items)ul.appendChild(makeSummaryNode("li",item));
   section.appendChild(ul);
  }
  body.appendChild(section);
 }
}
function openWholeSummary(){
 if(!save())return;
 renderWholeSummary();
 const dialog=byId("wholeSummaryDialog");
 if(typeof dialog.showModal==="function")dialog.showModal();
 else{toast("Tarayıcı özet penceresini açamıyor. Yazdırma ile devam edin.",true);}
}
function setupWholeSummary(){
 byId("wholeSummary").addEventListener("click",openWholeSummary);
 const dialog=byId("wholeSummaryDialog");
 byId("wholeSummaryClose").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
 byId("wholeSummaryCopy").addEventListener("click",()=>copySummaryText(summaryAsText(null)));
 byId("wholeSummaryPrint").addEventListener("click",()=>{
  dialog.close();
  printSummary(null);
 });
}

function handleEntryKeyboardShortcut(event){
 // Tab remains the browser's normal next-field shortcut. Enter on the final
 // text field of a numbered row adds and focuses a new row instead.
 if(event.key!=="Enter"||event.defaultPrevented||event.isComposing||
    event.shiftKey||event.ctrlKey||event.altKey||event.metaKey||event.repeat)return;
 const input=event.target;
 if(!input?.matches?.('input[data-field]'))return;
 const row=input.closest(".dynamic-entry");
 let type=null;
 if(input.matches("[data-disease-date]")){
  // A catalog-selected diagnosis is visually a standard row, but its date is
  // still the last editable field and Enter adds a manual diagnosis.
  type="diagnosis";
 }else if(row){
  type=row.dataset.entryType;
  if(!ENTRY_META[type])return;
  const inputs=Array.from(row.querySelectorAll("input[data-field]"));
  if(inputs[inputs.length-1]!==input)return;
 }else return;
 event.preventDefault();
 makeEntry(type);
 refreshEntryCounts();
 save();
 const meta=ENTRY_META[type];
 byId(meta.prefix+"_"+entrySequence+"_name")?.focus();
}


/* Explicit, one-way handoff to Online KGD. No network transfer and no automatic
   copying of patient data. The next page asks for confirmation before importing. */
const FIRST_VISIT_KGD_BRIDGE="itf_first_visit_to_kgd_pending_v1";
function firstVisitKGDTransferPayload(){
 const fields={},get=id=>String(byId(id)?.value??"").trim();
 const set=(key,value)=>{
  const v=String(value??"").trim();
  if(v)fields[key]=v.slice(0,1800);
 };
 const date=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)?v.slice(8,10)+"."+v.slice(5,7)+"."+v.slice(0,4):"";
 for(const [id,key] of [
  ["ad","clinical_0_0"],["tc","clinical_0_1"],
  ["telefon","clinical_0_5"],["boy","clinical_1_0"],["kilo","clinical_1_1"],
  ["medeniDurum","clinical_0_7"],["evdeKimlerle","clinical_0_8"],
  ["meslegi","patientProfession"],["adres","patientAddress"]
 ])set(key,get(id));
 set("clinical_0_2",date(get("basvuru")));
 set("clinical_0_3",date(get("dogumtarihi")));
 set("clinical_0_4",sexValue());
 const education={"Okuryazar Değil":"Okur-yazar değil","Okuryazar":"Okur-yazar",
  "İlkokul":"İlkokul","Ortaokul":"Ortaokul","Lise":"Lise",
  "Ön Lisans":"Ön lisans","Lisans":"Üniversite","Yüksek Lisans":"Yüksek lisans",
  "Doktora":"Doktora"};
 if(education[get("egitim")])set("clinical_0_6",education[get("egitim")]);
 const smoking=selectedRadio("sigaraDurum"),alcohol=selectedRadio("alkolDurum");
 if(smoking==="Aktif kullanıyor")set("clinical_3_0","Evet");
 if(smoking==="Hiç kullanmadı")set("clinical_3_0","Hayır");
 if(smoking==="Aktif kullanıyor"&&get("sigaraMiktar"))set("clinical_3_1",get("sigaraMiktar"));
 if(alcohol==="Var")set("clinical_3_2","Evet");
 if(alcohol==="Yok")set("clinical_3_2","Hayır");
 if(alcohol==="Var"&&get("alkolMiktar"))set("alcoholQuantity",get("alkolMiktar"));
 if(["Var","Yok"].includes(get("gozluk")))set("clinical_3_3",get("gozluk")==="Var"?"Evet":"Hayır");
 if(get("isitmeCihazi"))set("clinical_3_13",get("isitmeCihazi")==="Yok"?"Hayır":"Evet");
 const family=[];
 for(const [p,label] of [["m","Anne"],["f","Baba"]]){
  const selected=FAMILY_CONDITIONS.filter((_,i)=>byId("fam_"+p+"_"+i)?.checked);
  if(selected.length)family.push(label+": "+selected.join(", "));
 }
 if(get("familyExtra"))family.push(get("familyExtra"));
 if(family.length)set("clinical_6_20",family.join("; "));
 if(byId("ss_1_17")?.checked||byId("osteoFall")?.checked)set("clinical_2_6","Evet");
 if(byId("ss_1_18")?.checked||byId("ss_0_19")?.checked||byId("osteoFracture")?.checked)
  set("historyFracture","Evet");
 if(byId("dav_4")?.checked)set("clinical_4_17","Evet");
 // Exact or highly recognizable diagnoses only; unknown/ambiguous diagnoses
 // remain in KGD's free-text "Diğer Hastalıklar" without forced classification.
 const diagnoses=[
  ...checkedDiseases().map(d=>d.name),
  ...entryIds("diagnosis").map(i=>get("diag_"+i+"_name"))
 ].filter(Boolean);
 const other=[],seen=new Set();
 for(const name of diagnoses){
  const norm=name.toLocaleLowerCase("tr-TR").replace(/\s+/g," ").trim();
  if(seen.has(norm))continue;seen.add(norm);
  let key=null;
  if(/^(t[12]dm\b|dm\b|diyabet|diabetes)/iu.test(norm))key=7;
  else if(/^(ht\b|hipertansiyon)/iu.test(norm))key=8;
  else if(/^(hl\b|dislipidemi|hiperlipidemi)/iu.test(norm))key=6;
  else if(/^(hipotiroidi)/iu.test(norm))key=9;
  else if(/^(kah\b|mi\b|koroner arter|miyokard infarktüsü|iskemik kalp)/iu.test(norm))key=10;
  else if(/^(af\b|aritmi)/iu.test(norm))key=3;
  else if(/^(kky\b|kalp yetmezliği|konjestif kalp)/iu.test(norm))key=11;
  else if(/^(kbh\b|kronik böbrek)/iu.test(norm))key=13;
  else if(/^(oa\b|osteoartrit)/iu.test(norm))key=14;
  else if(/^(op\b|osteoporoz)/iu.test(norm))key=15;
  else if(/^(iskemik svh|hemorajik svh|svo\b|svh\b|inme\b|serebrovasküler)/iu.test(norm))key=16;
  else if(/demans|alzheimer|lewy cisimcikli/iu.test(norm))key=4;
  else if(/^(depresyon)/iu.test(norm))key=5;
  if(key!==null)set("clinical_6_"+key,"Evet");
  else other.push(name);
 }
 if(other.length)set("clinical_6_18",other.join("; ").slice(0,1800));
 const medications=entryIds("medication").map(id=>{
  const name=get("med_"+id+"_name"),dose=get("med_"+id+"_dose");
  return [name,dose].filter(Boolean).join(" — ").slice(0,250);
 }).filter(Boolean).slice(0,100);
 return {version:1,createdAt:Date.now(),from:"ilk-muayene",text:fields,medications};
}
function transferFirstVisitToKGD(){
 const payload=firstVisitKGDTransferPayload();
 const count=Object.keys(payload.text).length+payload.medications.length;
 if(!count){toast("Önce KGD'ye aktarılabilecek bir alan doldurunuz.",true);return;}
 if(!save())return;
 try{
  sessionStorage.setItem(FIRST_VISIT_KGD_BRIDGE,JSON.stringify(payload));
 }catch(e){toast("Aktarım hazırlanamadı: tarayıcı oturum depolaması kullanılamıyor.",true);return;}
 // Same-tab navigation is essential because sessionStorage is tab-scoped.
 window.location.assign("kgd.html");
}

function initialize(){
 build();
 let restored;
 try{restored=JSON.parse(sessionStorage.getItem(STORE)||"null");}catch(e){restored=null;}
 if([2,3,4,5,6,7,8].includes(restored?.version)){
  for(const type of ["diagnosis","medication"])(restored.entries?.[type]||[]).slice(0,200).forEach(id=>makeEntry(type,id));
  if(restored.version>=5){
   const links=Array.isArray(restored.surgerySources)?restored.surgerySources:[];
   (restored.entries?.surgery||[]).slice(0,200).forEach(id=>{
    const source=links.find(item=>Number(item.id)===Number(id))?.source||"";
    makeEntry("surgery",id,source);
   });
  }
  if(restored.version>=6)(restored.entries?.preliminary||[]).slice(0,200).forEach(id=>makeEntry("preliminary",id));
  if(restored.version>=7)(restored.entries?.dxa||[]).slice(0,40).forEach(id=>makeDxaEntry(id));
  const old=restored.version<4?migrateLegacyDraft(restored.values||{}):restored.values||{};
  const migrated=restored.version>=5?old:migrateBeforeV5(old);
  const converted=migrateHistoryAndDxa(restored.version>=6?migrated:migrateLegacyPreliminary(migrated),restored.version);
  if(restored.version<7&&converted.tarama_5_status_yes===true)makeDxaEntry(1);
  hydrate(migrateOtherVaccines(converted,restored.version));
  riskOverrides=restored.version>=3?restored.riskOverrides||{}:{};
  if(restored.version<7&&converted.aile_8===true)riskOverrides.osteoParent=true;
  confirmed=restored.version>=7?restored.confirmed||{}:{};
  step=Number.isInteger(restored.active)?Math.max(0,Math.min(3,restored.active)):0;
 }else if(restored?.version===1){
  const old=restored.values||{};
  for(let i=0;i<10;i++)if((old["tani_"+i]||"").trim()||old["tanitarih_"+i]){
   makeEntry("diagnosis");
   const id=entrySequence;byId("diag_"+id+"_name").value=old["tani_"+i]||"";
   byId("diag_"+id+"_date").value=old["tanitarih_"+i]||"";
  }
  if((old.ilaclar||"").trim()){makeEntry("medication");byId("med_"+entrySequence+"_name").value=old.ilaclar;}
  const converted=migrateHistoryAndDxa(migrateLegacyPreliminary(migrateBeforeV5(migrateLegacyDraft(old))),1);
  if(converted.tarama_5_status_yes===true)makeDxaEntry(1);
  hydrate(migrateOtherVaccines(converted,1));confirmed={};
  if(converted.aile_8===true)riskOverrides.osteoParent=true;
  step=Number.isInteger(restored.active)?Math.max(0,Math.min(3,restored.active)):0;
 }
 initializeFirstPageDefaults();
 syncPreventiveFields();updateSexSpecific();syncOsteoporosisRisk();syncSurgeryDateInputs();refreshEntryCounts();
 if(restored?.savedAt){
  const when=new Date(restored.savedAt);
  if(!Number.isNaN(when.getTime()))saveFeedback("✓ Geçici taslak yüklendi · "+when.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}),"success");
 }
 for(let i=0;i<4;i++)byId("tab"+i).addEventListener("click",()=>{save();go(i);save();});
 document.querySelectorAll("[data-mobile-tab]").forEach(button=>button.addEventListener("click",()=>{
  const destination=Number(button.dataset.mobileTab);
  if(destination!==step){save();go(destination);save();}
 }));
 byId("prev").addEventListener("click",()=>{save();go(step-1);save();});
 byId("next").addEventListener("click",()=>{save();go(step+1);save();});
 byId("save").addEventListener("click",()=>save(true));
 byId("transferToKGD").addEventListener("click",transferFirstVisitToKGD);
 byId("print").addEventListener("click",printWholeForm);
 byId("printSummaryBottom").addEventListener("click",printOneSummary);
 byId("copySummaryBottom").addEventListener("click",copyOneSummary);
 setupWholeSummary();
 window.addEventListener("beforeprint",()=>{
  updateCompactPrintLists();
  const catalog=byId("historyCatalog");if(catalog){catalog.dataset.wasOpen=String(catalog.open);catalog.open=true;}
  document.querySelectorAll("textarea[data-field]").forEach(el=>{el.dataset.previousHeight=el.style.height||"";el.style.height=el.scrollHeight+"px";});
 });
 window.addEventListener("afterprint",()=>{
  document.querySelectorAll("textarea[data-field]").forEach(el=>{el.style.height=el.dataset.previousHeight||"";delete el.dataset.previousHeight;});
  const catalog=byId("historyCatalog");if(catalog&&catalog.dataset.wasOpen!==undefined){catalog.open=catalog.dataset.wasOpen==="true";delete catalog.dataset.wasOpen;}
  document.body.classList.remove("printing-summary");
  byId("summaryPrintSheet").replaceChildren();
 });
 setupResetDialog();
 byId("resetPageBottom").addEventListener("click",resetPage);
 byId("resetAll").addEventListener("click",resetAll);
 byId("markComplete").addEventListener("click",()=>{
  const current=step,filled=pageHasData(current);
  if(filled)confirmed[current]=signature(current);else delete confirmed[current];
  if(!save(true))return;
  if(current<3){go(current+1);save();toast(filled?"✓ "+(current+1)+". sekme kaydedildi; sonraki sekmeye geçildi":"Boş sekme geçildi; tamamlandı olarak işaretlenmedi");}
  else toast(filled?"✓ Son sekme kaydedildi":"Son sekme boş olarak bırakıldı");
 });
 byId("pages").addEventListener("keydown",handleEntryKeyboardShortcut);
 byId("pages").addEventListener("click",event=>{
  const reset=event.target.closest("[data-reset-section]");
  if(reset){resetSection(reset.closest(".block"));return;}
  const catalogToggle=event.target.closest("[data-toggle-disease-list]");
  if(catalogToggle){const catalog=byId("historyCatalog");catalog.open=!catalog.open;syncHistoryPicker();return;}
  const surgeryToggle=event.target.closest("[data-toggle-surgery-list]");
  if(surgeryToggle){const catalog=byId("surgeryCatalog");catalog.open=!catalog.open;syncSurgeryPicker();return;}
  const deselect=event.target.closest("[data-unselect-disease]");
  if(deselect){
   const checkbox=byId(deselect.dataset.unselectDisease);
   if(checkbox){checkbox.checked=false;refreshEntryCounts();save();}
   return;
  }
  const addRepeat=event.target.closest("[data-add-preventive]");
  if(addRepeat){addPreventiveExtra(addRepeat.closest("[data-preventive-item]"));return;}
  const removeRepeat=event.target.closest("[data-remove-preventive]");
  if(removeRepeat){removePreventiveExtra(removeRepeat);return;}
  const addDxa=event.target.closest("[data-add-dxa]");
  if(addDxa){makeDxaEntry();save();return;}
  const removeDxa=event.target.closest("[data-remove-dxa]");
  if(removeDxa){
   removeDxa.closest(".dxa-entry")?.remove();
   if(!dxaIds().length)makeDxaEntry();
   numberDxaEntries();save();return;
  }
  const add=event.target.closest("[data-add-entry]");
  if(add){makeEntry(add.dataset.addEntry);save();return;}
  const remove=event.target.closest("[data-remove-entry]");
  if(remove){
   const card=remove.closest(".dynamic-entry"),type=card.dataset.entryType;
   if(type==="surgery"&&card.dataset.surgerySource){const choice=byId(card.dataset.surgerySource);if(choice)choice.checked=false;}
   card.remove();
   if((type==="surgery"||type==="preliminary")&&!entryIds(type).length)makeEntry(type);
   refreshEntryCounts();save();toast("Kayıt silindi");
  }
 });
 byId("historyCatalog").addEventListener("toggle",syncHistoryPicker);
 byId("surgeryCatalog").addEventListener("toggle",syncSurgeryPicker);
 byId("pages").addEventListener("focusin",event=>setSexFromScreen(event.target));
 byId("pages").addEventListener("input",event=>{
  // Keep the active date input mounted so users can type normally without losing focus.
  if(event.target.matches("[data-disease-date]")){updateCompactPrintLists();save();return;}
  if(event.target.id==="tc")event.target.value=event.target.value.replace(/\D/g,"").slice(0,11);
  if(["osteoParent","osteoSmoke","osteoAlcohol"].includes(event.target.id))riskOverrides[event.target.id]=true;
  if(/^fam_[mf]_9$/.test(event.target.id))riskOverrides.osteoParent=false;
  if(["sigaraDurum","alkolDurum"].includes(event.target.name)||["osteoSmoke","osteoAlcohol"].includes(event.target.id))onRiskOrHabitsChanged(event.target);
  setSexFromScreen(event.target);
  updateDerivedFields();updateSexSpecific();syncOsteoporosisRisk();refreshEntryCounts();save();
 });
 byId("pages").addEventListener("change",event=>{
  if(event.target.matches("[data-disease-date]")){updateCompactPrintLists();save();return;}
  if(["osteoParent","osteoSmoke","osteoAlcohol"].includes(event.target.id))riskOverrides[event.target.id]=true;
  if(/^fam_[mf]_9$/.test(event.target.id))riskOverrides.osteoParent=false;
  if(["sigaraDurum","alkolDurum"].includes(event.target.name)||["osteoSmoke","osteoAlcohol"].includes(event.target.id))onRiskOrHabitsChanged(event.target);
  setSexFromScreen(event.target);
  if(event.target.matches("[data-surgery-choice]"))addSurgeryFromPicker(event.target);
  if(event.target.matches("[data-preventive-choice]")||event.target.name==="tarama_5_status")syncPreventiveFields();
  updateDerivedFields();updateSexSpecific();syncOsteoporosisRisk();refreshEntryCounts();save();
 });
 window.addEventListener("pagehide",()=>save());
 go(step);
}
document.addEventListener("DOMContentLoaded",initialize);
