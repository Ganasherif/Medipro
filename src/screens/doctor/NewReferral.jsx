import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import { EXTERNAL_SERVICES, PERSONAS, SEED_PATIENTS } from "../../data/catalog";
import { partners } from "../../data/mockData";

const PATIENT_OPTIONS = [PERSONAS.patient.name, ...SEED_PATIENTS];

export default function NewReferral() {
  const { t, lang, L, navigate } = useApp();
  const { createReferral } = useStore();

  const [patientIdx, setPatientIdx] = useState(0);
  const [serviceId, setServiceId] = useState(EXTERNAL_SERVICES[0].id);
  const [partnerId, setPartnerId] = useState(partners[0].id);
  const [sentReferral, setSentReferral] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const referral = createReferral({ serviceId, partnerId, patient: PATIENT_OPTIONS[patientIdx] });
    setSentReferral(referral);
  }

  function reset() {
    setSentReferral(null);
  }

  if (sentReferral) {
    const service = EXTERNAL_SERVICES.find((s) => s.id === sentReferral.serviceId);
    const partner = partners.find((p) => p.id === sentReferral.partnerId);
    return (
      <div className="max-w-lg mx-auto py-10 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={32} className="text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold text-navy mb-2">{t("doctor.successTitle")}</h1>
        <p className="text-grey leading-relaxed mb-6">{t("doctor.successBody")}</p>
        <Card className="text-start mb-6">
          <Row label={t("network.colCase")} value={sentReferral.id} />
          <Row label={t("doctor.formPatient")} value={L(sentReferral.patient)} />
          <Row label={t("doctor.formService")} value={L(service?.name)} />
          <Row label={t("doctor.formPartner")} value={L(partner?.name)} last />
        </Card>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate("doctorReferrals")}
            className="px-5 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
          >
            {t("doctor.viewReferrals")}
          </button>
          <button
            onClick={reset}
            className="px-5 py-2.5 rounded-xl border border-[#EAE3D2] text-navy text-sm font-semibold hover:bg-cream transition-colors"
          >
            {t("doctor.referAnother")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">{t("doctor.newReferralTitle")}</h1>
        <p className="text-sm text-grey mt-1">{t("doctor.newReferralSubtitle")}</p>
      </div>

      <Card>
        <CardHeader title={t("doctor.newReferralTitle")} />
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label={t("doctor.formPatient")}>
            <select
              value={patientIdx}
              onChange={(e) => setPatientIdx(Number(e.target.value))}
              className="w-full rounded-xl border border-[#EAE3D2] px-3.5 py-2.5 text-sm font-medium text-navy bg-white outline-none focus:border-sky focus:ring-2 focus:ring-sky/30 transition-shadow"
            >
              {PATIENT_OPTIONS.map((p, i) => (
                <option key={i} value={i}>
                  {L(p)}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t("doctor.formService")}>
            <select
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full rounded-xl border border-[#EAE3D2] px-3.5 py-2.5 text-sm font-medium text-navy bg-white outline-none focus:border-sky focus:ring-2 focus:ring-sky/30 transition-shadow"
            >
              {EXTERNAL_SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {L(s.name)}
                </option>
              ))}
            </select>
          </Field>

          <Field label={t("doctor.formPartner")}>
            <select
              value={partnerId}
              onChange={(e) => setPartnerId(e.target.value)}
              className="w-full rounded-xl border border-[#EAE3D2] px-3.5 py-2.5 text-sm font-medium text-navy bg-white outline-none focus:border-sky focus:ring-2 focus:ring-sky/30 transition-shadow"
            >
              {partners.map((p) => (
                <option key={p.id} value={p.id}>
                  {L(p.name)} — {L(p.city)}
                </option>
              ))}
            </select>
          </Field>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gold text-navy text-sm font-bold hover:bg-gold-dark hover:text-white transition-colors"
          >
            <Send size={16} />
            {t("doctor.submit")}
          </button>
        </form>
      </Card>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-navy mb-1.5 block">{label}</label>
      {children}
    </div>
  );
}

function Row({ label, value, last }) {
  return (
    <div className={`flex items-center justify-between ${last ? "" : "mb-3"}`}>
      <span className="text-sm text-grey">{label}</span>
      <span className="font-semibold text-navy">{value}</span>
    </div>
  );
}
