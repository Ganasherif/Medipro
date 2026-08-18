export default function SliderField({ label, value, onChange, min, max, step, suffix = "", format }) {
  const display = format ? format(value) : value;
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-sm font-medium text-navy">{label}</label>
        <span className="text-sm font-semibold text-sky-dark tabular-nums">
          {display}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-sky-dark bg-[#E3DCC7]"
      />
    </div>
  );
}
