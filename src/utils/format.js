// Locale-aware number/currency formatting shared across screens.

const EN_NUM = new Intl.NumberFormat("en-US");
const AR_NUM = new Intl.NumberFormat("ar-EG");

export function formatNumber(value, lang) {
  const n = Math.round(value * 100) / 100;
  return lang === "ar" ? AR_NUM.format(n) : EN_NUM.format(n);
}

export function formatCurrency(value, lang, currencyLabel) {
  const rounded = Math.round(value);
  const num = lang === "ar" ? AR_NUM.format(rounded) : EN_NUM.format(rounded);
  return lang === "ar" ? `${num} ${currencyLabel}` : `${currencyLabel} ${num}`;
}

export function formatSigned(value, lang, suffix = "") {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  const abs = Math.abs(value);
  const num = lang === "ar" ? AR_NUM.format(abs) : EN_NUM.format(abs);
  return `${sign}${num}${suffix}`;
}
