// All mock data for the demo. Bilingual fields use { en, ar } and should be
// resolved with the L(field, lang) helper from src/i18n/index.js.

// ---------- Dashboard ----------

export const dashboardStats = {
  revenue: { value: 1284600, delta: 12.4, deltaDirection: "up" },
  bookings: { value: 187, delta: 8, deltaDirection: "up" },
  waitTime: { value: 14, delta: -3, deltaDirection: "down" },
  compliance: { value: 96.2, delta: 1.1, deltaDirection: "up" },
};

export const revenueTrend = [
  { day: "Aug 5", revenue: 980400 },
  { day: "Aug 6", revenue: 1024100 },
  { day: "Aug 7", revenue: 1102300 },
  { day: "Aug 8", revenue: 1061800 },
  { day: "Aug 9", revenue: 1149500 },
  { day: "Aug 10", revenue: 1187200 },
  { day: "Aug 11", revenue: 1093600 },
  { day: "Aug 12", revenue: 1211900 },
  { day: "Aug 13", revenue: 1264300 },
  { day: "Aug 14", revenue: 1198700 },
  { day: "Aug 15", revenue: 1241000 },
  { day: "Aug 16", revenue: 1229500 },
  { day: "Aug 17", revenue: 1256800 },
  { day: "Aug 18", revenue: 1284600 },
];

export const serviceMix = [
  { key: "surgery", value: 38, color: "#2C3E50" },
  { key: "outpatient", value: 27, color: "#7FB6DD" },
  { key: "imaging", value: 20, color: "#D4A843" },
  { key: "lab", value: 15, color: "#8A9199" },
];

export const recentDecisions = [
  {
    id: "d1",
    time: "09:42",
    service: { en: "Open Heart Surgery", ar: "جراحة القلب المفتوح" },
    action: { en: "Price approved", ar: "تم اعتماد السعر" },
    amount: 435000,
    actor: { en: "Dr. Youssef Kamal", ar: "د. يوسف كمال" },
    tone: "positive",
  },
  {
    id: "d2",
    time: "09:15",
    service: { en: "CT Scan", ar: "الأشعة المقطعية" },
    action: { en: "Demand premium applied (+5%)", ar: "تطبيق علاوة طلب (+٥٪)" },
    amount: 1950,
    actor: { en: "System (auto)", ar: "النظام (تلقائي)" },
    tone: "neutral",
  },
  {
    id: "d3",
    time: "08:57",
    service: { en: "Outpatient Clinic Visit", ar: "زيارة العيادة الخارجية" },
    action: { en: "Standard rate confirmed", ar: "تأكيد السعر القياسي" },
    amount: 405,
    actor: { en: "System (auto)", ar: "النظام (تلقائي)" },
    tone: "neutral",
  },
  {
    id: "d4",
    time: "08:31",
    service: { en: "Appendectomy", ar: "استئصال الزائدة الدودية" },
    action: { en: "Discount flagged for review", ar: "تم تعليم الخصم للمراجعة" },
    amount: -3200,
    actor: { en: "Nurse Mona Adel", ar: "الممرضة منى عادل" },
    tone: "warning",
  },
  {
    id: "d5",
    time: "07:58",
    service: { en: "MRI Scan", ar: "الرنين المغناطيسي" },
    action: { en: "Insurance contract rate applied", ar: "تطبيق السعر التعاقدي للتأمين" },
    amount: 3400,
    actor: { en: "System (auto)", ar: "النظام (تلقائي)" },
    tone: "neutral",
  },
  {
    id: "d6",
    time: "07:20",
    service: { en: "Open Heart Surgery", ar: "جراحة القلب المفتوح" },
    action: { en: "Renegotiation opportunity flagged", ar: "تم رصد فرصة لإعادة التفاوض" },
    amount: null,
    actor: { en: "System (auto)", ar: "النظام (تلقائي)" },
    tone: "info",
  },
];

export const dashboardAlerts = [
  {
    id: "a1",
    severity: "high",
    title: { en: "Unauthorized discount flagged", ar: "تم رصد خصم غير مصرح به" },
    body: {
      en: "Surgery dept. applied a 22% discount on Appendectomy — exceeds 15% auto-approval threshold.",
      ar: "قام قسم الجراحة بتطبيق خصم ٢٢٪ على استئصال الزائدة الدودية — يتجاوز حد الاعتماد التلقائي ١٥٪.",
    },
    time: "6 min ago",
  },
  {
    id: "a2",
    severity: "medium",
    title: { en: "Renegotiation opportunity detected", ar: "تم اكتشاف فرصة لإعادة التفاوض" },
    body: {
      en: "Appendectomy insurance contract (15,000 EGP) is 32% below current self-pay market rate.",
      ar: "السعر التعاقدي لاستئصال الزائدة الدودية (١٥,٠٠٠ ج.م) أقل بنسبة ٣٢٪ من سعر السوق الحالي.",
    },
    time: "24 min ago",
  },
  {
    id: "a3",
    severity: "low",
    title: { en: "CT scan demand spiking", ar: "ارتفاع الطلب على الأشعة المقطعية" },
    body: {
      en: "Imaging dept. demand up 18% vs. weekly average — premium auto-adjustment active.",
      ar: "ارتفع الطلب على قسم الأشعة بنسبة ١٨٪ عن المتوسط الأسبوعي — التعديل التلقائي للعلاوة نشط.",
    },
    time: "51 min ago",
  },
];

// ---------- Pricing Engine ----------

export const pricingServices = [
  {
    id: "openHeart",
    baseCost: 75000,
    complexity: 4,
    premium: 15,
    margin: 30,
    discount: 0,
    contractRate: 400000,
    marketRate: 448000,
    insuranceCeiling: 460000,
    demand: "high",
    resourceLabel: "orsAvailable",
    resourceValue: 2,
    resourceTotal: 6,
    competitorPrice: 452000,
  },
  {
    id: "clinic",
    baseCost: 300,
    complexity: 1,
    premium: 5,
    margin: 30,
    discount: 0,
    contractRate: 380,
    marketRate: 420,
    insuranceCeiling: 450,
    demand: "medium",
    resourceLabel: "slotsAvailable",
    resourceValue: 11,
    resourceTotal: 24,
    competitorPrice: 415,
  },
  {
    id: "ctScan",
    baseCost: 1500,
    complexity: 1,
    premium: 5,
    margin: 25,
    discount: 0,
    contractRate: 1800,
    marketRate: 2050,
    insuranceCeiling: 2200,
    demand: "high",
    resourceLabel: "slotsAvailable",
    resourceValue: 3,
    resourceTotal: 10,
    competitorPrice: 2100,
  },
  {
    id: "appendectomy",
    baseCost: 16000,
    complexity: 1,
    premium: 10,
    margin: 25,
    discount: 0,
    contractRate: 15000,
    marketRate: 22000,
    insuranceCeiling: 24000,
    demand: "medium",
    resourceLabel: "orsAvailable",
    resourceValue: 3,
    resourceTotal: 6,
    competitorPrice: 21600,
  },
];

export const insuranceComparison = [
  { id: "openHeart", contractRate: 400000, marketRate: 448000 },
  { id: "clinic", contractRate: 380, marketRate: 420 },
  { id: "ctScan", contractRate: 1800, marketRate: 2050 },
  { id: "appendectomy", contractRate: 15000, marketRate: 22000 },
];

// ---------- Pricing Rules & Guardrails ----------

export const priceRanges = [
  { id: "clinic", min: 300, max: 600, avg: 405 },
  { id: "ctScan", min: 1200, max: 2800, avg: 1950 },
  { id: "appendectomy", min: 50000, max: 80000, avg: 62000 },
  { id: "openHeart", min: 350000, max: 500000, avg: 435000 },
];

export const teamPermissions = [
  {
    id: "t1",
    name: { en: "Dr. Youssef Kamal", ar: "د. يوسف كمال" },
    role: { en: "Chief Pricing Officer", ar: "الرئيس التنفيذي للتسعير" },
    dept: { en: "Executive", ar: "الإدارة العليا" },
    tier: 4,
    status: "active",
  },
  {
    id: "t2",
    name: { en: "Hala Fathy", ar: "هالة فتحي" },
    role: { en: "Revenue Manager", ar: "مدير الإيرادات" },
    dept: { en: "Finance", ar: "المالية" },
    tier: 3,
    status: "active",
  },
  {
    id: "t3",
    name: { en: "Mona Adel", ar: "منى عادل" },
    role: { en: "Head Nurse — Surgery", ar: "رئيسة تمريض — الجراحة" },
    dept: { en: "Surgery", ar: "الجراحة" },
    tier: 2,
    status: "active",
  },
  {
    id: "t4",
    name: { en: "Ahmed Sabry", ar: "أحمد صبري" },
    role: { en: "Billing Coordinator", ar: "منسق الفوترة" },
    dept: { en: "Finance", ar: "المالية" },
    tier: 2,
    status: "active",
  },
  {
    id: "t5",
    name: { en: "Nourhan Sami", ar: "نورهان سامي" },
    role: { en: "Front Desk Supervisor", ar: "مشرفة الاستقبال" },
    dept: { en: "Outpatient", ar: "العيادات الخارجية" },
    tier: 1,
    status: "active",
  },
  {
    id: "t6",
    name: { en: "Karim El-Sherif", ar: "كريم الشريف" },
    role: { en: "Imaging Dept. Lead", ar: "رئيس قسم الأشعة" },
    dept: { en: "Imaging", ar: "الأشعة" },
    tier: 3,
    status: "active",
  },
  {
    id: "t7",
    name: { en: "Salma Reda", ar: "سلمى رضا" },
    role: { en: "Junior Pricing Analyst", ar: "محللة تسعير مبتدئة" },
    dept: { en: "Finance", ar: "المالية" },
    tier: 1,
    status: "pending",
  },
];

export const rulesAlertsLog = [
  {
    id: "r1",
    time: "09:31",
    severity: "high",
    event: {
      en: "Discount of 22% applied on Appendectomy by M. Adel — exceeds 15% threshold",
      ar: "تطبيق خصم ٢٢٪ على استئصال الزائدة الدودية بواسطة م. عادل — يتجاوز حد ١٥٪",
    },
    dept: { en: "Surgery", ar: "الجراحة" },
    status: "open",
  },
  {
    id: "r2",
    time: "08:12",
    severity: "medium",
    event: {
      en: "CT Scan price approached max range bound (2,750 / 2,800 EGP)",
      ar: "اقترب سعر الأشعة المقطعية من الحد الأقصى (٢,٧٥٠ / ٢,٨٠٠ ج.م)",
    },
    dept: { en: "Imaging", ar: "الأشعة" },
    status: "open",
  },
  {
    id: "r3",
    time: "Yesterday, 17:44",
    severity: "low",
    event: {
      en: "New team member Salma Reda added at Tier 1 permissions",
      ar: "تمت إضافة عضو فريق جديد سلمى رضا بصلاحية المستوى ١",
    },
    dept: { en: "Finance", ar: "المالية" },
    status: "resolved",
  },
  {
    id: "r4",
    time: "Yesterday, 14:03",
    severity: "medium",
    event: {
      en: "Open Heart Surgery contract rate reviewed — no change required",
      ar: "تمت مراجعة السعر التعاقدي لجراحة القلب المفتوح — لا حاجة لتغيير",
    },
    dept: { en: "Executive", ar: "الإدارة العليا" },
    status: "resolved",
  },
  {
    id: "r5",
    time: "Yesterday, 09:50",
    severity: "high",
    event: {
      en: "Attempted override of ICU emergency pricing exemption blocked by system",
      ar: "منع النظام محاولة تجاوز إعفاء تسعير الطوارئ بالعناية المركزة",
    },
    dept: { en: "Surgery", ar: "الجراحة" },
    status: "resolved",
  },
];

// ---------- Partnership Network ----------

export const partners = [
  {
    id: "p1",
    name: { en: "Cairo Diagnostic Center", ar: "مركز القاهرة للتشخيص" },
    city: { en: "Cairo", ar: "القاهرة" },
    status: "active",
    referrals: 342,
    revenue: 1240000,
  },
  {
    id: "p2",
    name: { en: "Alexandria Medical Labs", ar: "معامل الإسكندرية الطبية" },
    city: { en: "Alexandria", ar: "الإسكندرية" },
    status: "active",
    referrals: 198,
    revenue: 780000,
  },
  {
    id: "p3",
    name: { en: "Giza Imaging Center", ar: "مركز الجيزة للأشعة" },
    city: { en: "Giza", ar: "الجيزة" },
    status: "pending",
    referrals: 24,
    revenue: 65000,
  },
  {
    id: "p4",
    name: { en: "6th of October Diagnostics", ar: "مركز 6 أكتوبر للتشخيص" },
    city: { en: "6th of October", ar: "6 أكتوبر" },
    status: "active",
    referrals: 156,
    revenue: 590000,
  },
];

export const referrals = [
  {
    id: "REF-2291",
    patient: { en: "Mahmoud El-Sayed", ar: "محمود السيد" },
    service: { en: "MRI — Lumbar Spine", ar: "رنين مغناطيسي — العمود الفقري القطني" },
    partnerId: "p1",
    status: "billed",
    date: "2026-08-17",
    currentStep: 7,
    stepTimes: ["08:02", "08:14", "08:20", "09:00 (Aug 17)", "11:40 (Aug 17)", "14:05 (Aug 17)", "16:30 (Aug 17)"],
    billing: { base: 3400, partnerFee: 1100, hospitalMargin: 500 },
  },
  {
    id: "REF-2292",
    patient: { en: "Yasmin Farouk", ar: "ياسمين فاروق" },
    service: { en: "CBC + Liver Panel", ar: "صورة دم كاملة + وظائف كبد" },
    partnerId: "p2",
    status: "results",
    date: "2026-08-18",
    currentStep: 5,
    stepTimes: ["07:10", "07:18", "07:25", "08:30", "10:12", null, null],
  },
  {
    id: "REF-2293",
    patient: { en: "Omar Tarek", ar: "عمر طارق" },
    service: { en: "CT — Chest with Contrast", ar: "أشعة مقطعية — الصدر بالصبغة" },
    partnerId: "p1",
    status: "booked",
    date: "2026-08-18",
    currentStep: 4,
    stepTimes: ["09:00", "09:05", "09:12", "13:00 (Aug 19)", null, null, null],
  },
  {
    id: "REF-2294",
    patient: { en: "Reem Abdel Aziz", ar: "ريم عبد العزيز" },
    service: { en: "Echocardiogram", ar: "إيكو للقلب" },
    partnerId: "p4",
    status: "sent",
    date: "2026-08-18",
    currentStep: 3,
    stepTimes: ["10:20", "10:26", "10:31", null, null, null, null],
  },
  {
    id: "REF-2295",
    patient: { en: "Karim Nabil", ar: "كريم نبيل" },
    service: { en: "Bone Density Scan", ar: "قياس كثافة العظام" },
    partnerId: "p3",
    status: "sent",
    date: "2026-08-18",
    currentStep: 3,
    stepTimes: ["11:05", "11:09", "11:15", null, null, null, null],
  },
  {
    id: "REF-2296",
    patient: { en: "Dina Hesham", ar: "دينا هشام" },
    service: { en: "MRI — Brain", ar: "رنين مغناطيسي — المخ" },
    partnerId: "p2",
    status: "booked",
    date: "2026-08-17",
    currentStep: 4,
    stepTimes: ["06:40", "06:48", "06:55", "12:00 (Aug 18)", null, null, null],
  },
];

// ---------- RWE Research Center ----------

export const rweCounters = {
  surgery: 48200,
  imaging: 112500,
  lab: 340800,
  followup: 67300,
};

export const researchStudies = [
  {
    id: "s1",
    title: {
      en: "Chronic Disease Patterns in Post-Surgical Patients",
      ar: "أنماط الأمراض المزمنة لدى مرضى ما بعد الجراحة",
    },
    dept: { en: "Cardiology", ar: "أمراض القلب" },
    lead: { en: "Dr. Nadia Younis", ar: "د. نادية يونس" },
    cases: 12400,
    status: "ongoing",
  },
  {
    id: "s2",
    title: {
      en: "Surgical Protocol Effectiveness: Open Heart vs. Minimally Invasive",
      ar: "فعالية البروتوكولات الجراحية: القلب المفتوح مقابل التدخل طفيف التوغل",
    },
    dept: { en: "Cardiac Surgery", ar: "جراحة القلب" },
    lead: { en: "Dr. Youssef Kamal", ar: "د. يوسف كمال" },
    cases: 3200,
    status: "published",
  },
  {
    id: "s3",
    title: {
      en: "Cost-Effectiveness of Dynamic Pricing on Patient Access",
      ar: "فعالية التكلفة للتسعير الديناميكي على وصول المرضى للخدمة",
    },
    dept: { en: "Health Economics", ar: "اقتصاديات الصحة" },
    lead: { en: "Dr. Hana Mostafa", ar: "د. هناء مصطفى" },
    cases: 8900,
    status: "review",
  },
];

export const outcomesTrend = [
  { month: "Mar", readmission: 8.4, satisfaction: 4.1 },
  { month: "Apr", readmission: 7.9, satisfaction: 4.2 },
  { month: "May", readmission: 7.2, satisfaction: 4.3 },
  { month: "Jun", readmission: 6.6, satisfaction: 4.5 },
  { month: "Jul", readmission: 6.1, satisfaction: 4.6 },
  { month: "Aug", readmission: 5.7, satisfaction: 4.7 },
];

export const recordsByDept = [
  { key: "surgery", value: 48200 },
  { key: "imaging", value: 112500 },
  { key: "lab", value: 340800 },
  { key: "outpatient", value: 67300 },
];

// ---------- Reports / ROI ----------

export const reportTiles = {
  revenueIncrease: 34,
  marginImprovement: 11.5,
  waitReduction: 42,
  satisfaction: 4.7,
  satisfactionDelta: 0.6,
  partnerships: 12,
  partnershipsDelta: 5,
  compliance: 96.2,
};

export const investmentSummary = {
  invested: 3100000,
  returned: 11300000,
  net: 8200000,
  roiLow: 250,
  roiHigh: 300,
};

export const cumulativeReturns = [
  { quarter: "Q1", invested: 3100000, returned: 1800000 },
  { quarter: "Q2", invested: 3100000, returned: 4900000 },
  { quarter: "Q3", invested: 3100000, returned: 8100000 },
  { quarter: "Q4", invested: 3100000, returned: 11300000 },
];
