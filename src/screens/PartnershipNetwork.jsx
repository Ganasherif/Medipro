import { Hospital, Building2, Users, Wallet, ChevronRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { useStore } from "../context/StoreContext";
import { Card, CardHeader } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { partners } from "../data/mockData";
import { EXTERNAL_SERVICES } from "../data/catalog";
import { formatCurrency, formatNumber } from "../utils/format";

const NODE_POS = [
  { x: 18, y: 24 },
  { x: 82, y: 24 },
  { x: 18, y: 78 },
  { x: 82, y: 78 },
];

const STATUS_TONE = { created: "neutral", sent: "info", accepted: "gold", scheduled: "gold", results: "navy", reviewed: "positive", billed: "positive" };

export default function PartnershipNetwork() {
  const { t, lang, L, openReferral } = useApp();
  const { referrals } = useStore();
  const currency = t("common.currency");

  const totalReferrals = partners.reduce((s, p) => s + p.referrals, 0);
  const totalRevenue = partners.reduce((s, p) => s + p.revenue, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("network.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("network.subtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MiniStat icon={Building2} label={t("network.totalPartners")} value={formatNumber(partners.length, lang)} />
        <MiniStat icon={Users} label={t("network.totalReferrals")} value={formatNumber(totalReferrals, lang)} />
        <MiniStat
          icon={Wallet}
          label={t("network.totalRevenue")}
          value={formatCurrency(totalRevenue, lang, currency)}
        />
      </div>

      {/* Hub visual */}
      <Card>
        <CardHeader title={t("network.hubLabel")} />
        <div className="relative h-80 sm:h-96">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            {partners.map((p, i) => {
              const pos = NODE_POS[i];
              return (
                <line
                  key={p.id}
                  x1={50}
                  y1={50}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={p.status === "active" ? "#7FB6DD" : "#D8CFB8"}
                  strokeWidth={0.5}
                  strokeDasharray={p.status === "active" ? "none" : "2 2"}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* Hub node */}
          <div
            className="absolute flex flex-col items-center gap-2"
            style={{ left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
          >
            <div className="w-20 h-20 rounded-2xl bg-navy shadow-[0_8px_24px_rgba(44,62,80,0.35)] flex items-center justify-center">
              <Hospital size={32} className="text-gold" />
            </div>
            <div className="text-center">
              <p className="text-xs font-bold text-navy leading-tight">{t("common.hospitalName")}</p>
              <p className="text-[10px] text-grey">{t("common.hospitalLocation")}</p>
            </div>
          </div>

          {/* Partner nodes */}
          {partners.map((p, i) => {
            const pos = NODE_POS[i];
            const isActive = p.status === "active";
            return (
              <div
                key={p.id}
                className="absolute flex flex-col items-center gap-1.5 group"
                style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div className="relative">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 bg-white shadow-[0_4px_14px_rgba(44,62,80,0.12)] transition-transform group-hover:scale-105 ${
                      isActive ? "border-sky" : "border-[#DCD4BC]"
                    }`}
                  >
                    <Building2 size={22} className={isActive ? "text-sky-dark" : "text-grey"} />
                  </div>
                  <span
                    className={`absolute -top-1 -end-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      isActive ? "bg-emerald-500 pulse-dot" : "bg-amber-400"
                    }`}
                  />
                </div>
                <div className="text-center max-w-[110px]">
                  <p className="text-xs font-semibold text-navy leading-tight truncate">{L(p.name)}</p>
                  <p className="text-[10px] text-grey tabular-nums">{formatNumber(p.referrals, lang)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Partner cards */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-grey mb-3">{t("network.partnersTitle")}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {partners.map((p) => (
            <Card key={p.id} className="hover:shadow-[0_2px_4px_rgba(44,62,80,0.06),0_8px_24px_rgba(44,62,80,0.1)] transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-sky-light flex items-center justify-center">
                  <Building2 size={18} className="text-sky-dark" />
                </div>
                <Badge tone={p.status === "active" ? "positive" : "warning"}>
                  {p.status === "active" ? t("network.statusActive") : t("network.statusPending")}
                </Badge>
              </div>
              <p className="font-semibold text-navy leading-tight">{L(p.name)}</p>
              <p className="text-xs text-grey mt-0.5">{L(p.city)}</p>
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-[#F0EBDD]">
                <div>
                  <p className="text-[11px] text-grey">{t("network.referralVolume")}</p>
                  <p className="text-sm font-bold text-navy tabular-nums">{formatNumber(p.referrals, lang)}</p>
                </div>
                <div>
                  <p className="text-[11px] text-grey">{t("network.revenueGenerated")}</p>
                  <p className="text-sm font-bold text-navy tabular-nums">{formatCurrency(p.revenue, lang, currency)}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Referral queue */}
      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("network.queueTitle")} subtitle={t("network.queueSubtitle")} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("network.colCase")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("network.colService")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("network.colPartner")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("network.colDate")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("network.colStatus")}</th>
                <th className="px-5 sm:px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBDD]">
              {referrals.map((r) => {
                const partner = partners.find((p) => p.id === r.partnerId);
                const service = EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
                const createdAt = r.timeline[0]?.at;
                return (
                  <tr
                    key={r.id}
                    onClick={() => openReferral(r.id, "network")}
                    className="hover:bg-cream/60 transition-colors cursor-pointer"
                  >
                    <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                      <p className="font-medium text-navy">{L(r.patient)}</p>
                      <p className="text-xs text-grey">{r.id}</p>
                    </td>
                    <td className="px-3 py-3.5 text-grey max-w-[220px] truncate">{L(service?.name)}</td>
                    <td className="px-3 py-3.5 text-grey whitespace-nowrap">{partner ? L(partner.name) : "—"}</td>
                    <td className="px-3 py-3.5 text-grey whitespace-nowrap tabular-nums">{createdAt}</td>
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <Badge tone={STATUS_TONE[r.status]}>{t(`referral.status.${r.status}`)}</Badge>
                    </td>
                    <td className="px-5 sm:px-6 py-3.5 text-end">
                      <ChevronRight size={16} className="text-grey rtl:rotate-180 inline-block" />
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

function MiniStat({ icon: Icon, label, value }) {
  return (
    <Card className="flex items-center gap-3.5">
      <div className="w-10 h-10 rounded-xl bg-sky-light flex items-center justify-center shrink-0">
        <Icon size={18} className="text-sky-dark" />
      </div>
      <div className="min-w-0">
        <p className="text-lg font-bold text-navy tabular-nums truncate">{value}</p>
        <p className="text-xs text-grey truncate">{label}</p>
      </div>
    </Card>
  );
}
