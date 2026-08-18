// Per-role portal configuration: sidebar nav + landing screen.
// Deliberately free of component imports so AppContext can depend on it
// without pulling the whole screen tree into a cycle.

export const ROLES = ["patient", "doctor", "admin", "partner", "executive"];

export const PORTAL_NAV = {
  patient: [
    { id: "patientBook", icon: "Stethoscope", key: "patientBook" },
    { id: "patientBookings", icon: "CalendarCheck", key: "patientBookings" },
  ],
  doctor: [
    { id: "doctorQueue", icon: "LayoutDashboard", key: "doctorQueue" },
    { id: "doctorReferrals", icon: "Route", key: "doctorReferrals", altScreens: ["referralDetail"] },
    { id: "doctorNewReferral", icon: "FilePlus2", key: "doctorNewReferral" },
  ],
  admin: [
    { id: "dashboard", icon: "LayoutDashboard", key: "dashboard" },
    { id: "pricing", icon: "SlidersHorizontal", key: "pricing" },
    { id: "rules", icon: "ShieldCheck", key: "rules" },
    { id: "billing", icon: "Receipt", key: "billing", altScreens: ["referralDetail"] },
    { id: "network", icon: "Network", key: "network" },
    { id: "rwe", icon: "FlaskConical", key: "rwe" },
  ],
  partner: [{ id: "partnerQueue", icon: "Inbox", key: "partnerQueue", altScreens: ["referralDetail"] }],
  executive: [
    { id: "executive", icon: "BarChart3", key: "executive" },
    { id: "network", icon: "Network", key: "network" },
    { id: "rwe", icon: "FlaskConical", key: "rwe" },
  ],
};

export const PORTAL_HOME = {
  patient: "patientBook",
  doctor: "doctorQueue",
  admin: "dashboard",
  partner: "partnerQueue",
  executive: "executive",
};
