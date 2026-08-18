import { TrendingUp, PieChart as PieIcon, Clock, Smile, Handshake, ShieldCheck, Wallet, Banknote, PiggyBank, Timer, LineChart as LineIcon } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { useApp } from "../context/AppContext";
import { Card, CardHeader } from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";
import { reportTiles, investmentSummary, cumulativeReturns } from "../data/mockData";
import { formatCurrency, formatNumber } from "../utils/format";

export default function Reports() {
  const { t, lang } = useApp();
  const currency = t("common.currency");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("reports.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("reports.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <StatCard
          icon={TrendingUp}
          accent="navy"
          label={t("reports.tileRevenue")}
          value={`+${formatNumber(reportTiles.revenueIncrease, lang)}%`}
        />
        <StatCard
          icon={PieIcon}
          accent="sky"
          label={t("reports.tileMargin")}
          value={`+${formatNumber(reportTiles.marginImprovement, lang)}pp`}
        />
        <StatCard
          icon={Clock}
          accent="gold"
          label={t("reports.tileWait")}
          value={`−${formatNumber(reportTiles.waitReduction, lang)}%`}
        />
        <StatCard
          icon={Smile}
          accent="sky"
          label={t("reports.tileSatisfaction")}
          value={`${formatNumber(reportTiles.satisfaction, lang)} / 5`}
          delta={`+${formatNumber(reportTiles.satisfactionDelta, lang)}`}
        />
        <StatCard
          icon={Handshake}
          accent="navy"
          label={t("reports.tilePartnerships")}
          value={formatNumber(reportTiles.partnerships, lang)}
          delta={`+${formatNumber(reportTiles.partnershipsDelta, lang)}`}
        />
        <StatCard
          icon={ShieldCheck}
          accent="gold"
          label={t("reports.tileCompliance")}
          value={`${formatNumber(reportTiles.compliance, lang)}%`}
        />
      </div>

      {/* Investment vs returns */}
      <Card className="bg-navy text-white relative overflow-hidden">
        <div className="absolute -top-14 -end-14 w-56 h-56 rounded-full bg-gold/10" />
        <h3 className="font-semibold text-lg mb-6">{t("reports.investmentTitle")}</h3>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
          <SummaryMetric icon={Wallet} label={t("reports.invested")} value={formatCurrency(investmentSummary.invested, lang, currency)} />
          <SummaryMetric icon={Banknote} label={t("reports.returned")} value={formatCurrency(investmentSummary.returned, lang, currency)} highlight="gold" />
          <SummaryMetric icon={PiggyBank} label={t("reports.net")} value={formatCurrency(investmentSummary.net, lang, currency)} highlight="emerald" />
          <SummaryMetric icon={Timer} label={t("reports.payback")} value={t("reports.months45")} />
          <SummaryMetric
            icon={LineIcon}
            label={t("reports.roi3yr")}
            value={`${formatNumber(investmentSummary.roiLow, lang)}–${formatNumber(investmentSummary.roiHigh, lang)}%`}
            highlight="gold"
          />
        </div>
      </Card>

      <Card>
        <CardHeader title={t("reports.chartTitle")} />
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={cumulativeReturns} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#EAE3D2" />
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: "#8A9199" }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: "#8A9199" }}
                axisLine={false}
                tickLine={false}
                width={44}
                tickFormatter={(v) => `${Math.round(v / 1000000)}M`}
              />
              <Tooltip
                formatter={(v) => formatCurrency(v, lang, currency)}
                contentStyle={{ borderRadius: 12, border: "1px solid #EAE3D2", fontSize: 12 }}
              />
              <Legend
                formatter={(value) => (value === "invested" ? t("reports.invested") : t("reports.returned"))}
                wrapperStyle={{ fontSize: 12 }}
              />
              <Bar dataKey="invested" fill="#8A9199" radius={[6, 6, 0, 0]} />
              <Bar dataKey="returned" fill="#D4A843" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function SummaryMetric({ icon: Icon, label, value, highlight }) {
  const color = highlight === "gold" ? "text-gold" : highlight === "emerald" ? "text-emerald-400" : "text-white";
  return (
    <div>
      <Icon size={16} className="text-white/40 mb-2" />
      <p className={`text-lg sm:text-xl font-bold tabular-nums ${color}`}>{value}</p>
      <p className="text-[11px] text-white/50 mt-0.5 leading-tight">{label}</p>
    </div>
  );
}
