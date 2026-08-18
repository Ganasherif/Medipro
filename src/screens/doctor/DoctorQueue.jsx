import { FileSearch, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { CalendarCheck, Route, ClipboardCheck } from "lucide-react";
import { formatCurrency, formatNumber } from "../../utils/format";

export default function DoctorQueue() {
  const { t, lang, L, navigate } = useApp();
  const { bookings, referrals } = useStore();
  const currency = t("common.currency");

  const awaitingReview = referrals.filter((r) => r.status === "results");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("doctor.queueTitle")}</h1>
        <p className="text-sm text-grey mt-1">{t("doctor.queueSubtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={CalendarCheck} accent="sky" label={t("dashboard.statBookings")} value={formatNumber(bookings.length, lang)} />
        <StatCard icon={Route} accent="navy" label={t("doctor.referralsTitle")} value={formatNumber(referrals.length, lang)} />
        <StatCard icon={ClipboardCheck} accent="gold" label={t("doctor.awaitingReview")} value={formatNumber(awaitingReview.length, lang)} />
      </div>

      {awaitingReview.length > 0 && (
        <Card className="border-2 border-gold/60 bg-gold-light">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center shrink-0">
                <FileSearch size={18} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-navy">{t("doctor.awaitingReview")}</p>
                <p className="text-sm text-navy/70">{awaitingReview.map((r) => r.id).join(", ")}</p>
              </div>
            </div>
            <button
              onClick={() => navigate("doctorReferrals")}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors shrink-0"
            >
              {t("doctor.goReview")}
              <ArrowRight size={15} className="rtl:rotate-180" />
            </button>
          </div>
        </Card>
      )}

      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("dashboard.statBookings")} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("doctor.colPatient")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("doctor.colService")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("doctor.colTime")}</th>
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("doctor.colPrice")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBDD]">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-cream/60 transition-colors">
                  <td className="px-5 sm:px-6 py-3.5 font-medium text-navy whitespace-nowrap">{L(b.patient)}</td>
                  <td className="px-3 py-3.5 text-navy whitespace-nowrap">{t(`pricing.services.${b.serviceId}`)}</td>
                  <td className="px-3 py-3.5 text-grey whitespace-nowrap tabular-nums">{b.createdAt}</td>
                  <td className="px-5 sm:px-6 py-3.5 font-semibold text-navy tabular-nums whitespace-nowrap">
                    {formatCurrency(b.final, lang, currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
