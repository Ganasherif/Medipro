import {
  Wallet,
  CalendarCheck,
  Clock,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info,
  ArrowUpRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useApp } from "../context/AppContext";
import { useStore } from "../context/StoreContext";
import { Card, CardHeader } from "../components/ui/Card";
import StatCard from "../components/ui/StatCard";
import Badge from "../components/ui/Badge";
import {
  dashboardStats,
  revenueTrend,
  serviceMix,
  recentDecisions,
} from "../data/mockData";
import { formatCurrency, formatNumber, formatSigned } from "../utils/format";

const SEVERITY_TONE = { high: "danger", medium: "warning", low: "info" };
const SEVERITY_ICON = { high: AlertTriangle, medium: AlertCircle, low: Info };
const TONE_TEXT = { positive: "text-emerald-600", warning: "text-amber-600", neutral: "text-navy", info: "text-sky-dark" };

export default function Dashboard() {
  const { t, lang, L, navigate } = useApp();
  const { alerts } = useStore();
  const currency = t("common.currency");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("dashboard.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("dashboard.subtitle")}</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Wallet}
          accent="navy"
          label={t("dashboard.statRevenue")}
          value={formatCurrency(dashboardStats.revenue.value, lang, currency)}
          delta={formatSigned(dashboardStats.revenue.delta, lang, "%")}
          deltaLabel={t("common.vsYesterday")}
        />
        <StatCard
          icon={CalendarCheck}
          accent="sky"
          label={t("dashboard.statBookings")}
          value={formatNumber(dashboardStats.bookings.value, lang)}
          delta={formatSigned(dashboardStats.bookings.delta, lang)}
          deltaLabel={t("common.vsYesterday")}
        />
        <StatCard
          icon={Clock}
          accent="gold"
          label={t("dashboard.statWait")}
          value={`${formatNumber(dashboardStats.waitTime.value, lang)} ${t("common.min")}`}
          delta={formatSigned(dashboardStats.waitTime.delta, lang, ` ${t("common.min")}`)}
          deltaLabel={t("common.vsYesterday")}
        />
        <StatCard
          icon={ShieldCheck}
          accent="navy"
          label={t("dashboard.statCompliance")}
          value={`${formatNumber(dashboardStats.compliance.value, lang)}%`}
          delta={formatSigned(dashboardStats.compliance.delta, lang, "%")}
          deltaLabel={t("common.vsYesterday")}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue trend */}
        <Card className="xl:col-span-2">
          <CardHeader
            title={t("dashboard.revenueTrend")}
            subtitle={`${formatCurrency(dashboardStats.revenue.value, lang, currency)} ${t("common.today")}`}
            action={<Badge tone="positive" icon={ArrowUpRight}>+{dashboardStats.revenue.delta}%</Badge>}
          />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7FB6DD" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#7FB6DD" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#EAE3D2" />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 11, fill: "#8A9199" }}
                  axisLine={false}
                  tickLine={false}
                  interval={2}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#8A9199" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                  width={40}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value, lang, currency), t("dashboard.statRevenue")]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #EAE3D2",
                    fontSize: 12,
                    boxShadow: "0 4px 16px rgba(44,62,80,0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#5A9BC9"
                  strokeWidth={2.5}
                  fill="url(#revFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Service mix */}
        <Card>
          <CardHeader title={t("dashboard.serviceMix")} />
          <div className="h-40 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceMix}
                  dataKey="value"
                  nameKey="key"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                  stroke="none"
                >
                  {serviceMix.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-navy">100%</span>
              <span className="text-[11px] text-grey">{t("common.today")}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-4">
            {serviceMix.map((entry) => (
              <div key={entry.key} className="flex items-center gap-2 text-sm">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: entry.color }} />
                <span className="text-grey truncate">{t(`dashboard.${entry.key}`)}</span>
                <span className="ms-auto font-semibold text-navy">{entry.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent pricing decisions */}
        <Card className="xl:col-span-2" padded={false}>
          <div className="p-5 sm:p-6 pb-0">
            <CardHeader title={t("dashboard.recentDecisions")} />
          </div>
          <div className="divide-y divide-[#F0EBDD]">
            {recentDecisions.map((d) => (
              <div key={d.id} className="flex items-center gap-4 px-5 sm:px-6 py-3.5 hover:bg-cream/60 transition-colors">
                <span className="text-xs text-grey w-12 shrink-0 tabular-nums">{d.time}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy truncate">{L(d.service)}</p>
                  <p className="text-xs text-grey truncate">
                    {L(d.action)} · {t("dashboard.decisionApplied")} {L(d.actor)}
                  </p>
                </div>
                {d.amount !== null && (
                  <span className={`text-sm font-semibold tabular-nums shrink-0 ${TONE_TEXT[d.tone]}`}>
                    {formatSigned(d.amount, lang)} {currency}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Alerts widget */}
        <Card padded={false}>
          <div className="p-5 sm:p-6 pb-0">
            <CardHeader title={t("dashboard.alerts")} subtitle={t("dashboard.alertsSubtitle")} />
          </div>
          <div className="divide-y divide-[#F0EBDD] px-2 pb-2">
            {alerts.slice(0, 6).map((a) => {
              const Icon = SEVERITY_ICON[a.severity];
              return (
                <div key={a.id} className="p-3.5 rounded-xl hover:bg-cream/60 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <Badge tone={SEVERITY_TONE[a.severity]} icon={Icon}>
                      {t(`rules.severity${a.severity[0].toUpperCase()}${a.severity.slice(1)}`)}
                    </Badge>
                    <span className="text-[11px] text-grey shrink-0">{a.time}</span>
                  </div>
                  <p className="text-sm font-semibold text-navy leading-snug">{L(a.title)}</p>
                  <p className="text-xs text-grey mt-1 leading-relaxed">{L(a.body)}</p>
                </div>
              );
            })}
          </div>
          <button
            onClick={() => navigate("rules")}
            className="w-full py-3 text-sm font-semibold text-sky-dark hover:bg-cream/60 border-t border-[#F0EBDD] rounded-b-2xl transition-colors"
          >
            {t("common.viewAll")}
          </button>
        </Card>
      </div>
    </div>
  );
}
