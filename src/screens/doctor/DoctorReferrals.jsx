import { ChevronRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { EXTERNAL_SERVICES } from "../../data/catalog";
import { partners } from "../../data/mockData";

const STATUS_TONE = {
  created: "neutral",
  sent: "info",
  accepted: "gold",
  scheduled: "gold",
  results: "navy",
  reviewed: "positive",
  billed: "positive",
};

export default function DoctorReferrals() {
  const { t, L, openReferral } = useApp();
  const { referrals } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("doctor.referralsTitle")}</h1>
        <p className="text-sm text-grey mt-1">{t("doctor.referralsSubtitle")}</p>
      </div>

      <Card padded={false}>
        <div className="p-5 sm:p-6 pb-0">
          <CardHeader title={t("doctor.referralsTitle")} />
        </div>
        {referrals.length === 0 ? (
          <p className="px-6 py-10 text-center text-grey">{t("doctor.noReferrals")}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                  <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("network.colCase")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("network.colService")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("network.colPartner")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("network.colStatus")}</th>
                  <th className="px-5 sm:px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBDD]">
                {referrals.map((r) => {
                  const service = EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
                  const partner = partners.find((p) => p.id === r.partnerId);
                  return (
                    <tr
                      key={r.id}
                      onClick={() => openReferral(r.id, "doctorReferrals")}
                      className="hover:bg-cream/60 transition-colors cursor-pointer"
                    >
                      <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                        <p className="font-medium text-navy">{L(r.patient)}</p>
                        <p className="text-xs text-grey">{r.id}</p>
                      </td>
                      <td className="px-3 py-3.5 text-grey max-w-[220px] truncate">{L(service?.name)}</td>
                      <td className="px-3 py-3.5 text-grey whitespace-nowrap">{partner ? L(partner.name) : "—"}</td>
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
        )}
      </Card>
    </div>
  );
}
