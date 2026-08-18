import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useApp } from "../../context/AppContext";

import Dashboard from "../../screens/Dashboard";
import PricingEngine from "../../screens/PricingEngine";
import PricingRules from "../../screens/PricingRules";
import PartnershipNetwork from "../../screens/PartnershipNetwork";
import ReferralDetail from "../../screens/ReferralDetail";
import RWEResearch from "../../screens/RWEResearch";
import BillingQueue from "../../screens/admin/BillingQueue";
import BrowseServices from "../../screens/patient/BrowseServices";
import MyBookings from "../../screens/patient/MyBookings";
import DoctorQueue from "../../screens/doctor/DoctorQueue";
import DoctorReferrals from "../../screens/doctor/DoctorReferrals";
import NewReferral from "../../screens/doctor/NewReferral";
import PartnerQueue from "../../screens/partner/PartnerQueue";
import ExecutiveDashboard from "../../screens/executive/ExecutiveDashboard";

const SCREENS = {
  dashboard: Dashboard,
  pricing: PricingEngine,
  rules: PricingRules,
  network: PartnershipNetwork,
  referralDetail: ReferralDetail,
  rwe: RWEResearch,
  billing: BillingQueue,
  patientBook: BrowseServices,
  patientBookings: MyBookings,
  doctorQueue: DoctorQueue,
  doctorReferrals: DoctorReferrals,
  doctorNewReferral: NewReferral,
  partnerQueue: PartnerQueue,
  executive: ExecutiveDashboard,
};

export default function AppShell() {
  const { screen } = useApp();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const ScreenComponent = SCREENS[screen] || Dashboard;

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar mobileOpen={mobileNavOpen} onNavigate={() => setMobileNavOpen(false)} />

      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      <div className="lg:ps-64">
        <TopBar onMenuClick={() => setMobileNavOpen(true)} />
        <main className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1400px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <ScreenComponent />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
