# Aarogya – Pharmacist view

What the pharmacist sees and does when a medicine order comes in. Aarogya is a voice-first medicine ordering concept for older customers, designed so its features could be built into Tata 1mg. This repository holds only the pharmacist side, as a self-contained demo.

**All data is made up.** Fictional clinics and doctors, registration numbers like `DEMO-12345`, demo patients, and every prescription slip is marked "SAMPLE – NOT A REAL PRESCRIPTION". No real patient data, no API keys, no external services.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (deploys to Vercel or any static host as a Vite project)
```

## What it shows

- **Order queue** with two tabs: **New prescriptions – full check** (first orders) and **Reorders – quick check**. Each card shows the patient, age, language (Telugu / Hindi / English), waiting time and a status: *Ready to confirm*, *Needs review* or *On hold – waiting for customer*.
- **Full check** (first orders): the prescription on the left, with the AI's English translation beside a non-English one. On the right, what the AI read, as editable fields (doctor, qualification, registration number, clinic address, date, patient, and per medicine: name, strength, dose, frequency, duration). Each field shows the AI's confidence; low-confidence fields are highlighted and must be ticked or corrected before approval. The customer's order is compared with the prescription and anything not on it is flagged.
  - **Approve and save prescription** saves a record with a *valid until* date (prescription date + longest duration). Reorders are checked against it.
  - **Put on hold** takes ONE reason from a fixed list: photo not clear, dose not readable, registration number missing, date missing, prescription expired, medicine not on prescription.
- **Quick check** (reorders): her words (original + English), the medicine matched from her past orders, the saved prescription (who verified it, when, valid until) and five AI pre-checks:
  1. Same medicine and strength as the saved prescription
  2. Still within the duration the doctor wrote ("Day 62 of 90")
  3. Not too early (last order nearly used up)
  4. Not a controlled or habit-forming medicine
  5. Customer confirmed after seeing and hearing the order

  All green: one big **Confirm reorder** button. Anything red: no confirm button, only **Needs review** with the reason list, or **Send to full check** (always for new or controlled medicines).
- **What the customer sees** after every decision: a fixed message in the customer's language with one big next-step button ("Take photo again", "Talk to a 1mg doctor"…) and a ▶ Play button that reads it aloud with the browser's voice. The pharmacist never types a message to the customer.
- **Activity log** on every order: pharmacist, time, action and reason.
- **Reset demo** puts the queue back to the seeded state. Demo state lives in this browser's localStorage.

## Safety rules built in

- The AI never approves anything. Only the pharmacist's buttons change an order.
- Controlled or habit-forming medicines always go to a full check.
- "Demo data – not real prescriptions" is shown on every screen.

## Seeded scenarios

| | Scenario | Expected |
|---|---|---|
| A1 | Clear printed prescription, all high confidence | Approve |
| A2 | Blurry photo, dose not readable | Hold: Dose not readable ("Take photo again") |
| A3 | No registration number | Hold: Registration number missing ("Talk to a 1mg doctor") |
| A4 | Ordered a medicine that is not on the prescription | Flagged; hold: Medicine not on prescription |
| A5 | Handwritten Telugu prescription | English translation beside it; approve after checking the 2 unsure fields |
| B1 | Lakshmi garu, Telma 40, day 62 of 90 | All green, one-tap confirm |
| B2 | Prescription duration over | Red; "Please see your doctor" in Telugu, with the 1mg doctor option |
| B3 | Asked for 80 mg, prescription says 40 mg | Red, needs review |
| B4 | Medicine not in her past orders | Send to full check |
| B5 | Last order 10 days ago, 30-day supply | Red, early refill |

## Code map

```
index.html                 page shell (fonts: Lexend, Noto Sans Telugu/Devanagari; Gurajada + Caveat for handwritten slips)
src/
  main.jsx                 entry
  PharmacistView.jsx       header, demo label, screens (#/queue/first, #/queue/reorders, #/order/<id>)
  Queue.jsx                the two tabs and order cards
  FullCheck.jsx            first-order screen (fields + confidence, order vs prescription, approve / hold)
  ReorderCheck.jsx         reorder screen (request, pre-checks, saved record, confirm / hold / full check)
  OrderScreen.jsx          shared order header, customer panel, activity log
  RxSlip.jsx               demo prescription slips drawn in HTML (printed, blurry, handwritten Telugu)
  CustomerSees.jsx         "What the customer sees" panel with read-aloud
  ActivityLog.jsx          audit trail
  scenarios.js             seeded data: orders A1–A5, B1–B5 and saved prescription records
  logic.js                 pre-checks, status chips, hold reasons, suggestions, dates
  actions.js               the pharmacist's actions (the only way an order changes) + activity log
  store.js                 demo store in localStorage
  customerMessages.js      customer messages in English, Telugu and Hindi (please have a native speaker review)
  lib/                     brand + logo, safe localStorage, browser read-aloud
  styles/tokens.css        colours and fonts
  view.css                 layout
```

In the full Aarogya prototype this view also receives live orders from the customer app and has a side-by-side "split view" demo. Those need the customer app, so they are not part of this repository.
