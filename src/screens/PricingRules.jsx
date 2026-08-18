import { ShieldAlert, AlertTriangle, AlertCircle, Info, UserCircle2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useStore } from "../context/StoreContext";
import { Card, CardHeader } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { priceRanges, teamPermissions, rulesAlertsLog } from "../data/mockData";
import { formatCurrency } from "../utils/format";

const SEVERITY_TONE = { high: "danger", medium: "warning", low: "info" };
const SEVERITY_ICON = { high: AlertTriangle, medium: AlertCircle, low: Info };
const TIER_TONE = { 1: "neutral", 2: "info", 3: "gold", 4: "navy" };
const DASH = { en: "—", ar: "—" };

export default function PricingRules() {
  const { t, lang, L } = useApp();
  const { alerts } = useStore();
  const currency = t("common.currency");

  const liveRows = alerts
    .filter((a) => !a.seeded)
    .map((a) => ({ id: a.id, time: a.time, severity: a.severity, event: a.body, dept: DASH, status: "open" }));
  const alertRows = [...liveRows, ...rulesAlertsLog];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("rules.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("rules.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Price ranges */}
        <Card className="xl:col-span-2" padded={false}>
          <div className="p-5 sm:p-6 pb-0">
            <CardHeader title={t("rules.rangesTitle")} subtitle={t("rules.rangesSubtitle")} />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                  <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("rules.service")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("rules.minPrice")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("rules.maxPrice")}</th>
                  <th className="px-3 py-3 text-start font-semibold w-40">{t("rules.currentAvg")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBDD]">
                {priceRanges.map((row) => {
                  const pct = ((row.avg - row.min) / (row.max - row.min)) * 100;
                  return (
                    <tr key={row.id} className="hover:bg-cream/60 transition-colors">
                      <td className="px-5 sm:px-6 py-3.5 font-medium text-navy whitespace-nowrap">
                        {t(`pricing.services.${row.id}`)}
                      </td>
                      <td className="px-3 py-3.5 tabular-nums text-grey whitespace-nowrap">
                        {formatCurrency(row.min, lang, currency)}
                      </td>
                      <td className="px-3 py-3.5 tabular-nums text-grey whitespace-nowrap">
                        {formatCurrency(row.max, lang, currency)}
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-[#EFE9DA] overflow-hidden min-w-16">
                            <div
                              className="h-full rounded-full bg-sky-dark"
                              style={{ width: `${Math.min(100, Math.max(4, pct))}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-navy tabular-nums shrink-0">
                            {formatCurrency(row.avg, lang, currency)}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Discount threshold */}
        <Card className="bg-navy text-white relative overflow-hidden">
          <div className="absolute -top-10 -end-10 w-40 h-40 rounded-full bg-gold/10" />
          <div className="w-11 h-11 rounded-xl bg-gold/20 flex items-center justify-center mb-4">
            <ShieldAlert size={22} className="text-gold" />
          </div>
          <h3 className="font-semibold text-lg mb-2">{t("rules.discountRuleTitle")}</h3>
          <p className="text-sm text-white/60 leading-relaxed mb-5">{t("rules.discountRuleBody")}</p>
          <div className="rounded-xl bg-white/10 p-4">
            <p className="text-xs text-white/50 mb-1">{t("rules.autoApproved")}</p>
            <p className="text-3xl font-bold text-gold tabular-nums">15%</p>
          </div>
        </Card>
      </div>

      {/* Team permissions */}
      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("rules.teamTitle")} subtitle={t("rules.teamSubtitle")} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("rules.colName")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colRole")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colDept")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colTier")}</th>
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("rules.colStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBDD]">
              {teamPermissions.map((m) => (
                <tr key={m.id} className="hover:bg-cream/60 transition-colors">
                  <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <UserCircle2 size={26} className="text-grey/50 shrink-0" />
                      <span className="font-medium text-navy">{L(m.name)}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3.5 text-grey whitespace-nowrap">{L(m.role)}</td>
                  <td className="px-3 py-3.5 text-grey whitespace-nowrap">{L(m.dept)}</td>
                  <td className="px-3 py-3.5 whitespace-nowrap">
                    <Badge tone={TIER_TONE[m.tier]}>{t(`rules.tier${m.tier}`)}</Badge>
                  </td>
                  <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                    <Badge tone={m.status === "active" ? "positive" : "warning"}>{t(`common.${m.status}`)}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Alerts log */}
      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("rules.alertsLogTitle")} subtitle={t("rules.alertsLogSubtitle")} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("rules.colTime")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colSeverity")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colEvent")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("rules.colDept2")}</th>
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("rules.colStatus2")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBDD]">
              {alertRows.map((r) => {
                const Icon = SEVERITY_ICON[r.severity];
                return (
                  <tr key={r.id} className="hover:bg-cream/60 transition-colors align-top">
                    <td className="px-5 sm:px-6 py-3.5 text-grey whitespace-nowrap tabular-nums">{r.time}</td>
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <Badge tone={SEVERITY_TONE[r.severity]} icon={Icon}>
                        {t(`rules.severity${r.severity[0].toUpperCase()}${r.severity.slice(1)}`)}
                      </Badge>
                    </td>
                    <td className="px-3 py-3.5 text-navy max-w-md">{L(r.event)}</td>
                    <td className="px-3 py-3.5 text-grey whitespace-nowrap">{L(r.dept)}</td>
                    <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                      <Badge tone={r.status === "resolved" ? "positive" : "warning"}>{t(`common.${r.status}`)}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
