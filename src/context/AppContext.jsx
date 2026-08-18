import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { makeTranslator, L } from "../i18n";
import { PORTAL_HOME } from "../config/portals";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState("en");
  const [role, setRoleState] = useState(null);
  const [screen, setScreen] = useState(null);
  const [selectedReferralId, setSelectedReferralId] = useState(null);
  const [referralOrigin, setReferralOrigin] = useState(null);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.body.dir = dir;
  }, [lang, dir]);

  const t = useMemo(() => makeTranslator(lang), [lang]);

  function navigate(nextScreen) {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function openReferral(id, originScreen) {
    setSelectedReferralId(id);
    setReferralOrigin(originScreen || screen);
    setScreen("referralDetail");
  }

  function selectRole(nextRole) {
    setRoleState(nextRole);
    setScreen(PORTAL_HOME[nextRole]);
  }

  function exitPortal() {
    setRoleState(null);
    setScreen(null);
  }

  const value = {
    lang,
    setLang,
    dir,
    t,
    L: (field) => L(field, lang),
    role,
    selectRole,
    exitPortal,
    screen,
    navigate,
    selectedReferralId,
    referralOrigin,
    openReferral,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
