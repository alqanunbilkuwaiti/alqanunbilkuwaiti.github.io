(function(){"use strict";
var root=document.getElementById("dlRoot");if(!root)return;
var kind=root.getAttribute("data-kind");
var lang="ar";try{if(localStorage.getItem("qbk-lang")==="en")lang="en"}catch(e){}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CATS={all:["الكل","All"],labour:["عمل وإقامة","Labour & residency"],rent:["إيجارات وعقار","Rent & property"],debts:["ديون وأوراق تجارية","Debts & commercial papers"],civil:["مدني وتجاري","Civil & commercial"],family:["أحوال شخصية","Personal status"],criminal:["جزائي","Criminal"],general:["تقاضي عام","General litigation"],gov:["حكومة وخدمات","Government & services"],justice:["قضاء وعدل","Justice"],work:["عمل وإقامة","Labour & residency"],trade:["تجارة ومال","Trade & finance"],society:["مجتمع وخدمات","Society & services"]};
var TERMS=[
["labour","مخالصة","Clearance","ورقة توقّع إنك استلمت مستحقاتك وما لك شي بعدها؛ لا توقّعها قبل كشف مكتوب بندًا بندًا وإثبات الدفع.","A paper stating you received your entitlements; do not sign before an itemised statement and proof of payment.","قانون العمل م51 و53 و70 و73 و115","Labour Law Arts. 51, 53, 70, 73 & 115"],
["labour","مكافأة نهاية خدمة","End-of-service gratuity","مبلغ تستحقه عند انتهاء خدمتك بحسب أجرك ومدة خدمتك وسبب الإنهاء.","A sum due when service ends, based on wage, service length and reason for termination.","قانون العمل م51–53","Labour Law Arts. 51–53"],
["labour","بدل إخطار","Pay in lieu of notice","مبلغ يدفعه من أنهى العقد غير محدد المدة دون مراعاة مهلة الإخطار.","Pay owed when an indefinite contract is ended without observing notice.","قانون العمل م44","Labour Law Art. 44"],
["labour","فصل تعسفي","Arbitrary dismissal","إنهاء الخدمة دون مبرر أو بسبب مطالبة العامل بحقوقه أو النقابة أو الجنس أو الأصل أو الدين.","Ending service without justification or for claiming rights, union activity, sex, origin or religion.","قانون العمل م41 و46","Labour Law Arts. 41 & 46"],
["labour","بلاغ تغيب","Absence report","بلاغ يسجله صاحب العمل بغياب العامل؛ إن كان كيديًا أو أثناء منازعة قائمة جاز التظلم منه.","An employer report of worker absence; a malicious report or one during a pending dispute may be objected to.","قرار الهيئة 842/2015","Authority Decision 842/2015"],
["labour","كفيل","Sponsor","صاحب العمل أو الجهة التي على كفالتها إقامة العامل وعمله.","The employer or body sponsoring a worker's residency and work.","قانون إقامة الأجانب م19 و27","Aliens' Residency Law Arts. 19 & 27"],
["labour","تحويل راتب","Salary transfer","دفع مستحقات العامل في حسابه لدى مؤسسة مالية محلية، وهو ملزم لمن يستخدم خمسة عمال فأكثر.","Paying entitlements into the worker's local financial account; obligatory with five or more workers.","قانون العمل م57","Labour Law Art. 57"],
["labour","إجازة سنوية","Annual leave","إجازة مدفوعة الأجر يستحقها العامل عن كل سنة خدمة، ويستحق بدلًا نقديًا عن رصيدها عند انتهاء العقد.","Paid leave earned for each year of service, with cash for the balance when the contract ends.","قانون العمل م70 و73","Labour Law Arts. 70 & 73"],
["rent","أجرة مثل","Fair rent","الأجرة العادلة لمثل العين المؤجرة، تُطلب من محكمة منازعات الإيجار عند عدم الاتفاق دوريًا.","Fair rent for a comparable property, sought from the Rent Disputes Court absent periodic agreement.","قانون تأجير العقارات م11","Rentals Law Art. 11"],
["rent","براءة ذمة","Clearance of liability","إقرار مكتوب بأن ذمتك بريئة، كإقرار المالك عند تسليم المفتاح وسلامة العين.","Written acknowledgment that you owe nothing, such as on key handover.","قانون تأجير العقارات م23","Rentals Law Art. 23"],
["rent","إخلاء","Eviction","إلزام شاغل العين بتركها وتسليمها لسبب يقرره القانون أو العقد.","Requiring an occupant to leave and hand over property for a legal or contractual ground.","قانون تأجير العقارات","Rentals Law"],
["rent","تأجير من الباطن","Subletting","أن يؤجر المستأجر العين لغيره؛ ويحتاج إذنًا كتابيًا صريحًا من المؤجر.","A tenant letting the property to another; it needs the landlord's express written permission.","قانون تأجير العقارات م14 و20","Rentals Law Arts. 14 & 20"],
["debts","شيك مرتجع","Returned cheque","شيك رفض البنك صرفه، كعدم وجود رصيد؛ احتفظ بإفادة الارتجاع.","A cheque the bank refused to pay, e.g. for lack of funds; keep the return memo.","قانون الجزاء م237","Penal Law Art. 237"],
["debts","سند لأمر","Promissory note","تعهد مكتوب بدفع مبلغ معين لشخص معين في تاريخ معين.","A written undertaking to pay a fixed sum to a named person on a set date.","قانون التجارة م506 و509","Commercial Law Arts. 506 & 509"],
["debts","بروتستو","Protest","محضر رسمي يثبت امتناع المدين عن وفاء ورقة تجارية عند تقديمها.","Official record of refusal to pay a commercial paper when presented.","قانون التجارة","Commercial Law"],
["debts","أمر أداء","Payment order","طريق سريع للمطالبة بدين ثابت بالكتابة وحال الأداء ومعين المقدار.","A fast route to claim a written, due and fixed debt.","قانون المرافعات م166","Civil Procedure Art. 166"],
["debts","حجز تحفظي","Precautionary attachment","حجز مؤقت على أموال المدين حتى لا يتصرف فيها ويضيع حق الدائن.","Temporary attachment so the debtor cannot dispose of assets and defeat the creditor.","قانون المرافعات","Civil Procedure Law"],
["debts","تنفيذ","Enforcement","إجبار المدين على الوفاء بعد حكم أو سند تنفيذي، ومنه الحجز عند الامتناع.","Compelling payment after judgment or an executory title, including attachment.","قانون المرافعات","Civil Procedure Law"],
["civil","عربون","Earnest money","مبلغ عند إبرام العقد وهو في الأصل ثمن خيار العدول.","A sum on contracting, in principle the price of withdrawing.","القانون المدني م74–77","Civil Code Arts. 74–77"],
["civil","عيب خفي","Hidden defect","عيب موجود وقت البيع لا يظهر بالفحص العادي وينقص قيمة الشيء أو نفعه.","A defect at sale, not visible on ordinary inspection, reducing value or usefulness.","القانون المدني م489–496","Civil Code Arts. 489–496"],
["civil","وكالة","Power of attorney","تفويض مكتوب لشخص للتصرف نيابة عنك في أمور محددة؛ اقرأ نطاقها قبل التوقيع.","Written authority to act for you in defined matters; read its scope before signing.","القانون المدني م701 و702","Civil Code Arts. 701 & 702"],
["civil","تقادم","Limitation","سقوط الحق في الدعوى بمضي مدة يحددها القانون.","Loss of the right to sue after a statutory period.","القانون المدني وقانون العمل م144","Civil Code; Labour Law Art. 144"],
["civil","تعويض","Compensation","مبلغ يجبر ضررًا لحق بالشخص بسبب فعل أو إخلال بالتزام.","Money redressing harm caused by an act or breach of obligation.","القانون المدني","Civil Code"],
["civil","شرط جزائي","Liquidated damages clause","مبلغ أو أثر يتفق عليه الطرفان مقدمًا عند الإخلال بالعقد.","A sum or consequence agreed in advance for breach of contract.","القانون المدني","Civil Code"],
["family","حضانة","Custody","رعاية الصغير وتربيته ممن له الحق قانونًا مع مراعاة مصلحة المحضون.","Care and upbringing of a child by the person legally entitled, in the child's interest.","قانون الأحوال الشخصية","Personal Status Law"],
["family","نفقة","Maintenance","مبلغ للطعام والكسوة والسكن وما يلزم من يقضى له بها بحسب حال الملزم.","Money for food, clothing, housing and necessities according to the payer's means.","قانون الأحوال الشخصية","Personal Status Law"],
["family","خلع","Khul'","فرقة بين الزوجين بتراضيهما على بدل تدفعه الزوجة وفق أحكام القانون.","Separation by agreement for consideration paid by the wife under the law.","قانون الأحوال الشخصية","Personal Status Law"],
["family","عدة","Waiting period","مدة تنتظرها المرأة بعد الفرقة قبل الزواج بآخر وفق أحكام القانون.","Period a woman waits after separation before remarrying, under the law.","قانون الأحوال الشخصية","Personal Status Law"],
["criminal","شكوى","Complaint","طلب المجني عليه تحريك الدعوى الجزائية في الجرائم التي يشترط القانون فيها شكوى.","Victim's request to bring a criminal case where the law requires a complaint.","قانون الإجراءات الجزائية م109","Criminal Procedure Art. 109"],
["criminal","صلح جزائي","Criminal reconciliation","عفو المجني عليه أو تصالحه مع المتهم في جرائم محددة يسمح القانون فيها بذلك.","Victim pardon or settlement with the accused in specified offences.","قانون الإجراءات الجزائية م240 و241","Criminal Procedure Arts. 240 & 241"],
["criminal","جنحة وجناية","Misdemeanour and felony","تصنيف الجريمة بحسب جسامتها والعقوبة المقررة لها، ويؤثر في المحكمة والإجراءات.","Classification by seriousness and penalty, affecting court and procedure.","قانون الجزاء","Penal Law"],
["criminal","كفالة","Bail / surety","ضمان مالي أو شخصي للإفراج أو الحضور أو تنفيذ التزام بحسب نوعه.","Financial or personal guarantee for release, attendance or an obligation.","قوانين الإجراءات والمرافعات","Procedure laws"],
["general","استئناف","Appeal","الطعن على حكم أول درجة أمام محكمة الاستئناف لإعادة نظر النزاع.","Challenging a first-instance judgment before the Court of Appeal.","قانون المرافعات","Civil Procedure Law"],
["general","تمييز","Cassation","أعلى درجة طعن على الأحكام أمام محكمة التمييز لمراجعة تطبيق القانون.","Highest appeal to the Court of Cassation to review application of law.","قانون محكمة التمييز","Court of Cassation Law"],
["general","تظلم","Objection","اعتراض رسمي على قرار أو بلاغ أمام الجهة المختصة قبل المحكمة أحيانًا.","Formal objection to a decision or report before the competent body.","بحسب الجهة والقانون","Depends on authority and law"],
["general","خبرة","Court expertise","ندب المحكمة خبيرًا فنيًا لفحص مسألة تحتاج تخصصًا وتقديم تقرير.","Court appointment of a technical expert to examine and report.","قانون الخبرة 40/1980","Expertise Law 40/1980"],
["general","إنذار رسمي","Formal warning","إخطار موثق يثبت المطالبة أو التنبيه وتاريخه قبل اتخاذ إجراء.","Documented notice proving a demand or warning and its date.","قانون المرافعات","Civil Procedure Law"],
["general","سند تنفيذي","Executory title","محرر أو حكم يصلح أساسًا للتنفيذ الجبري دون دعوى جديدة في أصل الحق.","Document or judgment enforceable directly without a new claim on the merits.","قانون المرافعات","Civil Procedure Law"],
["general","اختصاص","Jurisdiction","سلطة محكمة أو جهة نظر نوع معين من المنازعات أو في مكان معين.","Authority of a court or body over a type or place of dispute.","قوانين التنظيم القضائي والمرافعات","Judiciary and procedure laws"],
["general","حكم نهائي","Final judgment","حكم استنفد طرق الطعن العادية أو فاتت مواعيدها فصار واجب التنفيذ بحسب الأحوال.","Judgment no longer open to ordinary appeal, enforceable as applicable.","قانون المرافعات","Civil Procedure Law"]
];
var LINKS=[
["justice","بوابة العدل — الاستعلام برقم القضية الآلي","Justice Portal — Case Inquiry by Automated Number","الاستعلام القضائي برقم القضية الآلي من وزارة العدل.","Judicial inquiry by automated case number from the Ministry of Justice.","https://eservices.moj.gov.kw/searchPages/searchCases.jsp"],
["justice","وزارة العدل","Ministry of Justice","خدمات المحاكم والاستعلام عن القضايا والتنفيذ والتوثيق.","Court services, case inquiry, execution and notarisation.","https://www.moj.gov.kw"],
["justice","النيابة العامة","Public Prosecution","البلاغات والشكاوى والعرائض وخدمات النيابة الإلكترونية.","Reports, complaints, petitions and prosecution e-services.","https://pp.moj.gov.kw"],
["work","الهيئة العامة للقوى العاملة","Public Authority for Manpower","أذونات العمل والشكاوى العمالية وخدمات القطاع الأهلي.","Work permits, labour complaints and private-sector services.","https://www.manpower.gov.kw"],
["work","وزارة الداخلية","Ministry of Interior","الإقامة والمرور والبلاغات وخدمات الداخلية الإلكترونية.","Residency, traffic, reports and Interior e-services.","https://www.moi.gov.kw"],
["gov","بوابة الكويت الإلكترونية","Kuwait Government Portal","مدخل الخدمات الحكومية الإلكترونية في دولة الكويت.","Gateway to Kuwait government e-services.","https://e.gov.kw"],
["gov","تطبيق سهل","Sahel App","التطبيق الحكومي الموحد لخدمات الجهات وإشعاراتها ومواعيدها.","Unified government app for services, notifications and appointments.","https://sahel.paci.gov.kw"],
["gov","منصة متى","Meta Platform","حجز مواعيد الجهات الحكومية.","Booking government appointments.","https://meta.e.gov.kw"],
["gov","الهيئة العامة للمعلومات المدنية","Public Authority for Civil Information","البطاقة المدنية والعنوان والهوية الرقمية.","Civil ID, address and digital identity.","https://services.paci.gov.kw"],
["trade","وزارة التجارة والصناعة","Ministry of Commerce & Industry","التراخيص التجارية وحماية المستهلك وخدمات الشركات.","Commercial licences, consumer protection and company services.","https://www.moci.gov.kw"],
["trade","المؤسسة العامة للتأمينات الاجتماعية","Public Institution for Social Security","المعاشات والتأمينات الاجتماعية وخدمات المشتركين والمتقاعدين.","Pensions, social insurance and subscriber services.","https://www.pifss.gov.kw"],
["society","بلدية الكويت","Kuwait Municipality","تراخيص البناء والمخالفات وخدمات البلدية.","Building licences, violations and municipal services.","https://www.baladia.gov.kw"],
["society","وزارة الشؤون الاجتماعية","Ministry of Social Affairs","خدمات الشؤون الاجتماعية والجمعيات والرعاية.","Social affairs, associations and welfare services.","https://www.mosa.gov.kw"],
["society","وزارة الصحة","Ministry of Health","الخدمات الصحية والمواعيد والمعلومات الرسمية.","Health services, appointments and official information.","https://www.moh.gov.kw"],
["society","الهيئة العامة للبيئة","Environment Public Authority","التراخيص والاشتراطات والمخالفات البيئية.","Environmental licences, requirements and violations.","https://epa.gov.kw"]
];
var T=lang==="en"?{search:kind==="dictionary"?"Search a term…":"Search an authority…",count:function(n){return n+" result(s)"},empty:"No matching results.",open:"Open official website",ref:"Reference"}:{search:kind==="dictionary"?"ابحث عن مصطلح… مثال: مخالصة":"ابحث عن جهة… مثال: العدل",count:function(n){return n+" نتيجة"},empty:"لا توجد نتائج مطابقة.",open:"افتح الموقع الرسمي",ref:"المرجع"};
var data=kind==="dictionary"?TERMS:LINKS;
var cats=["all"];data.forEach(function(x){if(cats.indexOf(x[0])<0)cats.push(x[0])});
var state={q:"",cat:"all"};
function render(){
 var list=data.filter(function(x){return(state.cat==="all"||x[0]===state.cat)&&(x.join(" ").toLowerCase().indexOf(state.q.toLowerCase())>=0)});
 var h='<div class="dl-tools"><input class="dl-search" id="dlSearch" type="search" placeholder="'+esc(T.search)+'" value="'+esc(state.q)+'" aria-label="'+esc(T.search)+'">';
 cats.forEach(function(c){h+='<button type="button" class="dl-chip'+(state.cat===c?" on":"")+'" data-cat="'+c+'">'+esc(CATS[c][lang==="en"?1:0])+'</button>'});
 h+='<span class="dl-count">'+esc(T.count(list.length))+'</span></div>';
 if(!list.length)h+='<p>'+esc(T.empty)+'</p>';
 h+='<div class="dl-grid">';
 list.forEach(function(x){
  if(kind==="dictionary"){h+='<article class="dl-card"><h3>'+esc(x[lang==="en"?2:1])+'</h3><p>'+esc(x[lang==="en"?4:3])+'</p><span class="dl-ref">'+esc(T.ref)+': '+esc(x[lang==="en"?6:5])+'</span></article>'}
  else{h+='<article class="dl-card"><h3>'+esc(x[lang==="en"?2:1])+'</h3><p>'+esc(x[lang==="en"?4:3])+'</p><div class="dl-domain">'+esc(x[5].replace("https://",""))+'</div><a class="dl-link" href="'+esc(x[5])+'" target="_blank" rel="noopener noreferrer">'+esc(T.open)+' ↗</a></article>'}
 });
 h+='</div>';root.innerHTML=h;
 var s=document.getElementById("dlSearch");s.addEventListener("input",function(){state.q=s.value;var pos=s.selectionStart;render();var n=document.getElementById("dlSearch");n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}});
 root.querySelectorAll("[data-cat]").forEach(function(b){b.addEventListener("click",function(){state.cat=b.getAttribute("data-cat");render()})});
}
render();
new MutationObserver(function(){var nl=document.documentElement.lang==="en"?"en":"ar";if(nl!==lang){lang=nl;T=lang==="en"?{search:kind==="dictionary"?"Search a term…":"Search an authority…",count:function(n){return n+" result(s)"},empty:"No matching results.",open:"Open official website",ref:"Reference"}:{search:kind==="dictionary"?"ابحث عن مصطلح… مثال: مخالصة":"ابحث عن جهة… مثال: العدل",count:function(n){return n+" نتيجة"},empty:"لا توجد نتائج مطابقة.",open:"افتح الموقع الرسمي",ref:"المرجع"};render()}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
