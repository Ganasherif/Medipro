import { useMemo, useState } from "react";
import { HeartPulse, Stethoscope, ScanLine, Cross, CheckCircle2, Gauge, ArrowLeft, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { INTERNAL_SERVICES } from "../../data/catalog";
import { pricingServices } from "../../data/mockData";
import { computePrice } from "../../utils/pricing";
import { formatCurrency } from "../../utils/format";

const ICONS = { HeartPulse, Stethoscope, ScanLine, Cross };
const DEMAND_TONE = { low: "positive", medium: "gold", high: "danger" };

export default function BrowseServices() {
  const { t, lang, dir, navigate } = useApp();
  const { createBooking } = useStore();
  const currency = t("common.currency");
  const [selectedId, setSelectedId] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  const service = pricingServices.find((s) => s.id === selectedId);
  const calc = useMemo(() => (service ? computePrice(service) : null), [service]);

  function handleConfirm() {
    const booking = createBooking({ serviceId: selectedId, calc, discount: 0 });
    setConfirmedBooking(booking);
  }

  function resetFlow() {
    setSelectedId(null);
    setConfirmedBooking(null);
  }

  if (confirmedBooking) {
    return (
      <div className="max-w-lg mx-auto py-10 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={32} className="text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2">{t("patient.successTitle")}</h1>
        <p className="text-grey leading-relaxed mb-6">{t("patient.successBody")}</p>
        <Card className="text-start mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-grey">{t("patient.colBookingId")}</span>
            <span className="font-semibold text-navy">{confirmedBooking.id}</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-grey">{t("patient.colService")}</span>
            <span className="font-semibold text-navy">{t(`pricing.services.${confirmedBooking.serviceId}`)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-grey">{t("patient.colPrice")}</span>
            <span className="font-bold text-navy tabular-nums">{formatCurrency(confirmedBooking.final, lang, currency)}</span>
          </div>
        </Card>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate("patientBookings")}
            className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
          >
            {t("patient.viewBookings")}
          </button>
          <button
            onClick={resetFlow}
            className="px-5 py-2.5 rounded-xl border border-[#EAE3D2] text-navy text-sm font-semibold hover:bg-cream transition-colors"
          >
            {t("patient.bookAnother")}
          </button>
        </div>
      </div>
    );
  }

  if (service && calc) {
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <button
          onClick={resetFlow}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-dark hover:text-navy transition-colors"
        >
          <BackIcon size={16} />
          {t("patient.changeService")}
        </button>

        <Card className="bg-navy text-white relative overflow-hidden">
          <div className="absolute -top-10 -end-10 w-40 h-40 rounded-full bg-gold/10" />
          <p className="text-sm text-white/60 mb-1">{t(`pricing.services.${service.id}`)}</p>
          <p className="text-4xl font-bold tabular-nums tracking-tight">{formatCurrency(calc.final, lang, currency)}</p>
          <div className="flex items-center gap-2 mt-3">
            <Gauge size={14} className="text-white/50" />
            <span className="text-xs text-white/50">{t("patient.livePricing")}</span>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("patient.bookingSummaryTitle")} />
          <div className="space-y-2.5 text-sm mb-5">
            <Row label={t("pricing.breakdownBase")} value={calc.subtotal} lang={lang} currency={currency} />
            <Row label={t("pricing.breakdownPremium")} value={calc.premiumAmt} lang={lang} currency={currency} positive />
            <Row label={t("pricing.breakdownMargin")} value={calc.marginAmt} lang={lang} currency={currency} positive />
            <div className="h-px bg-[#EAE3D2] my-2" />
            <div className="flex items-center justify-between font-bold text-navy text-base">
              <span>{t("pricing.breakdownFinal")}</span>
              <span className="tabular-nums">{formatCurrency(calc.final, lang, currency)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-5">
            <Badge tone={DEMAND_TONE[service.demand]}>{t(`pricing.demand${service.demand[0].toUpperCase()}${service.demand.slice(1)}`)}</Badge>
            <span className="text-xs text-grey leading-relaxed">{t("patient.demandNote")}</span>
          </div>
          <button
            onClick={handleConfirm}
            className="w-full py-3 rounded-xl bg-gold text-navy text-sm font-bold hover:bg-gold-dark hover:text-white transition-colors"
          >
            {t("patient.confirmBooking")}
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("patient.browseTitle")}</h1>
        <p className="text-sm text-grey mt-1">{t("patient.browseSubtitle")}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {INTERNAL_SERVICES.map((item) => {
          const svc = pricingServices.find((s) => s.id === item.id);
          const price = computePrice(svc).final;
          const Icon = ICONS[item.icon];
          return (
            <Card
              key={item.id}
              className="hover:shadow-[0_2px_4px_rgba(44,62,80,0.06),0_8px_24px_rgba(44,62,80,0.1)] transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-sky-light flex items-center justify-center">
                  <Icon size={22} className="text-sky-dark" />
                </div>
                <Badge tone={DEMAND_TONE[svc.demand]}>{t(`pricing.demand${svc.demand[0].toUpperCase()}${svc.demand.slice(1)}`)}</Badge>
              </div>
              <h3 className="font-semibold text-navy text-lg mb-1">{t(`pricing.services.${item.id}`)}</h3>
              <p className="text-xs text-grey mb-4">{t("patient.priceFrom")}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-navy tabular-nums">{formatCurrency(price, lang, currency)}</span>
                <button
                  onClick={() => setSelectedId(item.id)}
                  className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
                >
                  {t("patient.select")}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Row({ label, value, lang, currency, positive }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-grey">{label}</span>
      <span className={`tabular-nums font-medium ${positive ? "text-emerald-600" : "text-navy"}`}>
        {formatCurrency(value, lang, currency)}
      </span>
    </div>
  );
}
