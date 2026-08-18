import { CalendarCheck, Route, Receipt, Wallet } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card } from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { EXTERNAL_SERVICES } from "../../data/catalog";
import { formatCurrency, formatNumber } from "../../utils/format";
import Reports from "../Reports";

export default function ExecutiveDashboard() {
  const { t, lang } = useApp();
  const { bookings, referrals } = useStore();
  const currency = t("common.currency");

  const liveBookings = bookings.filter((b) => !b.seeded);
  const liveReferrals = referrals.filter((r) => !r.seeded);
  const inProgress = liveReferrals.filter((r) => r.status !== "billed");
  const billed = liveReferrals.filter((r) => r.status === "billed");

  const bookingRevenue = liveBookings.reduce((s, b) => s + b.final, 0);
  const billedRevenue = billed.reduce((s, r) => {
    const service = EXTERNAL_SERVICES.find((x) => x.id === r.serviceId);
    return s + (service ? service.billing.base + service.billing.partnerFee + service.billing.hospitalMargin : 0);
  }, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("executive.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("executive.subtitle")}</p>
      </div>

      <Card className="bg-navy text-white relative overflow-hidden">
        <div className="absolute -top-14 -end-14 w-56 h-56 rounded-full bg-sky/10" />
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
          <h3 className="font-semibold">{t("executive.liveSessionTitle")}</h3>
        </div>
        <p className="text-sm text-white/50 mb-6">{t("executive.liveSessionSubtitle")}</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <LiveMetric icon={CalendarCheck} label={t("executive.bookingsCreated")} value={formatNumber(liveBookings.length, lang)} />
          <LiveMetric icon={Route} label={t("executive.referralsInProgress")} value={formatNumber(inProgress.length, lang)} />
          <LiveMetric icon={Receipt} label={t("executive.referralsBilled")} value={formatNumber(billed.length, lang)} />
          <LiveMetric
            icon={Wallet}
            label={t("executive.revenueBooked")}
            value={formatCurrency(bookingRevenue + billedRevenue, lang, currency)}
            highlight
          />
        </div>
      </Card>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-grey mb-3">{t("executive.sinceDeployment")}</p>
        <Reports />
      </div>
    </div>
  );
}

function LiveMetric({ icon: Icon, label, value, highlight }) {
  return (
    <div>
      <Icon size={16} className={highlight ? "text-gold mb-2" : "text-white/40 mb-2"} />
      <p className={`text-lg sm:text-xl font-bold tabular-nums ${highlight ? "text-gold" : "text-white"}`}>{value}</p>
      <p className="text-[11px] text-white/50 mt-0.5 leading-tight">{label}</p>
    </div>
  );
}
