import type { Lang } from '../../lib/language';

const en = {
  dir: 'ltr' as 'ltr' | 'rtl',
  comma: ', ',
  brand: 'ZOD Manpower',
  brandSub: 'Recruitment, Doha',
  otherLanguage: 'العربية',
  pageNames: { home: 'Home', candidates: 'Candidates', how: 'How it works', about: 'About us', contact: 'Contact' },
  tabNames: { home: 'Home', candidates: 'Workers', how: 'Steps', about: 'About', contact: 'Contact' },
  whatsapp: 'WhatsApp',
  whatsappUs: 'WhatsApp us',
  messageUs: 'Message us on WhatsApp',

  heroTitle: 'Find the right housemaid for your home in Qatar',
  heroText: 'Choose from candidates who are ready to work, read each full CV, and hire with one WhatsApp message.',
  teamAlt: 'The ZOD Manpower team standing outside the office in Doha',
  browse: 'Browse candidates',
  show: 'Show candidates',

  jobsTitle: 'Who do you need at home?',
  jobsText: 'Pick a job to see everyone available for it.',
  available: 'available now',
  newTitle: 'New candidates',
  seeAll: 'See all candidates',
  deckHint: 'Swipe to see the next person',
  next: 'Next',
  previous: 'Previous',
  countriesTitle: (n: number) => `Candidates from ${n} countries`,
  returnedCount: (n: number) => `${n} of them are returned housemaids.`,

  appTitle: 'Take ZOD with you',
  appText: 'Browse candidates, open CVs and hire from your phone. You get a notification when new candidates arrive.',

  findTitle: 'Find your candidate',
  findText: 'Filter by job or country. Tap anyone to read the full CV.',
  searchLabel: 'Search by name',
  searchHint: 'Type a name',
  job: 'Job',
  country: 'Country',
  anyJob: 'All jobs',
  anyCountry: 'All countries',
  returnedOnly: 'Returned workers only',
  filters: 'Filters',
  done: (n: number) => `Show ${n}`,
  matches: (n: number): string => (n === 1 ? 'candidate matches' : 'candidates match'),
  nobody: 'No one matches these filters yet.',
  clear: 'Clear filters',
  more: 'Show more',

  viewCv: 'View CV',
  hire: 'Hire',
  hireOnWhatsapp: 'Hire on WhatsApp',
  download: 'Download CV',
  close: 'Close',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  cvOf: (name: string) => `CV of ${name}`,
  cvMissing: 'The CV is not here yet. Ask us on WhatsApp and we will send it to you.',
  openPdf: 'Open the full PDF',
  ready: 'Ready',
  returned: 'Returned',
  salary: 'Salary',
  perMonth: 'QAR a month',
  askSalary: 'Ask us',
  experience: 'Experience',
  age: 'Age',
  religion: 'Religion',
  marital: 'Status',
  reference: 'Reference',
  backToAll: 'All candidates',

  howTitle: 'From first look to first day',
  howText: 'Three steps, and most of it happens on WhatsApp.',
  steps: [
    { title: 'Choose a candidate', text: 'Compare experience, country and salary, then open the full CV.' },
    { title: 'Send a WhatsApp message', text: 'Tap Hire. The candidate’s details are already in the message.' },
    { title: 'We bring them to you', text: 'We handle the visa and paperwork. It usually takes 15 to 45 working days.' },
  ],
  journey: ['Contract signed', 'Visa and paperwork', 'Flight to Doha', 'At your door'],
  faqTitle: 'Questions families ask us',
  faq: [
    { q: 'How long does a visa take?', a: 'Standard processing takes 15 to 45 business days.' },
    { q: 'Do candidates pay a fee?', a: 'No. We follow Qatar labour law.' },
    { q: 'How do I request a candidate?', a: 'Open a CV and tap Hire, or message us directly on WhatsApp.' },
  ],

  aboutTitle: 'A licensed agency, in Qatar since 2014',
  aboutText: 'We help families in Qatar find people they can trust at home.',
  logoAlt: 'The ZOD Manpower logo in 3D',
  why: [
    { title: 'Licensed in Qatar', text: 'Licensed by the Qatar Ministry of Labour.' },
    { title: 'Every candidate checked', text: 'We verify each person before they appear here.' },
    { title: 'Replacement within 90 days', text: 'If it does not work out, we find you someone else.' },
  ],
  teamTitle: 'The people behind ZOD',
  team: [
    ['Mr. Mohamed Razeen', 'CEO'],
    ['Ms. Fatima Al Saeed', 'Operations Director'],
    ['Mr. Khalid Al Mansouri', 'Recruitment Manager'],
    ['Ms. Noor Al Emadi', 'Client Relations Head'],
    ['Mr. Youssef Hassan', 'Visa Processing Officer'],
    ['Ms. Lina Al Kuwari', 'Marketing Specialist'],
  ],

  contactTitle: 'Tell us who you are looking for',
  contactText: 'Send us a message and our team in Doha will help you choose.',
  phone: 'Phone',
  email: 'Email',
  openMap: 'Open in Google Maps',
  mapTitle: 'Our office in Doha',
  askAssistant: 'Ask our assistant',
  assistant: 'ZOD assistant',
  chatHello: 'Hello! Ask me about hiring, visas or our candidates.',
  chatHint: 'Write your question',
  send: 'Send',
  chatFallback: 'I cannot answer right now. Please message us on WhatsApp:',

  footer: 'Licensed manpower recruitment in Doha since 2014.',
  staff: 'Staff login',
  version: 'Version',
  mainMenu: 'Main menu',
  errorTitle: 'This page did not load',
  errorText: 'Please try again. If it keeps happening, message us on WhatsApp.',
  retry: 'Try again',
  notFound: 'This candidate is no longer available',
  hireMessage: 'Hello ZOD, I would like to hire:',
};

export type Copy = typeof en;

const ar: Copy = {
  dir: 'rtl',
  comma: '، ',
  brand: 'زود مان باور',
  brandSub: 'للتوظيف، الدوحة',
  otherLanguage: 'English',
  pageNames: { home: 'الرئيسية', candidates: 'المرشحون', how: 'كيف نعمل', about: 'من نحن', contact: 'اتصل بنا' },
  tabNames: { home: 'الرئيسية', candidates: 'المرشحون', how: 'الخطوات', about: 'من نحن', contact: 'اتصل بنا' },
  whatsapp: 'واتساب',
  whatsappUs: 'واتساب',
  messageUs: 'راسلنا على واتساب',

  heroTitle: 'اختر العاملة المنزلية المناسبة لبيتك في قطر',
  heroText: 'تصفح المرشحين الجاهزين للعمل، واقرأ السيرة الذاتية كاملة، ثم وظّف برسالة واتساب واحدة.',
  teamAlt: 'فريق زود مان باور أمام المكتب في الدوحة',
  browse: 'تصفح المرشحين',
  show: 'عرض المرشحين',

  jobsTitle: 'من تحتاج في بيتك؟',
  jobsText: 'اختر الوظيفة لترى كل المتاحين لها.',
  available: 'متاح الآن',
  newTitle: 'مرشحون جدد',
  seeAll: 'عرض كل المرشحين',
  deckHint: 'اسحب لترى المرشح التالي',
  next: 'التالي',
  previous: 'السابق',
  countriesTitle: (n) => `مرشحون من ${n} دول`,
  returnedCount: (n) => `من بينهم ${n} عاملة عائدة.`,

  appTitle: 'زود معك أينما كنت',
  appText: 'تصفح المرشحين وافتح السير الذاتية ووظّف من هاتفك، ويصلك إشعار عند وصول مرشحين جدد.',

  findTitle: 'ابحث عن مرشحك',
  findText: 'اختر حسب الوظيفة أو البلد، واضغط على أي مرشح لقراءة سيرته الذاتية.',
  searchLabel: 'ابحث بالاسم',
  searchHint: 'اكتب الاسم',
  job: 'الوظيفة',
  country: 'البلد',
  anyJob: 'كل الوظائف',
  anyCountry: 'كل الدول',
  returnedOnly: 'العائدون فقط',
  filters: 'تصفية',
  done: (n) => `عرض ${n}`,
  matches: () => 'مرشحاً مطابقاً',
  nobody: 'لا يوجد من يطابق هذا الاختيار حالياً.',
  clear: 'مسح الاختيارات',
  more: 'عرض المزيد',

  viewCv: 'السيرة الذاتية',
  hire: 'توظيف',
  hireOnWhatsapp: 'وظّف عبر واتساب',
  download: 'تنزيل السيرة',
  close: 'إغلاق',
  zoomIn: 'تكبير',
  zoomOut: 'تصغير',
  cvOf: (name) => `السيرة الذاتية: ${name}`,
  cvMissing: 'السيرة الذاتية غير متوفرة هنا بعد. راسلنا على واتساب وسنرسلها إليك.',
  openPdf: 'افتح ملف PDF كاملاً',
  ready: 'جاهز',
  returned: 'عائد',
  salary: 'الراتب',
  perMonth: 'ريال شهرياً',
  askSalary: 'اسألنا',
  experience: 'الخبرة',
  age: 'العمر',
  religion: 'الديانة',
  marital: 'الحالة',
  reference: 'الرقم',
  backToAll: 'كل المرشحين',

  howTitle: 'من أول نظرة إلى أول يوم عمل',
  howText: 'ثلاث خطوات، ومعظمها يتم عبر واتساب.',
  steps: [
    { title: 'اختر المرشح', text: 'قارن الخبرة والبلد والراتب، ثم افتح السيرة الذاتية كاملة.' },
    { title: 'أرسل رسالة واتساب', text: 'اضغط «توظيف» وستجد بيانات المرشح جاهزة في الرسالة.' },
    { title: 'نوصله إليك', text: 'نتولى التأشيرة والأوراق، وتستغرق عادةً من 15 إلى 45 يوم عمل.' },
  ],
  journey: ['توقيع العقد', 'التأشيرة والأوراق', 'السفر إلى الدوحة', 'الوصول إلى بيتك'],
  faqTitle: 'أسئلة تطرحها العائلات',
  faq: [
    { q: 'كم تستغرق التأشيرة؟', a: 'تستغرق المعالجة عادةً من 15 إلى 45 يوم عمل.' },
    { q: 'هل يدفع المرشحون رسوماً؟', a: 'لا. نحن نلتزم بقانون العمل القطري.' },
    { q: 'كيف أطلب مرشحاً؟', a: 'افتح السيرة الذاتية واضغط «توظيف»، أو راسلنا مباشرة على واتساب.' },
  ],

  aboutTitle: 'وكالة مرخصة في قطر منذ عام 2014',
  aboutText: 'نساعد العائلات في قطر على إيجاد من يثقون بهم في بيوتهم.',
  logoAlt: 'شعار زود مان باور بشكل ثلاثي الأبعاد',
  why: [
    { title: 'مرخصون في قطر', text: 'مرخصون من وزارة العمل القطرية.' },
    { title: 'نتحقق من كل مرشح', text: 'نراجع بيانات كل شخص قبل عرضه هنا.' },
    { title: 'استبدال خلال 90 يوماً', text: 'إن لم يكن الاختيار مناسباً، نجد لك بديلاً.' },
  ],
  teamTitle: 'فريق زود',
  team: [
    ['محمد رازين', 'الرئيس التنفيذي'],
    ['فاطمة السعيد', 'مديرة العمليات'],
    ['خالد المنصوري', 'مدير التوظيف'],
    ['نور العمادي', 'رئيسة علاقات العملاء'],
    ['يوسف حسن', 'مسؤول التأشيرات'],
    ['لينا الكواري', 'أخصائية التسويق'],
  ],

  contactTitle: 'أخبرنا عمّن تبحث',
  contactText: 'أرسل لنا رسالة وسيساعدك فريقنا في الدوحة على الاختيار.',
  phone: 'الهاتف',
  email: 'البريد الإلكتروني',
  openMap: 'افتح في خرائط جوجل',
  mapTitle: 'مكتبنا في الدوحة',
  askAssistant: 'اسأل مساعدنا',
  assistant: 'مساعد زود',
  chatHello: 'مرحباً! اسألني عن التوظيف أو التأشيرات أو المرشحين.',
  chatHint: 'اكتب سؤالك',
  send: 'إرسال',
  chatFallback: 'لا أستطيع الرد الآن. راسلنا على واتساب:',

  footer: 'توظيف مرخص للأيدي العاملة في الدوحة منذ عام 2014.',
  staff: 'دخول الموظفين',
  version: 'الإصدار',
  mainMenu: 'القائمة الرئيسية',
  errorTitle: 'لم يتم تحميل الصفحة',
  errorText: 'حاول مرة أخرى، وإن تكرر الأمر فراسلنا على واتساب.',
  retry: 'حاول مرة أخرى',
  notFound: 'هذا المرشح لم يعد متاحاً',
  hireMessage: 'مرحباً زود، أرغب في توظيف:',
};

export const COPY: Record<Lang, Copy> = { en, ar };

/** Database value -> [English one, English many, Arabic one, Arabic many] */
const JOBS: Record<string, [string, string, string, string]> = {
  'House Maid': ['Housemaid', 'Housemaids', 'عاملة منزلية', 'عاملات منزليات'],
  Cook: ['Cook', 'Cooks', 'طباخة', 'طهاة'],
  'Domestic Worker': ['Domestic worker', 'Domestic workers', 'عاملة منزل', 'عمال منازل'],
  Caregiver: ['Caregiver', 'Caregivers', 'مقدمة رعاية', 'مقدمو رعاية'],
  'Baby sitting': ['Babysitter', 'Babysitters', 'جليسة أطفال', 'جليسات أطفال'],
  Driver: ['Driver', 'Drivers', 'سائق', 'سائقون'],
  Nurse: ['Nurse', 'Nurses', 'ممرضة', 'ممرضون'],
  Teacher: ['Teacher', 'Teachers', 'معلمة', 'معلمون'],
};

export function jobName(job: string, lang: Lang, many = false) {
  const names = JOBS[job];
  return names ? names[(lang === 'ar' ? 2 : 0) + (many ? 1 : 0)] : job;
}

const ARABIC: Record<string, string> = {
  Ethiopia: 'إثيوبيا', 'Sri Lanka': 'سريلانكا', Kenya: 'كينيا', Uganda: 'أوغندا', Bangladesh: 'بنغلاديش',
  India: 'الهند', Philippines: 'الفلبين', Indonesia: 'إندونيسيا',
  Muslim: 'مسلم', 'Non Muslim': 'غير مسلم', Christian: 'مسيحي', Hindu: 'هندوسي', Buddhist: 'بوذي',
  Single: 'أعزب', Married: 'متزوج', Divorced: 'مطلق', Widowed: 'أرمل', 'Not specified': 'غير محدد',
};

/** Translates a country, religion or marital status stored in English. */
export const translateValue = (value: string, lang: Lang) => (lang === 'ar' && ARABIC[value]) || value;

/** Turns the stored range, such as "2-3 Years", into words. */
export function experienceText(stored: string, lang: Lang) {
  const range = stored.replace(/\s*years?/i, '').trim();
  if (!range) return lang === 'ar' ? 'غير محددة' : 'Not specified';
  if (range === '0-1') return lang === 'ar' ? 'حتى سنة واحدة' : 'Up to 1 year';
  // Keep "2-3" reading left to right inside Arabic text.
  return lang === 'ar' ? `\u2066${range}\u2069 سنوات` : `${range} years`;
}
