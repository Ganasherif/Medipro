import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card } from "./Card";

export default function StatCard({ icon: Icon, label, value, delta, deltaLabel, deltaGood = true, accent = "sky" }) {
  const isUp = delta !== undefined && String(delta).trim().startsWith("+") || (typeof delta === "number" && delta > 0);
  const DeltaIcon = isUp ? ArrowUpRight : ArrowDownRight;
  const deltaColor = deltaGood
    ? isUp
      ? "text-emerald-600"
      : "text-emerald-600"
    : isUp
    ? "text-rose-600"
    : "text-rose-600";

  return (
    <Card className="relative overflow-hidden">
      <div
        className={`absolute -top-6 -end-6 w-24 h-24 rounded-full opacity-[0.10]`}
        style={{ background: accent === "gold" ? "#D4A843" : accent === "navy" ? "#2C3E50" : "#7FB6DD" }}
      />
      <div className="flex items-center justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: accent === "gold" ? "#FAF3E2" : accent === "navy" ? "#EAF0F5" : "#EAF3FA",
            color: accent === "gold" ? "#B78F34" : accent === "navy" ? "#2C3E50" : "#5A9BC9",
          }}
        >
          <Icon size={20} strokeWidth={2} />
        </div>
        {delta !== undefined && (
          <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${deltaColor}`}>
            <DeltaIcon size={13} />
            {delta}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-navy tabular-nums leading-tight">{value}</p>
      <p className="text-sm text-grey mt-1">{label}</p>
      {deltaLabel && <p className="text-[11px] text-grey/80 mt-0.5">{deltaLabel}</p>}
    </Card>
  );
}
