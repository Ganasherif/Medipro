import { createContext, useContext, useMemo, useRef, useState } from "react";
import { SEED_BOOKINGS, SEED_REFERRALS, EXTERNAL_SERVICES, PERSONAS, REFERRAL_STATUS_ORDER } from "../data/catalog";
import { pricingServices, priceRanges, dashboardAlerts, partners } from "../data/mockData";
import { checkGuardrails } from "../utils/pricing";
import { buildGuardrailAlert, buildLifecycleAlert } from "../utils/alerts";
import translations from "../i18n/translations";

const StoreContext = createContext(null);

function nowLabel() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

const SEED_ALERTS = dashboardAlerts.map((a) => ({ ...a, seeded: true }));

export function StoreProvider({ children }) {
  const [bookings, setBookings] = useState(SEED_BOOKINGS);
  const [referrals, setReferrals] = useState(SEED_REFERRALS);
  const [alerts, setAlerts] = useState(SEED_ALERTS);
  const [activePartnerId, setActivePartnerId] = useState("p1");

  const bookingCounter = useRef(SEED_BOOKINGS.length);
  const referralCounter = useRef(SEED_REFERRALS.length);
  const alertCounter = useRef(0);

  function pushAlert({ severity, title, body }) {
    alertCounter.current += 1;
    setAlerts((prev) => [
      { id: `live-alert-${alertCounter.current}`, severity, title, body, time: nowLabel(), seeded: false },
      ...prev,
    ]);
  }

  function createBooking({ serviceId, calc, discount }) {
    const service = pricingServices.find((s) => s.id === serviceId);
    const range = priceRanges.find((r) => r.id === serviceId);
    bookingCounter.current += 1;
    const booking = {
      id: `BKG-${8800 + bookingCounter.current}`,
      patient: PERSONAS.patient.name,
      serviceId,
      final: calc.final,
      createdAt: `${new Date().toISOString().slice(0, 10)} ${nowLabel()}`,
      status: "confirmed",
      seeded: false,
    };
    setBookings((prev) => [booking, ...prev]);

    const reasons = checkGuardrails({ final: calc.final, discount: discount || 0 }, service, range);
    if (reasons.length) {
      const serviceName = { en: translations.en.pricing.services[serviceId], ar: translations.ar.pricing.services[serviceId] };
      pushAlert(
        buildGuardrailAlert(reasons[0], {
          serviceName,
          discount: discount || 0,
          final: calc.final,
          currency: "EGP",
          contractRate: service?.contractRate,
        })
      );
    }
    return booking;
  }

  function createReferral({ serviceId, partnerId, patient }) {
    const service = EXTERNAL_SERVICES.find((s) => s.id === serviceId);
    const partner = partners.find((p) => p.id === partnerId);
    referralCounter.current += 1;
    const id = `REF-${2290 + referralCounter.current}`;
    const referral = {
      id,
      patient: patient || PERSONAS.patient.name,
      serviceId,
      doctor: PERSONAS.doctor.name,
      partnerId,
      status: "sent",
      timeline: [
        { status: "created", at: nowLabel() },
        { status: "sent", at: nowLabel() },
      ],
      seeded: false,
    };
    setReferrals((prev) => [referral, ...prev]);
    pushAlert(
      buildLifecycleAlert("referralCreated", {
        caseId: id,
        serviceName: service?.name || { en: serviceId, ar: serviceId },
        partnerName: partner?.name || { en: partnerId, ar: partnerId },
      })
    );
    return referral;
  }

  function advanceReferral(id, nextStatus, extra = {}) {
    setReferrals((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = {
          ...r,
          status: nextStatus,
          timeline: [...r.timeline, { status: nextStatus, at: nowLabel() }],
          ...extra,
        };
        return updated;
      })
    );

    if (nextStatus === "results") {
      const r = referrals.find((x) => x.id === id);
      const service = r && EXTERNAL_SERVICES.find((s) => s.id === r.serviceId);
      pushAlert(buildLifecycleAlert("resultsUploaded", { caseId: id, serviceName: service?.name || {} }));
    }
    if (nextStatus === "billed") {
      pushAlert(buildLifecycleAlert("billed", { caseId: id }));
    }
  }

  function partnerAccept(id) {
    advanceReferral(id, "accepted");
  }
  function partnerSchedule(id, whenLabel) {
    advanceReferral(id, "scheduled", { scheduledFor: whenLabel });
  }
  function partnerUploadResults(id, note) {
    advanceReferral(id, "results", { resultNote: note });
  }
  function doctorReview(id) {
    advanceReferral(id, "reviewed");
  }
  function financeMarkBilled(id) {
    advanceReferral(id, "billed");
  }

  const value = useMemo(
    () => ({
      bookings,
      referrals,
      alerts,
      activePartnerId,
      setActivePartnerId,
      createBooking,
      createReferral,
      partnerAccept,
      partnerSchedule,
      partnerUploadResults,
      doctorReview,
      financeMarkBilled,
      pushAlert,
      REFERRAL_STATUS_ORDER,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [bookings, referrals, alerts, activePartnerId]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
