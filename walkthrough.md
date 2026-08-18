# First-Time Walkthrough — MediPrice Pro

Never seen this before? Start here. This walks you through the whole product, click by
click, assuming you're opening it for the very first time. You'll follow one patient's
visit from booking to billing, playing a different role at each stage — that's the
easiest way to see how the pieces fit together.

## Open this first

```
http://localhost:5183/
```

That's the whole app running on your own machine — nothing to install, nothing to log
into. It's a prototype with fake data, so **nothing you click can break anything or send
anything anywhere real**. If you ever get lost or something looks wrong, just reload the
page — it resets to a clean starting point.

**Jump to a part:** [1. Patient](#part-1-of-6--patient) · [2. Doctor](#part-2-of-6--doctor--clinician) · [3. Partner](#part-3-of-6--partner-center) · [4. Doctor](#part-4-of-6--doctor--clinician) · [5. Admin](#part-5-of-6--pricing--finance-admin) · [6. Executive](#part-6-of-6--hospital-executive)

---

## Before you click anything — what am I looking at?

One idea unlocks this whole demo: **this one piece of software has five different
"views," one for each kind of person who'd use a real hospital system** — a patient, a
doctor, a pricing administrator, a partner lab, and a hospital executive. You're going to
try all five yourself, one at a time, switching between them like trying on different
hats. When you first open the app, it asks which hat you want to wear — that's the
screen with five cards on it.

Once you pick one and go in, every screen after that shares the same basic layout.
Here's what each piece is, so nothing feels unfamiliar:

- **Left side** — The menu. It lists only the pages that make sense for whoever you're
  currently pretending to be; a doctor's menu looks different from a patient's.
- **Top-right, name badge** — Shows who you're "logged in" as right now: a colored circle
  with initials, plus a name and job title next to it.
- **`Switch Portal`** — The button that takes you back to the five-card picker so you can
  try on a different hat. You'll use this constantly in this walkthrough.
- **Bell icon** — Notifications relevant to whichever role you're in — click it any time
  to peek.
- **`English` / `العربية`** — Flips the entire app into Arabic, right-to-left included.
  Worth trying once, anywhere, just to see it happen.

---

*Let's follow a patient through the system.*

## Part 1 of 6 — Patient

**Book yourself a scan.** You're about to play a patient named **Sara Mahmoud** booking
a hospital service — the kind of thing you'd do from your phone before a visit.

1. On the five-card picker, click the card titled `Patient`, then the `Enter portal`
   link underneath it.
2. You'll land on a page called `Book a Service` — four cards, each a hospital service
   with a price already showing.
   > That price isn't fixed — it's calculated fresh, in real time, based on demand and
   > complexity. You'll see the same calculator again later from the hospital's side.
3. Click `Select` on the `CT Scan` card.
4. You'll see a price breakdown and a big `Confirm Booking` button at the bottom. Click
   it.
5. On the confirmation screen, click `View my bookings`.

> ✓ **Checkpoint** — You should now see a table with one row in it: your CT Scan booking,
> with a booking ID, today's date, and the price you just saw. Keep this in mind; you'll
> spot it again in ten seconds.

---

## Part 2 of 6 — Doctor / Clinician

**Switch hats — now you're the doctor.** Click `Switch Portal` at the top of the screen,
then choose `Doctor / Clinician` → `Enter portal`. You're now **Dr. Ahmed Zaki**.

1. You land on `Today's Queue` — scroll down slightly to `Active Bookings`. Find
   **Sara Mahmoud** in the list.
   > That's the exact booking you just made as the patient, showing up on a completely
   > different screen, seconds later.
2. In the left menu, click `New Referral`.
   > **New term — Referral:** what a doctor creates when a patient needs something the
   > hospital doesn't do in-house — like a specific type of MRI — so the case gets sent
   > to an outside partner facility instead.
3. Leave the three dropdowns as they are (`Sara Mahmoud`, an MRI service, and a partner
   facility) and click `Send Referral`.

> ✓ **Checkpoint** — A confirmation screen shows a case ID starting with `REF-`. Note
> roughly what it says — you'll see this same case ID again in the very next part.

---

## Part 3 of 6 — Partner Center

**Switch hats again — now you're the outside lab.** `Switch Portal` → `Partner Center` →
`Enter portal`. You're now the operations desk at the diagnostic center the referral was
just sent to.

1. You'll land on `Referral Queue`, on a tab called `Sent` — the case you created a
   minute ago is sitting right there.
2. Click `Accept referral` on that case.
3. The button changes to `Confirm schedule` — click it.
4. It changes again to `Upload results` — click it, type a short made-up finding into the
   box (anything like *"Scan complete, no abnormalities found"* works), then click
   `Upload results` again to submit it.

> ✓ **Checkpoint** — The case moves out of view into a tab called `Approved` — its job at
> this facility is done. Three clicks just simulated: accepting a case, scheduling it,
> and sending results back.

---

## Part 4 of 6 — Doctor / Clinician

**Back to the doctor — the results are already in.**

1. `Switch Portal` → `Doctor / Clinician`.
2. On `Today's Queue`, you'll see a highlighted banner: `Referrals awaiting your review`.
   Click `Review now`.
3. Find your case in the list and click on its row to open it.
4. Scroll down — you'll see a vertical list of steps with green checkmarks next to the
   ones already done.
   > **New term — Tracker:** this vertical checklist is called a tracker — it's the same
   > view of a case's progress that every role sees, just with different buttons
   > available depending on whose turn it is to act.

   Read the short note the lab typed in, then click `Mark reviewed`.

> ✓ **Checkpoint** — One more step on the tracker turns green. Only one is left: billing
> — and that's not the doctor's job.

---

## Part 5 of 6 — Pricing & Finance Admin

**Close the loop, then peek at the pricing brain.**

1. `Switch Portal` → `Pricing & Finance Admin`. You're now Hala Fathy, who runs pricing
   and billing.
2. In the left menu, click `Billing Queue`. Your case is sitting under `Ready to Bill`
   with a total price already worked out. Click `Mark billed`.
   > That's the full circle: booked → referred → fulfilled → reviewed → billed, across
   > five different logins, in a few minutes.
3. Now click `Dynamic Pricing Engine` in the menu — this is the most "product-y" screen
   in the whole demo, worth a slower look.
   > **New term — Guardrail:** a rule that stops a price from going somewhere it
   > shouldn't — like a discount that's too big to approve automatically. Guardrails
   > don't block the action; they flag it so a manager has to sign off.
4. Pick `Appendectomy` from the row of service buttons, then click the
   `Insurance (Contract Rate)` tab. You'll see a callout explaining that this service's
   insurance rate is well below what a self-paying patient is charged — found
   automatically, not by a person digging through spreadsheets.
5. Click back to `Self-Pay (Dynamic)`, drag the `Discount` slider up past 15%, and click
   `Apply Quote`. Watch the warning appear — that's a guardrail catching a discount
   before it goes out.

---

*And the numbers land where they should.*

## Part 6 of 6 — Hospital Executive

**Last hat — see what it all added up to.**

1. `Switch Portal` → `Hospital Executive`. You're now the hospital director, who never
   touches a booking form or a referral — just the results of everyone else's work.
2. At the top, find the box labeled `Live Session Activity`.

> ✓ **Checkpoint** — **Referrals Billed** and **Revenue Booked This Session** both
> reflect the exact case you just carried through the building — nobody typed those
> numbers in; they're just what happened, tallied up automatically.

Scroll down a little further and you'll find a bigger report — projected revenue and
return-on-investment figures for the hospital overall. That part's illustrative business
context, not something your one click changed; the live box above it is the part that's
really responding to you.

---

## You've seen the whole loop. A few more corners worth poking at

- **Partnership Network** *(Admin or Executive)* — a visual map of the hospital and its
  outside partner labs, plus every referral ever sent, in one table.
- **RWE Research Center** *(Admin or Executive)* — a research-data view: aggregate
  patient record counts and a few sample studies, with charts.
- **Pricing Rules & Guardrails** *(Admin)* — the actual rulebook behind Part 5's
  guardrail: min/max price ranges per service and a live log of every flagged event.
- **Try it all in Arabic** — click `العربية` in the top bar on any screen; the whole
  layout mirrors itself, not just the words.

**Made a mistake or got lost?** Reload the page — everything resets to a clean starting
state, no harm done.

**Screen looks blank for a second after a click?** That's just a quick transition
animation — give it a moment.

---

*MediPrice Pro — a walkthrough for a first visit, not a manual you need to keep.*
