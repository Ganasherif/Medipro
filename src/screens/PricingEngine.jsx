import { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  Gauge,
  BedDouble,
  Scale,
  Building2,
  TrendingUp,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useStore } from "../context/StoreContext";
import { Card, CardHeader } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Tabs from "../components/ui/Tabs";
import SliderField from "../components/ui/SliderField";
import { pricingServices, insuranceComparison, priceRanges } from "../data/mockData";
import { formatCurrency, formatNumber } from "../utils/format";
import { computePrice, checkGuardrails } from "../utils/pricing";
import { buildGuardrailAlert } from "../utils/alerts";
import translations from "../i18n/translations";

const DEMAND_TONE = { low: "positive", medium: "gold", high: "danger" };

export default function PricingEngine() {
  const { t, lang, L } = useApp();
  const { pushAlert } = useStore();
  const currency = t("common.currency");
  const [tab, setTab] = useState("selfPay");
  const [serviceId, setServiceId] = useState(pricingServices[0].id);
  const [inputs, setInputs] = useState(() =>
    Object.fromEntries(
      pricingServices.map((s) => [
        s.id,
        { baseCost: s.baseCost, complexity: s.complexity, premium: s.premium, margin: s.margin, discount: s.discount },
      ])
    )
  );
  const [jitter, setJitter] = useState(0);
  const [quoteFeedback, setQuoteFeedback] = useState(null);

  useEffect(() => {
    const id = setInterval(() => setJitter((j) => (j + 1) % 1000), 3500);
    return () => clearInterval(id);
  }, []);

  const service = pricingServices.find((s) => s.id === serviceId);
  const current = inputs[serviceId];
  const calc = useMemo(() => computePrice(current), [current]);

  const liveCompetitor = useMemo(() => {
    const wobble = Math.sin(jitter * 1.7) * 0.006;
    return service.competitorPrice * (1 + wobble);
  }, [service, jitter]);

  function updateInput(field, value) {
    setInputs((prev) => ({ ...prev, [serviceId]: { ...prev[serviceId], [field]: value } }));
    setQuoteFeedback(null);
  }

  function applyQuote() {
    const range = priceRanges.find((r) => r.id === serviceId);
    const reasons = checkGuardrails({ final: calc.final, discount: current.discount }, service, range);
    if (reasons.length) {
      const serviceName = {
        en: translations.en.pricing.services[serviceId],
        ar: translations.ar.pricing.services[serviceId],
      };
      pushAlert(
        buildGuardrailAlert(reasons[0], {
          serviceName,
          discount: current.discount,
          final: calc.final,
          currency,
          contractRate: service.contractRate,
        })
      );
      setQuoteFeedback({ ok: false, reasons });
    } else {
      setQuoteFeedback({ ok: true });
    }
  }

  const deviationFromContract = ((calc.final - service.contractRate) / service.contractRate) * 100;
  const guardrailExceeded = Math.abs(deviationFromContract) > 20;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("pricing.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("pricing.subtitle")}</p>
      </div>

      {/* Service selector */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-grey mb-2">{t("pricing.serviceLabel")}</p>
        <div className="flex flex-wrap gap-2">
          {pricingServices.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setServiceId(s.id);
                setQuoteFeedback(null);
              }}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                serviceId === s.id
                  ? "bg-navy text-white border-navy shadow-[0_4px_14px_rgba(44,62,80,0.25)]"
                  : "bg-white text-navy border-[#EAE3D2] hover:border-sky"
              }`}
            >
              {t(`pricing.services.${s.id}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Guardrail badges */}
      <div className="flex flex-wrap gap-2">
        <Badge tone="navy" icon={ShieldCheck}>
          {t("pricing.guardrailEmergency")}
        </Badge>
        <Badge tone={guardrailExceeded ? "danger" : "positive"} icon={guardrailExceeded ? AlertTriangle : ShieldCheck}>
          {t("pricing.guardrailCap")} · {guardrailExceeded ? t("pricing.guardrailExceeded") : t("pricing.guardrailWithinRange")}
        </Badge>
      </div>

      <Tabs
        tabs={[
          { id: "selfPay", label: t("pricing.tabSelfPay") },
          { id: "insurance", label: t("pricing.tabInsurance") },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        <div className="xl:col-span-2 space-y-6">
          {tab === "selfPay" ? (
            <SelfPayPanel
              service={service}
              current={current}
              calc={calc}
              updateInput={updateInput}
              applyQuote={applyQuote}
              quoteFeedback={quoteFeedback}
              t={t}
              lang={lang}
              currency={currency}
            />
          ) : (
            <InsurancePanel service={service} t={t} L={L} lang={lang} currency={currency} />
          )}
        </div>

        <ContextPanel service={service} liveCompetitor={liveCompetitor} t={t} lang={lang} currency={currency} />
      </div>
    </div>
  );
}

function SelfPayPanel({ service, current, calc, updateInput, applyQuote, quoteFeedback, t, lang, currency }) {
  return (
    <>
      <Card className="bg-navy text-white relative overflow-hidden">
        <div className="absolute -top-10 -end-10 w-44 h-44 rounded-full bg-gold/10" />
        <div className="absolute -bottom-14 -start-8 w-36 h-36 rounded-full bg-sky/10" />
        <p className="text-sm text-white/60 mb-1">{t("pricing.finalPrice")}</p>
        <p className="text-4xl sm:text-5xl font-bold tabular-nums tracking-tight">
          {formatCurrency(calc.final, lang, currency)}
        </p>
        <p className="text-xs text-white/40 mt-3">{t("pricing.finalPriceFormula")}</p>
      </Card>

      <Card>
        <CardHeader title={t("pricing.inputsTitle")} />
        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-navy mb-1.5 block">{t("pricing.baseCost")}</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-grey shrink-0">{currency}</span>
              <input
                type="number"
                value={current.baseCost}
                onChange={(e) => updateInput("baseCost", Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full rounded-xl border border-[#EAE3D2] px-3.5 py-2.5 text-sm font-semibold text-navy tabular-nums outline-none focus:border-sky focus:ring-2 focus:ring-sky/30 transition-shadow"
              />
            </div>
          </div>

          <SliderField
            label={t("pricing.complexity")}
            value={current.complexity}
            onChange={(v) => updateInput("complexity", v)}
            min={1}
            max={5}
            step={0.5}
          />
          <SliderField
            label={t("pricing.premium")}
            value={current.premium}
            onChange={(v) => updateInput("premium", v)}
            min={0}
            max={40}
            step={1}
            suffix="%"
          />
          <SliderField
            label={t("pricing.margin")}
            value={current.margin}
            onChange={(v) => updateInput("margin", v)}
            min={0}
            max={50}
            step={1}
            suffix="%"
          />
          <SliderField
            label={t("pricing.discount")}
            value={current.discount}
            onChange={(v) => updateInput("discount", v)}
            min={0}
            max={35}
            step={1}
            suffix="%"
          />
        </div>
      </Card>

      <Card>
        <CardHeader title={t("pricing.breakdownTitle")} />
        <div className="space-y-2.5 text-sm">
          <Row label={t("pricing.breakdownBase")} value={calc.subtotal} lang={lang} currency={currency} />
          <Row label={t("pricing.breakdownPremium")} value={calc.premiumAmt} lang={lang} currency={currency} positive />
          <Row label={t("pricing.breakdownMargin")} value={calc.marginAmt} lang={lang} currency={currency} positive />
          <Row label={t("pricing.breakdownDiscount")} value={-calc.discountAmt} lang={lang} currency={currency} />
          <div className="h-px bg-[#EAE3D2] my-2" />
          <div className="flex items-center justify-between font-bold text-navy text-base">
            <span>{t("pricing.breakdownFinal")}</span>
            <span className="tabular-nums">{formatCurrency(calc.final, lang, currency)}</span>
          </div>
        </div>

        <button
          onClick={applyQuote}
          className="w-full mt-5 py-3 rounded-xl bg-navy text-white text-sm font-bold hover:bg-navy-light transition-colors"
        >
          {t("pricing.applyQuote")}
        </button>

        {quoteFeedback && (
          <div
            className={`mt-3 rounded-xl px-4 py-3 text-sm font-medium ${
              quoteFeedback.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            }`}
          >
            {quoteFeedback.ok ? t("pricing.quoteApprovedMsg") : t("pricing.quoteFlaggedMsg")}
          </div>
        )}
      </Card>
    </>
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

function InsurancePanel({ service, t, L, lang, currency }) {
  const gapPct = ((service.marketRate - service.contractRate) / service.marketRate) * 100;
  const needsReview = gapPct >= 20;

  return (
    <>
      <Card className="bg-navy text-white relative overflow-hidden">
        <div className="absolute -top-10 -end-10 w-44 h-44 rounded-full bg-sky/10" />
        <p className="text-sm text-white/60 mb-1">{t("pricing.contractRate")}</p>
        <p className="text-4xl sm:text-5xl font-bold tabular-nums tracking-tight">
          {formatCurrency(service.contractRate, lang, currency)}
        </p>
        <div className="flex items-center gap-2 mt-3 text-xs text-white/50">
          <span>{t("pricing.marketRate")}:</span>
          <span className="text-gold font-semibold">{formatCurrency(service.marketRate, lang, currency)}</span>
        </div>
      </Card>

      {needsReview && (
        <Card className="border-2 border-gold/60 bg-gold-light">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center shrink-0">
              <Sparkles size={18} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-navy">{t("pricing.renegotiationTitle")}</p>
              <p className="text-sm text-navy/70 mt-1 leading-relaxed">{t("pricing.renegotiationBody")}</p>
              <div className="flex items-center gap-3 mt-3">
                <Badge tone="gold">
                  {formatNumber(gapPct, lang)}% {t("pricing.renegotiationGap")}
                </Badge>
                <button className="text-sm font-semibold text-navy underline underline-offset-2 hover:text-gold-dark">
                  {t("pricing.requestRenegotiation")}
                </button>
              </div>
            </div>
          </div>
        </Card>
      )}

      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("pricing.tabInsurance")} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-start text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("pricing.insuranceTableService")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("pricing.insuranceTableContract")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("pricing.insuranceTableMarket")}</th>
                <th className="px-3 py-3 text-start font-semibold">{t("pricing.insuranceTableGap")}</th>
                <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("pricing.insuranceTableStatus")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBDD]">
              {insuranceComparison.map((row) => {
                const gap = ((row.marketRate - row.contractRate) / row.marketRate) * 100;
                const review = gap >= 20;
                const isSelected = row.id === service.id;
                return (
                  <tr key={row.id} className={`transition-colors ${isSelected ? "bg-sky-light/60" : "hover:bg-cream/60"}`}>
                    <td className="px-5 sm:px-6 py-3 font-medium text-navy whitespace-nowrap">
                      {t(`pricing.services.${row.id}`)}
                    </td>
                    <td className="px-3 py-3 tabular-nums text-navy whitespace-nowrap">
                      {formatCurrency(row.contractRate, lang, currency)}
                    </td>
                    <td className="px-3 py-3 tabular-nums text-navy whitespace-nowrap">
                      {formatCurrency(row.marketRate, lang, currency)}
                    </td>
                    <td className="px-3 py-3 tabular-nums whitespace-nowrap">
                      <span className={review ? "text-rose-600 font-semibold" : "text-grey"}>
                        {formatNumber(gap, lang)}%
                      </span>
                    </td>
                    <td className="px-5 sm:px-6 py-3 whitespace-nowrap">
                      <Badge tone={review ? "warning" : "positive"}>
                        {review ? t("pricing.statusReview") : t("pricing.statusHealthy")}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}

function ContextPanel({ service, liveCompetitor, t, lang, currency }) {
  return (
    <Card className="xl:sticky xl:top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-navy">{t("pricing.contextPanel")}</h3>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
          {t("common.live")}
        </span>
      </div>

      <div className="space-y-4">
        <ContextRow
          icon={Gauge}
          label={t("pricing.demandLevel")}
          value={<Badge tone={DEMAND_TONE[service.demand]}>{t(`pricing.demand${service.demand[0].toUpperCase()}${service.demand.slice(1)}`)}</Badge>}
        />
        <ContextRow
          icon={BedDouble}
          label={t("pricing.resourceAvailability")}
          value={
            <span className="text-sm font-semibold text-navy tabular-nums">
              {service.resourceValue}/{service.resourceTotal} {t(`pricing.${service.resourceLabel}`)}
            </span>
          }
        />
        <ContextRow
          icon={Building2}
          label={t("pricing.competitorPrice")}
          value={
            <span className="text-sm font-semibold text-navy tabular-nums">
              {formatCurrency(liveCompetitor, lang, currency)}
            </span>
          }
        />
        <ContextRow
          icon={Scale}
          label={t("pricing.insuranceCeiling")}
          value={
            <span className="text-sm font-semibold text-navy tabular-nums">
              {formatCurrency(service.insuranceCeiling, lang, currency)}
            </span>
          }
        />
      </div>

      <div className="mt-5 pt-4 border-t border-[#EAE3D2] flex items-center gap-2 text-xs text-grey">
        <TrendingUp size={14} className="text-sky-dark shrink-0" />
        <span>{t("pricing.recalculating")}...</span>
      </div>
    </Card>
  );
}

function ContextRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 text-sm text-grey min-w-0">
        <Icon size={16} className="text-sky-dark shrink-0" />
        <span className="truncate">{label}</span>
      </div>
      <div className="shrink-0">{value}</div>
    </div>
  );
}
