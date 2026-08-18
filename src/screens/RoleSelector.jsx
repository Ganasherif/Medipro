import { Activity, Globe, UserRound, Stethoscope, SlidersHorizontal, Handshake, BarChart3, ArrowRight, ArrowLeft } from "lucide-react";
import { useApp } from "../context/AppContext";
import { ROLES } from "../config/portals";

const ROLE_ICONS = {
  patient: UserRound,
  doctor: Stethoscope,
  admin: SlidersHorizontal,
  partner: Handshake,
  executive: BarChart3,
};

export default function RoleSelector() {
  const { t, lang, setLang, dir, selectRole } = useApp();
  const ArrowIcon = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <header className="flex items-center justify-between px-6 sm:px-10 h-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center">
            <Activity size={20} className="text-gold" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <p className="font-bold text-navy">{t("roles.appTitle")}</p>
            <p className="text-[11px] text-grey">{t("common.hospitalName")}</p>
          </div>
        </div>
        <button
          onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#EAE3D2] bg-white hover:bg-cream text-sm font-semibold text-navy transition-colors"
        >
          <Globe size={16} className="text-sky-dark" />
          {t("topbar.langToggle")}
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-5xl">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-gold-light text-gold-dark text-xs font-semibold mb-4">
              {t("roles.appSubtitle")}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-3">{t("roles.chooseTitle")}</h1>
            <p className="text-grey max-w-xl mx-auto leading-relaxed">{t("roles.chooseSubtitle")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROLES.map((role) => {
              const Icon = ROLE_ICONS[role];
              return (
                <button
                  key={role}
                  onClick={() => selectRole(role)}
                  className="group text-start bg-white rounded-2xl border border-[#EAE3D2] p-6 shadow-[0_1px_2px_rgba(44,62,80,0.04),0_4px_16px_rgba(44,62,80,0.06)] hover:shadow-[0_2px_4px_rgba(44,62,80,0.06),0_12px_28px_rgba(44,62,80,0.12)] hover:border-sky transition-all hover:-translate-y-0.5"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-light flex items-center justify-center mb-4 group-hover:bg-navy transition-colors">
                    <Icon size={22} className="text-sky-dark group-hover:text-gold transition-colors" />
                  </div>
                  <h3 className="font-bold text-navy text-lg mb-1.5">{t(`roles.${role}.title`)}</h3>
                  <p className="text-sm text-grey leading-relaxed mb-5">{t(`roles.${role}.desc`)}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-dark group-hover:text-gold-dark transition-colors">
                    {t("roles.enter")}
                    <ArrowIcon size={15} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
