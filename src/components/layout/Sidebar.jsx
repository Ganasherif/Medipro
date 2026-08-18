import {
  LayoutDashboard,
  SlidersHorizontal,
  ShieldCheck,
  Network,
  FlaskConical,
  BarChart3,
  Activity,
  Stethoscope,
  CalendarCheck,
  Route,
  FilePlus2,
  Receipt,
  Inbox,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { PORTAL_NAV } from "../../config/portals";

const ICONS = {
  LayoutDashboard,
  SlidersHorizontal,
  ShieldCheck,
  Network,
  FlaskConical,
  BarChart3,
  Stethoscope,
  CalendarCheck,
  Route,
  FilePlus2,
  Receipt,
  Inbox,
};

export default function Sidebar({ mobileOpen, onNavigate }) {
  const { t, role, screen, navigate } = useApp();
  const items = PORTAL_NAV[role] || [];

  return (
    <aside
      className={`fixed inset-y-0 start-0 z-40 w-64 bg-navy text-white flex flex-col transition-transform duration-200 lg:translate-x-0 rtl:lg:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full rtl:translate-x-full"
      }`}
    >
      <div className="flex items-center gap-3 px-6 h-20 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center shrink-0">
          <Activity size={18} className="text-navy" strokeWidth={2.5} />
        </div>
        <div className="leading-tight overflow-hidden">
          <p className="font-bold text-[15px] truncate">{t("common.appName")}</p>
          <p className="text-[11px] text-white/50 truncate">{t("common.hospitalName")}</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-white/35 mb-2">
          {t(`roles.${role}.title`)}
        </p>
        {items.map((item) => (
          <NavButton key={item.id} item={item} screen={screen} navigate={navigate} t={t} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="rounded-xl bg-white/5 p-3.5">
          <p className="text-xs text-white/60 leading-relaxed">
            {t("common.hospitalName")} — {t("common.hospitalLocation")}
          </p>
        </div>
      </div>
    </aside>
  );
}

function NavButton({ item, screen, navigate, t, onNavigate }) {
  const Icon = ICONS[item.icon];
  const isActive = screen === item.id || item.altScreens?.includes(screen);
  return (
    <button
      onClick={() => {
        navigate(item.id);
        onNavigate?.();
      }}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
        isActive ? "bg-gold text-navy font-semibold" : "text-white/70 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon size={18} strokeWidth={isActive ? 2.5 : 2} className="shrink-0" />
      <span className="truncate">{t(`nav.${item.key}`)}</span>
    </button>
  );
}
