import { useState, useRef, useEffect, useMemo } from "react";
import { Bell, Menu, Search, Globe, ChevronDown, LogOut } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { useStore } from "../../context/StoreContext";
import { PERSONAS, EXTERNAL_SERVICES } from "../../data/catalog";
import { partners } from "../../data/mockData";
import Badge from "../ui/Badge";

const SEVERITY_TONE = { high: "danger", medium: "warning", low: "info" };

export default function TopBar({ onMenuClick }) {
  const { t, lang, setLang, L, role, exitPortal } = useApp();
  const { alerts, referrals, bookings, activePartnerId } = useStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setNotifOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const persona = useMemo(() => {
    if (role === "partner") {
      const p = partners.find((x) => x.id === activePartnerId);
      return { name: p ? p.name : PERSONAS.partner.name, role: PERSONAS.partner.role, initials: { en: "PC", ar: "م.ش" } };
    }
    return PERSONAS[role] || PERSONAS.admin;
  }, [role, activePartnerId]);

  const notifications = useMemo(() => {
    if (role === "admin" || role === "executive") {
      return alerts.slice(0, 8).map((a) => ({
        id: a.id,
        tone: SEVERITY_TONE[a.severity],
        badgeLabel: t(`rules.severity${a.severity[0].toUpperCase()}${a.severity.slice(1)}`),
        title: L(a.title),
        body: L(a.body),
        time: a.time,
      }));
    }
    if (role === "doctor") {
      return referrals
        .filter((r) => r.status === "results")
        .map((r) => ({
          id: r.id,
          tone: "info",
          badgeLabel: r.id,
          title: t("referral.steps.reviewed"),
          body: L(EXTERNAL_SERVICES.find((s) => s.id === r.serviceId)?.name),
          time: r.timeline[r.timeline.length - 1]?.at,
        }));
    }
    if (role === "partner") {
      return referrals
        .filter((r) => r.status === "sent" && r.partnerId === activePartnerId)
        .map((r) => ({
          id: r.id,
          tone: "info",
          badgeLabel: r.id,
          title: t("network.statusSent"),
          body: L(EXTERNAL_SERVICES.find((s) => s.id === r.serviceId)?.name),
          time: r.timeline[r.timeline.length - 1]?.at,
        }));
    }
    if (role === "patient") {
      return bookings.slice(0, 5).map((b) => ({
        id: b.id,
        tone: "positive",
        badgeLabel: b.id,
        title: t("common.approved"),
        body: b.id,
        time: b.createdAt,
      }));
    }
    return [];
  }, [role, alerts, referrals, bookings, activePartnerId, L, t]);

  return (
    <header className="sticky top-0 z-30 h-20 bg-white/90 backdrop-blur border-b border-[#EAE3D2] flex items-center gap-4 px-4 sm:px-6">
      <button onClick={onMenuClick} className="lg:hidden p-2 -ms-2 rounded-lg hover:bg-cream text-navy">
        <Menu size={22} />
      </button>

      <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md bg-cream rounded-xl px-3.5 py-2.5 border border-[#EAE3D2]">
        <Search size={16} className="text-grey shrink-0" />
        <input
          type="text"
          placeholder={t("topbar.searchPlaceholder")}
          className="bg-transparent outline-none text-sm w-full placeholder:text-grey/70 text-navy"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EAE3D2] hover:bg-cream text-sm font-semibold text-navy transition-colors"
        >
          <Globe size={16} className="text-sky-dark" />
          {t("topbar.langToggle")}
        </button>

        <button
          onClick={exitPortal}
          title={t("roles.switchPortal")}
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#EAE3D2] hover:bg-cream text-sm font-semibold text-navy transition-colors"
        >
          <LogOut size={16} className="text-sky-dark" />
          <span className="hidden lg:inline">{t("roles.switchPortal")}</span>
        </button>

        <div className="relative" ref={ref}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative p-2.5 rounded-xl border border-[#EAE3D2] hover:bg-cream text-navy"
          >
            <Bell size={18} />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 end-1.5 w-2 h-2 rounded-full bg-rose-500 pulse-dot" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute end-0 mt-2 w-80 max-w-[90vw] bg-white rounded-2xl border border-[#EAE3D2] shadow-xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#EAE3D2] font-semibold text-sm text-navy">
                {t("topbar.notifications")}
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-[#F0EBDD]">
                {notifications.length === 0 && (
                  <p className="px-4 py-6 text-sm text-grey text-center">{t("dashboard.noAlerts")}</p>
                )}
                {notifications.map((n) => (
                  <div key={n.id} className="px-4 py-3">
                    <div className="flex items-center justify-between mb-1">
                      {n.tone && <Badge tone={n.tone}>{n.badgeLabel}</Badge>}
                      <span className="text-[11px] text-grey shrink-0">{n.time}</span>
                    </div>
                    <p className="text-sm font-medium text-navy leading-snug">{n.title}</p>
                    <p className="text-xs text-grey mt-0.5">{n.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 ps-2.5 sm:border-s sm:border-[#EAE3D2]">
          <div className="w-9 h-9 rounded-full bg-sky flex items-center justify-center text-white font-semibold text-sm shrink-0">
            {lang === "ar" ? persona.initials.ar : persona.initials.en}
          </div>
          <div className="hidden md:block leading-tight">
            <p className="text-sm font-semibold text-navy">{L(persona.name)}</p>
            <p className="text-[11px] text-grey">{L(persona.role)}</p>
          </div>
          <ChevronDown size={14} className="hidden md:block text-grey" />
        </div>
      </div>
    </header>
  );
}
