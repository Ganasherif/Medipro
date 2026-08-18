# MediPrice Pro — Live Product Demo

A bilingual (Arabic/English, full RTL support) interactive prototype of **MediPrice Pro**,
a dynamic pricing and care-coordination SaaS built for **Saudi German Hospital, Cairo**.

This is not a pitch deck. It's a clickable, multi-portal simulation of the actual product
UI — five separate role-based portals sharing one in-memory data store, so actions taken
in one portal (a patient booking a service, a doctor referring a case) are immediately
visible in the others (the admin dashboard, the partner's queue, the executive's KPIs).

Everything is frontend-only: React + Vite, Tailwind CSS, Recharts, Framer Motion,
lucide-react. No backend, no network calls — all data is mocked and lives in React state
for the duration of the session (a refresh resets the demo to its seeded starting state).

## Run it

```bash
npm install
npm run dev
```

Vite will print a local URL (default `http://localhost:5173/`) — open it in a browser.
`npm run build` produces a static production bundle in `dist/`; `npm run preview` serves it.

## The five portals

On load you land on a **role selector** ("Choose a portal to begin"). Pick a role to
enter that portal; use **Switch Portal** in the top bar at any time to jump to a
different role without losing the shared session state.

| Portal | Persona | What it's for |
|---|---|---|
| **Patient** | Sara Mahmoud | Browse the 4 in-house services, see a live dynamically-computed price, confirm a booking |
| **Doctor / Clinician** | Dr. Ahmed Zaki | See today's hospital-wide bookings, refer a patient out for a service not offered in-house, review results once a partner uploads them |
| **Pricing & Finance Admin** | Hala Fathy | The dynamic pricing engine + guardrails, pricing rules config, a live alerts feed, and the billing queue |
| **Partner Center** | (switchable — Cairo Diagnostic Center, Alexandria Medical Labs, Giza Imaging Center, 6th of October Diagnostics) | Accept incoming referrals, confirm a schedule, upload results |
| **Hospital Executive** | Dr. Nabil Hussein | Live session KPIs plus the aggregate business-impact / ROI report |

## The demo walkthrough — the connected story

The whole point is that these portals aren't five separate demos; they're one system.
The clearest way to show that live is to run a referral through its full lifecycle,
watching it change portals at each step:

**Created → Sent → Accepted → Scheduled → Results Uploaded → Reviewed → Billed**

1. **Start in the Doctor portal** → *New Referral*. Pick a patient, an external service
   (e.g. "MRI — Lumbar Spine"), and a partner facility. Submitting instantly moves the
   case to `Sent` — it leaves the doctor's queue.
2. **Switch Portal → Partner Center.** The partner switcher defaults to the facility you
   just referred to; the case is sitting in the *Sent* tab. Click **Accept referral**,
   then **Confirm schedule**, then **Upload results** (type a short finding and submit).
   Each click advances the case's status live.
3. **Switch Portal → Doctor.** The home screen now shows a "Referrals awaiting your
   review" callout. Open the case — the partner's result note is visible in the journey
   tracker — and click **Mark reviewed**.
4. **Switch Portal → Pricing & Finance Admin → Billing Queue.** The case now sits in
   *Ready to Bill* with its computed total (base + partner fee + hospital margin). Click
   **Mark billed**.
5. **Switch Portal → Hospital Executive.** The *Live Session Activity* panel at the top —
   separate from the static historical ROI report below it — now shows the referral
   counted in "Referrals Billed" and its total added to "Revenue Booked This Session".

To show the **patient → doctor** half of the story: start in the **Patient** portal,
book a service (price is computed live from the same formula the admin engine uses),
confirm it, then switch to **Doctor** — the booking appears immediately in "Today's
Queue", and to **Executive**, where "Bookings Created" ticks up.

### The guardrail alert (Admin portal)

In **Pricing & Finance Admin → Dynamic Pricing Engine**, select a service, switch to the
Self-Pay tab, and push the **Discount** slider above 15% (or well outside a service's
approved range). Click **Apply Quote** — the system flags the violation inline *and*
pushes a live entry into the alerts feed, visible on the **Dashboard** widget and in the
**Pricing Rules & Guardrails → Real-Time Alerts Log** table.

The **Insurance** tab for Appendectomy shows the seeded renegotiation example: a
15,000 EGP contract rate against a 22,000 EGP self-pay market rate, flagged automatically
since the gap exceeds 20%.

## Architecture

```
src/
  context/
    AppContext.jsx      language, active role, current screen, navigation helpers
    StoreContext.jsx     the shared "backend": bookings, referrals, alerts + actions
  config/
    portals.js           per-role sidebar nav + landing screen (no component imports,
                          keeps this free of circular deps)
  data/
    catalog.js            personas, internal/external service catalogs, seed data
    mockData.js           static historical data (dashboards, reports, RWE, network)
  i18n/
    translations.js        every UI string, en + ar, one flat namespaced object
  utils/
    pricing.js             the shared price formula + guardrail check
    alerts.js               bilingual alert message builders
    format.js                locale-aware currency/number formatting
  screens/
    patient/  doctor/  partner/  admin/  executive/   portal-specific screens
    Dashboard.jsx, PricingEngine.jsx, PricingRules.jsx,
    PartnershipNetwork.jsx, ReferralDetail.jsx, RWEResearch.jsx, Reports.jsx
                                                         shared/reused across portals
```

**The store is the single source of truth.** `StoreContext` holds `bookings[]`,
`referrals[]`, and `alerts[]` in React state, seeded with a handful of realistic
historical entries so no portal looks empty on first load. Every action a portal takes
(`createBooking`, `createReferral`, `partnerAccept/Schedule/UploadResults`,
`doctorReview`, `financeMarkBilled`) mutates this shared state, which is why the same
referral is visible — with the same live status — from every portal that has a reason to
see it.

**Pricing formula** (`utils/pricing.js`), used identically by the patient booking flow
and the admin calculator:

```
subtotal        = Base Cost × Complexity Index
Demand Premium  = subtotal × premium%
Target Margin   = subtotal × margin%
Discount        = subtotal × discount%
Final Price     = subtotal + Demand Premium + Target Margin − Discount
```

Worked examples baked into the seed data: Open Heart Surgery → 435,000 EGP;
Outpatient Clinic Visit → 405 EGP; CT Scan → 1,950 EGP.

## Bilingual / RTL

Every string in the UI is pulled from `src/i18n/translations.js` — nothing is
hardcoded. The top-bar language toggle flips `document.dir`/`lang`, swaps the font
(Inter for English, Cairo for Arabic), and mirrors the entire layout (sidebar, icons,
chevrons) via Tailwind's `rtl:`/logical-property utilities. Currency is formatted with
`Intl.NumberFormat`, so Arabic mode renders Arabic-Indic digits automatically.
