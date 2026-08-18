import { useMemo, useState } from "react";
import { Building2, CheckCircle2, CalendarClock, UploadCloud, ChevronRight } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Tabs from "../../components/ui/Tabs";
import { EXTERNAL_SERVICES } from "../../data/catalog";
import { partners } from "../../data/mockData";

const TABS = ["sent", "inProgress", "completed"];
const COMPLETED_STATUSES = ["results", "reviewed", "billed"];
const STATUS_TONE = { sent: "info", accepted: "gold", scheduled: "gold", results: "navy", reviewed: "positive", billed: "positive" };

export default function PartnerQueue() {
  const { t, lang, L, openReferral } = useApp();
  const { referrals, activePartnerId, setActivePartnerId, partnerAccept, partnerSchedule, partnerUploadResults } = useStore();
  const [tab, setTab] = useState("sent");
  const [uploadingId, setUploadingId] = useState(null);
  const [note, setNote] = useState("");

  const queue = useMemo(() => referrals.filter((r) => r.partnerId === activePartnerId), [referrals, activePartnerId]);

  const visible = queue.filter((r) => {
    if (tab === "sent") return r.status === "sent";
    if (tab === "inProgress") return r.status === "accepted" || r.status === "scheduled";
    return COMPLETED_STATUSES.includes(r.status);
  });

  function submitResults(id) {
    partnerUploadResults(id, { en: note, ar: note });
    setUploadingId(null);
    setNote("");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">{t("nav.partnerQueue")}</h1>
          <p className="text-sm text-grey mt-1">{t("network.queueSubtitle")}</p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-xl border border-[#EAE3D2] px-3.5 py-2.5">
          <Building2 size={16} className="text-sky-dark shrink-0" />
          <select
            value={activePartnerId}
            onChange={(e) => setActivePartnerId(e.target.value)}
            className="bg-transparent outline-none text-sm font-semibold text-navy"
          >
            {partners.map((p) => (
              <option key={p.id} value={p.id}>
                {L(p.name)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Tabs
        tabs={[
          { id: "sent", label: `${t("referral.status.sent")} (${queue.filter((r) => r.status === "sent").length})` },
          {
            id: "inProgress",
            label: `${t("referral.status.accepted")}/${t("referral.status.scheduled")} (${queue.filter((r) => r.status === "accepted" || r.status === "scheduled").length})`,
          },
          { id: "completed", label: `${t("common.approved")} (${queue.filter((r) => COMPLETED_STATUSES.includes(r.status)).length})` },
        ]}
        active={tab}
        onChange={setTab}
      />

      {visible.length === 0 ? (
        <Card className="text-center py-14 text-grey">{t("doctor.noReferrals")}</Card>
      ) : (
        <div className="space-y-4">
          {visible.map((r) => {
            const service = EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
            return (
              <Card key={r.id}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-semibold text-navy">{r.id}</span>
                      <Badge tone={STATUS_TONE[r.status]}>{t(`referral.status.${r.status}`)}</Badge>
                    </div>
                    <p className="text-sm text-navy">{L(r.patient)}</p>
                    <p className="text-xs text-grey truncate">{L(service?.name)}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {r.status === "sent" && (
                      <ActionButton icon={CheckCircle2} onClick={() => partnerAccept(r.id)}>
                        {t("referral.actionAccept")}
                      </ActionButton>
                    )}
                    {r.status === "accepted" && (
                      <ActionButton icon={CalendarClock} onClick={() => partnerSchedule(r.id, t("referral.scheduleDefault"))}>
                        {t("referral.actionSchedule")}
                      </ActionButton>
                    )}
                    {r.status === "scheduled" && uploadingId !== r.id && (
                      <ActionButton icon={UploadCloud} onClick={() => setUploadingId(r.id)}>
                        {t("referral.actionUploadResults")}
                      </ActionButton>
                    )}
                    {COMPLETED_STATUSES.includes(r.status) && (
                      <button
                        onClick={() => openReferral(r.id, "partnerQueue")}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-sky-dark hover:text-navy transition-colors"
                      >
                        {t("common.viewDetails")}
                        <ChevronRight size={15} className="rtl:rotate-180" />
                      </button>
                    )}
                  </div>
                </div>

                {uploadingId === r.id && (
                  <div className="mt-4 pt-4 border-t border-[#F0EBDD]">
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
                        onClick={() => submitResults(r.id)}
                        disabled={!note.trim()}
                        className="px-4 py-2 rounded-lg bg-gold text-navy text-sm font-semibold hover:bg-gold-dark hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        {t("referral.actionUploadResults")}
                      </button>
                      <button
                        onClick={() => {
                          setUploadingId(null);
                          setNote("");
                        }}
                        className="px-4 py-2 rounded-lg text-navy text-sm font-semibold hover:bg-cream transition-colors"
                      >
                        {t("common.cancel")}
                      </button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ActionButton({ icon: Icon, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors whitespace-nowrap"
    >
      <Icon size={15} />
      {children}
    </button>
  );
}
