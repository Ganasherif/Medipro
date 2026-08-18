import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Route,
  CalendarCheck2,
  UploadCloud,
  Stethoscope,
  Receipt,
  CheckCircle2,
  CalendarClock,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { useStore } from "../context/StoreContext";
import { Card, CardHeader } from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { EXTERNAL_SERVICES, REFERRAL_STATUS_ORDER } from "../data/catalog";
import { partners } from "../data/mockData";
import { PORTAL_HOME } from "../config/portals";
import { formatCurrency } from "../utils/format";

const STEP_ICONS = [ClipboardList, Route, CheckCircle2, CalendarCheck2, UploadCloud, Stethoscope, Receipt];
const STATUS_TONE = { created: "neutral", sent: "info", accepted: "gold", scheduled: "gold", results: "navy", reviewed: "positive", billed: "positive" };

export default function ReferralDetail() {
  const { t, lang, L, dir, navigate, role, selectedReferralId, referralOrigin } = useApp();
  const { referrals, partnerAccept, partnerSchedule, partnerUploadResults, doctorReview, financeMarkBilled } = useStore();
  const currency = t("common.currency");
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const [uploading, setUploading] = useState(false);
  const [note, setNote] = useState("");

  const referral = referrals.find((r) => r.id === selectedReferralId) || referrals[0];
  const partner = partners.find((p) => p.id === referral.partnerId);
  const service = EXTERNAL_SERVICES.find((s) => s.id === referral.serviceId);

  const doneSet = new Set(referral.timeline.map((tl) => tl.status));
  const currentStepKey = REFERRAL_STATUS_ORDER.find((k) => !doneSet.has(k));

  const billingTotal = service ? service.billing.base + service.billing.partnerFee + service.billing.hospitalMargin : 0;

  function backTarget() {
    return referralOrigin || PORTAL_HOME[role];
  }

  function submitResults() {
    partnerUploadResults(referral.id, { en: note, ar: note });
    setUploading(false);
    setNote("");
  }

  const canAct =
    (role === "partner" && ["sent", "accepted", "scheduled"].includes(referral.status)) ||
    (role === "doctor" && referral.status === "results") ||
    (role === "admin" && referral.status === "reviewed");

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(backTarget())}
        className="inline-flex items-center gap-2 text-sm font-semibold text-sky-dark hover:text-navy transition-colors"
      >
        <BackIcon size={16} />
        {t("common.back")}
      </button>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-grey uppercase tracking-wide">{t("referral.caseId")}</p>
            <h1 className="text-2xl font-bold text-navy mt-0.5">{referral.id}</h1>
          </div>
          <Badge tone={STATUS_TONE[referral.status]} className="self-start sm:self-auto">
            {t(`referral.status.${referral.status}`)}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#F0EBDD]">
          <InfoField label={t("referral.patient")} value={L(referral.patient)} />
          <InfoField label={t("referral.service")} value={L(service?.name)} />
          <InfoField label={t("referral.partner")} value={partner ? L(partner.name) : "—"} />
        </div>
      </Card>

      <Card>
        <CardHeader title={t("referral.journeyTitle")} />
        <ol className="relative">
          {REFERRAL_STATUS_ORDER.map((key, i) => {
            const isDone = doneSet.has(key);
            const isCurrent = key === currentStepKey;
            const Icon = STEP_ICONS[i];
            const entry = referral.timeline.find((tl) => tl.status === key);
            const isLast = i === REFERRAL_STATUS_ORDER.length - 1;

            return (
              <li key={key} className="flex gap-4 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                      isDone
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : isCurrent
                        ? "bg-sky border-sky text-white"
                        : "bg-white border-[#DCD4BC] text-grey"
                    }`}
                  >
                    {isDone ? <Check size={18} /> : <Icon size={17} />}
                  </div>
                  {!isLast && (
                    <div className={`w-0.5 flex-1 mt-1 rounded-full ${isDone ? "bg-emerald-400" : "bg-[#E3DCC7]"}`} />
                  )}
                </div>
                <div className="pt-1.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`font-semibold ${isDone || isCurrent ? "text-navy" : "text-grey"}`}>
                      {t(`referral.steps.${key}`)}
                    </p>
                    {isCurrent && <Badge tone="info">{t("common.pending")}</Badge>}
                    {entry && <span className="text-xs text-grey tabular-nums">{entry.at}</span>}
                  </div>
                  <p className="text-sm text-grey mt-0.5 leading-relaxed">{t(`referral.steps.${key}Desc`)}</p>

                  {key === "results" && referral.resultNote && (
                    <div className="mt-2 rounded-xl bg-cream border border-[#EAE3D2] px-3.5 py-2.5 text-sm text-navy">
                      {L(referral.resultNote)}
                    </div>
                  )}

                  {isCurrent && canAct && (
                    <div className="mt-3">
                      {role === "partner" && key === "sent" && (
                        <ActionButton icon={CheckCircle2} onClick={() => partnerAccept(referral.id)}>
                          {t("referral.actionAccept")}
                        </ActionButton>
                      )}
                      {role === "partner" && key === "accepted" && (
                        <ActionButton icon={CalendarClock} onClick={() => partnerSchedule(referral.id, t("referral.scheduleDefault"))}>
                          {t("referral.actionSchedule")}
                        </ActionButton>
                      )}
                      {role === "partner" && key === "scheduled" && !uploading && (
                        <ActionButton icon={UploadCloud} onClick={() => setUploading(true)}>
                          {t("referral.actionUploadResults")}
                        </ActionButton>
                      )}
                      {role === "partner" && key === "scheduled" && uploading && (
                        <div className="max-w-md">
                          <label className="text-sm font-medium text-navy mb-1.5 block">{t("referral.resultNoteLabel")}</label>
                          <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder={t("referral.resultNotePlaceholder")}
                            rows={3}
                            className="w-full rounded-xl border border-[#EAE3D2] px-3.5 py-2.5 text-sm text-navy outline-none focus:border-sky focus:ring-2 focus:ring-sky/30 transition-shadow resize-none"
                          />
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              onClick={submitResults}
                              disabled={!note.trim()}
                              className="px-4 py-2 rounded-lg bg-gold text-navy text-sm font-semibold hover:bg-gold-dark hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                              {t("referral.actionUploadResults")}
                            </button>
                            <button
                              onClick={() => setUploading(false)}
                              className="px-4 py-2 rounded-lg text-navy text-sm font-semibold hover:bg-cream transition-colors"
                            >
                              {t("common.cancel")}
                            </button>
                          </div>
                        </div>
                      )}
                      {role === "doctor" && key === "reviewed" && (
                        <ActionButton icon={Stethoscope} onClick={() => doctorReview(referral.id)}>
                          {t("referral.actionReview")}
                        </ActionButton>
                      )}
                      {role === "admin" && key === "billed" && (
                        <ActionButton icon={Receipt} onClick={() => financeMarkBilled(referral.id)}>
                          {t("referral.actionBill")}
                        </ActionButton>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      {referral.status === "billed" && (
        <Card>
          <CardHeader title={t("referral.billingTitle")} />
          <div className="space-y-2.5 text-sm">
            <BillRow label={t("referral.billingBase")} value={service.billing.base} lang={lang} currency={currency} />
            <BillRow label={t("referral.billingPartnerFee")} value={service.billing.partnerFee} lang={lang} currency={currency} />
            <BillRow label={t("referral.billingHospitalMargin")} value={service.billing.hospitalMargin} lang={lang} currency={currency} />
            <div className="h-px bg-[#EAE3D2] my-2" />
            <div className="flex items-center justify-between font-bold text-navy text-base">
              <span>{t("referral.billingTotal")}</span>
              <span className="tabular-nums">{formatCurrency(billingTotal, lang, currency)}</span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function ActionButton({ icon: Icon, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
    >
      <Icon size={15} />
      {children}
    </button>
  );
}

function InfoField({ label, value }) {
  return (
    <div>
      <p className="text-xs text-grey">{label}</p>
      <p className="text-sm font-semibold text-navy mt-0.5">{value}</p>
    </div>
  );
}

function BillRow({ label, value, lang, currency }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-grey">{label}</span>
      <span className="tabular-nums font-medium text-navy">{formatCurrency(value, lang, currency)}</span>
    </div>
  );
}
