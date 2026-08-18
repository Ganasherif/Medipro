// Catalog + persona data that powers the interactive, cross-portal demo.
// Kept separate from mockData.js (which holds the static historical
// dashboards) because this data is what the Store actually mutates.

export const PERSONAS = {
  patient: {
    name: { en: "Sara Mahmoud", ar: "سارة محمود" },
    role: { en: "Patient", ar: "مريضة" },
    initials: { en: "SM", ar: "س.م" },
  },
  doctor: {
    name: { en: "Dr. Ahmed Zaki", ar: "د. أحمد ذكي" },
    role: { en: "Internal Medicine Physician", ar: "طبيب باطنة" },
    initials: { en: "AZ", ar: "أ.ذ" },
  },
  admin: {
    name: { en: "Hala Fathy", ar: "هالة فتحي" },
    role: { en: "Revenue & Pricing Manager", ar: "مدير الإيرادات والتسعير" },
    initials: { en: "HF", ar: "ه.ف" },
  },
  partner: {
    name: { en: "Partner Operations", ar: "عمليات الشريك" },
    role: { en: "Partner Center", ar: "مركز الشريك" },
    initials: { en: "PC", ar: "م.ش" },
  },
  executive: {
    name: { en: "Dr. Nabil Hussein", ar: "د. نبيل حسين" },
    role: { en: "Hospital Director", ar: "مدير المستشفى" },
    initials: { en: "NH", ar: "ن.ح" },
  },
};

// Services bookable directly by patients / priced by the dynamic engine.
// (id must match src/data/mockData.js pricingServices ids)
export const INTERNAL_SERVICES = [
  { id: "openHeart", icon: "HeartPulse" },
  { id: "clinic", icon: "Stethoscope" },
  { id: "ctScan", icon: "ScanLine" },
  { id: "appendectomy", icon: "Cross" },
];

// Services NOT available in-house — what a doctor refers out to a partner.
export const EXTERNAL_SERVICES = [
  {
    id: "mriLumbar",
    name: { en: "MRI — Lumbar Spine", ar: "رنين مغناطيسي — العمود الفقري القطني" },
    billing: { base: 3400, partnerFee: 1100, hospitalMargin: 500 },
  },
  {
    id: "cbcLiver",
    name: { en: "CBC + Liver Panel", ar: "صورة دم كاملة + وظائف كبد" },
    billing: { base: 450, partnerFee: 150, hospitalMargin: 100 },
  },
  {
    id: "ctChest",
    name: { en: "CT — Chest with Contrast", ar: "أشعة مقطعية — الصدر بالصبغة" },
    billing: { base: 2600, partnerFee: 900, hospitalMargin: 400 },
  },
  {
    id: "echo",
    name: { en: "Echocardiogram", ar: "إيكو للقلب" },
    billing: { base: 1800, partnerFee: 600, hospitalMargin: 300 },
  },
  {
    id: "boneDensity",
    name: { en: "Bone Density Scan", ar: "قياس كثافة العظام" },
    billing: { base: 900, partnerFee: 300, hospitalMargin: 150 },
  },
  {
    id: "mriBrain",
    name: { en: "MRI — Brain", ar: "رنين مغناطيسي — المخ" },
    billing: { base: 3800, partnerFee: 1300, hospitalMargin: 600 },
  },
];

export const REFERRAL_STATUS_ORDER = [
  "created",
  "sent",
  "accepted",
  "scheduled",
  "results",
  "reviewed",
  "billed",
];

export const SEED_PATIENTS = [
  { en: "Mahmoud El-Sayed", ar: "محمود السيد" },
  { en: "Yasmin Farouk", ar: "ياسمين فاروق" },
  { en: "Omar Tarek", ar: "عمر طارق" },
  { en: "Reem Abdel Aziz", ar: "ريم عبد العزيز" },
  { en: "Karim Nabil", ar: "كريم نبيل" },
  { en: "Dina Hesham", ar: "دينا هشام" },
];

// ---------- Seed bookings (Patient portal history, visible in Doctor/Admin) ----------

export const SEED_BOOKINGS = [
  {
    id: "BKG-8801",
    patient: SEED_PATIENTS[0],
    serviceId: "ctScan",
    final: 1950,
    createdAt: "2026-08-18 08:10",
    status: "confirmed",
    seeded: true,
  },
  {
    id: "BKG-8802",
    patient: SEED_PATIENTS[1],
    serviceId: "clinic",
    final: 405,
    createdAt: "2026-08-18 09:05",
    status: "confirmed",
    seeded: true,
  },
  {
    id: "BKG-8803",
    patient: SEED_PATIENTS[3],
    serviceId: "appendectomy",
    final: 21600,
    createdAt: "2026-08-17 16:40",
    status: "confirmed",
    seeded: true,
  },
];

// ---------- Seed referrals (drive the Doctor / Partner / Admin chain) ----------

export const SEED_REFERRALS = [
  {
    id: "REF-2291",
    patient: SEED_PATIENTS[0],
    serviceId: "mriLumbar",
    doctor: PERSONAS.doctor.name,
    partnerId: "p1",
    status: "billed",
    timeline: [
      { status: "created", at: "Aug 17, 08:02" },
      { status: "sent", at: "Aug 17, 08:14" },
      { status: "accepted", at: "Aug 17, 08:20" },
      { status: "scheduled", at: "Aug 17, 09:00" },
      { status: "results", at: "Aug 17, 11:40" },
      { status: "reviewed", at: "Aug 17, 14:05" },
      { status: "billed", at: "Aug 17, 16:30" },
    ],
    resultNote: {
      en: "No disc herniation. Mild L4-L5 degenerative changes. Recommend physiotherapy.",
      ar: "لا يوجد انزلاق غضروفي. تغيرات تنكسية خفيفة في الفقرات L4-L5. يُنصح بالعلاج الطبيعي.",
    },
    seeded: true,
  },
  {
    id: "REF-2292",
    patient: SEED_PATIENTS[1],
    serviceId: "cbcLiver",
    doctor: PERSONAS.doctor.name,
    partnerId: "p2",
    status: "results",
    timeline: [
      { status: "created", at: "Aug 18, 07:10" },
      { status: "sent", at: "Aug 18, 07:18" },
      { status: "accepted", at: "Aug 18, 07:25" },
      { status: "scheduled", at: "Aug 18, 08:30" },
      { status: "results", at: "Aug 18, 10:12" },
    ],
    resultNote: {
      en: "CBC within normal limits. ALT/AST mildly elevated — recommend follow-up in 4 weeks.",
      ar: "صورة الدم ضمن الحدود الطبيعية. ارتفاع طفيف في إنزيمات الكبد — يُنصح بالمتابعة خلال ٤ أسابيع.",
    },
    seeded: true,
  },
  {
    id: "REF-2293",
    patient: SEED_PATIENTS[2],
    serviceId: "ctChest",
    doctor: PERSONAS.doctor.name,
    partnerId: "p1",
    status: "scheduled",
    timeline: [
      { status: "created", at: "Aug 18, 09:00" },
      { status: "sent", at: "Aug 18, 09:05" },
      { status: "accepted", at: "Aug 18, 09:12" },
      { status: "scheduled", at: "Aug 19, 13:00" },
    ],
    seeded: true,
  },
  {
    id: "REF-2294",
    patient: SEED_PATIENTS[3],
    serviceId: "echo",
    doctor: PERSONAS.doctor.name,
    partnerId: "p4",
    status: "accepted",
    timeline: [
      { status: "created", at: "Aug 18, 10:20" },
      { status: "sent", at: "Aug 18, 10:26" },
      { status: "accepted", at: "Aug 18, 10:31" },
    ],
    seeded: true,
  },
  {
    id: "REF-2295",
    patient: SEED_PATIENTS[4],
    serviceId: "boneDensity",
    doctor: PERSONAS.doctor.name,
    partnerId: "p3",
    status: "sent",
    timeline: [
      { status: "created", at: "Aug 18, 11:05" },
      { status: "sent", at: "Aug 18, 11:09" },
    ],
    seeded: true,
  },
];
