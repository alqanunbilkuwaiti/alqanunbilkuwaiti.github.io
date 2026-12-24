/* بوابة القانون بالكويتي — الحساب، تصفح الملفات، المعاينة، المفضلة، التنبيهات، طلب ملف */
(function () {
  "use strict";
  var pdfViewSeq = 0;

  /* ---------- نصوص ديناميكية (عربي / English) ---------- */
  var PORTAL_I18N = {
    ar: {
      authLoginTab: "تسجيل الدخول", authRegisterTab: "إنشاء حساب",
      authTitle: "حسابك في البوابة",
      authTitleSub: "سجّل الدخول إلى حسابك.",
      authNameLabel: "الاسم الكامل", authNamePh: "اكتب اسمك الكامل",
      authEmailLabel: "البريد الإلكتروني", authEmailPh: "example@mail.com",
      authPassLabel: "كلمة المرور", authPassPh: "6 أحرف على الأقل",
      authLoginBtn: "دخول", authRegisterBtn: "إنشاء الحساب",
      authGoogleBtn: "المتابعة عبر Google", authOr: "أو",
      authReset: "نسيت كلمة المرور؟",
      authResetSent: "أرسلنا رابط إعادة التعيين إلى بريدك — تفقد صندوق الوارد.",
      authComingSoon: "للتسجيل أو الاستفسار راسلنا واتساب.",
      authErrorDefault: "حدث خطأ — حاول مرة أخرى.",
      errEmailInUse: "هذا البريد مسجَّل من قبل — جرّب تسجيل الدخول.",
      errWeakPass: "كلمة المرور ضعيفة — 6 أحرف على الأقل.",
      errInvalidEmail: "البريد الإلكتروني غير صحيح.",
      errWrongPass: "كلمة المرور غير صحيحة.",
      errUserNotFound: "لا يوجد حساب بهذا البريد — أنشئ حسابًا جديدًا.",
      errPopupClosed: "أُغلقت نافذة Google قبل إكمال التسجيل.",
      errTooMany: "محاولات كثيرة — انتظر قليلًا ثم حاول.",
      acctTitle: "حسابي", acctEmailLabel: "البريد الإلكتروني", acctNameLabel: "الاسم",
      acctSubLabel: "حالة الاشتراك", subNone: "غير مشترك",
      subAdmin: "مدير الموقع — مزايا كاملة", subActive: "مشترك حتى",
      subExpired: "انتهى الاشتراك", subUnknown: "—", acctLogout: "تسجيل الخروج",
      subPriceTbd: "مزايا الاشتراك: الاطلاع الكامل على ملفات البوابة وأحكام التمييز.",
      subWaBtn: "سجّل عبر واتساب", subWaNote: "للتسجيل راسلنا واتساب.",
      previewShow: "معاينة الصفحة الأولى", previewHide: "إخفاء المعاينة",
      previewSoon: "المعاينة تُجهز — ستظهر هنا قريبًا.",
      previewLimitGuest: "الاطلاع الكامل على ملفات البوابة للمشتركين — اشترك للمتابعة.",
      previewLimitRegistered: "الاطلاع الكامل على ملفات البوابة للمشتركين — اشترك للمتابعة.",
      fullBtn: "تنزيل Word الكامل", pdfBtn: "اطّلاع كامل PDF", pdfOpen: "فتح PDF في نافذة جديدة", pdfOpening: "جارٍ فتح الملف كاملًا داخل الصفحة…", pdfPages: "الملف كاملًا — مرّر لقراءة الصفحات", pdfViewFailed: "تعذّر عرض الملف داخل الصفحة الآن — استخدم زر تنزيل Word الكامل أو حاول مرة أخرى.",
      lockedNote: "الملف الكامل للمشتركين.",
      lockedLogin: "سجّل الدخول واشترك للحصول على الملف الكامل.",
      deliverySoon: "تسليم الملف الكامل يُجهز الآن — راسلنا واتساب وسنرسله لك.",
      deliveryWa: "طلب الملف عبر واتساب",
      downloadPreparing: "جارٍ تجهيز ملفك…",
      downloadLimitReached: "بلغت حد التنزيلات اليومي لحسابك — حاول غدًا، أو راسلنا واتساب إن احتجت ملفًا عاجلًا.",
      downloadFailed: "تعذّر تجهيز الملف الآن — حاول مرة أخرى أو راسلنا واتساب.",
      latestEmpty: "مذكرات وصيغ وأحكام من واقع العمل القانوني في الكويت، مع معاينة للصفحة الأولى والملف الكامل للمشتركين.",
      gridEmpty: "لا توجد ملفات مطابقة لبحثك — جرّب كلمة أخرى أو امسح الفلاتر، أو اطلب الملف من الأسفل.",
      comingSoonFiles: "مكتبة المذكرات والصيغ والأحكام",
      comingSoonFilesText: "تصفّح المعاينة المجانية، والملف الكامل بصيغة Word للمشتركين. للتسجيل راسلنا واتساب.",
      catalogSoon: "ملفات البوابة تُجهز الآن وستظهر هنا قريبًا. يمكنك إنشاء حسابك وطلب ملف بعينه، وسنعلمك عند إتاحته.",
      catalogRetry: "إعادة المحاولة",
      catalogLoading: "جارٍ تحميل ملفات البوابة…",
      portalTitle: "بوابة القانون بالكويتي",
      portalSub: "مكتبة المذكرات والصيغ القانونية",
      portalDesc: "قريبًا.",
      portalDescAdmin: "مذكرات وصحف وحافظات وأحكام من واقع العمل القانوني في الكويت — منسقة وجاهزة للاستخدام، مع معاينة الصفحة الأولى والاطّلاع الكامل PDF وتنزيل Word الكامل.",
      portalVerifyBadge: "منسقة ومتحققة",
      portalSearchPh: "ابحث: موضوع المذكرة أو المادة أو حكم التمييز…",
      portalSearchAria: "بحث في ملفات البوابة",
      portalFiltersAria: "فروع ملفات البوابة",
      portalAll: "الكل", portalBranchLabel: "الفرع:",
      portalTypeLabel: "النوع:", portalTypeAll: "كل الأنواع", portalTypeAria: "نوع الملف",
      portalSubjectLabel: "الموضوع:", portalSubjectAll: "كل الموضوعات", portalSubjectAria: "موضوع الملف",
      portalSortLabel: "الترتيب:", portalSortAria: "ترتيب النتائج",
      sortImportance: "الأهمية", sortTitle: "العنوان", sortNewest: "الأحدث أولًا",
      advTitle: "بحث متقدم في الأحكام", advAppealNo: "رقم الطعن", advAppealYear: "سنة الطعن",
      advYear: "سنة الملف", advCriterion: "معيار البحث",
      critAll: "كل الحقول", critTitle: "العنوان والموضوع", critSummary: "النبذة",
      critKeywords: "الكلمات المفتاحية", critArticles: "المواد", critCassation: "أرقام الطعون",
      advNote: "رقم الطعن وسنته من أرقام التمييز المسجلة في بيانات الملف، وسنة الملف هي السنة الظاهرة في عنوانه أو موضوعه.",
      subjectsPanelTitle: "المواضيع", subjectSearchPh: "ابحث عن موضوع…", letterAll: "الكل",
      distTitle: "توزيع الملفات", distBranches: "الفروع", distTypes: "الأنواع", distTotal: "المجموع",
      metaBranch: "الفرع", metaType: "النوع", metaSubject: "الموضوع", metaYear: "سنة الملف",
      metaAppeal: "أرقام الطعون", metaRef: "مرجع الملف", metaSummary: "نبذة الملف",
      clearFilters: "مسح البحث والفلاتر",
      latestTitle: "ملفات مختارة", latestDesc: "مذكرات وصيغ وأحكام مختارة من البوابة.",
      resultsTitle: "نتائج التصفح والبحث",
      portalFilesTitle: "ملفات البوابة",
      portalNoteTitle: "مزايا البوابة",
      portalNote1: "معاينة مجانية للصفحة الأولى، والاطلاع الكامل للمشتركين.",
      portalNote2: "الملف الكامل والاطلاع الكامل على أحكام التمييز للمشتركين.",
      portalNote3: "الملفات بصيغة Word قابلة للتعديل وجاهزة للاستخدام.",
      portalNote4: "المحتوى توعية عامة وليس استشارة قانونية.",
      resultsCount: "ملف", resultsShowing: "عرض", resultsOf: "من",
      showMore: "عرض المزيد",
      favTitle: "مفضلتي", recentTitle: "آخر ما شاهدت",
      favAdd: "أضف إلى المفضلة", favRemove: "أزل من المفضلة",
      favAdded: "أُضيف إلى مفضلتك.", favRemoved: "أُزيل من مفضلتك.",
      articlesLabel: "المواد:", cassationLabel: "أحكام التمييز:",
      topicLink: "موضوع مرتبط",
      voiceAria: "بحث صوتي", voiceListening: "تحدث الآن…",
      voiceUnsupported: "البحث الصوتي غير متاح في متصفحك — اكتب بحثك بدلًا من ذلك.",
      voiceError: "لم نسمعك جيدًا — حاول مرة أخرى أو اكتب بحثك.",
      alertsTitle: "تنبيهات الفروع", alertsAria: "فروع التنبيهات",
      alertsDesc: "اختر الفروع التي تهمك، وسنعلمك عند إضافة ملفات جديدة فيها.",
      alertsSaved: "حُفظت تنبيهاتك.",
      alertsSavedGuest: "حُفظ اختيارك على هذا الجهاز — سجّل الدخول ليصلك التنبيه على حسابك.",
      requestTitle: "طلب ملف",
      requestDesc: "لم تجد الملف الذي تبحث عنه؟ اطلبه وسنسعى لتوفيره لك.",
      requestBranchLabel: "الفرع", requestDetailsLabel: "وصف الملف المطلوب",
      requestDetailsPh: "مثال: مذكرة دفاع في دعوى تعويض عن إصابة عمل",
      requestEmailLabel: "بريدك الإلكتروني للرد عليك",
      requestSubmit: "إرسال الطلب", requestWa: "إرسال الطلب عبر واتساب",
      requestMail: "إرسال الطلب بالبريد",
      requestNeedDetails: "اكتب وصف الملف الذي تطلبه أولًا.",
      requestSending: "جارٍ إرسال طلبك…",
      requestSent: "وصلنا طلبك — سنرد عليك قريبًا بإذن الله.",
      feedbackNeed: "اكتب ملاحظتك أولًا.", feedbackSending: "جارٍ إرسال ملاحظتك…", feedbackSent: "وصلتنا ملاحظتك — شكرًا لك.", feedbackFallback: "تعذر الإرسال المباشر — أرسل ملاحظتك عبر واتساب.", waMsgFeedback: "مرحبًا، ملاحظتي على بوابة القانون بالكويتي: ",
      requestFallback: "تعذّر إرسال الطلب من هنا الآن — أرسله واتساب أو بالبريد وسنرد عليك.",
      requestBranchAny: "أي فرع / غير متأكد",
      closeAria: "إغلاق",
      waMsgSub: "مرحبًا، أرغب في التسجيل في بوابة القانون بالكويتي.",
      waMsgSubEmail: "مرحبًا، أرغب في التسجيل في بوابة القانون بالكويتي. بريد حسابي: ",
      waMsgFile: "مرحبًا، أرغب في الحصول على الملف الكامل: ",
      waMsgRequest: "مرحبًا، أطلب ملفًا من بوابة القانون بالكويتي: ",
      mailSubjectRequest: "طلب ملف من بوابة القانون بالكويتي",
      noAccount: "سجّل الدخول أولًا لعرض حالة اشتراكك."
    },
    en: {
      authLoginTab: "Log in", authRegisterTab: "Create account",
      authTitle: "Your portal account",
      authTitleSub: "Sign in to your account.",
      authNameLabel: "Full name", authNamePh: "Type your full name",
      authEmailLabel: "Email address", authEmailPh: "example@mail.com",
      authPassLabel: "Password", authPassPh: "At least 6 characters",
      authLoginBtn: "Log in", authRegisterBtn: "Create account",
      authGoogleBtn: "Continue with Google", authOr: "or",
      authReset: "Forgot your password?",
      authResetSent: "We sent a password-reset link to your email — check your inbox.",
      authComingSoon: "Message us on WhatsApp to register or ask a question.",
      authErrorDefault: "Something went wrong — please try again.",
      errEmailInUse: "This email is already registered — try logging in.",
      errWeakPass: "Password is too weak — at least 6 characters.",
      errInvalidEmail: "The email address is not valid.",
      errWrongPass: "The password is incorrect.",
      errUserNotFound: "No account with this email — create a new account.",
      errPopupClosed: "The Google window was closed before sign-in finished.",
      errTooMany: "Too many attempts — wait a little and try again.",
      acctTitle: "My account", acctEmailLabel: "Email address", acctNameLabel: "Name",
      acctSubLabel: "Subscription status", subNone: "Not subscribed",
      subAdmin: "Site administrator — full benefits", subActive: "Subscribed until",
      subExpired: "Subscription expired", subUnknown: "—", acctLogout: "Log out",
      subPriceTbd: "Subscriber benefits: full access to the portal files and cassation judgments.",
      subWaBtn: "Register via WhatsApp", subWaNote: "Message us on WhatsApp to register.",
      previewShow: "Preview first page", previewHide: "Hide preview",
      previewSoon: "The preview is being prepared — it will appear here soon.",
      previewLimitGuest: "Full access to the portal files is for subscribers — subscribe to continue.",
      previewLimitRegistered: "Full access to the portal files is for subscribers — subscribe to continue.",
      fullBtn: "Download full Word", pdfBtn: "Full PDF view", pdfOpen: "Open PDF in a new window", pdfOpening: "Opening the full file inside the page…", pdfPages: "Full file — scroll to read the pages", pdfViewFailed: "Could not display the file inside the page — use Download full Word or try again.",
      lockedNote: "The full file is for subscribers.",
      lockedLogin: "Log in and subscribe to get the full file.",
      deliverySoon: "Full-file delivery is being prepared — message us on WhatsApp and we will send it to you.",
      deliveryWa: "Request the file on WhatsApp",
      downloadPreparing: "Preparing your file…",
      downloadLimitReached: "You have reached your daily download limit — try tomorrow, or message us on WhatsApp for an urgent file.",
      downloadFailed: "We could not prepare the file now — try again or message us on WhatsApp.",
      latestEmpty: "Memos, forms and judgments from real legal practice in Kuwait, with a first-page preview and the full file for subscribers.",
      gridEmpty: "No files match your search — try another word, clear the filters, or request the file below.",
      comingSoonFiles: "Library of Memos, Forms and Judgments",
      comingSoonFilesText: "Browse the free preview; the full Word file is for subscribers. Message us on WhatsApp to register.",
      catalogSoon: "The portal files are being prepared and will appear here soon. You can create your account and request a specific file, and we will let you know when it is available.",
      catalogRetry: "Try again",
      catalogLoading: "Loading the portal files…",
      portalTitle: "Al-Qanun Bil-Kuwaiti Portal",
      portalSub: "Library of Legal Memos and Forms",
      portalDesc: "Coming soon.",
      portalDescAdmin: "Memos, petitions, bundles and judgments from real legal practice in Kuwait — formatted and ready to use, with first-page preview, full PDF viewing and full Word download.",
      portalVerifyBadge: "Formatted and verified",
      portalSearchPh: "Search: memo subject, article or cassation judgment…",
      portalSearchAria: "Search the portal files",
      portalFiltersAria: "Portal file branches",
      portalAll: "All", portalBranchLabel: "Branch:",
      portalTypeLabel: "Type:", portalTypeAll: "All types", portalTypeAria: "File type",
      portalSubjectLabel: "Subject:", portalSubjectAll: "All subjects", portalSubjectAria: "File subject",
      portalSortLabel: "Sort:", portalSortAria: "Sort results",
      sortImportance: "Importance", sortTitle: "Title", sortNewest: "Newest first",
      advTitle: "Advanced judgment search", advAppealNo: "Appeal number", advAppealYear: "Appeal year",
      advYear: "File year", advCriterion: "Search criterion",
      critAll: "All fields", critTitle: "Title and subject", critSummary: "Summary",
      critKeywords: "Keywords", critArticles: "Articles", critCassation: "Appeal numbers",
      advNote: "Appeal number and year come from the cassation numbers recorded in the file data; the file year is the year shown in its title or subject.",
      subjectsPanelTitle: "Subjects", subjectSearchPh: "Search subjects…", letterAll: "All",
      distTitle: "File distribution", distBranches: "Branches", distTypes: "Types", distTotal: "Total",
      metaBranch: "Branch", metaType: "Type", metaSubject: "Subject", metaYear: "File year",
      metaAppeal: "Appeal numbers", metaRef: "File reference", metaSummary: "File summary",
      clearFilters: "Clear search and filters",
      latestTitle: "Selected files", latestDesc: "Selected memos, forms and judgments from the portal.",
      resultsTitle: "Browse and search results",
      portalFilesTitle: "Portal files",
      portalNoteTitle: "Portal benefits",
      portalNote1: "A free first-page preview, with full access for subscribers.",
      portalNote2: "The full file and full access to cassation judgments for subscribers.",
      portalNote3: "Files are editable Word documents, ready to use.",
      portalNote4: "Content is general legal awareness, not legal advice.",
      resultsCount: "files", resultsShowing: "Showing", resultsOf: "of",
      showMore: "Show more",
      favTitle: "My favourites", recentTitle: "Recently viewed",
      favAdd: "Add to favourites", favRemove: "Remove from favourites",
      favAdded: "Added to your favourites.", favRemoved: "Removed from your favourites.",
      articlesLabel: "Articles:", cassationLabel: "Cassation:",
      topicLink: "Related topic",
      voiceAria: "Voice search", voiceListening: "Speak now…",
      voiceUnsupported: "Voice search is not available in your browser — type your search instead.",
      voiceError: "We did not hear you clearly — try again or type your search.",
      alertsTitle: "Branch alerts", alertsAria: "Alert branches",
      alertsDesc: "Choose the branches you care about and we will let you know when new files are added.",
      alertsSaved: "Your alerts are saved.",
      alertsSavedGuest: "Your choice is saved on this device — log in so alerts reach your account.",
      requestTitle: "Request a file",
      requestDesc: "Could not find the file you need? Request it and we will do our best to provide it.",
      requestBranchLabel: "Branch", requestDetailsLabel: "Describe the file you need",
      requestDetailsPh: "Example: defence memo in a work-injury compensation claim",
      requestEmailLabel: "Your email for our reply",
      requestSubmit: "Send request", requestWa: "Send the request on WhatsApp",
      requestMail: "Send the request by email",
      requestNeedDetails: "Please describe the file you are requesting first.",
      requestSending: "Sending your request…",
      requestSent: "We received your request — we will reply soon.",
      feedbackNeed: "Please write your note first.", feedbackSending: "Sending your feedback…", feedbackSent: "We received your feedback — thank you.", feedbackFallback: "Direct sending failed — send your feedback via WhatsApp.", waMsgFeedback: "Hello, my feedback on the Al-Qanun Bil-Kuwaiti Portal: ",
      requestFallback: "The request could not be sent from here now — send it on WhatsApp or by email and we will reply.",
      requestBranchAny: "Any branch / not sure",
      closeAria: "Close",
      waMsgSub: "Hello, I would like to register with the Al-Qanun Bil-Kuwaiti Portal.",
      waMsgSubEmail: "Hello, I would like to register with the Al-Qanun Bil-Kuwaiti Portal. My account email is: ",
      waMsgFile: "Hello, I would like to obtain the full file: ",
      waMsgRequest: "Hello, I would like to request a file from the Al-Qanun Bil-Kuwaiti Portal: ",
      mailSubjectRequest: "File request — Al-Qanun Bil-Kuwaiti Portal",
      noAccount: "Log in first to view your subscription status."
    }
  };

  /* فروع وأنواع معروفة — تُستكمل من بيانات الملفات عند وصولها */
  var KNOWN_BRANCHES = [
    { id: "civil", ar: "مدني", en: "Civil" },
    { id: "personal-status", ar: "أحوال شخصية", en: "Personal Status" },
    { id: "commercial", ar: "تجاري", en: "Commercial" },
    { id: "criminal", ar: "جنائي", en: "Criminal" },
    { id: "labor", ar: "عمالي", en: "Labour" },
    { id: "administrative", ar: "إداري", en: "Administrative" },
    { id: "real-estate", ar: "عقاري", en: "Real Estate" },
    { id: "unclassified", ar: "أخرى", en: "Other" }
  ];
  var KNOWN_TYPES = [
    { id: "حكم", ar: "حكم", en: "Judgment" },
    { id: "مذكرة دفاع", ar: "مذكرة دفاع", en: "Defence Memo" },
    { id: "طلب التماس", ar: "طلب التماس", en: "Petition for Reconsideration" },
    { id: "حافظة مستندات", ar: "حافظة مستندات", en: "Bundle of Documents" },
    { id: "خطاب", ar: "خطاب", en: "Letter" },
    { id: "صحيفة دعوى", ar: "صحيفة دعوى", en: "Statement of Claim" },
    { id: "صحيفة استئناف", ar: "صحيفة استئناف", en: "Appeal Petition" },
    { id: "عقد", ar: "عقد", en: "Contract" },
    { id: "صحيفة", ar: "صحيفة", en: "Petition" },
    { id: "مستند مالي", ar: "مستند مالي", en: "Financial Document" },
    { id: "صحيفة تمييز", ar: "صحيفة تمييز", en: "Cassation Petition" },
    { id: "مذكرة", ar: "مذكرة", en: "Memo" },
    { id: "توكيل", ar: "توكيل", en: "Power of Attorney" },
    { id: "إنذار", ar: "إنذار", en: "Notice" },
    { id: "كشف جدول", ar: "كشف جدول", en: "Schedule" },
    { id: "إقرار تنازل", ar: "إقرار تنازل", en: "Waiver Declaration" },
    { id: "إقرار", ar: "إقرار", en: "Declaration" },
    { id: "مذكرة تمييز", ar: "مذكرة تمييز", en: "Cassation Memo" },
    { id: "محضر", ar: "محضر", en: "Minutes" },
    { id: "تظلم", ar: "تظلم", en: "Grievance" }
  ];
  var catalogTypes = [];      /* كل أنواع الكتالوج من manifest */
  var catalogTypeCounts = {}; /* أعداد الأنواع من manifest */
  var catalogTotal = 0;
  var catalogSubjects = {};   /* مواضيع رئيسية لكل فرع من manifest */
  var catalogSubjectsByType = {};

  var WA_INTL = "96551795131";
  var CONTACT_EMAIL = "info.iAbozaidLaw@gmail.com";

  /* إعدادات قابلة للضبط من assets/portal-config.json */
  var CONFIG = {
    catalogBase: "assets/portal-catalog/",
    manifestFile: "manifest.json",
    featuredFile: "featured.json",
    downloadEndpoint: "",
    previewEndpoint: "",
    dailyDownloadLimit: 0,
    pageSize: 24
  };

  var portalUser = null, portalSub = null, portalIsAdmin = false;
  var fbReady = false, auth = null, db = null, storage = null;
  var authMode = "login", subUnsub = null, syncedUid = null;

  /* حالة الملفات */
  var itemsByRef = {};          /* ref -> ملف منقّح */
  var itemOrder = [];           /* refs بترتيب الوصول */
  var featuredRefs = [];
  var branchShards = {};        /* branchId -> {url,count,loaded,loading,labelAr,labelEn} */
  var branchList = KNOWN_BRANCHES.slice();
  var catalogState = "loading"; /* loading | ready | missing */
  var allShardsRequested = false;
  var fBranch = "all", fType = "all", fSubject = "all", fQuery = "", fSort = "importance";
  var fAppealNo = "", fAppealYear = "", fYear = "", fCriterion = "all", fLetter = "all", fSubjectQuery = "";
  var shownCount = CONFIG.pageSize;
  var currentResults = [];

  /* المفضلة وآخر مشاهدة وتنبيهات الفروع */
  var favorites = loadLocal("qbk-portal-favs", []);
  var recent = loadLocal("qbk-portal-recent", []);
  var branchAlerts = loadLocal("qbk-portal-alerts", []);
  var previewRefs = loadLocal("qbk-portal-preview-refs", []);
  if (!Array.isArray(previewRefs)) previewRefs = [];

  function el(id) { return document.getElementById(id); }
  function plang() { return document.documentElement.lang === "en" ? "en" : "ar"; }
  function pt(key) {
    var d = PORTAL_I18N[plang()] || PORTAL_I18N.ar;
    return (d[key] != null ? d[key] : PORTAL_I18N.ar[key] || key);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadLocal(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function saveLocal(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function fmtDate(d) {
    try { return d.toLocaleDateString(plang() === "en" ? "en-GB" : "ar-KW", { year: "numeric", month: "long", day: "numeric" }); }
    catch (e) { return ""; }
  }
  /* تطبيع عربي للبحث: همزات وتاء مربوطة وألف مقصورة وتشكيل وتطويل وأرقام */
  function norm(s) {
    return String(s == null ? "" : s).toLowerCase()
      .replace(/[ً-ٰٟ]/g, "").replace(/ـ/g, "")
      .replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[٠-٩]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".indexOf(c); })
      .replace(/\s+/g, " ").trim();
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    if (!u) return "";
    if (/^(https?:)?\/\//i.test(u) || /^[a-z0-9_\-.\/]+(\?[^\s]*)?(#[^\s]*)?$/i.test(u)) return u;
    return "";
  }

  /* ---------- تسميات الفروع والأنواع ---------- */
  function isExcludedBranch(id, label) {
    var s = norm(String(id || "") + " " + String(label || ""));
    return s.indexOf("egypt") !== -1 || s.indexOf("مصري") !== -1 || /(^|\s)مصر(\s|$)/.test(s);
  }
  function knownLabel(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return plang() === "en" ? list[i].en : list[i].ar;
    return null;
  }
  function branchName(id) {
    if (id === "all") return pt("portalAll");
    var sh = branchShards[id];
    if (plang() === "en") {
      var en = (sh && sh.labelEn) || knownLabel(KNOWN_BRANCHES, id);
      if (en) return en;
    }
    if (sh) { var l = sh.labelAr || sh.labelEn; if (l) return l; }
    for (var i = 0; i < branchList.length; i++) if (branchList[i].id === id) return plang() === "en" ? (branchList[i].en || branchList[i].ar || id) : (branchList[i].ar || branchList[i].en || id);
    return knownLabel(KNOWN_BRANCHES, id) || id;
  }
  var TYPE_AR_EN = {
    "حكم": "Judgment", "مذكرة": "Memo", "مذكره": "Memo",
    "صحيفة دعوى": "Statement of Claim", "صحيفه دعوي": "Statement of Claim",
    "صحيفة استئناف": "Appeal Petition", "حافظة مستندات": "Bundle of Documents",
    "طلب": "Request", "إنذار": "Notice", "انذار": "Notice", "عقد": "Contract",
    "إقرار": "Declaration", "توكيل": "Power of Attorney", "محضر": "Minutes"
  };
  function typeName(id) {
    var known = knownLabel(KNOWN_TYPES, id);
    if (known) return known;
    if (plang() === "en" && TYPE_AR_EN[id]) return TYPE_AR_EN[id];
    return id;
  }
  /* قيمة الفرع في السجل قد تكون التسمية العربية نفسها */
  function branchIdFromValue(v) {
    v = String(v || "").trim();
    if (!v) return "unclassified";
    if (branchShards[v]) return v;
    var nv = norm(v.replace(/[-_]/g, " "));
    for (var i = 0; i < branchList.length; i++) {
      var b = branchList[i];
      if (b.id === v) return v;
      if (norm(String(b.ar || "").replace(/[-_]/g, " ")) === nv) return b.id;
      if (norm(String(b.en || "")) === nv) return b.id;
    }
    var map = { "مدني": "civil", "تجاري": "commercial", "جنائي": "criminal",
      "احوال شخصيه": "personal-status", "اداري": "administrative",
      "عمالي": "labor", "عقاري": "real-estate" };
    return map[nv] || v;
  }

  /* ---------- الاشتراك ---------- */
  function expiryDate(sub) {
    if (!sub || !sub.subscriptionExpires) return null;
    var e = sub.subscriptionExpires;
    if (e && typeof e.toDate === "function") return e.toDate();
    var d = new Date(e);
    return isNaN(d.getTime()) ? null : d;
  }
  function isSubscribed() {
    if (portalUser && portalIsAdmin) return true;
    if (!portalUser || !portalSub) return false;
    if (portalSub.subscriptionStatus !== "active") return false;
    var d = expiryDate(portalSub);
    return !!(d && d.getTime() > Date.now());
  }
  function isPortalAdmin() { return !!(portalUser && portalIsAdmin); }
  var catalogStarted = false;
  function applyPortalGate() {
    var admin = isPortalAdmin();
    var files = el("portalFiles"); if (files) files.hidden = !admin;
    var desc = document.querySelector("[data-pi='portalDesc']");
    if (desc) desc.textContent = admin ? pt("portalDescAdmin") : pt("portalDesc");
    ["acctBenefitsTitle", "acctBenefitsList"].forEach(function (id) {
      var n = el(id); if (n) n.hidden = !admin;
    });
    if (admin && !catalogStarted) { catalogStarted = true; loadCatalog(); }
  }
  function subStatusText() {
    if (!portalUser) return pt("noAccount");
    if (portalIsAdmin) return pt("subAdmin");
    if (!portalSub) return pt("subUnknown");
    if (isSubscribed()) { var d = expiryDate(portalSub); return pt("subActive") + " " + (d ? fmtDate(d) : ""); }
    if (portalSub.subscriptionStatus === "active") return pt("subExpired");
    return pt("subNone");
  }
  function waSubscribeUrl() {
    var msg = portalUser && portalUser.email ? pt("waMsgSubEmail") + portalUser.email : pt("waMsgSub");
    return "https://wa.me/" + WA_INTL + "?text=" + encodeURIComponent(msg);
  }
  function waFileUrl(f) {
    return "https://wa.me/" + WA_INTL + "?text=" + encodeURIComponent(pt("waMsgFile") + (f.title || "") + (f.ref ? " (" + f.ref + ")" : ""));
  }

  /* ---------- نصوص الصفحة الثابتة ---------- */
  function applyPortalI18n() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi]"), function (node) {
      var v = pt(node.getAttribute("data-pi"));
      if (v != null) node.textContent = v;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi-ph]"), function (node) {
      var v = pt(node.getAttribute("data-pi-ph"));
      if (v != null) node.setAttribute("placeholder", v);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi-aria]"), function (node) {
      var v = pt(node.getAttribute("data-pi-aria"));
      if (v != null) node.setAttribute("aria-label", v);
    });
    var vb = el("portalVoiceBtn");
    if (vb) vb.title = pt("voiceAria");
    var sort = el("portalSortSel");
    if (sort) sort.value = fSort;
  }

  /* ---------- عرض الحساب ---------- */
  function renderAuth() {
    var configured = !!(window.QBK_FIREBASE_CONFIGURED && typeof firebase !== "undefined" && fbReady);
    var soon = el("authSoon"); if (soon) soon.hidden = configured;
    var form = el("authForm");
    if (form) Array.prototype.forEach.call(form.querySelectorAll("input,button,select"), function (n) { n.disabled = !configured; });
    var gbtn = el("authGoogle"); if (gbtn) gbtn.disabled = !configured;
    var authCard = el("authCard"), acctCard = el("acctCard");
    if (authCard) authCard.hidden = !!portalUser;
    if (acctCard) acctCard.hidden = !portalUser;
    if (portalUser) {
      var em = el("acctEmail"); if (em) em.textContent = portalUser.email || "";
      var nm = el("acctName"); if (nm) nm.textContent = portalUser.displayName || portalUser.email || "";
      var st = el("acctSub"); if (st) st.textContent = subStatusText();
      var badge = el("acctSubBadge");
      if (badge) {
        badge.className = "sub-badge " + (isSubscribed() ? "on" : "off");
        badge.textContent = portalIsAdmin ? pt("subAdmin") : (isSubscribed() ? pt("subActive") : (portalSub && portalSub.subscriptionStatus === "active" ? pt("subExpired") : pt("subNone")));
      }
      var reqEmail = el("reqEmail");
      if (reqEmail && !reqEmail.value && portalUser.email) reqEmail.value = portalUser.email;
    }
    ["subWaBtn", "subWaBtn2"].forEach(function (id) {
      var b = el(id); if (!b) return;
      b.href = waSubscribeUrl();
      b.hidden = !isPortalAdmin() || isSubscribed();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-pi='subWaNote'], [data-pi='subPriceTbd']"), function (n) { n.hidden = !isPortalAdmin() || isSubscribed(); });
    applyPortalGate();
  }

  /* ---------- تنقيح سجل ملف قادم من بيانات البوابة ---------- */
  function asList(v) {
    if (Array.isArray(v)) return v.map(function (x) { return String(x == null ? "" : x).trim(); }).filter(Boolean);
    if (v == null || v === "") return [];
    return String(v).split(/[،,;|]/).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function importanceScore(v) {
    if (typeof v === "number") return v;
    if (v && typeof v === "object") {
      if (typeof v.score === "number") return v.score;
      return importanceScore(v.tier || v.level || "");
    }
    var s = norm(v);
    if (s === "high" || s === "عاليه" || s === "عالي" || s === "مهم") return 3;
    if (s === "medium" || s === "متوسطه" || s === "متوسط") return 2;
    if (s === "low" || s === "منخفضه" || s === "منخفض") return 1;
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }
  function normalizeItem(raw) {
    if (!raw || typeof raw !== "object") return null;
    var ref = String(raw.ref || raw.id || raw.code || "").trim();
    var title = String(raw.title || raw.name || "").trim();
    if (!ref && !title) return null;
    if (!ref) ref = "t:" + norm(title);
    var branchRaw = String(raw.branch || raw.category || "unclassified").trim() || "unclassified";
    if (isExcludedBranch(branchRaw, raw.branch_label || raw.branchLabel || "")) return null;
    var branch = branchIdFromValue(branchRaw);
    if (isExcludedBranch(branch, "")) return null;
    var yearMatch = (String(raw.subject || "") + " " + title).match(/\b(19|20)\d{2}\b/);
    var fileYear = yearMatch ? parseInt(yearMatch[0], 10) : 0;
    var item = {
      ref: ref,
      branch: branch,
      type: String(raw.type || "memo").trim() || "memo",
      subject: (String(raw.subject || "").replace(/[0-9٠-٩]+/g, " ").replace(/\s+/g, " ").trim().replace(/^[\s\-–—\/،]+|[\s\-–—\/،]+$/g, "") || "عام"),
      title: title || ref,
      summary: String(raw.summary || raw.description || raw.preview || "").trim(),
      keywords: asList(raw.keywords || raw.tags),
      articles: asList(raw.articles),
      cassation: asList(raw.cassation),
      year: fileYear,
      importance: importanceScore(raw.importance),
      topic_link: safeUrl(raw.topic_link || raw.topicLink || ""),
      preview_available: !!(raw.preview_available || raw.previewAvailable || raw.preview_url || raw.previewUrl),
      preview_url: safeUrl(raw.preview_url || raw.previewUrl || "")
    };
    item._hay = norm([item.title, item.subject, item.summary, item.keywords.join(" "),
      item.articles.join(" "), item.cassation.join(" "), item.ref,
      branchName(item.branch), typeName(item.type), item.branch, item.type].join(" "));
    item._titleN = norm(item.title);
    item._subjectN = norm(item.subject + " " + item.keywords.join(" "));
    return item;
  }
  function addItems(list) {
    var added = 0;
    (list || []).forEach(function (raw) {
      var item = normalizeItem(raw);
      if (!item) return;
      if (!branchList.some(function (b) { return b.id === item.branch; })) registerBranch(item.branch, {});
      if (!itemsByRef[item.ref]) { itemOrder.push(item.ref); added++; }
      else if (item.preview_url && !itemsByRef[item.ref].preview_url) itemsByRef[item.ref] = item;
      else if ((item.summary || "").length > (itemsByRef[item.ref].summary || "").length) itemsByRef[item.ref] = item;
      if (!itemsByRef[item.ref]) itemsByRef[item.ref] = item;
    });
    return added;
  }
  function extractList(data) {
    if (Array.isArray(data)) return data;
    if (!data || typeof data !== "object") return [];
    var keys = ["items", "files", "records", "featured", "results", "data"];
    for (var i = 0; i < keys.length; i++) if (Array.isArray(data[keys[i]])) return data[keys[i]];
    return [];
  }
  function fetchJson(url) {
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }
  function catalogUrl(file) {
    file = String(file || "").trim();
    if (!file) return "";
    if (/^(https?:)?\/\//i.test(file) || file.charAt(0) === "/") return file;
    if (file.indexOf("/") !== -1) return file;
    var base = String(CONFIG.catalogBase || "assets/portal-catalog/");
    if (base.slice(-1) !== "/") base += "/";
    return base + file;
  }

  /* ---------- تحميل بيانات الملفات (تتحمل الغياب والتأخر) ---------- */
  function registerBranch(id, info) {
    id = String(id || "").trim();
    if (!id || id === "all") return;
    info = info || {};
    var labelAr = info.label_ar || info.labelAr || info.name_ar || info.ar || info.label || info.name || info.title ||
      (info.slug && info.branch ? String(info.branch).replace(/-/g, " ") : "");
    var labelEn = info.label_en || info.labelEn || info.name_en || info.en || "";
    if (isExcludedBranch(id, labelAr + " " + labelEn)) return;
    var rawShard = info.shards || info.shard || info.file || info.url || info.path || "";
    var urls = (Array.isArray(rawShard) ? rawShard : [rawShard]).map(catalogUrl).filter(Boolean);
    var url = urls[0] || "";
    if (!branchShards[id]) branchShards[id] = { url: url, urls: urls, count: info.count || info.total || 0, loaded: false, loading: false, labelAr: labelAr, labelEn: labelEn };
    else {
      if (urls.length && !(branchShards[id].urls||[]).length) { branchShards[id].urls = urls; branchShards[id].url = url; }
      if (labelAr) branchShards[id].labelAr = labelAr;
      if (labelEn) branchShards[id].labelEn = labelEn;
      if (info.count || info.total) branchShards[id].count = info.count || info.total;
    }
    var found = false;
    branchList.forEach(function (b) {
      if (b.id === id) { found = true; if (labelAr) b.ar = labelAr; if (labelEn) b.en = labelEn; }
    });
    if (!found) branchList.push({ id: id, ar: labelAr || knownLabel(KNOWN_BRANCHES, id) || id, en: labelEn || labelAr || id });
  }
  function loadShard(branchId) {
    var sh = branchShards[branchId];
    if (!sh || !sh.url || sh.loaded || sh.loading) return Promise.resolve(false);
    sh.loading = true;
    var urls = (sh.urls && sh.urls.length) ? sh.urls : [sh.url];
    return Promise.all(urls.map(function(u){ return fetchJson(u).catch(function(){return null;}); })).then(function (parts) {
      sh.loaded = true; sh.loading = false;
      parts.forEach(function(data){ if (data) addItems(extractList(data)); });
      return true;
    }).catch(function () { sh.loading = false; return false; });
  }
  function loadAllShards() {
    if (allShardsRequested) return;
    allShardsRequested = true;
    var ids = Object.keys(branchShards).filter(function (id) { return branchShards[id].url && !branchShards[id].loaded; });
    var i = 0;
    function next() {
      var batch = ids.slice(i, i + 3); i += 3;
      if (!batch.length) { renderFiles(); return; }
      Promise.all(batch.map(loadShard)).then(function () { renderFiles(); next(); });
    }
    next();
  }
  function anyShardLoading() {
    return Object.keys(branchShards).some(function (id) { return branchShards[id].loading; });
  }
  function loadCatalog() {
    catalogState = "loading";
    renderFiles();
    fetchJson("assets/portal-config.json").then(function (cfg) {
      if (cfg && typeof cfg === "object") {
        ["catalogBase", "manifestFile", "featuredFile", "downloadEndpoint", "previewEndpoint"].forEach(function (k) {
          if (typeof cfg[k] === "string") CONFIG[k] = cfg[k];
        });
        if (typeof cfg.dailyDownloadLimit === "number") CONFIG.dailyDownloadLimit = cfg.dailyDownloadLimit;
        if (typeof cfg.pageSize === "number" && cfg.pageSize > 0) { CONFIG.pageSize = cfg.pageSize; shownCount = cfg.pageSize; }
      }
    }).catch(function () {}).then(function () {
      var manifestP = fetchJson(catalogUrl(CONFIG.manifestFile)).then(function (m) {
        if (Array.isArray(m)) { addItems(m); return true; }
        if (!m || typeof m !== "object") return false;
        var manifestIds = [];
        if (Array.isArray(m.branches)) m.branches.forEach(function (b) {
          var id = typeof b === "string" ? b : (b && (b.slug || b.id || b.branch || b.key));
          if (typeof b === "string") registerBranch(b, {});
          else if (b) registerBranch(id, b);
          if (id && branchShards[String(id).trim()]) manifestIds.push(String(id).trim());
        });
        if (m.shards && typeof m.shards === "object") Object.keys(m.shards).forEach(function (id) {
          var v = m.shards[id];
          registerBranch(id, typeof v === "string" ? { shard: v } : (v || {}));
          if (branchShards[id] && manifestIds.indexOf(id) === -1) manifestIds.push(id);
        });
        if (manifestIds.length) {
          /* الفروع المعروضة هي فروع الملفات الفعلية فقط */
          branchList = manifestIds.map(function (id) {
            return branchList.filter(function (b) { return b.id === id; })[0] || { id: id, ar: id, en: id };
          });
          if (fBranch !== "all" && manifestIds.indexOf(fBranch) === -1) fBranch = "all";
          branchAlerts = branchAlerts.filter(function (id) { return manifestIds.indexOf(id) !== -1; });
        }
        if (typeof m.total === "number") catalogTotal = m.total;
        if (Array.isArray(m.types)) {
          catalogTypes = m.types.map(function (t) { return String((t && (t.type || t.id)) || t || "").trim(); }).filter(Boolean);
          m.types.forEach(function (t) {
            var tn = String((t && (t.type || t.id)) || "").trim();
            if (tn && typeof t.count === "number") catalogTypeCounts[tn] = t.count;
          });
        }
        if (m.subjects && typeof m.subjects === "object") catalogSubjects = m.subjects;
        if (m.subjects_by_type && typeof m.subjects_by_type === "object") catalogSubjectsByType = m.subjects_by_type;
        addItems(extractList(m));
        if (typeof m.featured === "string") CONFIG.featuredFile = m.featured;
        else if (m.featured && typeof m.featured.file === "string") CONFIG.featuredFile = m.featured.file;
        return true;
      }).catch(function () { return false; });
      var featuredP = manifestP.then(function () {
        return fetchJson(catalogUrl(CONFIG.featuredFile)).then(function (data) {
          var list = extractList(data);
          addItems(list);
          featuredRefs = list.map(function (r) { return String((r && (r.ref || r.id)) || "").trim(); })
            .filter(function (ref) { return ref && itemsByRef[ref]; });
          return list.length > 0;
        }).catch(function () { return false; });
      });
      return Promise.all([manifestP, featuredP]).then(function (res) {
        catalogState = (res[0] || res[1] || itemOrder.length) ? "ready" : "missing";
        if (!featuredRefs.length && itemOrder.length) {
          featuredRefs = itemOrder.slice().sort(function (a, b) {
            return (itemsByRef[b].importance || 0) - (itemsByRef[a].importance || 0);
          }).slice(0, 6);
        }
        renderAll();
        try {
          var wanted = new URLSearchParams(window.location.search).get("ref");
          if (wanted && itemsByRef[wanted]) openPreview(itemsByRef[wanted]);
        } catch (e) {}
      });
    });
  }

  /* ---------- الفلاتر والنتائج ---------- */
  function filtersActive() { return !!(fQuery || fBranch !== "all" || fType !== "all" || fSubject !== "all" || fAppealNo || fAppealYear || fYear || fLetter !== "all"); }
  function ensureViewData() {
    if (catalogState !== "ready") return;
    if (fSort === "newest" || fAppealNo || fAppealYear || fYear) loadAllShards();
    else if (fBranch !== "all") loadShard(fBranch).then(function (changed) { if (changed) renderFiles(); });
    else if (filtersActive()) loadAllShards();
  }
  function criterionHay(f) {
    if (fCriterion === "title") return f._titleN + " " + norm(f.subject);
    if (fCriterion === "summary") return norm(f.summary);
    if (fCriterion === "keywords") return norm((f.keywords || []).join(" "));
    if (fCriterion === "articles") return norm((f.articles || []).join(" "));
    if (fCriterion === "cassation") return norm((f.cassation || []).join(" "));
    return f._hay;
  }
  function appealParts(f) {
    return (f.cassation || []).map(function (c) {
      var m = String(c).match(/(\d+)\s*\/\s*((?:19|20)\d{2})/);
      return m ? { no: m[1], year: m[2] } : null;
    }).filter(Boolean);
  }
  function scoreItem(f, q) {
    if (!q) return 0;
    var hay = criterionHay(f);
    var words = q.split(" ").filter(Boolean), score = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (hay.indexOf(w) === -1) return -1;
      if (f._titleN.indexOf(w) !== -1) score += 5;
      if (f._subjectN.indexOf(w) !== -1) score += 3;
      score += 1;
    }
    if (f._titleN.indexOf(q) !== -1) score += 8;
    return score;
  }
  function computeResults() {
    var q = norm(fQuery);
    var pool;
    if (!filtersActive() && !allShardsRequested && featuredRefs.length) {
      pool = featuredRefs.map(function (r) { return itemsByRef[r]; }).filter(Boolean);
    } else {
      pool = itemOrder.map(function (r) { return itemsByRef[r]; }).filter(Boolean);
    }
    var out = [];
    pool.forEach(function (f) {
      if (fBranch !== "all" && f.branch !== fBranch) return;
      if (fType !== "all" && f.type !== fType) return;
      if (fSubject !== "all" && f.subject !== fSubject) return;
      if (fLetter !== "all" && norm(f.subject).charAt(0) !== fLetter) return;
      if (fYear && String(f.year || "") !== fYear) return;
      if (fAppealNo || fAppealYear) {
        var okAppeal = appealParts(f).some(function (a) {
          return (!fAppealNo || a.no === fAppealNo) && (!fAppealYear || a.year === fAppealYear);
        });
        if (!okAppeal) return;
      }
      var s = scoreItem(f, q);
      if (s < 0) return;
      out.push({ f: f, s: s });
    });
    var curatedDefault = !filtersActive() && !allShardsRequested && featuredRefs.length && fSort === "importance" && !q;
    if (!curatedDefault) out.sort(function (a, b) {
      if (fSort === "title") return a.f.title.localeCompare(b.f.title, plang() === "en" ? "en" : "ar");
      if (fSort === "newest") {
        if ((b.f.year || 0) !== (a.f.year || 0)) return (b.f.year || 0) - (a.f.year || 0);
        if ((b.f.importance || 0) !== (a.f.importance || 0)) return (b.f.importance || 0) - (a.f.importance || 0);
        return a.f.title.localeCompare(b.f.title, plang() === "en" ? "en" : "ar");
      }
      if (q && b.s !== a.s) return b.s - a.s;
      if ((b.f.importance || 0) !== (a.f.importance || 0)) return (b.f.importance || 0) - (a.f.importance || 0);
      return a.f.title.localeCompare(b.f.title, plang() === "en" ? "en" : "ar");
    });
    return out.map(function (x) { return x.f; });
  }
  function availableTypes() {
    var seen = {}, list = [];
    catalogTypes.concat(KNOWN_TYPES.map(function (t) { return t.id; })).forEach(function (t) {
      if (t && !seen[t]) { seen[t] = 1; list.push(t); }
    });
    itemOrder.forEach(function (r) { var t = itemsByRef[r].type; if (t && !seen[t]) { seen[t] = 1; list.push(t); } });
    list.sort(function (a, b) { return typeName(a).localeCompare(typeName(b), plang() === "en" ? "en" : "ar"); });
    return list;
  }
  function availableSubjects() {
    var seen = {}, list = [];
    var manifestSubjects = [];
    if (fBranch !== "all") {
      manifestSubjects = catalogSubjects[fBranch] || [];
      if (!manifestSubjects.length) {
        Object.keys(catalogSubjects).forEach(function (k) {
          if (branchIdFromValue(k) === fBranch) manifestSubjects = catalogSubjects[k];
        });
      }
    } else {
      Object.keys(catalogSubjects).forEach(function (k) { manifestSubjects = manifestSubjects.concat(catalogSubjects[k] || []); });
    }
    if (fType !== "all" && catalogSubjectsByType[fType]) {
      var typeSubs = catalogSubjectsByType[fType];
      manifestSubjects = fBranch === "all" ? typeSubs.slice() : manifestSubjects.filter(function (sub) { return typeSubs.indexOf(sub) !== -1; });
    }
    manifestSubjects.forEach(function (sub) {
      sub = String(sub || "").trim();
      if (sub && !seen[sub]) { seen[sub] = 1; list.push(sub); }
    });
    itemOrder.forEach(function (r) {
      var f = itemsByRef[r];
      if (fBranch !== "all" && f.branch !== fBranch) return;
      if (fType !== "all" && f.type !== fType) return;
      if (f.subject && !seen[f.subject]) { seen[f.subject] = 1; list.push(f.subject); }
    });
    list.sort(function (a, b) { return a.localeCompare(b, plang() === "en" ? "en" : "ar"); });
    return list;
  }
  function fmtNum(n) { return Number(n || 0).toLocaleString(plang() === "en" ? "en-US" : "ar-KW"); }
  function renderDistribution() {
    var wrap = el("portalDist");
    if (!wrap) return;
    if (!isPortalAdmin() || catalogState !== "ready") { wrap.innerHTML = ""; return; }
    var branches = branchList.map(function (b) {
      return { id: b.id, label: branchName(b.id), count: (branchShards[b.id] && branchShards[b.id].count) || 0 };
    }).filter(function (b) { return b.count > 0; });
    var total = catalogTotal || branches.reduce(function (a, b) { return a + b.count; }, 0);
    var maxB = Math.max.apply(null, branches.map(function (b) { return b.count; }).concat([1]));
    var types = Object.keys(catalogTypeCounts).map(function (t) {
      return { id: t, label: typeName(t), count: catalogTypeCounts[t] };
    }).sort(function (a, b) { return b.count - a.count; }).slice(0, 8);
    var maxT = Math.max.apply(null, types.map(function (t) { return t.count; }).concat([1]));
    function row(kind, id, label, count, max, active) {
      var pct = Math.max(2, Math.round(count / max * 100));
      return '<button type="button" class="portal-dist-row' + (active ? " active" : "") + '" data-dist-' + kind + '="' + esc(id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        '<span class="portal-dist-label">' + esc(label) + '</span>' +
        '<span class="portal-dist-bar"><span style="width:' + pct + '%"></span></span>' +
        '<span class="portal-dist-count">' + fmtNum(count) + "</span></button>";
    }
    wrap.innerHTML =
      '<div class="portal-dist-head"><h3>' + esc(pt("distTitle")) + '</h3><span>' + esc(pt("distTotal")) + ": <b>" + fmtNum(total) + "</b></span></div>" +
      '<div class="portal-dist-cols">' +
        '<div><h4>' + esc(pt("distBranches")) + "</h4>" +
          branches.map(function (b) { return row("branch", b.id, b.label, b.count, maxB, fBranch === b.id); }).join("") + "</div>" +
        '<div><h4>' + esc(pt("distTypes")) + "</h4>" +
          types.map(function (t) { return row("type", t.id, t.label, t.count, maxT, fType === t.id); }).join("") + "</div>" +
      "</div>";
    Array.prototype.forEach.call(wrap.querySelectorAll("[data-dist-branch]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-dist-branch");
        fBranch = (fBranch === id) ? "all" : id; fSubject = "all"; shownCount = CONFIG.pageSize;
        ensureViewData(); renderAll();
      });
    });
    Array.prototype.forEach.call(wrap.querySelectorAll("[data-dist-type]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-dist-type");
        fType = (fType === id) ? "all" : id; fSubject = "all"; shownCount = CONFIG.pageSize;
        ensureViewData(); renderAll();
      });
    });
  }
  function renderSubjectsPanel() {
    var lettersWrap = el("portalLetters"), listWrap = el("portalSubjectList");
    if (!lettersWrap || !listWrap) return;
    if (!isPortalAdmin() || catalogState !== "ready") { lettersWrap.innerHTML = ""; listWrap.innerHTML = ""; return; }
    var subjects = availableSubjects();
    var letters = [];
    subjects.forEach(function (sub) {
      var ch = norm(sub).charAt(0);
      if (ch && letters.indexOf(ch) === -1) letters.push(ch);
    });
    letters.sort(function (a, b) { return a.localeCompare(b, "ar"); });
    lettersWrap.innerHTML = "";
    ["all"].concat(letters).forEach(function (ch) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "chip";
      btn.setAttribute("aria-pressed", fLetter === ch ? "true" : "false");
      btn.textContent = ch === "all" ? pt("letterAll") : ch;
      btn.addEventListener("click", function () {
        fLetter = ch; shownCount = CONFIG.pageSize;
        ensureViewData(); renderAll();
      });
      lettersWrap.appendChild(btn);
    });
    var q = norm(fSubjectQuery);
    var shown = subjects.filter(function (sub) {
      if (fLetter !== "all" && norm(sub).charAt(0) !== fLetter) return false;
      if (q && norm(sub).indexOf(q) === -1) return false;
      return true;
    }).slice(0, 80);
    listWrap.innerHTML = shown.map(function (sub) {
      return '<button type="button" class="portal-subject-btn' + (fSubject === sub ? " active" : "") +
        '" data-panel-subject="' + esc(sub) + '" aria-pressed="' + (fSubject === sub ? "true" : "false") + '">' + esc(sub) + "</button>";
    }).join("");
    Array.prototype.forEach.call(listWrap.querySelectorAll("[data-panel-subject]"), function (btn) {
      btn.addEventListener("click", function () {
        var sub = btn.getAttribute("data-panel-subject");
        fSubject = (fSubject === sub) ? "all" : sub; shownCount = CONFIG.pageSize;
        ensureViewData(); renderAll();
      });
    });
  }
  function renderBranchChips() {
    var wrap = el("portalBranchChips");
    if (!wrap) return;
    wrap.innerHTML = "";
    [{ id: "all" }].concat(branchList).forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "chip";
      btn.setAttribute("aria-pressed", fBranch === b.id ? "true" : "false");
      btn.textContent = branchName(b.id);
      btn.addEventListener("click", function () {
        fBranch = b.id; fSubject = "all"; shownCount = CONFIG.pageSize;
        ensureViewData(); renderAll();
      });
      wrap.appendChild(btn);
    });
  }
  function fillSelect(sel, values, current, allLabel, labelFn) {
    if (!sel) return;
    sel.innerHTML = "";
    var opt = document.createElement("option");
    opt.value = "all"; opt.textContent = allLabel; sel.appendChild(opt);
    values.forEach(function (v) {
      var o = document.createElement("option");
      o.value = v; o.textContent = labelFn ? labelFn(v) : v; sel.appendChild(o);
    });
    sel.value = values.indexOf(current) !== -1 ? current : "all";
    if (sel.value !== current) { /* القيمة لم تعد متاحة */ }
    return sel.value;
  }
  function renderFilterSelects() {
    fType = fillSelect(el("portalTypeSel"), availableTypes(), fType, pt("portalTypeAll"), typeName) || "all";
    fSubject = fillSelect(el("portalSubjectSel"), availableSubjects(), fSubject, pt("portalSubjectAll"), null) || "all";
    var req = el("reqBranch");
    if (req) {
      var cur = req.value || "all";
      req.innerHTML = "";
      var o0 = document.createElement("option");
      o0.value = "all"; o0.textContent = pt("requestBranchAny"); req.appendChild(o0);
      branchList.forEach(function (b) {
        var o = document.createElement("option");
        o.value = b.id; o.textContent = branchName(b.id); req.appendChild(o);
      });
      req.value = cur;
      if (!req.value) req.value = "all";
    }
  }

  /* ---------- بطاقة ملف ---------- */
  function isFav(ref) { return favorites.some(function (x) { return x.ref === ref; }); }
  function cardHtml(f) {
    var fav = isFav(f.ref);
    var kw = (f.keywords || []).slice(0, 4).map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("");
    var refs = "";
    if ((f.articles || []).length) refs += "<span><b>" + esc(pt("articlesLabel")) + "</b> " + esc(f.articles.join("، ")) + "</span>";
    if ((f.cassation || []).length) refs += "<span><b>" + esc(pt("cassationLabel")) + "</b> " + esc(f.cassation.join("، ")) + "</span>";
    if (f.year) refs += "<span><b>" + esc(pt("metaYear")) + ":</b> " + esc(f.year) + "</span>";
    return '<article class="lib-card portal-file-card" data-portal-file="' + esc(f.ref) + '">' +
      '<div class="lib-top">' +
        '<span class="lib-badge cat">' + esc(branchName(f.branch)) + "</span>" +
        '<span class="lib-badge free">' + esc(typeName(f.type)) + "</span>" +
        '<button type="button" class="portal-fav-btn" data-portal-fav="' + esc(f.ref) + '" aria-pressed="' + (fav ? "true" : "false") + '" aria-label="' + esc(fav ? pt("favRemove") : pt("favAdd")) + '" title="' + esc(fav ? pt("favRemove") : pt("favAdd")) + '">' +
          '<svg viewBox="0 0 24 24" fill="' + (fav ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
        "</button>" +
      "</div>" +
      "<h3>" + esc(f.title) + "</h3>" +
      (f.subject ? '<div class="portal-subject">' + esc(f.subject) + "</div>" : "") +
      (f.summary ? '<p class="portal-summary">' + esc(f.summary) + "</p>" : "") +
      (kw ? '<div class="portal-keywords">' + kw + "</div>" : "") +
      (refs ? '<div class="portal-refs">' + refs + "</div>" : "") +
      (f.topic_link ? '<a class="portal-topic-link" href="' + esc(f.topic_link) + '">' + esc(pt("topicLink")) + "</a>" : "") +
      '<div class="lib-actions">' +
        '<button type="button" class="btn btn-outline-navy" data-portal-preview="' + esc(f.ref) + '">' + esc(pt("previewShow")) + "</button>" +
        '<button type="button" class="btn ' + (isSubscribed() ? "btn-navy" : "btn-outline-navy") + '" data-portal-pdf="' + esc(f.ref) + '">' + esc(pt("pdfBtn")) + "</button>" +
      '<button type="button" class="btn ' + (isSubscribed() ? "btn-navy" : "btn-outline-navy") + '" data-portal-full="' + esc(f.ref) + '">' + esc(pt("fullBtn")) + "</button>" +
      "</div>" +
    "</article>";
  }
  function fillGrid(grid, items) {
    if (!grid) return;
    grid.innerHTML = items.map(cardHtml).join("");
  }
  function snapshotOf(f) {
    return {
      ref: f.ref, branch: f.branch, type: f.type, subject: f.subject || "",
      title: f.title || "", summary: (f.summary || "").slice(0, 400),
      keywords: (f.keywords || []).slice(0, 6), articles: f.articles || [],
      cassation: f.cassation || [], year: f.year || 0, importance: f.importance || 0,
      topic_link: f.topic_link || "", preview_available: !!f.preview_available,
      preview_url: f.preview_url || "", ts: Date.now()
    };
  }
  function itemForSnapshot(snap) {
    return itemsByRef[snap.ref] || normalizeItem(snap) || snap;
  }
  function renderRails() {
    var favSec = el("favSection"), recSec = el("recentSection");
    var filtering = filtersActive();
    var latestSec = el("latestSection");
    if (latestSec) latestSec.hidden = filtering;
    if (favSec) {
      favSec.hidden = filtering || !favorites.length;
      fillGrid(el("favGrid"), favorites.slice(0, 24).map(itemForSnapshot));
    }
    if (recSec) {
      recSec.hidden = filtering || !recent.length;
      fillGrid(el("recentGrid"), recent.slice(0, 6).map(itemForSnapshot));
    }
  }
  function renderFiles() {
    var grid = el("portalGrid"), empty = el("portalEmpty");
    var notice = el("portalCatalogNotice"), status = el("portalStatus");
    var clearBtn = el("portalClearBtn"), moreWrap = el("portalMoreWrap");
    if (!grid) return;
    if (!isPortalAdmin()) { applyPortalGate(); return; }
    if (notice) notice.hidden = catalogState !== "missing";
    if (clearBtn) clearBtn.hidden = !filtersActive();
    renderDistribution();
    renderSubjectsPanel();

    var featured = featuredRefs.map(function (r) { return itemsByRef[r]; }).filter(Boolean).slice(0, 6);
    fillGrid(el("latestGrid"), featured);
    var latestEmpty = el("latestEmpty");
    if (latestEmpty) latestEmpty.classList.toggle("show", featured.length === 0);

    currentResults = computeResults();
    var visible = currentResults.slice(0, shownCount);
    fillGrid(grid, visible);
    renderRails();

    if (empty) {
      var showEmpty = catalogState !== "loading" && !anyShardLoading() && currentResults.length === 0;
      empty.classList.toggle("show", showEmpty);
      var et = empty.querySelector("[data-pi='comingSoonFiles']");
      var ex = empty.querySelector("[data-pi='comingSoonFilesText']");
      if (catalogState === "missing") {
        if (et) et.textContent = pt("comingSoonFiles");
        if (ex) ex.textContent = pt("catalogSoon");
      } else {
        if (et) et.textContent = pt("comingSoonFiles");
        if (ex) ex.textContent = pt("gridEmpty");
      }
    }
    if (status) {
      if (catalogState === "loading" || anyShardLoading()) status.textContent = pt("catalogLoading");
      else if (catalogState === "missing") status.textContent = "";
      else {
        status.innerHTML = esc(pt("resultsShowing")) + " <b>" + visible.length + "</b> " +
          esc(pt("resultsOf")) + " <b>" + currentResults.length + "</b> " + esc(pt("resultsCount"));
      }
    }
    if (moreWrap) {
      var hasMore = currentResults.length > shownCount ||
        (!filtersActive() && !allShardsRequested && Object.keys(branchShards).some(function (id) { return branchShards[id].url && !branchShards[id].loaded; }));
      moreWrap.hidden = !hasMore || catalogState !== "ready";
    }
    bindCardButtons();
  }
  function renderAll() {
    applyPortalI18n();
    renderBranchChips();
    renderFilterSelects();
    renderAlertChips();
    renderAuth();
    renderFiles();
  }

  /* ---------- المفضلة وآخر مشاهدة وتنبيهات الفروع: جهازك وحسابك ---------- */
  function persistPersonal() {
    saveLocal("qbk-portal-favs", favorites);
    saveLocal("qbk-portal-recent", recent);
    saveLocal("qbk-portal-alerts", branchAlerts);
    saveLocal("qbk-portal-preview-refs", previewRefs);
    if (portalUser && db) {
      db.collection("users").doc(portalUser.uid).set({
        portalFavorites: favorites.slice(0, 100),
        portalRecent: recent.slice(0, 30),
        portalBranchAlerts: branchAlerts.slice(),
        portalPreviewRefs: previewRefs.slice(0, 50)
      }, { merge: true }).catch(function () {});
    }
  }
  function mergeSnapshots(local, remote, cap) {
    var byRef = {}, out = [];
    (remote || []).concat(local || []).forEach(function (s) {
      if (!s || !s.ref) return;
      if (!byRef[s.ref] || (s.ts || 0) > (byRef[s.ref].ts || 0)) byRef[s.ref] = s;
    });
    Object.keys(byRef).forEach(function (r) { out.push(byRef[r]); });
    out.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    return out.slice(0, cap);
  }
  function syncPersonalFromAccount() {
    if (!portalUser || !db || syncedUid === portalUser.uid) return;
    syncedUid = portalUser.uid;
    db.collection("users").doc(portalUser.uid).get().then(function (snap) {
      var d = snap.exists ? (snap.data() || {}) : {};
      favorites = mergeSnapshots(favorites, d.portalFavorites, 100);
      recent = mergeSnapshots(recent, d.portalRecent, 30);
      if (Array.isArray(d.portalPreviewRefs)) {
        previewRefs = previewRefs.concat(d.portalPreviewRefs).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
      }
      if (Array.isArray(d.portalBranchAlerts)) {
        branchAlerts = branchAlerts.concat(d.portalBranchAlerts).filter(function (v, i, a) { return a.indexOf(v) === i; });
      }
      persistPersonal();
      renderAlertChips();
      renderFiles();
    }).catch(function () { /* تبقى محفوظة على الجهاز */ });
  }
  function toggleFavorite(f) {
    if (isFav(f.ref)) favorites = favorites.filter(function (x) { return x.ref !== f.ref; });
    else favorites = [snapshotOf(f)].concat(favorites).slice(0, 100);
    persistPersonal();
    renderFiles();
  }
  function markRecent(f) {
    recent = [snapshotOf(f)].concat(recent.filter(function (x) { return x.ref !== f.ref; })).slice(0, 30);
    persistPersonal();
    renderRails();
    bindCardButtons();
  }
  function renderAlertChips() {
    var wrap = el("portalAlertChips");
    if (!wrap) return;
    wrap.innerHTML = "";
    branchList.forEach(function (b) {
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "chip";
      btn.setAttribute("aria-pressed", branchAlerts.indexOf(b.id) !== -1 ? "true" : "false");
      btn.textContent = branchName(b.id);
      btn.addEventListener("click", function () {
        if (branchAlerts.indexOf(b.id) !== -1) branchAlerts = branchAlerts.filter(function (x) { return x !== b.id; });
        else branchAlerts.push(b.id);
        persistPersonal();
        renderAlertChips();
        var msg = el("portalAlertsMsg");
        if (msg) { msg.textContent = portalUser ? pt("alertsSaved") : pt("alertsSavedGuest"); msg.className = "portal-msg ok"; }
      });
      wrap.appendChild(btn);
    });
  }

  /* ---------- معاينة الصفحة الأولى ---------- */
  var lastFocus = null;
  function previewLimit() { return portalUser ? 5 : 3; }
  /* ترجع false إذا استُنفدت المعاينات المجانية؛ إعادة فتح ملف سبقت معاينته لا تُحتسب مرة أخرى */
  function claimPreview(f) {
    if (isPortalAdmin()) return true;
    return false;
    if (previewRefs.indexOf(f.ref) !== -1) return true;
    if (previewRefs.length >= previewLimit()) return false;
    previewRefs.push(f.ref);
    persistPersonal();
    return true;
  }
  function openPreview(f) {
    if (!isPortalAdmin()) return;
    var modal = el("portalPreviewModal");
    if (!modal) return;
    if (!claimPreview(f)) {
      closePreview();
      showLocked(portalUser ? pt("previewLimitRegistered") : pt("previewLimitGuest"));
      if (!portalUser) {
        var authCard = el("authCard");
        if (authCard) setTimeout(function () { authCard.scrollIntoView({ behavior: "smooth", block: "center" }); }, 400);
      }
      return;
    }
    lastFocus = document.activeElement;
    el("portalPreviewTitle").textContent = f.title;
    var body = el("portalPreviewBody");
    var html = '<div class="lib-top"><span class="lib-badge cat">' + esc(branchName(f.branch)) + '</span>' +
      '<span class="lib-badge free">' + esc(typeName(f.type)) + "</span></div>";
    html += '<dl class="portal-meta">' +
      "<div><dt>" + esc(pt("metaBranch")) + "</dt><dd>" + esc(branchName(f.branch)) + "</dd></div>" +
      "<div><dt>" + esc(pt("metaType")) + "</dt><dd>" + esc(typeName(f.type)) + "</dd></div>" +
      (f.subject ? "<div><dt>" + esc(pt("metaSubject")) + "</dt><dd>" + esc(f.subject) + "</dd></div>" : "") +
      (f.year ? "<div><dt>" + esc(pt("metaYear")) + "</dt><dd>" + esc(f.year) + "</dd></div>" : "") +
      ((f.cassation || []).length ? "<div><dt>" + esc(pt("metaAppeal")) + '</dt><dd dir="ltr">' + esc(f.cassation.join("، ")) + "</dd></div>" : "") +
      ((f.articles || []).length ? "<div><dt>" + esc(pt("articlesLabel")) + "</dt><dd>" + esc(f.articles.join("، ")) + "</dd></div>" : "") +
      "<div><dt>" + esc(pt("metaRef")) + '</dt><dd dir="ltr">' + esc(f.ref) + "</dd></div>" +
      "</dl>";
    if (f.summary) html += '<p class="portal-summary"><b>' + esc(pt("metaSummary")) + ":</b> " + esc(f.summary) + "</p>";
    if (f.preview_url) {
      if (/\.(png|jpe?g|webp|gif|svg)(\?|#|$)/i.test(f.preview_url)) {
        html += '<img class="portal-preview-img" src="' + esc(f.preview_url) + '" alt="' + esc(pt("previewShow")) + ": " + esc(f.title) + '" loading="lazy" />';
      } else {
        html += '<iframe class="portal-preview-frame" src="' + esc(f.preview_url) + '" title="' + esc(pt("previewShow")) + ": " + esc(f.title) + '" loading="lazy"></iframe>';
      }
    } else if (CONFIG.previewEndpoint) {
      html += '<div class="portal-preview-soon" id="portalPreviewLoading">' + esc(pt("downloadPreparing")) + "</div>";
    } else {
      html += '<div class="portal-preview-soon">' + esc(pt("previewSoon")) + "</div>";
    }
    body.innerHTML = html;
    var actions = el("portalPreviewActions");
    actions.innerHTML =
      '<button type="button" class="btn ' + (isSubscribed() ? "btn-navy" : "btn-outline-navy") + '" data-portal-pdf="' + esc(f.ref) + '">' + esc(pt("pdfBtn")) + "</button>" +
      '<button type="button" class="btn ' + (isSubscribed() ? "btn-navy" : "btn-outline-navy") + '" data-portal-full="' + esc(f.ref) + '">' + esc(pt("fullBtn")) + "</button>" +
      (f.topic_link ? '<a class="btn btn-outline-navy" href="' + esc(f.topic_link) + '">' + esc(pt("topicLink")) + "</a>" : "");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (!f.preview_url && CONFIG.previewEndpoint) {
      var previewTokenP = (portalUser && portalUser.getIdToken) ? portalUser.getIdToken().catch(function () { return ""; }) : Promise.resolve("");
      previewTokenP.then(function (token) {
        return fetch(CONFIG.previewEndpoint, {
          method: "POST",
          headers: Object.assign({ "Content-Type": "application/json" }, token ? { "Authorization": "Bearer " + token } : {}),
          body: JSON.stringify({ ref: f.ref, branch: f.branch })
        });
      }).then(function (r) {
          if (r.status === 403) { closePreview(); showLocked(portalUser ? pt("previewLimitRegistered") : pt("previewLimitGuest")); return null; }
          if (!r.ok) throw new Error("http " + r.status); return r.json();
        })
        .then(function (j) {
          var url = safeUrl(j && j.url); var slot = el("portalPreviewLoading");
          if (!slot) return;
          if (!url) { slot.textContent = pt("previewSoon"); return; }
          var img = document.createElement("img");
          img.className = "portal-preview-img"; img.src = url; img.alt = pt("previewShow") + ": " + f.title; img.loading = "lazy";
          slot.replaceWith(img);
        }).catch(function () { var slot = el("portalPreviewLoading"); if (slot) slot.textContent = pt("previewSoon"); });
    }
    bindCardButtons();
    var close = modal.querySelector(".portal-modal-close");
    if (close) close.focus();
    markRecent(f);
  }
  function closePreview() {
    pdfViewSeq++;
    var modal = el("portalPreviewModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    el("portalPreviewBody").innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- الملف الكامل للمشترك والمدير ---------- */
  function showLocked(text, waUrl, waLabel) {
    var note = el("portalLocked");
    if (!note) return;
    var t = el("portalLockedText");
    if (t) t.textContent = text;
    var wa = el("subWaBtn2");
    if (wa) {
      wa.href = waUrl || waSubscribeUrl();
      wa.textContent = waLabel || pt("subWaBtn");
      wa.hidden = false;
    }
    note.hidden = false;
    note.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function downloadsToday() {
    var key = "qbk-portal-downloads";
    var rec = loadLocal(key, {});
    var today = new Date().toISOString().slice(0, 10);
    var uid = portalUser ? portalUser.uid : "guest";
    if (!rec || rec.day !== today || rec.uid !== uid) rec = { day: today, uid: uid, count: 0, refs: [] };
    return { key: key, rec: rec };
  }
  function requestFullFile(f, btn) {
    if (!isPortalAdmin()) {
      closePreview();
      showLocked(portalUser ? pt("lockedNote") : pt("lockedLogin"));
      if (!portalUser) {
        var authCard = el("authCard");
        if (authCard) setTimeout(function () { authCard.scrollIntoView({ behavior: "smooth", block: "center" }); }, 400);
      }
      return;
    }
    var limit = CONFIG.dailyDownloadLimit;
    var dl = downloadsToday();
    if (!portalIsAdmin && limit > 0 && dl.rec.count >= limit && dl.rec.refs.indexOf(f.ref) === -1) {
      closePreview();
      showLocked(pt("downloadLimitReached"), waFileUrl(f), pt("deliveryWa"));
      return;
    }
    if (!CONFIG.downloadEndpoint) {
      closePreview();
      showLocked(pt("deliverySoon"), waFileUrl(f), pt("deliveryWa"));
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = pt("downloadPreparing"); }
    var done = function () { if (btn) { btn.disabled = false; btn.textContent = pt("fullBtn"); } };
    var tokenP = (portalUser && portalUser.getIdToken) ? portalUser.getIdToken().catch(function () { return ""; }) : Promise.resolve("");
    tokenP.then(function (token) {
      var endpoint = CONFIG.downloadEndpoint;
      var opts;
      if (endpoint.indexOf("{ref}") !== -1) {
        endpoint = endpoint.replace("{ref}", encodeURIComponent(f.ref));
        opts = { headers: token ? { "Authorization": "Bearer " + token } : {} };
      } else {
        opts = {
          method: "POST",
          headers: Object.assign({ "Content-Type": "application/json" }, token ? { "Authorization": "Bearer " + token } : {}),
          body: JSON.stringify({ ref: f.ref, branch: f.branch, kind: "docx" })
        };
      }
      return fetch(endpoint, opts);
    }).then(function (r) {
      if (!r.ok) throw new Error("http " + r.status);
      var ct = r.headers.get("content-type") || "";
      if (ct.indexOf("application/json") !== -1) {
        return r.json().then(function (j) {
          var url = safeUrl(j && (j.url || j.downloadUrl || j.href));
          if (!url) throw new Error("no url");
          window.open(url, "_blank", "noopener");
        });
      }
      return r.blob().then(function (blob) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = (f.title || f.ref) + ".docx";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      });
    }).then(function () {
      if (dl.rec.refs.indexOf(f.ref) === -1) { dl.rec.refs.push(f.ref); dl.rec.count++; }
      saveLocal(dl.key, dl.rec);
      if (portalUser && db) {
        db.collection("users").doc(portalUser.uid).collection("portalDownloads").add({
          ref: f.ref, title: f.title || "",
          at: (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
        }).catch(function () {});
      }
      done();
    }).catch(function () {
      done();
      closePreview();
      showLocked(pt("downloadFailed"), waFileUrl(f), pt("deliveryWa"));
    });
  }

  function renderPdfInPage(url, f, loadingEl) {
    var seq = ++pdfViewSeq;
    var body = el("portalPreviewBody");
    if (!window.pdfjsLib) { if (loadingEl) loadingEl.textContent = pt("pdfViewFailed"); return Promise.resolve(); }
    try { pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"; } catch (e) {}
    if (loadingEl) loadingEl.textContent = pt("pdfOpening");
    return fetch(url).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.arrayBuffer(); })
      .then(function (buf) { return pdfjsLib.getDocument({ data: buf, disableFontFace: true, useSystemFonts: false }).promise; })
      .then(function (doc) {
        if (seq !== pdfViewSeq) return;
        var holder = document.createElement("div");
        holder.className = "portal-pdf-pages";
        var note = document.createElement("p");
        note.className = "portal-pdf-note";
        note.textContent = pt("pdfPages") + " (" + doc.numPages + ").";
        holder.appendChild(note);
        var cur = el("portalPdfLoading");
        if (cur) cur.replaceWith(holder); else if (body) body.appendChild(holder);
        var chain = Promise.resolve();
        for (var n = 1; n <= doc.numPages; n++) (function (n) {
          chain = chain.then(function () {
            if (seq !== pdfViewSeq) return;
            return doc.getPage(n).then(function (page) {
              if (seq !== pdfViewSeq) return;
              var w = Math.min((body ? body.clientWidth : 860) - 36, 860); if (w < 220) w = 220;
              var baseVp = page.getViewport({ scale: 1 });
              var scale = (w / baseVp.width) * Math.min(window.devicePixelRatio || 1, 2);
              var vp = page.getViewport({ scale: scale });
              var c = document.createElement("canvas");
              c.className = "portal-pdf-page";
              c.width = vp.width; c.height = vp.height;
              c.setAttribute("aria-label", f.title + " — " + n + "/" + doc.numPages);
              holder.appendChild(c);
              return page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
            });
          });
        })(n);
        return chain;
      }).catch(function () {
        if (seq !== pdfViewSeq) return;
        var cur = el("portalPdfLoading");
        if (cur) cur.textContent = pt("pdfViewFailed");
      });
  }
  function openFullPdf(f, btn) {
    if (!isPortalAdmin()) {
      closePreview();
      showLocked(portalUser ? pt("lockedNote") : pt("lockedLogin"));
      return;
    }
    if (!CONFIG.downloadEndpoint) { closePreview(); showLocked(pt("deliverySoon"), waFileUrl(f), pt("deliveryWa")); return; }
    var modal = el("portalPreviewModal");
    if (!modal || modal.hidden) openPreview(f);
    var body = el("portalPreviewBody");
    var slot = body.querySelector(".portal-preview-img, .portal-preview-frame, .portal-preview-soon, .portal-pdf-frame, .portal-pdf-pages");
    var loading = document.createElement("div");
    loading.className = "portal-preview-soon"; loading.id = "portalPdfLoading";
    loading.textContent = pt("downloadPreparing");
    if (slot) slot.replaceWith(loading); else body.appendChild(loading);
    var oldOpen = body.querySelector(".portal-pdf-open");
    if (oldOpen) oldOpen.remove();
    if (btn) { btn.disabled = true; btn.textContent = pt("downloadPreparing"); }
    var done = function () { if (btn) { btn.disabled = false; btn.textContent = pt("pdfBtn"); } };
    var tokenP = (portalUser && portalUser.getIdToken) ? portalUser.getIdToken().catch(function () { return ""; }) : Promise.resolve("");
    tokenP.then(function (token) {
      return fetch(CONFIG.downloadEndpoint, {
        method: "POST",
        headers: Object.assign({ "Content-Type": "application/json" }, token ? { "Authorization": "Bearer " + token } : {}),
        body: JSON.stringify({ ref: f.ref, branch: f.branch, kind: "pdf" })
      });
    }).then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
    .then(function (j) {
      var url = safeUrl(j && j.url); if (!url) throw new Error("no url");
      done();
      return renderPdfInPage(url, f, el("portalPdfLoading"));
    }).catch(function () {
      done();
      var cur = el("portalPdfLoading");
      if (cur) cur.textContent = pt("downloadFailed");
      else { closePreview(); showLocked(pt("downloadFailed"), waFileUrl(f), pt("deliveryWa")); }
    });
  }
  function findItem(ref) {
    if (itemsByRef[ref]) return itemsByRef[ref];
    var snap = favorites.concat(recent).filter(function (x) { return x.ref === ref; })[0];
    return snap ? itemForSnapshot(snap) : null;
  }
  function bindCardButtons() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-preview]"), function (btn) {
      if (btn._portalBound) return; btn._portalBound = true;
      btn.addEventListener("click", function () {
        var f = findItem(btn.getAttribute("data-portal-preview"));
        if (f) openPreview(f);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-full]"), function (btn) {
      if (btn._portalBound) return; btn._portalBound = true;
      btn.addEventListener("click", function () {
        var f = findItem(btn.getAttribute("data-portal-full"));
        if (f) requestFullFile(f, btn);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-pdf]"), function (btn) {
      if (btn._portalBound) return; btn._portalBound = true;
      btn.addEventListener("click", function () {
        var f = findItem(btn.getAttribute("data-portal-pdf"));
        if (f) openFullPdf(f, btn);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-fav]"), function (btn) {
      if (btn._portalBound) return; btn._portalBound = true;
      btn.addEventListener("click", function () {
        var f = findItem(btn.getAttribute("data-portal-fav"));
        if (f) toggleFavorite(f);
      });
    });
  }


  /* ---------- ملاحظات المشتركين ---------- */
  function bindFeedbackForm() {
    var form = el("portalFeedbackForm");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var text = (el("fbText").value || "").trim();
      var email = (el("fbEmail").value || "").trim() || (portalUser && portalUser.email) || "";
      var rating = parseInt(el("fbRating").value, 10) || 5;
      var msg = el("portalFeedbackMsg"), fallback = el("portalFeedbackFallback");
      if (!text) { msg.textContent = pt("feedbackNeed"); el("fbText").focus(); return; }
      el("fbWaBtn").href = "https://wa.me/" + WA_INTL + "?text=" + encodeURIComponent(pt("waMsgFeedback") + text + " (" + rating + "/5)" + (email ? " — " + email : ""));
      fallback.hidden = true;
      msg.textContent = pt("feedbackSending"); msg.className = "portal-msg";
      var fail = function () { msg.textContent = pt("feedbackFallback"); fallback.hidden = false; };
      if (!db) { fail(); return; }
      db.collection("portal_feedback").add({
        text: text, rating: rating, email: email,
        uid: portalUser ? portalUser.uid : null,
        lang: plang(), status: "new",
        createdAt: (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
      }).then(function () {
        msg.textContent = pt("feedbackSent"); msg.className = "portal-msg ok";
        el("fbText").value = "";
      }).catch(fail);
    });
  }

  /* ---------- طلب ملف ---------- */
  function bindRequestForm() {
    var form = el("portalRequestForm");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var details = (el("reqDetails").value || "").trim();
      var email = (el("reqEmail").value || "").trim() || (portalUser && portalUser.email) || "";
      var branch = el("reqBranch").value || "all";
      var msg = el("portalRequestMsg"), fallback = el("portalRequestFallback");
      if (!details) { msg.textContent = pt("requestNeedDetails"); msg.className = "portal-msg"; el("reqDetails").focus(); return; }
      var text = pt("waMsgRequest") + details +
        (branch !== "all" ? " — " + branchName(branch) : "") +
        (email ? " — " + email : "");
      el("reqWaBtn").href = "https://wa.me/" + WA_INTL + "?text=" + encodeURIComponent(text);
      el("reqMailBtn").href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(pt("mailSubjectRequest")) + "&body=" + encodeURIComponent(text);
      fallback.hidden = true;
      msg.textContent = pt("requestSending"); msg.className = "portal-msg";
      var submit = el("reqSubmit"); submit.disabled = true;
      var fail = function () {
        submit.disabled = false;
        msg.textContent = pt("requestFallback"); msg.className = "portal-msg";
        fallback.hidden = false;
      };
      if (!db) { fail(); return; }
      db.collection("file_requests").add({
        details: details,
        branch: branch,
        email: email,
        uid: portalUser ? portalUser.uid : null,
        lang: plang(),
        status: "new",
        createdAt: (typeof firebase !== "undefined" && firebase.firestore) ? firebase.firestore.FieldValue.serverTimestamp() : new Date().toISOString()
      }).then(function () {
        submit.disabled = false;
        msg.textContent = pt("requestSent"); msg.className = "portal-msg ok";
        el("reqDetails").value = "";
      }).catch(fail);
    });
  }

  /* ---------- بحث صوتي ---------- */
  function bindVoice() {
    var btn = el("portalVoiceBtn"), search = el("portalSearch");
    if (!btn || !search) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      btn.disabled = true;
      btn.title = pt("voiceUnsupported");
      return;
    }
    var rec = null, listening = false;
    btn.addEventListener("click", function () {
      if (listening && rec) { rec.stop(); return; }
      rec = new SR();
      rec.lang = plang() === "en" ? "en-US" : "ar-KW";
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      var status = el("portalStatus");
      rec.onstart = function () {
        listening = true; btn.classList.add("listening");
        if (status) status.textContent = pt("voiceListening");
      };
      rec.onresult = function (e) {
        var transcript = "";
        for (var i = 0; i < e.results.length; i++) transcript += e.results[i][0].transcript;
        search.value = transcript.trim();
        fQuery = search.value; shownCount = CONFIG.pageSize;
        ensureViewData(); renderFiles();
      };
      rec.onerror = function () {
        if (status) status.textContent = pt("voiceError");
      };
      rec.onend = function () {
        listening = false; btn.classList.remove("listening");
        renderFiles();
      };
      try { rec.start(); } catch (e) { if (status) status.textContent = pt("voiceError"); }
    });
  }

  /* ---------- Firebase والحساب ---------- */
  function authErrMessage(code) {
    var map = {
      "auth/email-already-in-use": "errEmailInUse",
      "auth/weak-password": "errWeakPass",
      "auth/invalid-email": "errInvalidEmail",
      "auth/wrong-password": "errWrongPass",
      "auth/invalid-credential": "errWrongPass",
      "auth/user-not-found": "errUserNotFound",
      "auth/popup-closed-by-user": "errPopupClosed",
      "auth/too-many-requests": "errTooMany"
    };
    return pt(map[code] || "authErrorDefault");
  }
  function showAuthError(msg) {
    var box = el("authError");
    if (!box) return;
    box.textContent = msg;
    box.hidden = !msg;
  }
  function ensureUserDoc(user) {
    if (!db || !user) return;
    var ref = db.collection("users").doc(user.uid);
    ref.set({
      email: user.email || "",
      displayName: user.displayName || "",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(function () {});
    db.collection("admins").doc(user.uid).get().then(function (snap) {
      portalIsAdmin = snap.exists;
      renderAuth(); renderFiles();
    }).catch(function () {});
    if (subUnsub) subUnsub();
    subUnsub = ref.onSnapshot(function (snap) {
      portalSub = snap.exists ? snap.data() : null;
      renderAuth();
      renderFiles();
    }, function () {});
    syncPersonalFromAccount();
  }
  function initFirebase() {
    if (!window.QBK_FIREBASE_CONFIGURED) return;
    if (typeof firebase === "undefined" || !window.QBK_FIREBASE_CONFIG) return;
    try {
      if (!firebase.apps.length) firebase.initializeApp(window.QBK_FIREBASE_CONFIG);
      auth = firebase.auth();
      db = firebase.firestore();
      if (firebase.storage) storage = firebase.storage();
      fbReady = true;
      auth.onAuthStateChanged(function (user) {
        portalUser = user;
        if (user) ensureUserDoc(user);
        else {
          portalSub = null; portalIsAdmin = false; syncedUid = null;
          if (subUnsub) { subUnsub(); subUnsub = null; }
        }
        renderAuth();
        renderFiles();
      });
    } catch (e) { fbReady = false; }
  }
  function setMode(mode) {
    authMode = mode;
    var login = el("authModeLogin"), reg = el("authModeRegister");
    if (login) login.setAttribute("aria-pressed", mode === "login" ? "true" : "false");
    if (reg) reg.setAttribute("aria-pressed", mode === "register" ? "true" : "false");
    var nameWrap = el("authNameWrap");
    if (nameWrap) nameWrap.style.display = mode === "register" ? "" : "none";
    var submit = el("authSubmit");
    if (submit) submit.textContent = pt(mode === "register" ? "authRegisterBtn" : "authLoginBtn");
  }
  function bindAuth() {
    var login = el("authModeLogin"), reg = el("authModeRegister");
    if (login) login.addEventListener("click", function () { setMode("login"); showAuthError(""); });
    if (reg) reg.addEventListener("click", function () { setMode("register"); showAuthError(""); });
    var form = el("authForm");
    if (form) form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!auth) return;
      showAuthError("");
      var email = ((el("authEmail") || {}).value || "").trim();
      var pass = (el("authPass") || {}).value || "";
      if (!email || !pass) { showAuthError(pt("authErrorDefault")); return; }
      var submit = el("authSubmit");
      if (submit) submit.disabled = true;
      var done = function () { if (submit) submit.disabled = false; };
      if (authMode === "register") {
        var name = ((el("authName") || {}).value || "").trim();
        auth.createUserWithEmailAndPassword(email, pass)
          .then(function (cred) { if (name && cred.user) return cred.user.updateProfile({ displayName: name }); return null; })
          .then(done)
          .catch(function (err) { done(); showAuthError(authErrMessage(err && err.code)); });
      } else {
        auth.signInWithEmailAndPassword(email, pass)
          .then(done)
          .catch(function (err) { done(); showAuthError(authErrMessage(err && err.code)); });
      }
    });
    var gbtn = el("authGoogle");
    if (gbtn) gbtn.addEventListener("click", function () {
      if (!auth) return;
      showAuthError("");
      auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())
        .catch(function (err) { showAuthError(authErrMessage(err && err.code)); });
    });
    var reset = el("authReset");
    if (reset) reset.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (!auth) return;
      var email = ((el("authEmail") || {}).value || "").trim();
      if (!email) { showAuthError(pt("errInvalidEmail")); return; }
      auth.sendPasswordResetEmail(email)
        .then(function () { showAuthError(""); var ok = el("authResetOk"); if (ok) ok.hidden = false; })
        .catch(function (err) { showAuthError(authErrMessage(err && err.code)); });
    });
    var logout = el("acctLogout");
    if (logout) logout.addEventListener("click", function () { if (auth) auth.signOut(); });
  }

  /* ---------- ربط أدوات التصفح ---------- */
  function bindTools() {
    var search = el("portalSearch"), timer = null;
    if (search) search.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        fQuery = search.value.trim();
        shownCount = CONFIG.pageSize;
        ensureViewData();
        renderFiles();
      }, 180);
    });
    var typeSel = el("portalTypeSel");
    if (typeSel) typeSel.addEventListener("change", function () {
      fType = typeSel.value; shownCount = CONFIG.pageSize;
      ensureViewData(); renderFilterSelects(); renderFiles();
      var st = el("portalStatus"); if (st) st.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    var subjectSel = el("portalSubjectSel");
    if (subjectSel) subjectSel.addEventListener("change", function () {
      fSubject = subjectSel.value; shownCount = CONFIG.pageSize;
      ensureViewData(); renderFiles();
      var st = el("portalStatus"); if (st) st.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    var sortSel = el("portalSortSel");
    if (sortSel) sortSel.addEventListener("change", function () {
      fSort = sortSel.value; shownCount = CONFIG.pageSize;
      ensureViewData(); renderFiles();
    });
    [["advAppealNo", "fAppealNo"], ["advAppealYear", "fAppealYear"], ["advYear", "fYear"]].forEach(function (pair) {
      var inp = el(pair[0]);
      if (!inp) return;
      inp.addEventListener("input", function () {
        var v = norm(inp.value).replace(/[^0-9]/g, "");
        if (pair[1] === "fAppealNo") fAppealNo = v;
        else if (pair[1] === "fAppealYear") fAppealYear = v;
        else fYear = v;
        shownCount = CONFIG.pageSize;
        ensureViewData(); renderFiles();
      });
    });
    var critSel = el("advCriterion");
    if (critSel) critSel.addEventListener("change", function () {
      fCriterion = critSel.value; shownCount = CONFIG.pageSize;
      ensureViewData(); renderFiles();
    });
    var subSearch = el("portalSubjectSearch");
    if (subSearch) subSearch.addEventListener("input", function () {
      fSubjectQuery = subSearch.value.trim();
      renderSubjectsPanel();
    });
    var clearBtn = el("portalClearBtn");
    if (clearBtn) clearBtn.addEventListener("click", function () {
      fQuery = ""; fBranch = "all"; fType = "all"; fSubject = "all"; shownCount = CONFIG.pageSize;
      fAppealNo = ""; fAppealYear = ""; fYear = ""; fCriterion = "all"; fLetter = "all"; fSubjectQuery = "";
      ["advAppealNo", "advAppealYear", "advYear", "portalSubjectSearch"].forEach(function (id) {
        var n = el(id); if (n) n.value = "";
      });
      var crit = el("advCriterion"); if (crit) crit.value = "all";
      if (search) search.value = "";
      renderAll();
      if (search) search.focus();
    });
    var emptyClear = el("portalEmptyClearBtn");
    if (emptyClear) emptyClear.addEventListener("click", function () { if (clearBtn) clearBtn.click(); });
    var moreBtn = el("portalMoreBtn");
    if (moreBtn) moreBtn.addEventListener("click", function () {
      if (currentResults.length > shownCount) shownCount += CONFIG.pageSize;
      else loadAllShards();
      renderFiles();
    });
    var retryBtn = el("portalRetryBtn");
    if (retryBtn) retryBtn.addEventListener("click", function () { loadCatalog(); });
    Array.prototype.forEach.call(document.querySelectorAll("[data-portal-modal-close]"), function (n) {
      n.addEventListener("click", closePreview);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePreview();
    });
  }

  function renderPortal() { renderAll(); setMode(authMode); }
  window.renderPortal = renderPortal;

  bindAuth();
  bindTools();
  bindVoice();
  bindRequestForm(); bindFeedbackForm();
  setMode(window.location.hash === "#register" ? "register" : "login");
  if (window.location.hash === "#register" || window.location.hash === "#login") {
    var authCardEl = el("authCard");
    if (authCardEl) setTimeout(function () { authCardEl.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60);
  }
  initFirebase();
  renderAll();
  applyPortalGate();
})();
