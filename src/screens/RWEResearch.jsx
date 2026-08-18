import { Scissors, ScanLine, FlaskRound, CalendarClock, Database, User2 } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useApp } from "../context/AppContext";
import { Card, CardHeader } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { rweCounters, researchStudies, outcomesTrend, recordsByDept } from "../data/mockData";
import { formatNumber } from "../utils/format";

const STATUS_TONE = { ongoing: "info", published: "positive", review: "gold" };

const COUNTER_ITEMS = [
  { key: "surgery", icon: Scissors, field: "recordsSurgery" },
  { key: "imaging", icon: ScanLine, field: "recordsImaging" },
  { key: "lab", icon: FlaskRound, field: "recordsLab" },
  { key: "followup", icon: CalendarClock, field: "recordsFollowup" },
];

export default function RWEResearch() {
  const { t, lang, L } = useApp();
  const total = rweCounters.surgery + rweCounters.imaging + rweCounters.lab + rweCounters.followup;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("rwe.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("rwe.subtitle")}</p>
      </div>

      {/* Dataset counters */}
      <Card className="bg-navy text-white relative overflow-hidden">
        <div className="absolute -top-12 -end-12 w-52 h-52 rounded-full bg-gold/10" />
        <div className="flex items-center gap-3 mb-1">
          <Database size={20} className="text-gold" />
          <p className="text-sm text-white/60">{t("rwe.totalRecords")}</p>
        </div>
        <p className="text-4xl sm:text-5xl font-bold tabular-nums tracking-tight mb-6">{formatNumber(total, lang)}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {COUNTER_ITEMS.map((c) => (
            <div key={c.key} className="rounded-xl bg-white/10 p-3.5">
              <c.icon size={16} className="text-sky mb-2" />
              <p className="text-lg font-bold tabular-nums">{formatNumber(rweCounters[c.key], lang)}</p>
              <p className="text-[11px] text-white/50 leading-tight mt-0.5">{t(`rwe.${c.field}`)}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Research studies */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-grey mb-3">{t("rwe.studiesTitle")}</p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {researchStudies.map((s) => (
            <Card key={s.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-3">
                <Badge tone="navy">{L(s.dept)}</Badge>
                <Badge tone={STATUS_TONE[s.status]}>{t(`rwe.status${s.status[0].toUpperCase()}${s.status.slice(1)}`)}</Badge>
              </div>
              <p className="font-semibold text-navy leading-snug flex-1">{L(s.title)}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F0EBDD] text-sm">
                <div className="flex items-center gap-1.5 text-grey min-w-0">
                  <User2 size={14} className="shrink-0" />
                  <span className="truncate">{L(s.lead)}</span>
                </div>
                <span className="font-semibold text-navy tabular-nums shrink-0">
                  {formatNumber(s.cases, lang)} {t("rwe.studyPatients")}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card>
          <CardHeader title={t("rwe.chartOutcomes")} />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={outcomesTrend} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#EAE3D2" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8A9199" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#8A9199" }} axisLine={false} tickLine={false} width={30} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #EAE3D2", fontSize: 12 }} />
                <Line type="monotone" dataKey="readmission" stroke="#8A9199" strokeWidth={2} dot={false} name="Readmission %" />
                <Line type="monotone" dataKey="satisfaction" stroke="#D4A843" strokeWidth={2.5} dot={false} name="Satisfaction" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("rwe.chartRecords")} />
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={recordsByDept} margin={{ left: -12, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#EAE3D2" />
                <XAxis
                  dataKey="key"
                  tick={{ fontSize: 11, fill: "#8A9199" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(k) => t(`dashboard.${k}`)}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#8A9199" }}
                  axisLine={false}
                  tickLine={false}
                  width={40}
                  tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(v) => formatNumber(v, lang)}
                  labelFormatter={(k) => t(`dashboard.${k}`)}
                  contentStyle={{ borderRadius: 12, border: "1px solid #EAE3D2", fontSize: 12 }}
                />
                <Bar dataKey="value" fill="#7FB6DD" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
