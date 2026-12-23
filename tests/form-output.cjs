// Run with jsdom available via NODE_PATH. Synthetic data only; no network requests.
const fs=require('fs'),path=require('path'),assert=require('assert');
const {JSDOM,VirtualConsole}=require('jsdom');
async function run(file){
 const form=file.includes('ilk-muayene')?'İlkMuayene-Detaylı':
  file.includes('kontrol-takip')?'KontrolTakip-Detaylı':
  file.includes('fiziksel-performans')?'KGD-Ölçümler-Özet':'KGD-Özet';
 const expectedTitle='18.11.2026_ÇağrıÖztürk_'+form;
 const dir=path.dirname(file);
 const html=fs.readFileSync(file,'utf8').replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g,(tag,src)=>{
  if(/^https?:/.test(src))return '';
  return '<script>'+fs.readFileSync(path.join(dir,src.split('?')[0]),'utf8')+'</script>';
 });
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!/navigation/.test(e.message))errors.push(e)});
 let copied='',reject=false,legacy=false,legacyParent='';
 const dom=new JSDOM(html,{url:'https://example.test/'+file,runScripts:'dangerously',virtualConsole:vc,beforeParse(w){
  w.TextEncoder=TextEncoder;w.isSecureContext=true;w.alert=()=>{};w.confirm=()=>true;w.prompt=()=>{};
  w.matchMedia=()=>({matches:false,addEventListener(){}});w.HTMLElement.prototype.scrollIntoView=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async text=>{if(reject)throw Error('Denied');copied=text;}}});
  w.document.execCommand=()=>{legacyParent=w.document.activeElement.parentElement.tagName;return legacy};
  w.print=()=>{w.dispatchEvent(new w.Event('beforeprint'));assert.equal(w.document.title,expectedTitle);w.dispatchEvent(new w.Event('afterprint'));};
 }});await new Promise(r=>setTimeout(r,20));const w=dom.window;
 assert.deepEqual(errors.map(e=>e.message),[],file);
 assert.equal(w.FormOutput.cleanSummary('A: 1 | B: 2\nC | D'),'A: 1 B: 2\nC D');
 assert.equal(w.FormOutput.filename('2026-11-18',' Çağrı Öztürk '),'18.11.2026_ÇağrıÖztürk');
 assert.equal(w.FormOutput.filename('18.11.2026',''),'18.11.2026_Isimsiz');
 assert.equal(w.FormOutput.filename('2026-11-18',' Çağrı Öztürk ','KGD-Özet'),'18.11.2026_ÇağrıÖztürk_KGD-Özet');
 if(file.includes('ilk-muayene')){
  const get=id=>w.document.getElementById(id);
  const set=(id,value)=>{get(id).value=value;};
  const tick=id=>{get(id).checked=true;};
  assert.equal(w.eval('summaryAsText(null)'),'', 'Empty form must not imply negative findings');
  set('ad','Çağrı Öztürk');set('basvuru','2026-11-18');set('tc','00000000000');set('proto','TEST-001');
  set('dogumtarihi','1950-03-01');set('dogumyeri','İzmir');set('adres','TEST ADRES');set('telefon','00000000000');
  w.document.querySelector('input[name="cinsiyet"][value="Kadın"]').checked=true;
  set('egitim','Lisans');set('meslegi','emekli öğretmen');set('boy','158');set('kilo','68');
  tick('dx_1_2');w.eval('updateDerivedFields();updateSexSpecific();refreshEntryCounts()');
  set('dxdate_dx_1_2','1999');set('diagnosisGeneralNote','Tanı notu');
  w.eval("byId('surg_'+entryIds('surgery')[0]+'_name').value='Yok'");
  w.eval("byId('med_'+entryIds('medication')[0]+'_name').value='Test ilaç';byId('med_'+entryIds('medication')[0]+'_dose').value='5 mg/gün'");
  set('alerji','Yok');set('alerjiNot','İlaç alerjisi yok.');set('gozluk','Var');set('gozlukNot','GÖZLÜK NOTU');set('isitmeCihazi','Var');
  set('disDurumu','Total protez');set('disNot','Diş notu');set('hikaye','Hikaye tam metni. Yok ifadesi korunur.');
  tick('fam_m_1');tick('fam_f_3');set('familyExtra','Soygeçmiş notu');
  tick('asi_1_status_yes');set('asi_1_date','2024');set('asi_1_result','KPA-13');tick('asi_1_extra2');set('asi_1_date2','2025');set('asi_1_result2','Prevenar-20');
  tick('asi_4_status_yes');set('asi_4_result','RSV NOTU');
  tick('tarama_3_status_no');tick('tarama_1_status_yes');set('tarama_1_date','2025');
  tick('tarama_4_status_yes');set('tarama_4_result','PROSTAT NOTU');
  tick('tarama_5_status_yes');w.eval('syncPreventiveFields()');w.eval("byId('dxa_'+dxaIds()[0]+'_lumbar_t').value='-2,5'");
  tick('osteoSmoke');set('osteoSmoke_note','OSTEO SİGARA NOTU');tick('osteoFall');set('osteoFall_note','2025');
  tick('ss_0_0');set('ss_0_0_note','6 ay');tick('ss_new_fear_falling');set('ss_0_2_note','Yok');
  tick('duygu_2');set('duygu_0_note','5 saat');set('neunutuyor','Biliş notu');
  set('fm_0_0_note','Açık');set('fm_0_1_note','Koopere');set('fm_2_0_note','132/76 mmHg');set('fm_3_3_note','16/dk');
  set('nrd_0_4_note','Negatif');tick('nrd_1_6');set('nrd_1_6_note','Var');set('kraniyal','Kraniyal notu');
  set('hekim','TEST HEKİM');w.eval("byId('prelim_'+entryIds('preliminary')[0]+'_name').value='TEST ÖN TANI'");
  const tabs=[];
  for(let i=0;i<4;i++){await w.eval(`copySummaryText(summaryAsText(${i}))`);assert(copied);assert(!copied.includes('|'));tabs.push(copied);}
  await w.eval('copySummaryText(summaryAsText(null))');
  assert.equal(copied,tabs.join('\n\n'));
  for(const expected of ['76, kadın. Doğum yeri: İzmir, Lisans mezunu, emekli öğretmen','BKİ: 27,24','HT (1999)','Op:-','Alerji:- (İlaç alerjisi yok.)','İşitme cihazı:+','Total protez','Test ilaç 5 mg/gün','Hikaye tam metni. Yok ifadesi korunur.','Soygeçmiş: Anne HT, Baba Koroner Arter Hastalığı','Pnömokok+ (2024, KPA-13; 2. doz: 2025, Prevenar-20)','Kolonoskopi-','Gaitada Gizli Kan+ (2025)','Düşme öyküsü+ (2025)','T-skoru -2,5','Ateş-','Düşme Korkusu+','Biliş notu','SS: 16/dk','FM: Şuur açık, koopere','Romberg-','Postural instabilite+','Kraniyal notu'])assert(copied.includes(expected),expected+' missing: '+copied);
  for(const excluded of ['Çağrı','TEST-001','00000000000','TEST ADRES','Hazırlanma','ÖZETİ','━','•','Gözlük','GÖZLÜK NOTU','Hastalık sayısı','Ameliyat sayısı','İlaç sayısı','RSV','PROSTAT NOTU','OSTEO SİGARA NOTU','TEST HEKİM','TEST ÖN TANI','Listelenmeyen bulgular','Baş Ağrısı'])assert(!copied.includes(excluded),excluded+' unexpectedly copied');
  assert(!tabs[0].includes('Soygeçmiş')&&!tabs[3].includes('Hikaye'));
  set('hikaye','   ');assert(!w.eval('summaryAsText(0)').includes('Hikayesi:'));
  w.eval('buildPrintSummary(null)');
  const printText=get('summaryPrintSheet').textContent;
  for(const item of ['Çağrı Öztürk','Gözlük: Var','Hastalık sayısı:','TEST ÖN TANI','TEST HEKİM','Listelenmeyen bulgular'])assert(printText.includes(item),'Print regression: '+item);
 }else if(file.includes('kontrol-takip')){
  w.document.getElementById('patientName').value='Çağrı Öztürk';w.document.getElementById('visitDate').value='2026-11-18';
  const get=id=>w.document.getElementById(id);
  const click=selector=>w.document.querySelector(selector).click();
  get('smoking').value='Bırakmış';
  get('teeth').value='Total protez';
  get('weight').value='72';get('height').value='170';
  click('[data-sex-option="Kadın"]');
  click('[data-answer-target="ger_swallow_status"][data-answer-value="Hayır"]');
  const detailed=w.eval('generateNote()');
  const summary=w.eval('generateSummaryNote()');
  const snapshot=()=>JSON.stringify(w.eval("capture().fields"));
  const originalFields=snapshot();
  get('followupAr').click();
  assert.equal(w.location.search,'?lang=tr-ar');
  const translated=w.document.querySelectorAll('.section-head h2,.field > span,.form-section button,.status-card strong,.geriatric-item strong,.toolbar button');
  translated.forEach(el=>assert(el.querySelector('bdi[lang=ar][dir=rtl]'),el.textContent));
  assert(get('smoking').selectedOptions[0].textContent.includes('أقلع'));
  assert.equal(snapshot(),originalFields);
  assert.equal(w.eval('generateNote()'),detailed);
  assert.equal(w.eval('generateSummaryNote()'),summary);
  assert.equal(get('bmiValue').textContent,'24,9');
  assert(get('screen_prostate_note').disabled);
  click('[data-answer-target="vax_rsv_status"][data-answer-value="Reddetti"] bdi');
  get('chiefComplaint').value='تجربة';
  get('chiefComplaint').dispatchEvent(new w.Event('input',{bubbles:true}));
  const result=w.eval('generateNote()');
  assert(result.includes('RSV: Reddetti')&&result.includes('تجربة'));
  assert(!result.includes('رفض'));
  get('copySummaryNote').click();await new Promise(r=>setTimeout(r,20));
  assert(copied.includes('Çağrı')&&copied.includes('تجربة')&&copied.includes('RSV: Ret'));
  assert(!copied.includes('|')&&!copied.includes('أقلع'));
  get('followupTr').click();
  assert(!w.document.querySelector('.form-paper .ar-label'));
  assert.equal(w.eval('generateNote()'),result);
  w.eval('setNoteMode("detailed")');
 }else{
  w.eval("moreText.clinical_0_0='Çağrı Öztürk';moreText.clinical_0_2='18.11.2026';moreText.clinical_1_0='158';moreText.clinical_1_1='68';");
  await w.eval('copyKGDSectionSummary(0)');assert(copied.includes('Çağrı'));assert(!copied.includes('|'));
  if(file==='tools/kgd.html'){
   const get=id=>w.document.getElementById(id);
   for(let i=0;i<10;i++){
    w.eval(`showWizardStep(${i})`);
    assert(!get('wizardCopySectionSummary').hidden,`Copy button missing on tab ${i+1}`);
    assert(!get('wizardPrintSection').hidden);
    assert(get('finalActions').classList.contains('wizard-hidden'));
   }
   w.eval("moreText.clinical_0_4='Kadın';moreText.clinical_1_2='42';moreText.clinical_1_3='36';moreText.clinical_1_10='12';moreText.clinical_1_16='20';");
   await w.eval('copyKGDSectionSummary(9)');
   assert(copied.includes('Kesin Sarkopeni:')&&copied.includes('Ciddi Sarkopeni:')&&copied.includes('Sarkopenik Obezite (SMM/W):'));
   assert(!copied.includes('Çağrı'),'Section copy should not include unrelated tabs');
   w.eval('showWizardStep(10)');
   assert(get('wizardCopySectionSummary').hidden);
   assert(!get('finalActions').classList.contains('wizard-hidden'));
   assert(get('copyFinalSummary').textContent.includes('Özet Kopyala'));
   get('copyFinalSummary').click();await new Promise(r=>setTimeout(r,20));
   assert(copied.includes('Sosyal Öykü')&&copied.includes('Çağrı')&&copied.includes('Fiziksel Performans'));
   assert(copied.includes('Kesin Sarkopeni:')&&!copied.includes('|'));
   assert(get('copyFinalSummary').textContent.includes('kopyalandı'));
  }

 }
 const original=w.document.title;w.FormOutput.print();assert.equal(w.document.title,original);
 const nativePrint=w.print;w.print=()=>{assert.equal(w.document.title,expectedTitle);throw Error('print unavailable');};assert.throws(()=>w.FormOutput.print(),/print unavailable/);assert.equal(w.document.title,original);w.print=nativePrint;
 reject=true;legacy=true;
 const modal=w.document.createElement('dialog');modal.open=true;w.document.body.append(modal);
 assert(await w.FormOutput.copySummary('A | B'));assert.equal(legacyParent,'DIALOG');assert(!modal.querySelector('textarea'));
 legacy=false;assert.equal(await w.FormOutput.copySummary('A'),false);
 assert.deepEqual(errors.map(e=>e.message),[],file);dom.window.close();console.log('PASS '+file+': initialization, copying, separators, denied permission fallback inside modal, failure feedback, print filename/restoration');
}
(async()=>{for(const f of ['ilk-muayene','kontrol-takip','kgd','fiziksel-performans'])await run('tools/'+f+'.html')})().catch(e=>{console.error(e);process.exitCode=1});
