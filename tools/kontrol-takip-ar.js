/* Optional Turkish–Arabic labels for the follow-up form. Never translate
   user input, saved values or the generated clinical note. */
"use strict";
window.FollowupArabic = (() => {
 const labels = {
  "Önceki Probel notlarını düzenle":"تنظيم ملاحظات بروبل السابقة",
  "Bir hastanın kimliksiz notlarını alt alta yapıştırın. Tarihsiz notları ayrı bir satırdaki --- ile ayırabilirsiniz. Yalnızca forma aktarılan bilgiler bu sekmenin geçici taslağına kaydedilir.":"ألصق ملاحظات مريض واحد دون بيانات تعريفية. افصل الملاحظات غير المؤرخة بسطر فيه --- . تُحفظ فقط البيانات المنقولة إلى النموذج في المسودة المؤقتة لعلامة التبويب هذه.",
  "Önceki notlar":"الملاحظات السابقة",
  "Notları düzenle":"تنظيم الملاحظات",
  "Bu alanı temizle":"مسح هذا القسم",
  "Satır başındaki diğer tarihleri de kontrol say":"اعتبر أيضًا أي تاريخ في بداية السطر زيارة متابعة",
  "Düzenlenebilir önizleme":"معاينة قابلة للتعديل",
  "Metni kopyala":"نسخ النص",
  "Forma aktarılacakları seç":"اختيار ما سيُنقل إلى النموذج",
  "Tüm notu hızlıca aktar":"نقل الملاحظة كاملة بسرعة",
  "Hızlı aktarım uygun boş alanları doldurur. Farklı sürümler ve kalan metin TAKİP sonuna eklenir. Aktarılan ilaçları ve tarihleri doğrulayın.":"يملأ النقل السريع الحقول الفارغة المناسبة ويضيف الصيغ المختلفة والنص المتبقي إلى نهاية المتابعة. تحقّق من الأدوية والتواريخ المنقولة.",
  "Farklı kayıtları karşılaştır":"مقارنة السجلات المختلفة",
  "Boş alanlara aktar":"نقل إلى الحقول الفارغة",
  "Güncelliğini doğruladığınız her bölüm için bir kayıt seçin. Eski plan yalnızca önceki öneri olarak TAKİP alanına alınabilir.":"اختر سجلاً واحدًا لكل قسم بعد التأكد من أنه ما زال صحيحًا. تُنقل الخطة السابقة إلى خانة المتابعة فقط كتوصيات سابقة.",
  "Seçilenleri aktar":"نقل المحدد",
  "Vazgeç":"إلغاء",
  "Son aktarımı geri al":"التراجع عن آخر عملية نقل",
  "Forma geç":"انتقل إلى النموذج",
  "← İTF Geriatri Ana Sayfa":"الصفحة الرئيسية لطب الشيخوخة",
  "Online İlk Muayene Formu":"نموذج الزيارة الأولى الإلكتروني",
  "Online Kontrol / Takip Formu":"نموذج زيارة المتابعة الإلكتروني",
  "İstanbul Tıp Fakültesi · Geriatri Bilim Dalı":"كلية طب إسطنبول · قسم طب الشيخوخة",
  "Muayene Notları":"ملاحظات الفحص",
  "Muayene sırasında hızlı not al. Yalnızca “PLAN'a Aktar” düğmesine basınca aktarılır.":"دوّن ملاحظات سريعة أثناء الفحص. لا تُنقل إلى الخطة إلا عند الضغط على زر النقل.",
  "PLAN'a Aktar":"انقل إلى الخطة",
  "Bölümü Sıfırla":"امسح هذا القسم",
  "Hasta Bilgileri ve Kısa Özgeçmiş":"بيانات المريض وموجز تاريخه المرضي",
  "T.C. Kimlik No":"رقم الهوية التركية، اختياري",
  "Hasta Adı Soyadı":"اسم المريض ولقبه، اختياري",
  "Yaş":"العمر",
  "Cinsiyet":"الجنس",
  "♀ Kadın":"أنثى",
  "♂ Erkek":"ذكر",
  "Kontrol Tarihi":"تاريخ المتابعة",
  "Eğitim durumu":"المستوى التعليمي",
  "Meslek / İş durumu":"المهنة والوضع الوظيفي",
  "Diş çürüğü":"تسوّس الأسنان",
  "Ek Notlar":"ملاحظات إضافية",
  "Hastalıklar":"الأمراض",
  "Ameliyatlar":"العمليات الجراحية",
  "Alışkanlıklar":"العادات",
  "Sigara":"التدخين",
  "Sigara Ek Bilgi":"تفاصيل التدخين",
  "Alkol":"تناول الكحول",
  "Alkol Ek Bilgi":"تفاصيل تناول الكحول",
  "İlaçlar":"الأدوية",
  "Seçilmedi":"لم يُحدَّد",
  "Hiç kullanmamış":"لم يدخّن قط",
  "Aktif kullanıyor":"يدخّن حاليًا",
  "Bırakmış":"أقلع عنه",
  "Yok":"لا يوجد",
  "Var":"يوجد",
  "Reddetti":"رفض",
  "Osteoporoz, Dişler, Kırık ve Tedaviler":"هشاشة العظام والأسنان والكسور والعلاجات",
  "Osteoporoz Sorgusu / DXA":"تقييم هشاشة العظام وقياس كثافة العظام",
  "Dişler":"الأسنان",
  "Doğal dişler":"أسنان طبيعية",
  "Eksik diş":"فقدان بعض الأسنان",
  "Parsiyel protez":"طقم أسنان جزئي",
  "Total protez":"طقم أسنان كامل",
  "Diğer":"أخرى",
  "Kırık Öyküsü":"سوابق الكسور",
  "Tedaviler":"العلاجات",
  "Diğer Notlar":"ملاحظات أخرى",
  "Taramalar":"فحوصات الكشف المبكر",
  "Durum seçin; tarih, sonuç, biyopsi veya klinik öneriyi serbestçe yazın. Boş alanlar “Yok” olarak yorumlanmaz.":"حدّد الحالة وسجّل التاريخ أو النتيجة أو تفاصيل الخزعة أو التوصية الطبية. ترك الخانة فارغة لا يعني أن الإجابة سلبية.",
  "Gastroskopi / Endoskopi":"تنظير المعدة / التنظير الداخلي",
  "Kolonoskopi":"تنظير القولون",
  "Toraks BT":"التصوير المقطعي للصدر",
  "Abdominal Aort Anevrizması":"تمدّد الشريان الأبهر البطني",
  "Mamografi":"تصوير الثدي بالأشعة",
  "Pap-smear":"مسحة عنق الرحم",
  "Prostat":"البروستاتا",
  "Diğer Taramalar / Ek Not":"فحوصات أخرى / ملاحظات إضافية",
  "Aşılamalar":"التطعيمات",
  "Tarihi, öneriyi veya hastanın kabul / ret bilgisini açıklama alanına yazabilirsiniz.":"يمكنك تسجيل التاريخ أو التوصية أو قبول المريض للتطعيم أو رفضه في خانة الملاحظات.",
  "Pnömokok":"المكورات الرئوية",
  "Tetanoz":"الكزاز",
  "İnfluenza":"الإنفلونزا",
  "Herpes Zoster":"الحزام الناري",
  "Diğer Aşılar / Ek Not":"تطعيمات أخرى / ملاحظات إضافية",
  "Aktif Yakınma ve Geriatrik Sorgu":"الشكوى الحالية وتقييم مشكلات كبار السن",
  "Aktif Yakınması":"الشكوى الحالية",
  "Düşme (son 6 ay içinde)":"السقوط خلال الأشهر الستة الماضية",
  "Düşme Korkusu":"الخوف من السقوط",
  "Baston Kullanımı":"استخدام عصا المشي",
  "Baş Dönmesi":"الدوخة",
  "Ortostatizm":"أعراض انتصابية عند الوقوف",
  "Evde TA":"ضغط الدم في المنزل",
  "Nabız (/dk)":"النبض في الدقيقة",
  "İştah":"الشهية",
  "Boy / Kilo / BKİ":"الطول والوزن ومؤشر كتلة الجسم",
  "Boy (cm)":"الطول بالسم",
  "Kilo (kg)":"الوزن بالكغ",
  "BKİ (kg/m²)":"مؤشر الكتلة",
  "Kilo Kaybı":"فقدان الوزن",
  "Çiğneme Güçlüğü":"صعوبة المضغ",
  "Yutma Güçlüğü":"صعوبة البلع",
  "Üriner İnkontinans":"سلس البول",
  "Fekal İnkontinans":"سلس البراز",
  "Kabızlık":"الإمساك",
  "Uyku Bozukluğu":"اضطراب النوم",
  "REM Uyku Davranış Bozukluğu":"اضطراب سلوك النوم أثناء مرحلة حركة العين السريعة",
  "Unutkanlık (yeni başlangıç / son 6 ayda artış)":"نسيان ظهر حديثًا أو ازداد خلال الأشهر الستة الماضية",
  "Anhedoni":"فقدان القدرة على الاستمتاع",
  "GYA / EGYA":"أنشطة الحياة اليومية",
  "GYA":"الأساسية",
  "EGYA":"الأداتية",
  "Görme Sorunu":"مشكلة في البصر",
  "İşitme Sorunu":"مشكلة في السمع",
  "Evet":"نعم",
  "Hayır":"لا",
  "İyi":"جيدة",
  "Orta":"متوسطة",
  "Kötü":"ضعيفة",
  "Geriatrik Sorgu – Ek Not":"ملاحظات إضافية عن تقييم كبار السن",
  "LABORATUVAR VE TETKİKLER":"التحاليل والفحوصات",
  "Laboratuvar Sonuçları ve Önemli Bulgular":"نتائج التحاليل المخبرية وأبرز المعطيات",
  "TAKİP":"المتابعة",
  "Önceki Önerilerin Değerlendirilmesi":"تقييم التوصيات السابقة",
  "PLAN":"الخطة",
  "İlk maddeyi yazın; Enter'a bastığınızda otomatik olarak sonraki numaralı madde açılır.":"اكتب البند الأول ثم اضغط على مفتاح الإدخال لإضافة البند التالي تلقائيًا برقم جديد.",
  "Plan ve Kontrol Önerileri":"الخطة وتوصيات المتابعة",
  "Kontrol / Takip Notu Önizlemesi":"معاينة ملاحظة المتابعة",
  "Boş bırakılan yanıtlar gösterilmez. Son metni klinik olarak doğrulayın.":"لا تظهر الحقول الفارغة. راجع دقة النص النهائي من الناحية الطبية.",
  "Taslağı Kaydet":"احفظ المسودة",
  "Özet Notu Yazdır":"اطبع الملخص",
  "Özet Notu Kopyala":"انسخ الملخص",
  "Detaylı Notu Yazdır":"اطبع الملاحظة المفصّلة",
  "Tümünü Sıfırla":"امسح الكل",
  "Henüz kaydedilmedi":"لم تُحفظ المسودة بعد"
 };
 const hints = {
  "Notları buraya yapıştırın…":"ألصق الملاحظات هنا…",
  "Düzenledikten sonra metni burada kontrol edin…":"راجع النص هنا بعد تنظيمه…",
  "Tetkik önerisi, ilaç değişikliği, kontrol hatırlatması…":"فحوصات مقترحة، تغيير دواء، تذكير بالمتابعة…",
  "11 haneli":"11 رقمًا",
  "Örn. Lisans mezunu":"مثال، حاصل على البكالوريوس",
  "Örn. Emekli inşaat mühendisi":"مثال، مهندس مدني متقاعد",
  "Ad Soyad":"الاسم واللقب",
  "Hasta bilgileri ve anamnez için kısa ek açıklama…":"معلومات موجزة عن المريض وتاريخه المرضي…",
  "Tanı / işlem, tarih ve açıklamalar…":"التشخيص أو الإجراء والتاريخ والتفاصيل…",
  "Örn. 10 yıl önce bırakmış, 20 paket-yıl":"مثال، أقلع منذ 10 سنوات، 20 علبة-سنة",
  "Miktar / sıklık / bırakma tarihi":"الكمية والتكرار وتاريخ التوقف",
  "1. İlaç adı — doz / kullanım sıklığı":"اسم الدواء والجرعة وعدد مرات الاستخدام",
  "DXA, T-skoru, kırık riski, ailede kalça kırığı…":"قياس كثافة العظام، درجة T، خطر الكسور، سوابق كسر الورك في العائلة…",
  "Ek açıklama":"تفاصيل إضافية",
  "Var/Yok, tarih, bölge, travma mekanizması…":"وجود كسر من عدمه، التاريخ، الموضع وآلية الإصابة…",
  "Osteoporoz ve diğer mevcut tedaviler; başlangıç ve yanıt…":"علاج هشاشة العظام والعلاجات الحالية الأخرى، تاريخ البدء والاستجابة…",
  "Osteoporoz ile ilgili diğer notlar…":"ملاحظات أخرى عن هشاشة العظام…",
  "Tarih, sonuç veya ek not":"تاريخ، نتيجة، ملاحظة",
  "Ek tetkikler ve tarih/sonuçlar":"فحوصات إضافية وتواريخها ونتائجها",
  "COVID-19 ve diğer aşılar, aşı durumu ve ek notlar":"لقاح كوفيد-19 واللقاحات الأخرى وحالة التطعيم وأي ملاحظات إضافية",
  "Mevcut yakınmalar, süre ve gelişimi":"الشكاوى الحالية ومدتها وتطوّرها",
  "Açıklama":"ملاحظة",
  "Diğer geriatrik bulgular":"نتائج أخرى لتقييم كبار السن",
  "Örn. 10.2026: HGB 11,2 g/dL; kreatinin 1,1 mg/dL. Önceki değerlere göre değişim…":"مثال، الهيموغلوبين والكرياتينين في أكتوبر 2026 والتغيّر عن القيم السابقة…",
  "Her takip maddesini ayrı satıra yazın.":"اكتب كل بند من بنود المتابعة في سطر مستقل.",
  "1. Laboratuvar tetkikleri…":"التحاليل المخبرية…"
 };
 const accessible = {
  "Post-it'i taşı":"حرّك الملاحظة",
  "Post-it'i sürükleyerek veya ok tuşlarıyla taşı":"اسحب الملاحظة أو حرّكها بمفاتيح الأسهم",
  "Dişler – Ek açıklama":"تفاصيل إضافية عن الأسنان",
  "Geriatrik değerlendirme soruları":"أسئلة تقييم كبار السن",
  "GYA puanı 0 ile 6 arası":"درجة أنشطة الحياة اليومية الأساسية من 0 إلى 6",
  "EGYA puanı 0 ile 8 arası":"درجة أنشطة الحياة اليومية الأداتية من 0 إلى 8",
  "Form işlemleri":"إجراءات النموذج"
 };
 let enabled = false;
 const bindings = [];
 const feedback = new Map();
 // Plain text controls cannot contain <bdi>. Use RTL isolation there.
 const pair = (tr, ar = labels[tr]) => enabled && ar ? tr+" (\u2067"+ar+"\u2069)" : tr;
 function status(el, tr, ar) {
  feedback.set(el, [tr, ar]);
  el.textContent = pair(tr, ar);
 }
 function addLabel(el, ar) {
  if (!ar) return;
  const translation = document.createElement("bdi");
  translation.lang = "ar";
  translation.dir = "rtl";
  translation.className = "ar-label";
  translation.textContent = "("+ar+")";
  const control = el.querySelector("input,output");
  bindings.push(() => enabled ? el.insertBefore(translation, control) : translation.remove());
 }
 function attribute(el, attr, ar) {
  if (!ar) return;
  const original = el.getAttribute(attr);
  bindings.push(() => el.setAttribute(attr, pair(original, ar)));
 }
 function apply(on) {
  enabled = on;
  document.documentElement.classList.toggle("followup-ar", on);
  for (const link of document.querySelectorAll(".form-languages a")) {
   if ((link.id === "followupAr") === on) link.setAttribute("aria-current", "page");
   else link.removeAttribute("aria-current");
  }
  bindings.forEach(update => update());
  feedback.forEach(([tr, ar], el) => { el.textContent = pair(tr, ar); });
 }
 function init() {
  const nav = document.querySelector(".form-languages");
  const title = document.title;
  bindings.push(() => { document.title = enabled ? pair("Online Kontrol / Takip Formu")+" | İTF Geriatri" : title; });
  addLabel(document.querySelector(".notice"), "نسخة قيد التطوير. هذا النموذج غير معتمد مؤسسيًا لتسجيل بيانات المرضى. تُحفظ المسودة مؤقتًا في علامة التبويب هذه فقط ولا تُرسل البيانات إلى الخادم. لا تُدخل بيانات تعريفية أو صحية لمرضى حقيقيين دون موافقة المؤسسة.");
  // Only fixed interface labels, including the dynamically built question cards.
  const selectors = [
   ".pr-label", ".skip", ".topbar a", ".brand h1", ".brand p", "#scratchTitle", ".scratch-hint",
   "#scratchTransfer", ".section-head h2", ".form-section h3", ".form-section .section-hint",
   ".field > span", ".form-section button", ".status-card strong", ".geriatric-item strong",
   ".anthro-fields label", ".function-scores label", ".note-heading h2", ".note-heading p",
   ".toolbar button"
  ];
  for (const el of document.querySelectorAll(selectors.join(","))) {
   const tr = el.firstChild.textContent.trim();
   addLabel(el, labels[tr]);
  }
  for (const option of document.querySelectorAll(".form-paper option")) {
   const tr = option.textContent;
   // Implicit option values otherwise change with the displayed text.
   if (!option.hasAttribute("value")) option.value = tr;
   bindings.push(() => { option.textContent = pair(tr); });
  }
  for (const el of document.querySelectorAll("[placeholder]")) {
   const tr = el.placeholder;
   const ar = hints[tr] || labels[tr];
   if (el.id === "smokingNote" || el.id === "alcoholNote") {
    // These long single-line examples need room to wrap on a phone.
    const hint = document.createElement("small");
    hint.className = "input-hint";
    hint.textContent = tr;
    addLabel(hint, ar);
    bindings.push(() => {
     el.placeholder = enabled ? "" : tr;
     if (enabled) el.after(hint);
     else hint.remove();
    });
   } else if (el.closest(".status-card")) {
    bindings.push(() => { el.placeholder = enabled ? pair("Tarih, sonuç, not", ar) : tr; });
   } else attribute(el, "placeholder", ar);
  }
  for (const el of document.querySelectorAll(".form-paper [aria-label], #scratchDragHandle, .toolbar")) {
   const tr = el.getAttribute("aria-label");
   const name = tr.replace(/ (ayrıntısı|açıklaması|bölümünü sıfırla)$/, "");
   const ar = accessible[tr] || labels[name];
   if (!ar) continue;
   attribute(el, "aria-label", el.hasAttribute("data-reset-section") ? "امسح قسم "+ar :
    name === tr ? ar : "تفاصيل "+ar);
  }
  const handle = document.getElementById("scratchDragHandle");
  attribute(handle, "title", accessible[handle.title]);
  for (const input of document.querySelectorAll('textarea, input[data-save]:is([type="text"],:not([type]))')) {
   if (input.inputMode !== "numeric") bindings.push(() => enabled ? input.dir = "auto" : input.removeAttribute("dir"));
  }
  const saved = document.getElementById("saveStatus");
  status(saved, saved.textContent, labels[saved.textContent]);
  apply(new URLSearchParams(location.search).get("lang") === "tr-ar");
  nav.addEventListener("click", event => {
   const link = event.target.closest("a");
   if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
   // Keep the same controls and all unsaved edits, even without sessionStorage.
   event.preventDefault();
   apply(link.id === "followupAr");
   try { history.replaceState(history.state, "", link.href); } catch (_) {}
  });
 }
 return {init, pair, status};
})();
