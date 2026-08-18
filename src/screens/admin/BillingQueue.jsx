import { Receipt, CheckCircle2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { EXTERNAL_SERVICES } from "../../data/catalog";
import { partners } from "../../data/mockData";
import { formatCurrency } from "../../utils/format";

export default function BillingQueue() {
  const { t, lang, L, openReferral } = useApp();
  const { referrals, financeMarkBilled } = useStore();
  const currency = t("common.currency");

  const ready = referrals.filter((r) => r.status === "reviewed");
  const billed = referrals.filter((r) => r.status === "billed").slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("billing.title")}</h1>
        <p className="text-sm text-grey mt-1">{t("billing.subtitle")}</p>
      </div>

      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("billing.readyTitle")} />
        </div>
        {ready.length === 0 ? (
          <p className="px-6 py-10 text-center text-grey">{t("billing.empty")}</p>
        ) : (
          <div className="divide-y divide-[#F0EBDD]">
            {ready.map((r) => {
              const service = EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
              const partner = partners.find((p) => p.id === r.partnerId);
              const total = service ? service.billing.base + service.billing.partnerFee + service.billing.hospitalMargin : 0;
              return (
                <div key={r.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-6 py-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-semibold text-navy">{r.id}</span>
                      <Badge tone="positive">{t("referral.status.reviewed")}</Badge>
                    </div>
                    <p className="text-sm text-navy">{L(r.patient)}</p>
                    <p className="text-xs text-grey truncate">
                      {L(service?.name)} · {partner ? L(partner.name) : "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-bold text-navy tabular-nums">{formatCurrency(total, lang, currency)}</span>
                    <button
                      onClick={() => financeMarkBilled(r.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gold text-navy text-sm font-bold hover:bg-gold-dark hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Receipt size={15} />
                      {t("referral.actionBill")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {billed.length > 0 && (
        <Card padded={false}>
          <div className="p-5 sm:p-6 pb-0">
            <CardHeader title={t("billing.historyTitle")} />
          </div>
          <div className="divide-y divide-[#F0EBDD]">
            {billed.map((r) => {
              const service = EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
              return (
                <button
                  key={r.id}
                  onClick={() => openReferral(r.id, "billing")}
                  className="w-full flex items-center gap-3 px-5 sm:px-6 py-3.5 hover:bg-cream/60 transition-colors text-start"
                >
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span className="font-medium text-navy shrink-0">{r.id}</span>
                  <span className="text-sm text-grey truncate">{L(service?.name)}</span>
                  <span className="text-sm text-navy ms-auto shrink-0">{L(r.patient)}</span>
                </button>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
