import translations from "./translations";

// Resolves a bilingual data field { en, ar } to the active language's string.
export function L(field, lang) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[lang] ?? field.en ?? "";
}

// Returns the translator function bound to a language: t("nav.dashboard")
export function makeTranslator(lang) {
  return function t(path) {
    const parts = path.split(".");
    let node = translations[lang];
    for (const part of parts) {
      node = node?.[part];
    }
    if (node === undefined) {
      // eslint-disable-next-line no-console
      console.warn(`Missing translation: ${path} (${lang})`);
      return path;
    }
    return node;
  };
}

export default translations;
