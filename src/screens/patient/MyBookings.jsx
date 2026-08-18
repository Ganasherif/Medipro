import { CalendarX2 } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import { PERSONAS } from "../../data/catalog";
import { formatCurrency } from "../../utils/format";

export default function MyBookings() {
  const { t, lang, navigate } = useApp();
  const { bookings } = useStore();
  const currency = t("common.currency");

  const myBookings = bookings.filter((b) => b.patient.en === PERSONAS.patient.name.en);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("patient.myBookingsTitle")}</h1>
        <p className="text-sm text-grey mt-1">{t("patient.myBookingsSubtitle")}</p>
      </div>

      {myBookings.length === 0 ? (
        <Card className="text-center py-14">
          <CalendarX2 size={36} className="text-grey/40 mx-auto mb-4" />
          <p className="text-grey mb-5">{t("patient.emptyBookings")}</p>
          <button
            onClick={() => navigate("patientBook")}
            className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
          >
            {t("patient.emptyBookingsCta")}
          </button>
        </Card>
      ) : (
        <Card padded={false}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-grey uppercase tracking-wide border-y border-[#EAE3D2]">
                  <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("patient.colBookingId")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("patient.colService")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("patient.colDate")}</th>
                  <th className="px-3 py-3 text-start font-semibold">{t("patient.colPrice")}</th>
                  <th className="px-5 sm:px-6 py-3 text-start font-semibold">{t("patient.colStatus")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBDD]">
                {myBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-cream/60 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5 font-medium text-navy whitespace-nowrap">{b.id}</td>
                    <td className="px-3 py-3.5 text-navy whitespace-nowrap">{t(`pricing.services.${b.serviceId}`)}</td>
                    <td className="px-3 py-3.5 text-grey whitespace-nowrap tabular-nums">{b.createdAt}</td>
                    <td className="px-3 py-3.5 font-semibold text-navy tabular-nums whitespace-nowrap">
                      {formatCurrency(b.final, lang, currency)}
                    </td>
                    <td className="px-5 sm:px-6 py-3.5 whitespace-nowrap">
                      <Badge tone="positive">{t("common.approved")}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
