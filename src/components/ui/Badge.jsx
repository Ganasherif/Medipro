const TONES = {
  positive: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  danger: "bg-rose-50 text-rose-700 border-rose-200",
  info: "bg-sky-light text-sky-dark border-sky/40",
  neutral: "bg-[#F0EEE8] text-grey border-[#DFDACB]",
  gold: "bg-gold-light text-gold-dark border-gold/40",
  navy: "bg-[#EAF0F5] text-navy border-navy/15",
};

export default function Badge({ tone = "neutral", children, icon: Icon, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {Icon && <Icon size={12} strokeWidth={2.5} />}
      {children}
    </span>
  );
}
