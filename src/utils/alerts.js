// Builders for live, bilingual alerts pushed into the store when a booking
// or quote breaks a pricing guardrail. Each builder returns { en, ar }
// pairs so the alert renders correctly regardless of the active language.

function bi(en, ar) {
  return { en, ar };
}

export function buildGuardrailAlert(reason, { serviceName, discount, final, currency, contractRate }) {
  switch (reason) {
    case "discountExceeded":
      return {
        severity: "high",
        title: bi("Unauthorized discount flagged", "تم رصد خصم غير مصرح به"),
        body: bi(
          `A ${discount}% discount was applied on ${serviceName.en} — exceeds the 15% auto-approval threshold.`,
          `تم تطبيق خصم ${discount}٪ على ${serviceName.ar} — يتجاوز حد الاعتماد التلقائي ١٥٪.`
        ),
      };
    case "capExceeded":
      return {
        severity: "high",
        title: bi("Guardrail cap exceeded", "تم تجاوز سقف الضوابط"),
        body: bi(
          `Quoted price for ${serviceName.en} deviates more than ±20% from the base contract rate.`,
          `السعر المعروض لخدمة ${serviceName.ar} يتجاوز ±٢٠٪ من السعر التعاقدي الأساسي.`
        ),
      };
    case "belowRange":
    case "aboveRange":
      return {
        severity: "medium",
        title: bi("Price outside approved range", "السعر خارج النطاق المعتمد"),
        body: bi(
          `${serviceName.en} quote of ${currency} ${Math.round(final).toLocaleString("en-US")} falls outside the approved price range.`,
          `سعر ${serviceName.ar} المعروض (${Math.round(final).toLocaleString("ar-EG")} ${currency}) خارج النطاق السعري المعتمد.`
        ),
      };
    default:
      return {
        severity: "low",
        title: bi("Pricing rule flagged", "تم رصد قاعدة تسعير"),
        body: bi(`${serviceName.en} quote flagged for review.`, `تم تعليم سعر ${serviceName.ar} للمراجعة.`),
      };
  }
}

export function buildRenegotiationAlert({ serviceName, contractRate, marketRate, currency }) {
  return {
    severity: "medium",
    title: bi("Renegotiation opportunity detected", "تم اكتشاف فرصة لإعادة التفاوض"),
    body: bi(
      `${serviceName.en} insurance contract (${currency} ${contractRate.toLocaleString("en-US")}) sits well below the current self-pay market rate (${currency} ${marketRate.toLocaleString("en-US")}).`,
      `السعر التعاقدي لخدمة ${serviceName.ar} (${contractRate.toLocaleString("ar-EG")} ${currency}) أقل بكثير من سعر السوق الحالي (${marketRate.toLocaleString("ar-EG")} ${currency}).`
    ),
  };
}

export function buildLifecycleAlert(kind, { caseId, serviceName = {}, partnerName = {} }) {
  const MAP = {
    referralCreated: bi(
      `New referral ${caseId} sent to ${partnerName.en} for ${serviceName.en}.`,
      `تم إرسال إحالة جديدة ${caseId} إلى ${partnerName.ar} لخدمة ${serviceName.ar}.`
    ),
    resultsUploaded: bi(
      `Results uploaded for referral ${caseId} — ready for physician review.`,
      `تم رفع نتائج الإحالة ${caseId} — جاهزة لمراجعة الطبيب.`
    ),
    billed: bi(
      `Referral ${caseId} billed and closed.`,
      `تمت فوترة وإغلاق الإحالة ${caseId}.`
    ),
  };
  return {
    severity: "low",
    title: bi("Referral update", "تحديث إحالة"),
    body: MAP[kind] || bi("", ""),
  };
}
