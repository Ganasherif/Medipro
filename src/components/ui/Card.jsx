export function Card({ children, className = "", padded = true, ...rest }) {
  // Tailwind resolves same-specificity class conflicts (e.g. bg-white vs a
  // caller's bg-navy) by generated CSS order, not by class-attribute order —
  // so a hardcoded bg-white here can silently beat an override. Only default
  // to bg-white when the caller hasn't supplied their own background.
  const hasCustomBg = /(?:^|\s)bg-/.test(className);
  return (
    <div
      className={`${hasCustomBg ? "" : "bg-white"} rounded-2xl border border-[#EAE3D2] shadow-[0_1px_2px_rgba(44,62,80,0.04),0_4px_16px_rgba(44,62,80,0.06)] ${
        padded ? "p-5 sm:p-6" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-4">
      <div>
        <h3 className="text-base font-semibold text-navy">{title}</h3>
        {subtitle && <p className="text-sm text-grey mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
