# DEXTRO — Use Case Specification v1.0 (Deduplicated)

> **Version:** 1.0 (Deduplicated Edition) · **Date:** 1 October 2026 · **Primary Market:** Ghana (GHS, Mobile Money, Ghana Card)
> **Redundancy Reduction:** 39,584 raw words → 33,989 structured words (**−5,595 words / −14.1%**). Regulatory boilerplate consolidated from 90 repeated citations into 9 canonical packs (incl. 3 intra-cell duplicates removed). 12 cross-cutting rules hoisted to a single Registry.

## Platform Thesis

Laundex proved that a trust-and-escrow marketplace can make strangers comfortable trading something personal (clothes) for money. Dextro takes that same discipline and applies it to the services a household actually needs: a tutor for a child, a counsellor for a hard season, an electrician before nightfall, a stylist for Saturday, a paramedic for a parent, a fitter for a stalled car, a repairer for a cracked screen. Different services carry different risks, so Dextro generalises Laundex's engine rather than copying it: one verification framework with tiers that scale with risk, one escrow ledger with release rules that fit each kind of work, one safety net, and one experience that people enjoy coming back to.
Dextro is also a two-sided opportunity engine. Alongside the marketplace, it publishes Job Offers for every category so skilled people (teachers of all subjects, psychology graduates, gardeners, hair dressers and barbers, laundry and cleaning workers, carpenters, masons, electricians, welders, plumbers, tilers, painters, fashion designers and dressmakers, beauticians, paramedics, phone and laptop repairers and IT professionals, and qualified auto-mechanics) can be recruited, assessed, onboarded and grown on the platform. Supply is built deliberately, not hoped for.

### Retained from Laundex
- The three-guarantee gate (V1): a verified Ghana Card, a location-identity proof and a mandatory, never-waived Guarantor, applied to every Provider and Rider.
- Hard geographic filtering for in-person services: a Provider who cannot reach an address is never shown for it.
- Escrow before notification: a Seeker's payment is committed before a Provider is told a booking exists, and moves only on verified events.
- Band-enforced, self-set pricing with commission (initially 15%) drawn from each earner's own share, never added on top of the Seeker's price.
- Leg-based Rider dispatch and payout for custody orders, now extended to devices, garments and beauty products.
- Platform-funded loss protection: the Seeker is refunded first; fault is determined afterwards.
- Trust ranking, referral and loyalty engines.

### New in Dextro
- Five engagement archetypes (Session, Programme, Appointment, Custody Order, Quoted Job) that let one platform serve very different work with the right payment and release logic for each.
- Tiered verification (V1, V2, V3): identity, credentials, and safeguarding/clearance, applied by category risk, so a counsellor and a house painter are each vetted for what they actually do.
- Virtual and real delivery for education and counselling, with a resilient virtual room built for patchy data and power cuts.
- Safeguarding by design: guardian and dependant profiles, child-safety rules for every minor-facing service, SOS, lone-worker protection and a staffed Safety Desk.
- Care pathways for counselling and medical services: risk screening, crisis escalation, scope-of-practice enforcement and sensitive-data handling.
- Quote-to-milestone engine with variations and retention for trades, landscape and repairs.
- Job Offers and Talent Pipeline with assessments, probation, mentoring and career growth.
- Experience layer: multilingual and feature-phone access, accessibility, packages and subscriptions, family and sponsor accounts, progress reports, and many small moments of delight.

### Design Principles
- Safety before money; refund before blame. Where safety or loss is in doubt, protect the person first and determine fault later.
- Evidence over argument. GPS, codes, timers, photos, custody logs and signed handoffs settle most disagreements without anyone having to prove a negative.
- Least data, least access. Sensitive information (health, therapy, children's records, device contents) is visible only to those who need it.
- Never leave anyone in silence. Applicants, Seekers and Providers always see a status, a next step and a human route.
- Fair to the honest. Policies are graduated and appealable; enforcement targets harm and fraud, not mistakes.
- Works on a basic phone and a poor connection.

---

## Canonical Core Rules Registry (`R-01`–`R-12`)

Cross-cutting invariants are defined once here and referenced by ID inside each use case.

### R-01 — Three-Guarantee Gate (V1) (Trust & Identity)
Every Provider and Rider must clear three independent, never-waived checks before activation: verified Ghana Card + live selfie (or passport + work/residence permit for non-citizens), fixed location-identity proof, and a reachable confirmed Guarantor. *Guarantor records are permanent, immutable (replacements create new records), and released to law enforcement only for confirmed offences through formal channels. Strong V2 credentials never substitute for V1.*
- **Owner:** UC-001 · **Applies to:** UC-001, UC-002, UC-004, UC-005, UC-019, UC-037

### R-02 — Tiered Risk Verification (V1–V3) (Trust & Identity)
Verification scales proportionally with category risk: V1 (identity, location, Guarantor) for all Providers/Riders; V2 (source-verified credentials, licences, bench tests) for skilled categories; V3 (clearance & safeguarding briefing) for minors, homes, clinical, or counselling. *Tiers compound and never substitute for one another. Expiry triggers 60/30/7-day reminders and automatic suspension of the affected category on lapse.*
- **Owner:** UC-001 · **Applies to:** UC-001, UC-004, UC-005, UC-006, UC-023, UC-024, UC-025, UC-026, UC-027, UC-028, UC-029, UC-030, UC-031, UC-032, UC-033, UC-034, UC-035, UC-036

### R-03 — Escrow Before Notification & Idempotency (Payments & Escrow)
A Seeker's payment is captured into an append-only, idempotency-keyed escrow ledger before the Provider is notified. Funds release strictly per component on verified events, never retroactively altered by later price/rate edits. *Delayed payment callbacks hold in 'Confirming payment' until gateway reconciliation resolves them. Double-charges auto-refund or credit. Disputed components freeze while undisputed components release.*
- **Owner:** UC-009 · **Applies to:** UC-009, UC-010, UC-012, UC-016, UC-017, UC-018, UC-021, UC-030, UC-035, UC-036

### R-04 — Band-Enforced Pricing & 15% Earner Commission (Payments & Escrow)
Providers and Riders set their own prices server-side within configurable category bands (Appendix E). Dextro's commission (initial default: 15%) is deducted from each earner's own share at release — never added on top of the Seeker's price. *Commission never applies to pass-through materials (with receipts) or tips (100% to earner). Tightened bands never alter already-funded engagements.*
- **Owner:** UC-006 · **Applies to:** UC-001, UC-002, UC-004, UC-006, UC-009, UC-010, UC-016, UC-018, UC-029, UC-030, UC-031, UC-032, UC-035, UC-036, UC-037

### R-05 — Hard Filtering & Zero Paid Placement (Discovery & Trust)
Discovery applies hard eligibility filters first (road distance for in-person, time zone/language for virtual, required V1–V3 tiers, active status). Suspended or ineligible Providers never appear. Paid/sponsored ranking is prohibited. *Rankings are explainable ('Teaches WASSCE maths, speaks Twi, available Tue 5pm') and continuously reflect genuine reviews, punctuality, completion, disputes, and verification depth.*
- **Owner:** UC-007 · **Applies to:** UC-006, UC-007, UC-008, UC-039

### R-06 — Minor Safeguarding & Guardian Consent (Safety & Safeguarding)
No minor (<18) may hold an independent account or book alone. Every minor-facing service requires verified guardian consent (versioned & timestamped), V3-cleared Providers, and an approved adult present or silent observer rules. *Statutory child-protection concerns escalate immediately to the Safeguarding Lead and authorities. Reviews and photos never publish a child's identifying details.*
- **Owner:** UC-003 · **Applies to:** UC-003, UC-008, UC-009, UC-013, UC-014, UC-015, UC-023, UC-024, UC-025, UC-027, UC-029, UC-032, UC-033, UC-034, UC-040

### R-07 — Safety Before Money & Lone-Worker Protection (Safety & Safeguarding)
SOS, silent alarms, share-my-trip, and a staffed Safety Desk operate across every engagement. Either party may leave an unsafe situation immediately without financial penalty; investigation determines fault afterwards. *Providers have Lone Worker check-ins. Unverified 'helpers' are prohibited on site. Acute medical or mental-health crises bypass booking and route straight to emergency services.*
- **Owner:** UC-015 · **Applies to:** UC-013, UC-014, UC-015, UC-027, UC-031, UC-034, UC-036

### R-08 — Refund-First Assurance (Dextro Assurance) (Protection & Disputes)
For lost, stolen, or damaged items in custody or accidental in-home property damage, the Seeker is refunded first from the segregated Assurance reserve; fault investigation and recovery happen separately afterwards. *Excludes clinical outcomes (covered by licensed Providers' professional indemnity) and pre-existing device data loss unless negligence is proven.*
- **Owner:** UC-019 · **Applies to:** UC-016, UC-017, UC-019, UC-029, UC-030, UC-032, UC-033, UC-035, UC-036

### R-09 — Leg-Based Custody & Independent Rider Payout (Dispatch & Logistics)
Custody orders split into separate pickup and return legs, each priced from platform-computed road distance × Rider's per-km band rate (GHS 10–30/km). Each leg pays immediately on verified handoff code/tally, independent of later quality disputes. *Devices travel strictly sealed with tamper-evident bags and serial/IMEI capture; Riders never open or power them on.*
- **Owner:** UC-016 · **Applies to:** UC-002, UC-016, UC-018, UC-030, UC-032, UC-033, UC-035

### R-10 — Evidence Over Argument & No-Fault Force Majeure (Delivery & Operations)
GPS check-ins, 4-digit start codes, timers, photos, custody logs, and offline-queued sync settle disagreements objectively. Weather, floods, power cuts, strikes, or connectivity drops trigger no-fault reschedules or paused timers — never unfair penalties. *Extras and scope changes require approved in-app Variations before work begins, except documented safety-critical emergency stops.*
- **Owner:** UC-013 · **Applies to:** UC-010, UC-011, UC-012, UC-013, UC-014, UC-017, UC-028, UC-030, UC-031, UC-032, UC-035, UC-036

### R-11 — Anti-Leakage & Graduated, Appealable Enforcement (Governance & Integrity)
Demanding off-platform cash, fake accounts, review manipulation, or credential forgery trigger graduated human-reviewed enforcement (nudge → warning → restriction → suspension → ban) with an independent appeal panel. *Voluntary cash tips are allowed; main payments stay in-app. No serious sanction is applied on an automated model score alone. Reporters are protected from retaliation.*
- **Owner:** UC-038 · **Applies to:** UC-006, UC-008, UC-010, UC-014, UC-016, UC-031, UC-035, UC-038

### R-12 — Least Data, Discreet Billing & Granular Privacy (Privacy & Data Rights)
Sensitive records (IDs, biometrics, children's notes, counselling/clinical records) are field-level encrypted with need-to-know access and immutable audit logs. Lock-screen reminders and bank/MoMo descriptors stay neutral ('Dextro Services'). *Sensitive data is never sold or used for marketing. Reviews in counselling/medical contexts use restricted forms blocking clinical disclosures. Data access, correction, export, and soft closure are self-service.*
- **Owner:** UC-040 · **Applies to:** UC-001, UC-003, UC-008, UC-009, UC-011, UC-014, UC-027, UC-032, UC-034, UC-035, UC-040

---

## Canonical Compliance Packs (`COMP-*`)

### COMP-DATA — Data Protection, Electronic Transactions & Cybersecurity
- Ghana Data Protection Act, 2012 (Act 843) & Data Protection Commission guidance
- Electronic Transactions Act, 2008 (Act 772)
- Cybersecurity Act, 2020 (Act 1038) (where applicable to virtual/device data)
- National Identification Authority (NIA) Ghana Card integration terms

### COMP-PAY — Payments, Escrow & Tax Compliance
- Bank of Ghana Payment Systems and Services Act, 2019 (Act 987)
- Escrow / trust-account & stored-value handling rules
- Income Tax Act & platform payment reporting requirements
- Consumer-protection principles on transparent pricing & promotions

### COMP-SAFE — Child Protection & Criminal Safety
- Children's Act, 1998 (Act 560)
- Domestic Violence Act, 2007 (Act 732)
- Criminal Offences Act, 1960 (Act 29)

### COMP-LABOUR — Labour, Anti-Discrimination & Accessibility
- Labour Act, 2003 (Act 651) — engagement & anti-discrimination terms
- Persons with Disability Act, 2006 (Act 715) — equal opportunity & accessibility

### COMP-EDU — Education & Examination Standards
- Ghana Education Service (GES) & NaCCA curriculum frameworks
- WAEC examination regulations

### COMP-HEALTH — Health, Mental Health & Clinical Governance
- Health Professions Regulatory Bodies Act, 2013 (Act 857) (MDC, NMC & relevant bodies)
- Mental Health Act, 2012 (Act 846) & professional counselling ethical codes
- Public Health Act, 2012 (Act 851) & GHS / HeFRA guidance

### COMP-COSM — Cosmetics, Sanitation & Product Safety
- FDA cosmetic product regulations (Public Health Act, 2012, Act 851)
- Local assembly health-and-sanitation by-laws
- Ghana Standards Authority (GSA) standards

### COMP-TRADE — Trades, Electrical, Environmental & Building Safety
- Energy Commission wiring-licence regulations
- Environmental Protection Agency (EPA) pesticide & waste regulations
- Building, plumbing & welding safety standards; Ghana Standards Authority
- Customs & e-waste regulations (for device repairs)

### COMP-ROAD — Road Traffic, Vehicles & Insurance
- Road Traffic Act & DVLA licensing / vehicle regulations
- Insurance Act, 2021 (Act 1061) (for Dextro Assurance reserve / partner cover)

---

## Use Cases (`UC-001`–`UC-040`)

## Part I — Identity, Onboarding & Job Offers

### UC-001 — Provider Self-Registration & Tiered Identity Verification
**Module:** `identity-service` · **Primary Actor:** Prospective Provider · **Applies To:** Every Provider category in Parts A, B and C (tutors, counsellors, artisans, salon, beauty, medical, repairers, etc.)
**Core Rules:** R-01, R-02, R-04, R-12 · **Compliance:** COMP-DATA, COMP-LABOUR · **Related:** UC-002, UC-005, UC-006, UC-008, UC-015, UC-019, UC-037, UC-040

**Purpose:** Dextro puts strangers into classrooms with children, into homes with electrical tools, into private conversations about mental health and into the care of a body. No Provider reaches a Seeker until they clear a tiered gate. Tier V1 is the Laundex three-guarantee gate, kept identical and never waived: a verified Ghana Card (who they are), a location-identity proof (where they can be found) and — always, even when the location proof is in their own name — a confirmed Guarantor (who Dextro can hold accountable). Tier V2 adds category credentials (degree, trade certificate, licence, portfolio). Tier V3 adds safeguarding and clearance checks for categories that touch minors, private homes, clinical care or vulnerable people. The category decides which tiers apply; no Provider skips a tier their category requires.

**Trigger:** A prospective Provider opens "Become a Dextro Provider" and selects one or more categories, or arrives via an accepted job offer (UC-005).

**Pre-Conditions:**
- The identity-service, Ghana Card Verification Partner integration and credential-verification workflow are operational.
- The applicant holds a valid Ghana Card, or a passport plus valid residence/work permit if a non-citizen (see Alternative Flow D), and has a smartphone or browser.
- The applicant has chosen at least one Dextro category and delivery mode (virtual, in-person, or both).

**Success Guarantees:**
- Ghana Card number and live selfie are checked and returned as Match, No Match or Needs Manual Review within 5 minutes.
- A location-identity document is accepted as evidence of a genuine fixed operating address, whether or not it is in the applicant's own name.
- A Guarantor is collected and verified on every application (name, phone, Ghana Card number, relationship, address), confirmed by SMS/app link and call, and is never waived.
- Category credentials (V2) are verified at source wherever possible (issuer registry, council register, or direct issuer confirmation) and each credential record carries issuer, number, expiry and verification method.
- Safeguarding checks (V3) are completed where the category requires them, with a recorded outcome and reviewer.
- Each Provider sees a live checklist showing which tiers are Verified, Pending or Rejected, and what is needed next, so the application never feels like a black box.
- A fully verified account becomes eligible to build a listing (UC-006) within 24 hours of all required tiers clearing.

**Minimal Guarantees:**
- No Provider is activated or visible to Seekers until every tier required for their category independently clears; a strong V2 credential never substitutes for V1, and an impeccable utility bill never substitutes for a Guarantor.
- A Guarantor's own identity and reachability are lightly checked before their vouch counts.
- No application silently expires into approval; it stays Pending or Rejected until a human or partner resolves it.
- Credentials are never accepted on a bare upload alone where a source check exists; unverifiable credentials route to manual review.
- Sensitive documents (ID, certificates, clearance results) are stored encrypted and visible only to roles that need them.

**Main Success Scenario:**
1. Applicant opens registration, selects category(ies) and delivery mode(s); the system displays the exact tiers, documents and fees (if any) required, before any data is entered.
Step. Action
2. Applicant enters full name, phone, business/trading name (optional), service area or operating venue, and languages spoken.
3. Applicant uploads Ghana Card front/back and a live selfie for liveness and face match; the Identity Service submits to the Verification Partner.
4. Applicant uploads a location-identity document (utility bill or equivalent).
5. Applicant names a Guarantor; the Guarantor receives an SMS/app link and a confirmation call and must actively confirm relationship and reachability.
6. Applicant uploads category credentials (e.g., degree transcript, trade certificate, council licence, portfolio, workshop registration); the system queries the issuer or registry or opens an issuer-confirmation request.
7. Where the category requires V3, the applicant consents to and completes a clearance check and, for inperson work with minors or vulnerable adults, a short safeguarding briefing and code-of-conduct acceptance.
8. Applicant accepts the Provider Agreement: pricing bands, 15% commission model, cancellation and conduct rules, escrow release rules, and the confidentiality obligations of their category.
9. When every required tier is Verified the Identity Service marks the account Verified, notifies the Provider, and hands over to Listing creation (UC-006).
10. The Provider receives a welcome checklist (complete profile, set availability, set rate, take the category onboarding module) and a named support contact.

**Alternative & Exception Flows:**
- **A: Ghana Card Check Returns Needs Manual Review:** The application queues for Compliance with an honest "Under Review — up to 48 hours" status; Compliance may request a clearer photo or video liveness.
- **B: Guarantor Does Not Respond or None Is Available:** After 72 hours the application stays blocked, not auto-approved; the Provider is prompted to name another Guarantor and offered guidance on acceptable relationships (employer, landlord, community or religious leader, family member). The requirement is never dropped.
- **C: Credential Cannot Be Verified at Source:** The case routes to manual review; Compliance contacts the issuer directly or asks for a certified copy. Unverifiable credentials never activate the category; the Provider may activate a different category they are verified for.
- **D: Non-Citizen or Foreign-Qualified Applicant (e.g., native-speaker ESL tutor, specialist):** Passport plus residence/work permit replaces the Ghana Card at V1; foreign credentials require recognised-equivalence confirmation or verification through the issuing institution; the Guarantor must be a Ghana-resident, reachable person (or the sponsoring employer/institution).
- **E: Applicant Applies for Multiple Categories:** Tiers are evaluated per category; shared V1 evidence is reused once, and each category activates independently as its own V2/V3 clears.
- **F: Clearance Check Returns an Adverse or Unclear Result:** The case goes to the Safeguarding Lead, never auto-rejected on a bare flag; the applicant is told they may respond and appeal, and categories not requiring V3 are unaffected unless the finding is disqualifying platform-wide.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Same Ghana Card submitted by two accounts | The second submission is blocked and flagged as possible duplicate or stolen identity; the original holder is notified. |
| Selfie and card photo do not match closely enough | Manual review shows both images side by side to a reviewer; never silently approved or rejected. |
| Credential document appears altered or issuer denies issuing it | Application is frozen, the credential is rejected, the incident is logged and Compliance decides whether to ban; the Guarantor is notified if fraud is confirmed. |
| Provider's credential expires or licence lapses while active | Reminders are sent 60/30/7 days before expiry; on lapse the affected category is suspended for new bookings (existing bookings are reassigned or completed by policy), never silently left live. |
| Provider holds a credential in a regulated profession but their licence is suspended by the regulator | On discovery, the category is suspended immediately, open bookings are triaged to replacement Providers (UC-012), and Compliance reviews. |
| Guarantor later asks to withdraw | The Provider is given 14 days to name a replacement; failing that, newbooking eligibility is suspended. The old record is retained, never edited. |
| Applicant is a minor, or under the minimum age for the category | Registration is declined; the applicant is directed to eligible alternatives such as learner/assistant programmes where offered. |
| Provider serves Seekers in more than one city | Location proof covers the home base; additional service areas are added through UC-006 and do not require new V1 evidence, but in-person categories require the Provider to be reachable in each stated area. |

**Experience Enhancers:**
- A visible progress tracker with estimated completion times and a "what happens next" explanation at each stage.
- WhatsApp/SMS status nudges in the Provider's preferred language when a check clears or needs action.
- A verified-badge system showing which tiers a Provider holds, which Seekers see as plain-language trust signals.
- A short, friendly category onboarding module (service standards, how to impress first-time Seekers) with a completion certificate.

**Post-Conditions:**
- A Provider identity record exists with independent Verified/Pending/Rejected status for each tier and each category.
- A confirmed Guarantor record is permanently retained.
- Credential records with verification method, expiry and reminders are on file.
- A verified Provider can proceed to listing creation (UC-006).

---

### UC-002 — Rider Self-Registration, Identity Verification & Rate Configuration
**Module:** `identity-service` · **Primary Actor:** Prospective Rider · **Applies To:** Categories using pickup-and-return legs: laundry, dressmaking, device repairs, beauty products, and vehicle/part runs where enabled
**Core Rules:** R-01, R-04, R-09 · **Compliance:** COMP-DATA, COMP-LABOUR, COMP-ROAD · **Related:** UC-001, UC-016, UC-018, UC-019, UC-038

**Purpose:** A Rider handles custody of a Seeker's clothes, garments, phone, laptop, or beauty goods and enters two homes or businesses. Riders clear the same V1 three-guarantee gate as Providers — Ghana Card, locationidentity proof and a mandatory Guarantor — plus a reachability check, vehicle details and a per-kilometre rate configured within the platform band. Because devices carry personal data and high value, Riders handling devices accept an additional custody-and-tamper-seal protocol.

**Trigger:** A prospective Rider opens "Become a Dextro Rider".

**Pre-Conditions:**
- Identity Service and Verification Partner are operational.
- The applicant holds a valid Ghana Card and a phone able to receive SMS/app notifications.
- If a motorised vehicle is used, a valid driver's licence and vehicle registration are available.

**Success Guarantees:**
- V1 gate completes exactly as in UC-001, with the Guarantor never waived.
- Phone reachability is confirmed by one-time code before activation.
- Vehicle type (bicycle, motorbike, tricycle, car, on-foot), registration and, where applicable, licence validity are captured and verified.
- The submitted per-kilometre rate is validated against the currently disclosed band at submission; outof-band values are rejected immediately with the valid range shown.
- A Rider is told which item classes they may carry (clothes, garments, small devices, laptops, beauty goods) and completes the device-custody module before they are eligible for device legs.
- A verified Rider with a valid rate is eligible for dispatch within 24 hours of all checks clearing.

**Minimal Guarantees:**
- No Rider is dispatchable until every V1 guarantee and reachability independently clear.
- A Rider's contact number can never change silently; a change re-triggers the reachability check.
- A rate is re-validated against the current band whenever it changes and is never grandfathered outside a tightened band.
- A Rider with an expired licence or insurance (where required) is removed from dispatch for the affected vehicle type automatically.

**Main Success Scenario:**
1. Rider opens registration and chooses vehicle type and the categories they are willing to serve.
2. Rider enters name, phone and base area; a one-time code verifies the phone.
3. Rider uploads Ghana Card front/back and a selfie for liveness and face match.
4. Rider uploads a location-identity document.
5. Rider names a Guarantor who is contacted and must confirm.
6. Rider uploads licence and vehicle registration where applicable; the system checks validity and expiry.
7. Rider sets a per-kilometre rate inside the band; the system validates it and shows the valid range if rejected.
8. Rider completes the custody-and-handling module (photo proof, tamper seals, no-open-bag rule for devices) and accepts the Rider Agreement and commission model.
9. Identity Service marks the Rider Verified and enables dispatch eligibility.

**Alternative & Exception Flows:**
- **A: Rate Outside Band:** The submission is rejected instantly with the valid range; the Rider cannot go live until a compliant rate is saved.
- **B: Needs Manual Review or Guarantor Unresponsive:** Handled exactly as UC-001 Alternative Flows A and B.
- **C: Rider Changes Vehicle Type:** A re-check of licence/registration is triggered for the new type; dispatch eligibility updates after it clears.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Rider has no motorised vehicle and wants to serve bicycle/on-foot short legs only | Allowed; the dispatch engine only offers legs within a defined shortdistance cap for that mode. |
| Rider's licence expires mid-month | Reminders at 30/7 days; on expiry, motorised dispatch is paused automatically. |
| Rider is a Provider too | Allowed with separate identity checks for each role but shared V1 evidence; a Rider may never be assigned a leg for their own Provider order (conflict of interest block). |
| Rider reports a vehicle accident or breakdown during onboarding verification | No effect on onboarding; rider may suspend availability and resume when ready. |
| Rider submits a rate that changes the economics of already-quoted legs | New rate applies only to new bookings; funded legs keep the rate fixed at funding. |

**Experience Enhancers:**
- A "first-week" earnings estimator showing likely income by area and hours.
- In-app map of demand hotspots and a simple, friendly custody training with quizzes and a badge.
- A welcome starter pack (reflective bag, seals, phone-holder) offered through partners where available.

**Post-Conditions:**
- A Rider identity record with independent guarantee statuses and a valid rate exists.
- A confirmed Guarantor record is retained.
- The Rider is eligible for dispatch (UC-016).

---

### UC-003 — Seeker Self-Registration, Household Profiles & Guardian Consent
**Module:** `identity-service` · **Primary Actor:** Seeker (adult account holder) · **Applies To:** All categories
**Core Rules:** R-06, R-12 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-LABOUR · **Related:** UC-007, UC-009, UC-015, UC-020, UC-022, UC-040

**Purpose:** Seekers are held to a lighter phone-verification standard than Providers, but Dextro serves households: parents booking for children, adult children arranging care for parents, diaspora relatives paying for tuition, employers sponsoring staff. This use case creates the Seeker account and three optional role extensions: Dependant profiles (a child or vulnerable adult who receives a service), Guardian consent (a legal guardian's authorisation for services involving a minor), and Sponsor mode (a payer who is not the recipient). Each extension has explicit consent and visibility rules so the right person sees the right information, no more.

**Trigger:** A person opens Dextro and chooses "Sign up", or taps a Provider share link/QR code or a referral invitation.

**Pre-Conditions:**
- The Seeker has a phone number able to receive an OTP.
- The Seeker is 18 or older, or is registering through a guardian (see Alternative Flow B).

**Success Guarantees:**
- Phone verification by OTP completes in under 2 minutes; email and social sign-in are optional.
- Location (home address and saved places such as office, parents' house) is captured with GPS-assisted confirmation and optional landmark notes suited to Ghanaian addressing (GPS digital address, landmark text).
- A Seeker can add Dependants with name, age band, needs, language, accessibility needs and any health or learning notes; health-related notes are stored with stricter access.
- For any Dependant under 18, the booking flow requires the account holder to confirm they are the parent or legal guardian, and records the consent version and timestamp.
- A Sponsor can pay for a service for another Seeker; the recipient controls scheduling and sees the service, while the Sponsor sees only agreed items (progress summary, receipts) never counselling or medical content.
- Preferences (gender of Provider, language, time windows, communication channel) are stored and reused.

**Minimal Guarantees:**
- No minor can hold an independent account or book independently; every service for a minor is attached to a verified guardian.
- A Seeker's phone number can never change silently; change triggers re-verification.
- Sensitive Dependant information is visible only to the assigned Provider category that needs it, for the duration of the engagement.
- A Seeker's data export and closure rights (UC-040) are available from the first day.

**Main Success Scenario:**
1. Seeker opens the app or web page and enters phone number; an OTP is sent and verified.
2. Seeker enters name, optional email, preferred language and communication channel (SMS, WhatsApp, inapp, voice).
3. Seeker confirms a primary address via map pin and GPS digital address and may add landmark directions and additional saved places.
4. Seeker chooses interests (education, services, repairs) to personalise the home screen, which they may skip.
5. Seeker optionally adds Dependants and any accessibility, learning or health notes, with an explanation of who will see them.
6. If a Dependant is a minor, Seeker confirms guardian status and accepts the Guardian Consent statement.
7. Seeker accepts Terms, Privacy Notice and cancellation/escrow rules in plain language with a short summary.
8. Account is created; the Seeker lands on a personalised home with suggested categories, a first-booking incentive (UC-021) and a safety overview (UC-015).

**Alternative & Exception Flows:**
- **A: Seeker Under 18 Attempts to Register:** Registration is blocked with a friendly redirect: "Ask a parent or guardian to create the account and add you as a learner."
- **B: Guardian Role Cannot Be Established (e.g., claimed guardian is a relative who is not the legal guardian):** The Seeker may continue with services not involving the minor; services involving the minor stay blocked until a guardian completes consent. Safeguarding is alerted if inconsistencies appear.
- **C: Sponsor Pays for Someone Without an Account:** The Sponsor invites the recipient by phone; the recipient creates an account to claim the service. Funds remain in escrow, refundable to the Sponsor if unclaimed within the window.
- **D: Seeker Registers via Share Link or Referral:** Attribution is recorded and the Provider or referrer rewarded after the first completed engagement (UC-020).

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| OTP not received (network delay, SIM swap) | Alternative channels (voice OTP, WhatsApp) are offered; repeated failures trigger a soft lock and support route. |
| Phone number previously used by a closed account | Reactivation offered; old data restored only if the Seeker can pass the reverification challenge. |
| Two guardians disagree on the services for the child | The booking is held until the account holder confirms; either guardian may raise a concern to Safeguarding; Dextro never acts as arbiter of custody. |
| Address cannot be located (no GPS coverage, informal settlement) | The Seeker supplies landmarks and a voice note; Providers see a clear directions card; real-service bookings require a successful pre-visit call before dispatch. |
| Seeker uses a shared device | Optional app lock; sensitive content (counselling/medical notes) requires re-authentication. |
| Seeker abroad booking virtual services | Time zone and currency are shown; the payer may pay by international card and the escrow converts at disclosed rates. |

**Experience Enhancers:**
- Personalised onboarding that adapts to goals (e.g., "WASSCE help", "fix my leaking tap").
- One-tap family switching between household members.
- A "first-time user" guide with a free 5-minute trial of the video classroom to test their connection.

**Post-Conditions:**
- A Seeker profile exists with verified phone, address(es), preferences and consent records.
- Zero or more Dependant profiles exist with guardian attribution.
- Sponsor links, where used, are recorded with the permitted visibility scope.

---

### UC-004 — Job Offer Creation, Publication & Talent Pipeline Management
**Module:** `talent-service` · **Primary Actor:** Dextro Talent Manager · **Applies To:** All Job Offer categories: Education (teachers/instructors, psychology graduates), Services (gardeners, hair dressers/barbers, laundry/cleaning workers, carpenters, masons, electricians, welders, plumbers, tilers, painters, fashion designers/dressmakers, beauticians/beauty products, paramedics), Repairs (phone and laptop repairers, IT professionals, qualified auto-mechanics/fitters)
**Core Rules:** R-01, R-02, R-04 · **Compliance:** COMP-DATA, COMP-LABOUR · **Related:** UC-001, UC-005, UC-020, UC-037, UC-039

**Purpose:** Dextro does not wait for supply to appear; it recruits it. Dextro publishes job offers, by category and city, so that skilled people can earn through the platform as engaged service professionals. A job offer defines the role, the qualifications required (for example, "all subjects" teachers; candidates with a psychology degree for counselling roles; qualified auto-mechanics (fitters); trained phone and laptop repairers; IT professionals), the engagement model (platform-listed independent professional, contracted partner, or employed), pay structure and the pipeline that follows: apply, assess, offer, onboard (UC-005). This use case governs how job offers are created, published, balanced against demand, and retired.

**Trigger:** A Talent Manager selects "Create Job Offer", or the system proposes an offer based on a supply gap alert.

**Pre-Conditions:**
- The Talent Manager is authenticated with the role permission to publish for the target category.
- The category's required tiers (UC-001, UC-037) and pricing band are configured.
- A demand signal exists for the category and city (unmet bookings, waitlist, search with no results) or a strategic expansion decision.

**Success Guarantees:**
- Each job offer states: category, sub-specialisation (e.g., Mathematics/Science for tutors; electricians; phone repair), required qualifications, required verification tiers, engagement model, earnings model (price band, commission, bonuses), location and delivery mode, and application deadline.
- Offers carry the verification requirements openly so applicants know up front what documents they need (e.g., psychology degree and supervised practice evidence for counselling; trade certificate/portfolio for artisans; relevant health-profession registration for paramedics).
- Offers are published on the Dextro app, web careers page and shareable links, with optional distribution through partner institutions and social channels.
- The Talent Manager sees a live dashboard of applicants by stage, time in stage, drop-off, and supplyversus-demand per category and city.
- Offers can be duplicated, edited, paused, closed or auto-closed on target fill rate, with edits versioned.

**Minimal Guarantees:**
- No offer promises earnings or employment terms that contradict the Provider Agreement or the price band; all earnings statements are marked "typical, not guaranteed" and based on real data.
- Equal-opportunity wording is enforced: discriminatory requirements (gender, ethnicity, religion, tribe, marital status) are blocked unless a bona fide occupational basis is documented and approved by Compliance (e.g., a gender preference stated by a Seeker is handled in matching, not in hiring).
- Offers for regulated or safeguarding categories cannot publish without V2/V3 requirements attached.
- An offer that is closed never leaves applicants without a status update.

**Main Success Scenario:**
1. Talent Manager selects a category and city and views the supply-demand panel and suggested capacity target.
2. Talent Manager chooses an offer template for the category (pre-filled requirements, tiers, and assessment type) and edits as needed.
3. The system validates requirements against the category rules (UC-037) and flags missing mandatory items such as V3 for roles with minors.
4. Talent Manager sets earnings information (price band, commission, bonuses, probation terms) and the engagement model.
5. Talent Manager configures the assessment steps: document screening, skills test, interview, practical trial, and probation.
6. Compliance approves where the category is flagged as regulated.
7. The offer is published to selected channels with trackable apply links and QR codes.
Step. Action
8. The system routes applications into the pipeline (UC-005) and updates the dashboard in real time.
9. On reaching the target fill or deadline, the offer is auto-paused; the Talent Manager may extend, close or reopen it.
10. Closed offers send a courteous status to all applicants who remain in pipeline, with an option to stay in the talent pool for future roles.

**Alternative & Exception Flows:**
- **A: Offer Requires Compliance Approval:** The offer is held in Draft/Pending Approval; the Talent Manager sees reviewer comments; approval is logged.
- **B: Offer Is Duplicated for Another City:** Requirements remain; local fields (city, price band local bounds, transport norms) are re-validated before publish.
- **C: Demand Collapses or Category Is Paused:** Offers auto-pause; applicants in progress are told honestly and offered a place in the talent pool; inprogress onboarding continues if already past offer stage.
- **D: Partner Institution Bulk-Refers a Cohort:** Referred candidates arrive tagged and still pass every verification tier; no fast-track bypasses V1/V2/V3.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Offer wording is discriminatory or promises guaranteed income | Publication is blocked with the offending text highlighted and a compliant alternative suggested. |
| A role requires a credential not issued in Ghana (e.g., foreign teaching qualification) | The offer states the equivalence-verification route; the requirement is not dropped. |
| Offer attracts far more applicants than needed | Auto-pause on cap; remaining qualified applicants enter a ranked talent pool, not a silent reject. |
| Seasonal spikes (e.g., exam periods, school vacation, festive hair season) | Seasonal offers are templated with end dates and short-engagement terms. |
| Same person applies to several offers | One applicant profile with multiple applications; documents are reused, tests are reused where valid. |
| Offer states a city where Dextro has no operations yet | The offer becomes a "register interest" listing that does not promise start dates. |

**Experience Enhancers:**
- A careers page in simple language and local languages with short video explaining how Dextro earnings work.
- Applicants can save and share offers, and receive a match percentage showing how well their profile fits.
- Referral bonuses for existing Providers who recommend qualified colleagues (UC-020, UC-039).

**Post-Conditions:**
- A versioned job offer exists with approved requirements and publication status.
- Applications (UC-005) flow into a tracked pipeline.
- Supply targets by category/city are visible on the dashboard.

---

### UC-005 — Job Application, Skills Assessment, Offer Acceptance & Provider Onboarding
**Module:** `talent-service` · **Primary Actor:** Job Applicant · **Applies To:** All Job Offer categories listed in UC-004
**Core Rules:** R-01, R-02 · **Compliance:** COMP-DATA, COMP-LABOUR · **Related:** UC-001, UC-004, UC-006, UC-039, UC-040

**Purpose:** An applicant sees a job offer, applies in minutes, proves their skill through assessments proportionate to the category, accepts an offer and is carried straight into V1/V2/V3 verification (UC-001) and category training. This is the supply pipeline that lets Dextro grow with demand while keeping quality: a gardener proves plant knowledge and safe tool handling, a tutor delivers a short demonstration lesson, a counsellor completes a case-scenario assessment and supervised-practice review, a phone repairer completes a bench test, an automechanic (fitter) completes a diagnostic scenario, and a paramedic completes a clinical scenario assessment alongside registration checks.

**Trigger:** An applicant taps "Apply" on a job offer.

**Pre-Conditions:**
- A published job offer exists (UC-004).
- The applicant has a phone or browser and the documents described in the offer.

**Success Guarantees:**
- Application takes under 10 minutes on a phone; progress auto-saves and can resume after interruptions.
- Each applicant sees the stage, the expected timeline and the next action at all times.
- Assessments are role-appropriate and fair: tutors by sample lesson; counsellors by scenario/ethics assessment; artisans by practical test or verified portfolio plus reference; repairers by bench or practical test; paramedics by scenario assessment plus licence verification; stylists/barbers by practical demonstration; drivers/fitters by diagnostic scenario.
- Decisions are communicated within a disclosed turnaround; no applicant is left in silence.
- Accepted applicants move directly into UC-001 with pre-filled data and are not asked to re-enter information.
- Probation terms, first-month supervision and mentoring are explained before acceptance.

**Minimal Guarantees:**
- No applicant becomes a Provider without clearing the same tiers as any other Provider; a job offer is a pipeline into verification, not a shortcut around it.
- Assessment results are retained only as long as necessary and used only for hiring and quality purposes.
- Rejection reasons are shared in a respectful, actionable way where possible and a re-application path is stated.
- Assessors declare conflicts of interest; relatives or close associates cannot assess an applicant.

**Main Success Scenario:**
1. Applicant opens the offer and taps Apply; basic details and CV or profile are captured and documents are uploaded.
2. The system runs an automatic pre-screen against mandatory requirements and shows the applicant any missing items immediately.
3. Qualified applicants are scheduled for the category assessment (virtual or in person), with reminders and a preparation guide.
4. The assessor records scores against a published rubric, with notes and evidence.
5. The Talent Manager reviews results and decides: Offer, Hold (talent pool) or Decline.
6. An Offer is issued with role summary, pricing band, commission, probation terms and start steps; the applicant accepts digitally.
7. The applicant is carried into UC-001 verification with data pre-filled and a named onboarding buddy.
8. The applicant completes the category training and a practice engagement (mock session, shadow job, supervised first booking).
9. The new Provider enters a probation window with capped bookings, enhanced Seeker feedback and a supervisor check-in.
10. At the end of probation, performance is reviewed and the Provider graduates to full status or receives a development plan.

**Alternative & Exception Flows:**
- **A: Applicant Fails an Assessment:** A tailored feedback note and a re-test date are offered; repeated failure limits further attempts for a defined period.
- **B: Applicant Declines the Offer:** The decision is recorded; the applicant can remain in the talent pool.
- **C: Applicant Is Disqualified on Verification (UC-001):** The offer is withdrawn with an explanation and appeal path; assessments are not invalidated if the reason is unrelated to skills.
- **D: Probation Review Is Unsatisfactory:** A development plan with a defined retry or an orderly offboarding is applied; open bookings are reassigned.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Applicant is already a Provider in another category | The system reuses existing verification and only runs the new category's assessment and V2/V3. |
| Applicant cannot attend an assessment due to location or disability | A virtual or accessible alternative is offered, with reasonable adjustments recorded. |
| Applicant needs data/transport support to reach an assessment | Where budgeted, a small stipend or virtual option is offered. |
| Applicant is accepted but cannot start for weeks | The offer holds for a defined time; reactivation of assessments is required past a defined staleness window. |
| A cohort from one institution has abnormally uniform answers | Assessment-integrity checks flag it; the Talent Manager reviews and may require re-testing. |
| An assessor is accused of bias or misconduct | Compliance reviews; affected applicants may be re-assessed by another assessor. |

**Experience Enhancers:**
- A "my application" tracker with friendly stage names and an approximate timeline.
- A practice mode for sample lesson recording and a mock bench test to reduce nerves.
- A starter learning path with micro-lessons on the Dextro service standard and tips for earning more.

**Post-Conditions:**
- An application, assessment records and offer decision exist.
- Accepted applicants are in UC-001 with pre-filled data and a probation plan.
- Declined or held applicants are in the talent pool with status communicated.

---

## Part II — Listings, Smart Discovery & Reputation

### UC-006 — Provider Service Listing, Pricing Band & Availability Lifecycle
**Module:** `provider-service` · **Primary Actor:** Verified Provider · **Applies To:** All categories
**Core Rules:** R-02, R-04, R-05, R-11 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-001, UC-007, UC-008, UC-011, UC-020, UC-037

**Purpose:** A listing is how a Provider appears to Seekers. Because Dextro spans very different services, a listing is built from a category template that fixes the pricing model, the units, the delivery modes, the lead times and the required disclosures. Providers set their own price within the category band, define availability, service area (for in-person work) or time zone and languages (for virtual work), and publish what they will and will not do. The listing is a living record: it can be paused for holidays, widened as skills grow, and delisted without destroying history.

**Trigger:** A verified Provider opens "My Listings" and selects Create, Edit, Pause or Delist.

**Pre-Conditions:**
- The Provider has cleared the verification tiers required for the category (UC-001).
- Category templates, pricing bands and lead-time rules are configured (UC-037).

**Success Guarantees:**
- A listing is created from the category template with required fields: services offered, delivery modes (virtual, at Seeker's location, at Provider's venue, pickup-and-return), price and unit, availability, service area/radius or virtual reach, languages, and policies.
- Price is validated server-side against the category band at submission and every edit; out-of-band values are rejected with the valid range shown.
- Pricing models supported: per hour or per session (tutoring, counselling), per package or term (home schooling, programmes), per kilogram (laundry), per item or style (salon, dressmaking), per visit with call-out fee (medical, repairs), per day or per unit with materials passed through at cost (artisans, landscape), and diagnostic fee plus quote (repairs).
- Availability is expressed as recurring weekly slots plus exceptions and syncs with the Provider's calendar (UC-011).
- A Provider can add a portfolio (photos of work, sample lessons, before/after images) with originality checks and consent from people shown.
- Changes to price or terms never alter an already-funded engagement.

**Minimal Guarantees:**
- No Provider is visible in Discovery until the listing passes completeness and policy checks.
- Prices outside band are never accepted; bands that tighten later are re-applied on the Provider's next edit, and funded engagements are unaffected.
- A listing never claims credentials the Provider does not hold; claimed qualifications display only if verified.
- Delisting or pausing a listing never deletes order, review or dispute history.

**Main Success Scenario:**
1. Provider selects the category and delivery modes; the template loads with required fields and plainlanguage guidance.
2. Provider sets services, descriptions, prices and units; the system validates the price band and shows a market comparison range.
3. Provider sets availability (weekly pattern, lead time, buffer, maximum jobs per day) and travel limits or virtual coverage.
4. Provider uploads portfolio items, sample lesson clips or certifications to display.
5. Provider sets policies: cancellation window tier, rescheduling rules, materials policy, warranty/guarantee period, languages, and special accommodations.
6. The system runs completeness and policy checks and generates a public profile preview.
7. Provider publishes; the listing is indexed for Discovery and a share link and QR code are generated (UC020).
8. Provider receives a "listing live" notification with tips to improve conversion (profile photo, response time, packages).
9. Provider may later pause (holiday/vacation mode), edit, add services or delist; each change is versioned.

**Alternative & Exception Flows:**
- **A: Price Outside Band:** Rejected with valid range and a reason; the Provider may request a band review through Support if they believe the band is wrong for their niche (UC-037).
- **B: Listing Fails Policy Check:** The listing remains Draft with specific issues identified (e.g., unverifiable claim, prohibited service, copied portfolio image).
- **C: Provider Adds a New Category:** The Provider returns to UC-001 for any additional tiers; the new listing stays hidden until they clear.
- **D: Provider Pauses During Active Engagements:** Existing engagements continue; the pause only blocks new bookings. Providers who must stop engagements use UC-012.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider sets different prices for virtual and in-person delivery | Allowed; each mode has its own price within its band. |
| Provider lists services outside their verified competence (e.g., electrician listing gas work) | Blocked; service tags are tied to verified credentials and category scope. |
| Provider posts portfolio images that are stock or taken from another Provider | Reverse-image check and a report-by-others mechanism; confirmed theft leads to enforcement (UC-038). |
| Provider is overbooked | The system enforces max-jobs-per-day and hides unavailable slots; a waitlist can be offered to Seekers. |
| Provider changes availability after Seekers have booked | Booked slots are protected; changes only affect future open slots. |
| Provider lists a price at band minimum to win business and then asks for extra cash on-site | Reported violations trigger a leakage investigation (UC-038); extras must be added as approved in-app variations (UC-010). |

**Experience Enhancers:**
- Smart suggestions: "Tutors who add a free 15-minute intro call get 30% more bookings." • Bundles and packages (e.g., 8 lessons at a discount) that Providers can enable with a few taps.
- A profile strength meter and weekly insights on views, bookings and ratings.

**Post-Conditions:**
- A versioned, band-valid listing exists or has been paused/delisted.
- The listing is indexed in Discovery with a share link and QR code.

---

### UC-007 — Smart Discovery, Matching & Recommendation
**Module:** `discovery-service` · **Primary Actor:** Seeker · **Applies To:** All categories
**Core Rules:** R-05 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-006, UC-008, UC-009, UC-010, UC-022, UC-034, UC-038

**Purpose:** Discovery must make the right Provider obvious in a few seconds, for six different situations: a tutor for a child struggling with maths, a counsellor who speaks Twi, an electrician before dark, a stylist for Saturday, a fitter for a stalled car, a phone repairer who can collect today. Discovery applies hard filters first (anything a Provider cannot do is never shown), then ranks by fit, price and trust. For in-person services geography is a hard filter, for virtual services geography is replaced by time zone, language and curriculum fit. Smart features suggest, never decide: the Seeker can always override.

**Trigger:** A Seeker searches, browses a category, taps a suggested need, or follows a share link.

**Pre-Conditions:**
- The Seeker has an account or is browsing as a guest (guests can search but cannot book).
- At least one verified, listed Provider exists in the category.

**Success Guarantees:**
- Hard filters: delivery mode, category/sub-service, service area (in-person), availability window, language, and safety-sensitive requirements (e.g., V3-verified only for minors; female/male Provider preference where the Seeker requests it).
- Ranking considers relevance to the request, price band position, trust score, response time, distance (in-person), availability fit and the Seeker's history.
- Each result shows verified badges, price in the correct unit, rating summary, response time, next available slot, languages, distance or time-zone overlap and a clear reason for the match ("Teaches WASSCE maths, speaks Twi, available Tue 5pm").
- Smart intake: the Seeker may describe a need in free text, voice note or photo (e.g., a photo of a leaking pipe or cracked screen); the system suggests the category, urgency and a probable job type with clear uncertainty, and never presents guesses as diagnosis.
- Search results load in under 3 seconds on a typical mobile connection and degrade gracefully on slow networks.
- A "no results" state always gives a path forward: widen radius, change time, switch to virtual, join waitlist, or post a request that matching Providers can respond to.

**Minimal Guarantees:**
- A Provider outside a Seeker's required geography, language or credential requirement is never shown, however highly rated or cheap.
- Paid placement never exists; sponsored ranking is not offered.
- Suspended, paused or unverified Providers never appear.
- Photo and voice inputs are processed only for the stated purpose and not retained beyond need.

**Main Success Scenario:**
1. Seeker selects a category or describes the need by text, voice or photo.
2. The system asks at most three clarifying questions where needed (e.g., child's class and subject; device model; vehicle type and symptom; hair type).
3. Seeker confirms location (in-person) or time zone and language (virtual).
4. The Discovery Service applies hard filters, then ranks and returns results with match reasons.
5. Seeker refines with filters (price, rating, gender preference, languages, availability, verified tiers) and may compare up to three Providers side by side.
6. Seeker opens a profile to view credentials, sample lessons/portfolio, reviews and policies.
7. Seeker saves a Provider as a favourite or taps Book (UC-009 for time/appointment/custody services or UC010 for quoted jobs).
8. If the Seeker places an urgent request, the system broadcasts to eligible Providers who respond within a window and the Seeker picks from responders.

**Alternative & Exception Flows:**
- **A: No Providers Match:** The Seeker is offered a wider radius, virtual alternative, different time, a waitlist alert, or a posted request to nearby Providers.
- **B: Urgent Request (e.g., burst pipe, electrical fault, breakdown, medical concern):** Urgent Mode prioritises Providers who are available now; for medical concerns, an emergency check displays first (UC-034) so serious symptoms are directed to emergency care rather than a booking.
- **C: Seeker Wants a Specific Provider (from share link):** The profile loads directly; if the Provider is unavailable, similar Providers are offered.
- **D: Guest User Tries to Book:** Prompted to sign up with phone OTP; search context is preserved. 9. Edge Cases and System Responses

**Experience Enhancers:**
- Visual search for repairs: snap a photo and see matching repair types with typical price ranges.
- "Rebook" and "Your favourites" rows so repeat service is one tap.
- Seasonal suggestions (exam-time tutors, back-to-school uniforms, rainy-season roofing and drainage checks).

**Post-Conditions:**
- A ranked, explained result set exists; the Seeker either selects a Provider, saves one, posts a request, or joins a waitlist.
- Search signals are logged to improve relevance without retaining sensitive inputs.

---

### UC-008 — Ratings, Reviews & Trust Ranking Engine
**Module:** `reputation-service` · **Primary Actor:** Seeker · **Applies To:** All categories
**Core Rules:** R-05, R-06, R-11, R-12 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-007, UC-017, UC-021, UC-038, UC-039

**Purpose:** Trust is earned order by order. After a completed engagement, the Seeker (or the guardian on behalf of a minor) rates the Provider and, where applicable, the Rider, on dimensions fitted to the category: for example teaching clarity and progress (education), listening and respect (counselling, with special privacy rules), workmanship and cleanliness (artisans), punctuality and communication (all), and item care (laundry, repairs). Ratings continuously move a Provider's Trust Score, which feeds Discovery. Reviews must be fair, safe and privacy-respecting, particularly in counselling and medical contexts.

**Trigger:** A completed engagement triggers a review prompt, or a Seeker opens "Rate" from order history.

**Pre-Conditions:**
- A completed or auto-completed engagement exists.
- The Seeker or guardian is the genuine engagement owner.

**Success Guarantees:**
- A review prompt is delivered within 24 hours of completion and remains open for 14 days.
- Ratings are multi-dimensional with a category-specific question set, plus optional text and photos.
- Only genuine, completed engagements can be reviewed; each engagement allows one review per party.
- Providers may publicly respond once; they cannot edit or remove reviews.
- Providers and Riders can see the factors behind their score and what moves it.
- Counselling and medical reviews use a restricted form: structured ratings and a free-text field with automated screening that blocks disclosure of clinical or personal details.
- Trust Scores combine rating averages, completion rate, punctuality, cancellation behaviour, dispute outcomes, response time and verification depth, weighted by recency and engagement count.

**Minimal Guarantees:**
- No Provider can purchase, edit, hide or delete a review.
- Reviews exposing a person's sensitive information (diagnosis, therapy content, a child's name and school) are held for redaction.
- Retaliatory or abusive reviews are screened; both parties are protected from harassment.
- A score is never decided by one outlier; small samples are shown with a "new Provider" label rather than an exaggerated rating.

**Main Success Scenario:**
1. The system sends a review prompt with a short, category-specific form.
2. The Seeker rates the dimensions and optionally adds text and photos; for minors the guardian completes the form (with the child's input captured only as an optional emoji or short comment where policy allows).
3. The Reputation Service validates the review (genuine engagement, language screening, privacy screening).
4. The review is published or held for moderation; the Provider is notified.
5. The Provider may publish one public response.
6. Trust Scores recalculate within minutes and the Provider's dashboard shows the movement and reasons.
7. Discovery re-ranks using the new score on its next index refresh.

**Alternative & Exception Flows:**
- **A: Review Contains Prohibited Content:** It is held; the Seeker is asked to edit; if repeated, a moderator decides.
- **B: Provider Reports an Unfair Review:** Compliance reviews with evidence; a review is removed only if it violates policy, never because it is negative.
- **C: Seeker Leaves Only a Rating Without Text • Accepted and counted; text is optional.:** 
- **D: Seeker Rates Very Low While a Dispute Is Open:** The review is held until the dispute outcome (UC-017) so the outcome informs the review state.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Review ring or bribes | Anomaly detection and ID-linked checks; offending accounts reviewed and enforcement applied (UC-038). |
| Seeker threatens a bad review to extract a refund | Reported and recorded; the review is flagged for context during moderation. |
| A Provider handles a very small number of engagements | Display "New" and weigh the score with a prior to avoid distortion. |
| Review in a local language or codemixed text (Pidgin, Twi, Ga) | Screened with multilingual models and human fallback. |
| Reviewer is a minor or the engagement was for a minor | A guardian completes the review; no child's identifying details are published. |
| Provider changes category or identity details | Scores are category-specific and follow the verified person, not a re-created profile. |

**Experience Enhancers:**
- A short celebration screen and badge for positive reviews and milestones ("Top Rated Tutor", "Neighbourhood Favourite").
- Seekers earn loyalty points for thoughtful reviews (UC-021).
- Providers receive "thank-you" cards they can share on social media.

**Post-Conditions:**
- A review record exists, tied to one engagement, published or moderated.
- Trust Scores are updated and Discovery re-ranked.

---

## Part III — The Booking, Quote & Scheduling Engine

### UC-009 — Booking, Band-Enforced Pricing & Escrow Funding (Sessions, Appointments, Programmes & Custody Orders)
**Module:** `order-service` · **Primary Actor:** Seeker · **Applies To:** Engagement archetypes: Session, Programme, Appointment and Custody Order (quoted jobs use UC-010)
**Core Rules:** R-03, R-04, R-06, R-12 · **Compliance:** COMP-PAY · **Related:** UC-003, UC-006, UC-007, UC-011, UC-012, UC-016, UC-017, UC-018, UC-019, UC-021

**Purpose:** Every Dextro engagement is committed to escrow before the Provider is notified, and nothing moves to the Provider until their specific part of the job is verifiably done. This use case is that commitment moment for four archetypes: a Session (one tutoring or counselling session), a Programme (a multi-session plan such as a term of home schooling), an Appointment (a salon, beauty or medical visit at a fixed time) and a Custody Order (laundry, garments, devices) which may need courier legs. The Seeker sees a fully itemised price, built from the Provider's band-enforced rate, any call-out or courier legs, and any optional protection, before paying.

**Trigger:** A Seeker taps Book (or Order Now) on a Provider profile.

**Pre-Conditions:**
- The Seeker has chosen a Provider whose listing matches the request (UC-007).
- The Seeker has a payment method (mobile money, card, bank/voucher) ready.
- Where a Dependant is involved, guardian consent is on record (UC-003).

**Success Guarantees:**
- An itemised price is shown before payment: Provider rate × units (hours, sessions, kg, items), call-out or travel fee for in-person services, courier legs for custody orders, optional protection cover, and a plain disclosure that Dextro's commission is drawn from the Provider's and Rider's own earnings, never added on top of the Seeker's price.
- Distances and travel fees are computed by the platform from confirmed addresses, never typed by Providers.
- Escrow funding is captured and confirmed within 2 minutes of authorisation; the Provider is notified within 1 minute of funding clearing, never before.
- Programmes can be paid in full or in scheduled instalments; each instalment is escrowed for its own period and release schedule.
- The Seeker sees the cancellation and refund terms for the specific booking before paying.
- Declared item value (laundry, garments, devices) is captured optionally for protection (UC-019).
- Currency is Ghana cedis; international cards for diaspora sponsors are converted at a disclosed rate.

**Minimal Guarantees:**
- A Provider's or Rider's rate is applied exactly as published at the moment of booking confirmation; later changes never affect a funded booking.
- Escrowed funds are accessible only through defined release, refund or claim conditions.
- Double-charging, partial failures and retried callbacks never create duplicate bookings or duplicate escrow entries (idempotency keys).
- No booking is confirmed to a Provider before funding clears.

**Main Success Scenario:**
1. Seeker selects the service, mode (virtual, at my place, at Provider's venue, pickup-and-return) and time slot or pickup window.
2. The system calculates the price: Provider rate × units, call-out/travel (if any), courier legs (if any), optional protection.
3. For Programmes, the Seeker chooses a package plan and payment schedule; the schedule of sessions is generated with proposed times.
4. For Dependants, the Seeker confirms the Dependant and any required notes; consent is recorded.
5. The Seeker reviews the full itemised total and the cancellation terms and may apply loyalty points, vouchers or referral credit (UC-021).
6. The Seeker authorises payment; the Payment Gateway charges and the funds are placed in the booking's Escrow record in separate components.
Step. Action
7. On confirmed funding, the booking is marked Confirmed and the Provider is notified with all details; sensitive notes are revealed only after acceptance.
8. The Provider accepts within the response window (e.g., 30 minutes for urgent, 4 hours for standard) or declines with a reason.
9. On acceptance, calendar invites, reminders, directions or virtual-room links are issued to both parties (UC011); for custody orders, a pickup Rider is dispatched (UC-016).

**Alternative & Exception Flows:**
- **A: Provider Does Not Respond in Time:** The booking returns to the Seeker with a one-tap option to choose another Provider; funds stay in escrow and move to the new booking or refund in full.
- **B: Weight, Quantity or Scope Differs on Arrival (e.g., laundry weight, number of garments):** The actual figure is recorded at intake (UC-030, UC-032); any adjustment above the tolerance needs the Seeker's explicit one-tap approval; the new price stays in the Provider's band.
- **C: Provider Declines:** The Seeker is notified instantly with alternatives; no fee applies.
- **D: Seeker Uses a Sponsor:** The Sponsor pays; the Seeker controls scheduling; refunds return to the Sponsor unless the Sponsor assigns them otherwise.
- **E: Programme Instalment Fails:** The Programme enters a grace period with reminders; sessions already funded continue; further sessions pause until payment resolves; no penalty beyond cancellation of unfunded sessions.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Payment succeeds but the callback is delayed or lost | The booking remains in "Confirming payment"; reconciliation against the gateway resolves it automatically; neither party is falsely told it failed or succeeded. |
| Seeker pays twice by accident | Idempotency keys detect it; the duplicate is auto-refunded or credited as the Seeker chooses. |
| Provider changes price while the Seeker is on the payment screen | The Seeker is shown the new price and asked to reconfirm; no silent change. |
| Mobile money wallet has insufficient funds / transaction times out | The booking stays unfunded and expires; the Seeker is offered a retry, another method or a pay-later reservation of the slot (short hold). |
| The Seeker books two Providers for the same slot | A soft warning is shown; both bookings are allowed but tracked separately. |
| Mobile network or power outage during payment | State is recoverable from the server; no data loss on resume. |
| A Provider becomes unavailable after funding but before acceptance (illness, accident, suspension) | Automatic reassignment offers; the Seeker may accept an equivalent Provider or refund (UC-012). |
| Edge Case / Condition | System Response |
| Sensitive-category booking (counselling, medical) for a Dependant | Details are shown to the assigned Provider only after acceptance; payment descriptors on statements are neutral (e.g., "Dextro Services"). |

**Experience Enhancers:**
- Neutral, discreet payment descriptors for sensitive services.
- One-tap "Book again" with saved preferences and a gentle reminder at the right interval (e.g., 6 weeks for haircuts).
- A "Surprise me" credit: small random bonus points on selected bookings.

**Post-Conditions:**
- A funded booking with itemised, separately tracked Escrow components exists.
- The Provider has been notified and has accepted, or the booking has returned to Discovery.
- The booking is ready for scheduling and, where relevant, dispatch.

---

### UC-010 — Quote Request, Site Assessment, Variations & Milestone Escrow (Quoted Jobs)
**Module:** `order-service` · **Primary Actor:** Seeker · **Applies To:** Landscape & horticulture, all artisan trades (carpentry, masonry, electrical, welding, plumbing, tiling, painting, fumigation), automobile repairs, device repairs (postdiagnosis), larger dressmaking commissions
**Core Rules:** R-03, R-04, R-10, R-11 · **Compliance:** COMP-PAY, COMP-TRADE · **Related:** UC-006, UC-009, UC-012, UC-013, UC-017, UC-019, UC-028, UC-031, UC-036

**Purpose:** Work whose scope cannot be known before someone sees it must still be priced fairly and paid safely. Quoted Jobs follow a four-step pattern: Request, Assess, Quote, Milestones. The Seeker describes the problem with photos and video, the Provider assesses on site or remotely, a fixed quote is produced inside the band and itemised into labour and materials, and escrow is released milestone by milestone as defined work is verifiably done. Variations (extra work) require Seeker approval before the work starts so there are no surprises on invoice day.

**Trigger:** A Seeker taps "Request a Quote" or the Provider's Book flow routes to a Quoted Job.

**Pre-Conditions:**
- The Seeker has selected a Provider or opened an open request for matching Providers.
- A category quote template with milestone types is configured (UC-037).

**Success Guarantees:**
- Seeker request includes description, photos/videos/voice note, location, access notes, urgency and budget range (optional).
- Providers can respond with a free remote estimate range, then a paid or free site assessment (call-out fee disclosed up front and creditable to the final job).
- A formal quote includes labour (within band by unit), materials (itemised, passed through at cost or with a capped handling margin, supplier receipts required), timeline, milestones, warranty and exclusions.
- The quote expires after a stated period; the Seeker can accept, ask for changes, or request quotes from others.
- On acceptance, the quote total is held in escrow in components: deposit for materials, milestone payments, and a retention holdback (e.g., 10% held until the snag-free period passes).
- Variations are added only through an in-app Variation Request with price and reason; no variation work starts or is paid before approval, except safety-critical emergency stops documented by photo.
- Milestone verification uses photo/video proof and Seeker confirmation, with a defined review window and auto-approval if the Seeker is silent.

**Minimal Guarantees:**
- No full payment is released before the work milestone is verified; deposits are limited to materials actually purchased, with receipts.
- Providers cannot demand cash outside the app; reported attempts trigger UC-038.
- Materials and labour are tracked separately; commission applies to labour, not to pass-through materials.
- A Seeker who rejects a milestone is guided to a structured response (UC-017) rather than a deadlock.

**Main Success Scenario:**
1. Seeker submits the request with photos, voice note and location; the system suggests the likely trade and flags safety concerns (e.g., exposed wiring, gas smell).
2. Matching Providers respond with availability and, optionally, a remote estimate range.
3. The Seeker selects a Provider; the site assessment is scheduled and any call-out fee is funded in escrow.
4. The Provider attends (check-in via GPS and photo, UC-013), assesses, and records findings, photos and measurements.
5. The Provider creates the quote with labour units inside the band, materials list, milestones and timeline; the system validates the labour rates.
6. The Seeker reviews the quote and either accepts, requests changes, or declines (the call-out fee is credited to the final price if accepted).
7. On acceptance, the Seeker funds the escrow components; the Provider is notified to schedule the work.
8. The Provider executes the work, uploads milestone evidence; the Seeker confirms or raises an issue within the review window.
Step. Action
9. Confirmed milestones release the corresponding escrow components; the retention is released after the snag period or earlier on Seeker sign-off.
10. Final completion is certified with a completion certificate and warranty record; the review prompt (UC008) follows.

**Alternative & Exception Flows:**
- **A: Scope Changes During the Job (Variation):** The Provider submits a Variation Request with reason, evidence and price; the Seeker approves, declines or negotiates; declined variations do not stop agreed scope unless safety requires.
- **B: Seeker Rejects the Quote:** The call-out fee remains with the Provider per the disclosed policy; the Seeker may request other quotes.
- **C: Seeker Disputes a Milestone:** Evidence is assembled automatically and the case moves to UC-017; undisputed components continue where safe.
- **D: Materials Price Spike Between Quote and Purchase:** Providers may request a materials adjustment only with supplier evidence and Seeker approval; otherwise the quote price holds.
- **E: Provider Abandons the Job Mid-Way:** Work-in-progress is documented; the Seeker is offered a replacement Provider; the abandoning Provider's unreleased milestones are not paid and may be used to fund completion; enforcement applies (UC-038).

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Seeker asks for off-platform cash payment to avoid fees | The system warns about loss of protection and records the report if the Provider requests it; a pattern triggers enforcement. |
| Materials are bought but the job is cancelled | Receipts determine the reimbursable materials; the Provider is paid for verified purchases and work done, and the Seeker receives or keeps the materials. |
| Hidden defects discovered (e.g., rotten roof beam, faulty wiring) | A documented Variation process begins; the Seeker may stop and pay for work done. |
| Job spans several days and the Provider needs a day-by-day check-in | Daily check-in/out with GPS and photos; the Seeker sees a progress timeline. |
| Seeker is absent and cannot provide access | Documented access failure; call-out/rescheduling rules apply (UC-012). |
| Power outage or rain prevents work | Weather/power delay is logged without penalty; the timeline extends. |
| Dispute arises after retention release | Warranty claim path (UC-017) applies for the stated warranty period. |
| Multi-trade job needs coordination (e.g., plumber then tiler then painter) | A Job Coordinator view sequences trades with dependencies; each trade has its own quote and milestones. |

**Experience Enhancers:**
- Before/after sliders and a shareable completion card.
- A "job timeline" view with progress photos like a parcel tracker for the work.
- A materials checklist with local supplier price references to help Seekers understand costs.

**Post-Conditions:**
- An accepted quote, funded escrow components, milestone records and variations exist.
- A completion certificate and warranty record exist on final sign-off.

---

### UC-011 — Scheduling, Reminders, Calendar Sync & Rescheduling
**Module:** `scheduling-service` · **Primary Actor:** Seeker · **Applies To:** All categories
**Core Rules:** R-10, R-12 · **Compliance:** COMP-DATA · **Related:** UC-006, UC-009, UC-012, UC-014, UC-016, UC-022

**Purpose:** Good service is a matter of showing up when promised. Scheduling coordinates three calendars (Seeker, Provider, Rider) across virtual and real services, time zones, public holidays, school terms and weather. Smart reminders reduce no-shows; clear rescheduling rules protect both sides.

**Trigger:** A booking is accepted, a reminder time is reached, or a party requests a reschedule.

**Pre-Conditions:**
- A funded booking exists (UC-009/010).
- Provider availability is current (UC-006).

**Success Guarantees:**
- Slots shown are real: Provider availability minus existing bookings, buffers, travel time and lead time.
- Bookings generate calendar events (Google/Apple/Outlook download links) and in-app reminders at configurable intervals (e.g., 24h, 2h, 15 min).
- Rescheduling inside the free window is one tap for both parties; changes outside the window follow UC-012 rules.
- Recurring sessions (weekly tutoring, monthly lawn care, regular counselling) auto-generate and can be paused or skipped with notice.
- For in-person services, "on my way" and live ETA are shared with consent; for virtual sessions, the join link, device check and backup phone number are provided.
- Time zones are displayed in both parties' local times and the Provider's currently configured time zone.

**Minimal Guarantees:**
- No double-booking of a Provider, Seeker, Dependant or Rider across engagements.
- Reminders never contain sensitive content (e.g., therapy or medical details) in lock-screen text.
- A reschedule never silently changes price; the funded terms remain.
- A holiday or school-term calendar is respected for education engagements.

**Main Success Scenario:**
1. On acceptance the Scheduling Service reserves the slot and creates calendar events for all parties.
2. Reminders are sent at the configured intervals, with confirm/reschedule actions.
3. For in-person sessions the Provider taps "On my way"; the Seeker sees ETA.
4. For virtual sessions, the Seeker and Provider can run a device and bandwidth check 10 minutes before.
5. A party requests a reschedule; the system proposes three alternative slots matching both calendars.
6. The other party accepts or counter-proposes; accepted changes update calendars and reminders.
7. Recurring series are extended automatically up to the funded horizon.
8. After the session or visit, the slot is closed and the system proposes the next booking or a follow-up.

**Alternative & Exception Flows:**
- **A: Counterparty Does Not Respond to a Reschedule Request:** After the response window, the original time stands; if the requester cannot attend, UC-012 applies.
- **B: Public Holiday or Exam Period Conflict:** The system warns and suggests alternatives; Providers can set holiday overrides.
- **C: Rider Delay Cascades to a Provider Window:** The Provider is notified with the revised ETA and may reschedule without penalty if the delay exceeds the tolerance.
- **D: Seeker Wants Same-Day Booking Outside Lead Time:** Offered as "Express" with disclosed surcharge only if the Provider opted in and within band; otherwise suggested alternatives.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider accepts overlapping bookings via two devices | Server-side locking prevents it; the second is rejected with a clear message. |
| Edge Case / Condition | System Response |
| Seeker's phone is off at reminder time | Fallback channels (SMS, voice) and a missed-reminder log protect against no-show penalties for non-delivery. |
| Daylight/time zone confusion for diaspora Seekers | All times display with zone labels; calendar invites carry the correct zone. |
| A session runs over | Overage can be added with both parties' consent in-app; unpaid overage is not forced. |
| Provider travels between jobs and is delayed by traffic or floods | Live ETA triggers automatic notification; the buffer rule adapts to historical delays. |
| Provider's calendar sync fails | The platform calendar remains authoritative; the Provider is alerted to relink. |

**Experience Enhancers:**
- Smart suggestions for the best time (e.g., "Most families book maths at 5pm on weekdays; this tutor is free then").
- One-tap "add to calendar", WhatsApp reminders and voice reminders in local languages.
- A weekly agenda summary for Providers with route optimisation for multi-visit days.

**Post-Conditions:**
- Calendar entries and reminders exist for every confirmed booking.
- Changes are logged with who requested what and when.

---

### UC-012 — Cancellation, Late Arrival, No-Show & Provider Replacement
**Module:** `order-service` · **Primary Actor:** Seeker or Provider · **Applies To:** All categories
**Core Rules:** R-03, R-10 · **Compliance:** COMP-PAY · **Related:** UC-009, UC-010, UC-011, UC-016, UC-017, UC-018, UC-038

**Purpose:** Plans change. Dextro makes both parties' obligations clear before money moves, and applies them consistently: graduated cancellation windows, fair compensation for time and travel already invested, protection of the Seeker when a Provider fails, and automatic replacement so the Seeker still gets service. Cancellation of sensitive services (counselling, medical) is handled with extra compassion and flexibility.

**Trigger:** A party taps Cancel/Reschedule, a Provider or Seeker fails to check in, or lateness crosses the tolerance.

**Pre-Conditions:**
- A funded booking exists.
- The cancellation policy tier was disclosed at booking (UC-009).

**Success Guarantees:**
- Policy tiers (Flexible, Standard, Strict, Quoted-Job) apply by category and are disclosed at booking.
- A Seeker cancelling inside the free window is refunded in full automatically; later cancellations release only the disclosed percentage to the Provider (and a travel fee if the Provider was already en route), refunding the rest.
- A Provider cancelling for any reason refunds the Seeker in full instantly; Dextro triggers an automatic replacement search.
- Late arrival beyond tolerance gives the Seeker a free reschedule or cancellation and a small goodwill credit; repeated lateness reduces Provider ranking.
- A no-show by the Provider is recorded by GPS/check-in absence and is penalised; a no-show by the Seeker is verified by Provider check-in evidence, and the disclosed fee is released after a short grace period.
- Replacement offers show equivalent or better Providers at the same or lower price, or the Seeker may refund.

**Minimal Guarantees:**
- No cancellation penalty is applied without evidence and notice; a Seeker with a genuine emergency can appeal.
- Refunds return to the original payment method or to the Dextro wallet by choice, within disclosed timelines.
- Providers are never penalised for Seeker-caused cancellations or force majeure events (floods, power outages, strikes, emergency).
- Counselling and medical no-shows are handled by a care-first protocol, never by automatic punitive fees for the first lapse.

**Main Success Scenario:**
1. The party selects Cancel/Reschedule; the system shows the policy tier, time to booking and the exact refund/fee outcome before confirming.
2. The party confirms and optionally selects a reason from a list (used for analytics and fairness).
3. The Order Service updates the booking and the Escrow Service refunds or releases as per policy.
4. If the Provider cancelled, the system immediately searches for replacements and presents options to the Seeker.
5. The other party is notified with the new status and options.
6. If a no-show is suspected, the system waits through the grace period, checks check-in evidence, and attempts contact by call/SMS.
7. If a no-show is confirmed, funds are refunded or released per policy and the event is logged to both profiles.
8. Follow-up: Seeker receives a one-tap rebooking option and any goodwill credit.

**Alternative & Exception Flows:**
- **A: Seeker Emergency (illness, bereavement, accident):** The Seeker may submit a short note or evidence; Support may waive fees; no penalty to the Provider because the Provider is compensated by the Dextro goodwill reserve in qualifying cases.
- **B: Provider Emergency:** A one-tap "emergency cancel" refunds the Seeker in full and starts replacement; repeated use is reviewed for abuse.
- **C: Weather, Floods, Power Outage, Strike or Road Closure:** No-fault reschedule for both parties; neither is penalised; the system proposes the next available slot.
- **D: Seeker Contests a Provider's No-Show Claim:** The case goes to UC-017 with GPS, call logs and messages as evidence.
- **E: Partial Cancellation of a Programme (stop remaining sessions):** Completed sessions stay paid; unfulfilled sessions are refunded net of the disclosed early-termination terms.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider arrives but the Seeker is unreachable at the address | Check-in evidence, three call attempts and a 15-minute wait are required before the no-show is declared. |
| Seeker cancels after a Rider is already en route or the garment is already in process | Courier leg is paid (UC-016) and the processed portion is paid to the Provider; the rest refunded. |
| Provider cancels repeatedly | Ranking reduction, coaching, and escalating enforcement (UC-038). |
| Child is absent from a lesson because of illness | Free reschedule once per term; additional reschedules follow tiers. |
| A booking is cancelled during a payment reconciliation window | The system waits for the reconciliation result before refunding to avoid double handling. |
| Disaster or national event closes schools or roads | Bulk reschedule tool for Providers and Seekers with no penalties. |

**Experience Enhancers:**
- Compassionate language and an easy "I need a different time" path.
- Auto-refund to mobile money with instant confirmation and a "we made it right" credit for Providercaused failures.
- Replacement Providers are shown with "Same price or better" badges.

**Post-Conditions:**
- The booking is Cancelled, Rescheduled or Replaced with a clear financial outcome.
- Both parties' reliability records are updated.

---

## Part IV — Delivery, Safety, Dispatch & Money

### UC-013 — In-Person Service Delivery, Check-In/Out & Proof of Service
**Module:** `delivery-service` · **Primary Actor:** Provider · **Applies To:** All real (in-person) services: home tuition and schooling, in-person counselling, salon and beauty home visits, medical home visits, artisans, landscape, cleaning, on-site repairs
**Core Rules:** R-06, R-07, R-10 · **Compliance:** COMP-DATA, COMP-SAFE · **Related:** UC-009, UC-010, UC-012, UC-015, UC-017, UC-019

**Purpose:** For services performed in someone's home, a venue or a workshop, trust depends on three things: that the right person arrives, that the work happens as described, and that there is evidence of both. This use case defines identity-assured arrival, GPS check-in, a start code that confirms the Seeker and Provider are together, timed work, proof of service and mutual check-out. It also defines the Seeker's experience of safety and professionalism.

**Trigger:** The scheduled start time approaches and the Provider taps "On my way", or arrives at the address.

**Pre-Conditions:**
- A confirmed booking with schedule and address exists.
- The Provider's verification and credentials are current.

**Success Guarantees:**
- Seekers receive the Provider's verified photo, name, ID badge number and live ETA before arrival.
- Provider check-in requires GPS within a defined radius of the address and a photo of the work area where appropriate; a 4-digit start code, shown to the Seeker, is entered by the Provider to begin the timed engagement.
- Time-based services start and stop with a visible timer; the Seeker sees elapsed and remaining time.
- Proof of service is category appropriate: lesson summary and progress notes (education), session-held confirmation without clinical content (counselling), before/after photos (artisans, landscape, cleaning), treatment summary and aftercare note (salon, beauty), visit note stored in the medical record (medical).
- Check-out requires the Seeker's confirmation (tap, code or e-signature) and records final duration; if the Seeker is unavailable, a documented auto-confirmation after a short window applies.
- Safety tools (SOS, share-my-trip, silent alert) are available in the same screen for both parties (UC-015).

**Minimal Guarantees:**
- No timed engagement starts without the start code or an evidenced exception.
- Geo-location is recorded only during the engagement and travel to it, and is never used for other purposes.
- A Provider who arrives with a different person than the verified Provider is refused entry by policy and can be reported; unverified "helpers" are not allowed to perform the service.
- Photos taken in private spaces follow consent: children's faces and intimate areas are never photographed.

**Main Success Scenario:**
1. Provider taps "On my way"; the Seeker sees ETA and verified profile and ID badge number.
2. On arrival, the Provider checks in with GPS and enters the start code the Seeker shows or reads out.
3. The Provider confirms identity for sensitive categories (e.g., presenting the badge) and the Seeker confirms the scope in brief.
4. The timer starts; the Provider delivers the service following category standards.
5. During the engagement, the Provider logs milestones or notes and takes the required proof photos.
6. On completion, the Provider taps "Finish" and summarises work done and recommendations.
7. The Seeker reviews the summary and confirms completion; unresolved issues are flagged immediately rather than later.
8. The system records duration and triggers escrow release per archetype (UC-009/010) and prompts the review (UC-008).

**Alternative & Exception Flows:**
- **A: Seeker Is Not Present at Start:** Provider contacts via in-app call; grace period applies; then UC-012 no-show.
- **B: Start Code Fails or Seeker Has No Phone:** A fallback check via call to the registered number or a printed code from the confirmation SMS is used; the Safety Desk logs the exception.
- **C: Provider Cannot Complete (illness, accident, missing tool):** Partial completion is recorded; the system proposes a continuation visit; fees follow the proportion completed.
- **D: Seeker Disputes the Finished Work at Check-Out:** The Seeker marks "Issue" with a reason and photo; the Provider may fix immediately; if unresolved, UC-017 begins and funds stay in escrow.
- **E: Third-Party Property Access (gated community, security post):** The Seeker pre-registers the Provider's name and badge number with security through the app's visitor pass.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| GPS drift places the Provider outside the radius at a large compound or highrise | A "manual check-in with photo" path and a confirm-by-call fallback prevent false no-shows. |
| Seeker leaves the Provider alone in the home for a long time | Policy allows it only for categories with trust-based entry; guardians must be present for minors; Provider behaviour rules still apply. |
| A Provider asks to extend the work for extra pay | Only through an in-app Variation or overage request approved by the Seeker. |
| Provider is asked by the Seeker to do work outside the booked scope or unsafe work | Provider may decline; unsafe or illegal requests are reported; the Seeker is educated by the app. |
| Network is lost on site | The Provider app queues check-in/out and proofs offline and syncs when back online with original timestamps and GPS. |
| Seeker alleges the Provider was never present but GPS shows presence | Evidence is assembled (GPS trail, code entry, photos, call logs) for UC-017. |

**Experience Enhancers:**
- Friendly arrival notification: "Kofi is 5 minutes away in a Dextro vest."
- A "service passport" showing the work done with photos, notes and next-service recommendation.
- A one-tap tip option after completion.

**Post-Conditions:**
- A time-stamped service record with proofs, duration and confirmations exists.
- Escrow release is triggered or deferred pending dispute.

---

### UC-014 — Virtual Session Delivery, Recording Consent & Connectivity Resilience
**Module:** `virtual-service` · **Primary Actor:** Provider (tutor, instructor, counsellor, consultant) · **Applies To:** Virtual tuition, home schooling, ESL, adult education, counselling, and virtual medical consultations
**Core Rules:** R-06, R-07, R-10, R-11, R-12 · **Compliance:** COMP-DATA, COMP-SAFE · **Related:** UC-009, UC-011, UC-015, UC-022, UC-023, UC-024, UC-025, UC-026, UC-027, UC-034

**Purpose:** Virtual service lets a student in Tamale learn from a tutor in Accra, a diaspora parent sit in on a lesson, a counsellor reach someone who cannot travel. It must also work on patchy data and during power cuts. Dextro's virtual room is the single place where sessions happen: identity-checked, device-checked, optionally recorded with explicit consent, resilient to dropped connections and safe for minors and vulnerable adults.

**Trigger:** The scheduled start of a virtual session approaches, and a participant taps Join.

**Pre-Conditions:**
- A funded virtual booking exists (UC-009).
- Both parties have a device and connectivity; a phone-call fallback number is on file.

**Success Guarantees:**
- The join link is tokenised, time-boxed and tied to authenticated users; guests need approval.
- A device and bandwidth test runs before the session and recommends an audio-only or low-bandwidth mode if needed.
- Rooms include video, audio, chat, screen sharing, shared whiteboard, document sharing, and a lessonmaterials library; low-data mode reduces video quality automatically.
- Recording is off by default; any recording requires explicit, logged consent from all participants (guardian for minors) and is never allowed for counselling or medical consultations unless the Seeker explicitly opts in and the clinical policy allows it.
- If connectivity drops, the session timer pauses after a grace period and a one-tap "call me" bridges to voice; interrupted time is credited or made up per rules.
- For minors, a guardian or approved adult can observe silently; sessions are never private one-to-one video with a minor without these safeguards if the policy for that age requires an observer.
- Attendance and participation signals (join time, duration) feed progress reporting but never video content analysis beyond consented, disclosed purposes.

**Minimal Guarantees:**
- No session runs for a minor without verified guardian consent and the Provider's V3 clearance.
- No participant can be added, recorded or joined without the consent rules of the category.
- Technical failure never causes a Seeker to lose paid time unfairly; credits or make-up time are applied automatically.
- Session recordings, where made, are encrypted, retained for a limited period and accessible only to the participants.

**Main Success Scenario:**
1. Ten minutes before the start, both parties receive a reminder and may run the device check.
2. Participants join via the tokenised link; the system verifies identity and the booking.
3. The room opens with the agenda; recording consent prompts appear if the Provider wishes to record (education only).
4. The Provider delivers the session using the shared whiteboard, documents and materials.
5. If a participant has poor connectivity, the room suggests audio-only mode or a call-me bridge.
6. The timer runs and logs actual duration and attendance.
7. The session ends; both parties confirm completion; the Provider uploads summary/homework/materials.
8. Escrow releases per the archetype rules and the review prompt is issued.

**Alternative & Exception Flows:**
- **A: Participant Cannot Join (power cut, data exhausted):** Auto-reminder, voice call bridge, and a free 10-minute grace window; after that, a reschedule without penalty if the cause is verified or the Seeker's first lapse.
- **B: Provider Connection Fails:** The Provider has 5 minutes to recover; otherwise the session is rescheduled or refunded without penalty to the Seeker and the lapse recorded.
- **C: Misconduct During a Session (inappropriate comment, content or behaviour):** A "Report & Leave" button ends the session, preserves metadata and any consented recording, and escalates to the Safety Desk (UC-015).
- **D: Third Person Appears (e.g., friend of the Seeker):** Allowed if the Seeker discloses; in counselling or medical sessions, unexpected third parties pause the session until consent is clarified.
- **E: Cross-Border Sessions:** Time zones, VAT/tax rules and data-transfer notices are applied as configured. 9. Edge Cases and System Responses

**Experience Enhancers:**
- A friendly virtual waiting room with a short warm-up activity for children.
- Auto-generated session notes (for education only, with consent) that the Provider can edit and share.
- A "low data" badge to reassure families on prepaid data bundles.

**Post-Conditions:**
- A session record (duration, attendance, notes, optional consented recording) exists.
- Escrow release or credit/make-up is initiated.

---

### UC-015 — Safety, SOS & Safeguarding (Minors, Vulnerable Adults & Lone Workers)
**Module:** `safety-service` · **Primary Actor:** Any Dextro user in need · **Applies To:** All categories
**Core Rules:** R-06, R-07 · **Compliance:** COMP-DATA, COMP-SAFE · **Related:** UC-001, UC-003, UC-013, UC-014, UC-017, UC-019, UC-027, UC-034, UC-038

**Purpose:** Dextro puts people into private spaces and sometimes alone with children, so safety is not a feature; it is the foundation. This use case consolidates the safety net: an SOS button for every party, share-my-trip, silent alarms, a staffed Safety Desk, a safeguarding protocol for children and vulnerable adults, and the lone-worker protections that Providers (especially women, evening visits and remote sites) deserve just as much as Seekers.

**Trigger:** A user taps SOS or Report, the Safety Desk receives an automatic anomaly alert, or a Provider misses a loneworker check-in.

**Pre-Conditions:**
- A user is signed in or is a contact on a shared safety link.
- The Safety Desk is staffed during service hours and escalates to on-call after hours.

**Success Guarantees:**
- An always-visible SOS control during engagements triggers an immediate alert with location, booking details and a voice-call connection to the Safety Desk.
- A silent SOS (e.g., press power button five times or a decoy "pause" screen) is available.
- Contacts nominated by the user receive a share-my-trip link during in-person engagements.
- Safeguarding reports about a child, vulnerable adult or Dextro staff are accepted by any channel (app, call, SMS, WhatsApp) and are triaged within 15 minutes for urgent matters.
- The Safety Desk can call the user, dispatch a verified Rider/security partner, notify emergency services (e.g., 112 and relevant services), and contact the Guarantor where a Provider or Rider is implicated.
- The Safeguarding Lead can suspend a Provider instantly pending investigation without prejudice, and preserve evidence.
- Providers have a Lone Worker mode with scheduled check-ins and auto-alert if they fail to check in.

**Minimal Guarantees:**
- An SOS is never ignored or rate-limited; false alarms are handled kindly, never punished unless malicious and repeated.
- Child safeguarding concerns are escalated to the relevant statutory authorities as required by law; Dextro never investigates alone nor discourages reporting.
- Both Seekers and Providers can leave an unsafe engagement immediately without financial penalty; investigation determines fault later.
- Safeguarding records are confidential and accessible only on a need-to-know basis.

**Main Success Scenario:**
1. A user triggers SOS (or the system detects a missed lone-worker check-in or crash/fall signal).
2. The system sends location, engagement details and identities to the Safety Desk and opens a call to the user.
3. The Safety Desk agent confirms the situation and urgency and, if serious, contacts emergency services and any emergency contacts.
4. The agent informs the other party if appropriate and instructs on safe withdrawal.
5. The engagement is flagged and escrow is frozen pending review.
6. A case is opened; evidence (GPS trail, messages, call logs, photos) is preserved.
7. The Safeguarding Lead decides on suspension, support to affected parties, and mandatory external reporting.
8. Outcome is communicated to the affected party and, where appropriate, to the Provider; follow-up support is offered (counselling referral, legal aid information).
9. Lessons learned are fed into training and risk models.

**Alternative & Exception Flows:**
- **A: Child Disclosure or Suspected Abuse:** The Safeguarding Lead is paged immediately; the app shows the reporter a calm confirmation; the guardian is informed unless informing them would increase risk; statutory reporting follows law.
- **B: Provider Is the Alleged Victim (harassment by a Seeker):** The Seeker is blocked and reviewed; the Provider receives support; no penalty to the Provider's ranking for cancelled bookings.
- **C: Allegation Is Unfounded or Malicious:** Outcome recorded; a Provider cleared of wrongdoing is reinstated with an apology and ranking restored.
- **D: Alert From Area With No Network:** The app caches and sends on reconnection; Safety Desk attempts voice/SMS to the contact numbers.
- **E: Emergency Is Medical:** The Safety Desk directs the user to emergency medical care and follows up; Dextro never delays emergency response for administrative steps.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider claims they felt unsafe but offers no detail | The engagement ends without penalty; a welfare check is made; further detail is optional and never required to be paid. |
| Seeker refuses entry to a Provider because the identity does not match | Praised as correct; the Provider is investigated. |
| Provider and Seeker know each other (family, neighbours) | Conflicts-of-interest flags and an optional "know them" declaration. |
| Repeated false SOS from one account | Support outreach first; escalating response only for deliberate abuse. |
| Hostile or intoxicated Seeker | Providers may leave immediately; the Seeker is flagged and may be banned. |
| Allegation involves a Rider handling a device with sensitive photos | Evidence handling follows privacy protocols and law enforcement referral; the Guarantor is engaged (UC-019). |

**Experience Enhancers:**
- Friendly safety onboarding with a short video and a practice SOS drill.
- A "Verified Dextro vest/badge" that Seekers can recognise.
- A visible "we have your back" safety summary at the top of each booking.

**Post-Conditions:**
- An incident record exists with evidence and outcome.
- Affected Providers/Seekers are supported and any enforcement is logged.

---

### UC-016 — Courier Dispatch, Distance-Based Rider Fee & Leg-Based Payout
**Module:** `dispatch-service` · **Primary Actor:** Rider · **Applies To:** Custody Orders: laundry, garments, device repairs, beauty products, and other pickupand-return work
**Core Rules:** R-03, R-04, R-08, R-09, R-11 · **Compliance:** COMP-DATA, COMP-PAY, COMP-ROAD · **Related:** UC-002, UC-009, UC-012, UC-017, UC-018, UC-019, UC-030, UC-035

**Purpose:** Dextro retains Laundex's leg-based Rider model and extends it: a pickup leg takes an item from the Seeker to the Provider, a return leg brings it back, and each leg is paid when its own handoff is verified, independent of what the Seeker later decides about quality. For devices and high-value items, tamper-evident bags, photo and serial capture, and a signed handoff protect Riders and Seekers alike.

**Trigger:** A Provider accepts a Custody Order that requires pickup, or a Seeker books a return delivery.

**Pre-Conditions:**
- A funded Custody Order exists with Provider acceptance (UC-009).
- At least one verified Rider is available within range.

**Success Guarantees:**
- Leg fee = platform-computed road distance × Rider's per-kilometre rate within the GHS 10–30/km band (initial value; configurable), with a minimum fee and waiting-time rules disclosed.
- A pickup Rider is assigned within a target time; Seekers and Providers see the Rider's verified profile and live location during the leg.
- Pickup handoff requires item count/photo, tamper-seal code for devices, serial number or IMEI capture for devices, and Seeker confirmation by code.
- The pickup Rider is paid on the Provider's confirmed intake tally; the return Rider is paid on confirmed delivery to the Seeker (code and signature/photo).
- The return leg is booked by the Seeker only when the Provider marks the order ready; the Seeker may choose Rider, time window and delivery address.
- Both legs are tracked on the same timeline; each leg's Rider fee and 15% commission are computed at release time.

**Minimal Guarantees:**
- A Rider is never paid for a leg without a verified handoff; a Seeker's item is never handed over without the matching code.
- Rider fee for a leg is not delayed by a later quality dispute about the Provider's work.
- Devices are never opened, powered on or tested by Riders; they are handled strictly sealed.
- A Rider cannot alter their rate after a leg is funded.

**Main Success Scenario:**
1. Dispatch matches the nearest eligible Rider using distance, rating, vehicle suitability and item class (e.g., laptop-safe).
2. The Rider accepts the leg within the response window; the pickup fee is finalised from the Rider's published rate.
3. The Rider travels, with live tracking visible to the Seeker.
4. At pickup, the Rider photographs the item(s), captures tamper-seal and serial/IMEI for devices, and the Seeker confirms with the code.
5. The Rider delivers to the Provider; the Provider counts and inspects and confirms the intake tally (UC-030, UC-035) in the app.
6. The pickup Rider's fee is released on the intake confirmation, net of the 15% commission.
7. When the work is done, the Provider marks Ready; the Seeker books the return leg, selecting delivery time and address.
8. The return Rider collects from the Provider with a handoff check, delivers to the Seeker, who confirms by code; the return fee is released net of commission.

**Alternative & Exception Flows:**
- **A: No Rider Available:** The system widens search, offers later windows, allows Seeker self-drop-off/pickup at the Provider, or auto-cancels with refund.
- **B: Rider Cancels En Route:** A replacement is dispatched immediately; any distance already covered is compensated; repeated cancellations affect ranking.
- **C: Seeker Not Present at Pickup or Delivery:** Call attempts, wait time, rebooking; fees follow the no-show rule (UC-012); items are returned to the Provider's safe storage if undeliverable.
- **D: Provider Disputes the Intake Count or Condition:** Evidence photos and sealed-bag codes decide; mismatches go to UC-017 and UC-019 for unresolved loss.
- **E: Item Class Not Allowed (e.g., hazardous, prohibited):** The Rider declines and the case is logged; the Seeker is informed of what is not carried. 9. Edge Cases and System Responses

**Experience Enhancers:**
- Live map tracking with friendly status ("Ama is 8 minutes away with your laundry").
- Rider streak bonuses and clear earnings dashboards.
- Seeker one-tap "same Rider again" if they liked the service.

**Post-Conditions:**
- Leg records with proofs, distances, fees and payouts exist.
- The Custody Order's timeline updates and the next stage proceeds.

---

### UC-017 — Dispute Resolution, Refunds & Ombudsman Review
**Module:** `dispute-service` · **Primary Actor:** Seeker or Provider · **Applies To:** All categories
**Core Rules:** R-03, R-08, R-10 · **Compliance:** COMP-PAY · **Related:** UC-008, UC-010, UC-012, UC-013, UC-015, UC-018, UC-019, UC-038

**Purpose:** Disagreement is inevitable in a platform with many different services. Dextro's promise is a fast, fair, evidence-based resolution that does not leave either party out of pocket for being honest. Disputes cover quality, completeness, no-show, conduct, wrongly charged variations, workmanship defects and warranty claims. Domain reviewers (for example, a senior educator, a master electrician, a licensed clinician) assess technical merits.

**Trigger:** A party taps "Report a problem" or "Dispute", or the system detects a failed milestone or auto-flag.

**Pre-Conditions:**
- A disputable engagement exists and the dispute window is open.
- Escrow components relevant to the dispute are still held or a warranty claim is within the warranty period.

**Success Guarantees:**
- Either party can open a dispute with a reason, evidence and a desired outcome; the system collects automatic evidence (check-ins, photos, messages, timers, logs).
- The other party has 48 hours (24 for urgent) to respond.
- Disputed components are frozen; undisputed components release normally.
- Resolution targets: simple disputes within 3 working days; complex within 10; safety or conduct matters are prioritised.
- Outcomes include full refund, partial refund, redo/repair at Provider cost, replacement Provider at Dextro cost (goodwill), release to Provider, or split.
- An Ombudsman Team reviews appeals; decisions are explained in writing and tied to evidence.
- Dispute outcomes feed Trust Scores fairly and are retained permanently.

**Minimal Guarantees:**
- No Provider is paid for unverified work in a disputed component; no Seeker is refunded without evidence review.
- Counselling and medical disputes are handled by clinicians and restricted staff; clinical content is not exposed to general reviewers.
- Retaliation against a party for opening a dispute is prohibited and enforced.
- Domain reviewers are independent of the parties and disclose conflicts.

**Main Success Scenario:**
1. Claimant selects the engagement and problem type (quality, completeness, no-show, conduct, safety, price, other).
2. The system pre-fills automatic evidence and guides the claimant to add photos, video and a short description.
3. The Dispute Service notifies the respondent and asks for their account within the response window.
4. Early resolution is offered: the system suggests fair remedies (redo, partial refund) that both can accept with one tap.
5. If unresolved, a reviewer examines the evidence, optionally consults a domain reviewer, and may request an inspection.
6. The reviewer issues a decision with reasons and remedies.
7. The Escrow Service executes the outcome and notifies all parties.
8. Either party may appeal once to the Ombudsman Team within 7 days with new evidence.
9. The final outcome is recorded; the review state (UC-008) updates accordingly.

**Alternative & Exception Flows:**
- **A: Respondent Does Not Reply:** The decision proceeds on the available evidence with a clear notice and a reopening path if good cause is shown.
- **B: Safety or Criminal Conduct Alleged:** The case is moved to UC-015 and law enforcement referral where necessary; the dispute is paused for that part.
- **C: Quality Dispute Between a Child's Progress and a Tutor:** A domain reviewer examines lesson notes, assessments and attendance; outcomes may be a free trial lesson with another tutor, partial refund, or no change if evidence shows delivery.
- **D: Workmanship Defect After Completion:** Warranty claim: the Provider must repair at their cost within a stated period; if they fail, a replacement trade is dispatched and the cost is recovered from the retention or the Provider's future earnings.
- **E: Both Sides Make Plausible Claims With Little Evidence:** A split outcome or goodwill resolution within the platform's policy and a note for future evidence requirements.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Dispute opened long after the window | Refused for ordinary disputes; allowed for safety, fraud or warranty items within warranty. |
| Seeker threatens a negative review to force a refund | Logged; a review hold applies until the outcome. |
| Provider alleges a Seeker's false claim | Evidence checks may result in warnings or restrictions for abusers. |
| Evidence is edited or fabricated | Metadata checks; confirmed fabrication leads to enforcement (UC-038). |
| Currency or payment method prevents refund to the original source | Refund to the wallet or an alternative method with the Seeker's consent. |
| Insurance-type loss emerges (lost item) | Redirects to UC-019 so the Seeker is refunded first and fault is resolved separately. |

**Experience Enhancers:**
- Plain-language progress tracker ("We've received your evidence; the Provider has until Friday to respond").
- Quick-fix suggestions before escalation to save time on both sides.
- A follow-up check-in after resolution to ensure the Seeker feels heard.

**Post-Conditions:**
- A dispute case with evidence, decision and executed financial outcome exists.
- Related reviews and trust data are updated.

---

### UC-018 — Provider & Rider Payout Management (Leg- and MilestoneBased, Net of Commission)
**Module:** `payment-service` · **Primary Actor:** Provider or Rider · **Applies To:** All categories
**Core Rules:** R-03, R-04, R-09 · **Compliance:** COMP-PAY · **Related:** UC-002, UC-009, UC-010, UC-016, UC-017, UC-019, UC-038

**Purpose:** Providers and Riders are paid fast, accurately and transparently. Payouts are triggered by verified events: session completed, appointment completed, intake confirmed, delivery confirmed, milestone certified, programme period completed. Dextro deducts its 15% commission (initial rate, configurable per category) from the earnings of the Provider or Rider, never from the Seeker's price, and never on pass-through materials. Payout destinations are mobile money or bank, protected by re-verification and cooling-off.

**Trigger:** An escrow release trigger fires, or the earner requests payout of an available balance.

**Pre-Conditions:**
- A release trigger has occurred for an escrow component.
- The earner has a verified payout destination.

**Success Guarantees:**
- Each payout shows gross, commission, adjustments (tips, bonuses, penalties), taxes if applicable and net, with a clear reference to the engagement.
- Payouts to mobile money are credited within minutes of release (target under 15 minutes); to banks within the next business day.
- Earners can choose instant payout (with a disclosed small fee) or free standard payout.
- Commission is calculated at release time, so changes to the rate never apply retroactively to funded engagements.
- Tips go 100% to the earner.
- Statements, monthly summaries and tax-ready exports are available.

**Minimal Guarantees:**
- Payout destinations cannot be changed silently; changes require re-verification and a 24-hour coolingoff for large amounts.
- Funds under dispute are held; undisputed components pay normally.
- Payouts never exceed the verified release amount; reversals are new ledger entries, never edits.
- An earner with an unresolved fraud flag may have payouts held pending review with notice.

**Main Success Scenario:**
1. A release trigger occurs and the Escrow Service marks the component Released.
2. The Payment Service computes commission, adjustments and net payout.
3. The earner's wallet balance is credited and a notification with an itemised breakdown is sent.
4. The earner chooses instant or standard payout to a verified destination, or leaves the balance for later.
5. The Payment Gateway executes the transfer and returns confirmation.
6. The ledger records the payout with an idempotency key; the statement updates.
7. Failed transfers retry automatically and then alert the earner to fix the destination.
8. Monthly statements and tax reports are generated.

**Alternative & Exception Flows:**
- **A: Payout Destination Fails:** The funds remain safe in the wallet; the earner is prompted to update the destination; retries do not duplicate transfers.
- **B: Chargeback or Reversal After Payout:** Dextro recovers from future payouts per disclosed terms, or covers via the reserve if the Provider is not at fault.
- **C: Earner Wants Daily Payout:** Allowed for verified earners; subject to fraud-risk thresholds.
- **D: Commission Waiver for Promotions:** Applied at release time and shown on the statement.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| SIM swap suspected on payout number | Payout number changes freeze for review and require stronger verification. |
| Earner is under investigation | Payouts for implicated engagements are held; unrelated payouts proceed unless law requires otherwise. |
| Exchange-rate differences for international card payments | The Seeker pays the converted amount; earnings are in GHS at the disclosed rate. |
| Provider disputes the commission amount | Statement transparency and a one-tap query; Finance responds within 2 working days. |
| Provider earns across multiple categories | A unified wallet with per-category statement lines. |
| Government tax rules change | Configuration updated; changes apply only to future payouts. |

**Experience Enhancers:**
- Instant "you've been paid" notification with a celebratory micro-animation.
- Earnings insights ("You earned 18% more this week; your best day was Saturday").
- Savings goals and optional micro-savings features through partners.

**Post-Conditions:**
- A net payout and statement line exist per release.
- Ledger balances reconcile with escrow and gateway records.

---

### UC-019 — Item, Property & Workmanship Protection (Dextro Assurance)
**Module:** `insurance-service` · **Primary Actor:** Seeker · **Applies To:** All categories
**Core Rules:** R-01, R-08 · **Compliance:** COMP-DATA, COMP-PAY, COMP-ROAD · **Related:** UC-001, UC-002, UC-009, UC-010, UC-016, UC-017, UC-035, UC-036, UC-038

**Purpose:** Dextro Assurance is a platform-funded protection for what goes wrong in transit or on site: lost, stolen or damaged items entrusted to Providers and Riders (clothes, garments, phones, laptops), accidental damage to a Seeker's property during an in-home service, and workmanship defects. The Seeker is refunded first, quickly, without having to investigate who is at fault; fault is determined afterwards, and the Guarantor record is used where a crime is confirmed. Dextro Assurance does not cover clinical outcomes, which remain the responsibility of the licensed Provider's professional indemnity.

**Trigger:** A Seeker reports a missing, stolen or damaged item or property, or a Provider/Rider reports a loss in their custody.

**Pre-Conditions:**
- A funded or completed engagement exists in the claim window.
- The Seeker (or guardian) reports the loss/damage with evidence.

**Success Guarantees:**
- Standard coverage caps are disclosed by item class; the Seeker may declare item value at booking (UC009) for higher caps, with a plausibility check.
- The claim is acknowledged in minutes and a decision is made within 3 working days for standard claims.
- Approved claims are refunded in full up to the cap: the escrow fee and the item's verified value, funded from the Dextro insurance reserve, regardless of which party caused it.
- Property damage during in-home service is covered up to a disclosed cap, with photos, a Provider statement and an assessor if needed.
- Fault investigation is separate and may result in recovery from the Provider, enforcement, and criminal referral where warranted.
- The chain-of-custody log, photos, serial/IMEI records, GPS trails and codes form the standard evidence set.

**Minimal Guarantees:**
- The Seeker is never asked to pursue the Provider or Rider themselves to be made whole.
- Providers and Riders are not charged for a loss without a fair process and evidence of fault or negligence.
- The Guarantor record is shared with law enforcement only for a confirmed offence and via formal requests.
- Fraudulent claims are detected and acted on without penalising honest Seekers.

**Main Success Scenario:**
1. Seeker opens Assurance claim from the engagement, selects item/property and describes the loss.
2. Seeker uploads evidence (photos, purchase proof, declared value record, serial numbers).
3. The Insurance Service gathers custody logs and notifies Provider/Rider to respond within 24 hours.
4. An assessor reviews the evidence; for high-value items, a second review applies.
5. A decision is made: approve full, approve partial with explanation, or request more evidence.
6. On approval, the Seeker is refunded from the reserve.
7. A fault investigation starts in parallel: negligence, accident or crime.
8. Recovery or enforcement actions are applied to implicated parties per findings.

**Alternative & Exception Flows:**
- **A: Value Disputed (new vs used, undeclared valuables):** The assessor uses depreciation guidelines and receipts; undeclared high-value items are capped at the standard cap.
- **B: Accident Without Fault:** Covered by the reserve; no penalty applied to the Provider or Rider.
- **C: Crime Suspected:** The Compliance Team assists the Seeker to file a police report; the Guarantor record is used per law.
- **D: Property Damage From a Trade Job:** Assessor may require a repair quote; payment goes to the Seeker or to an approved repairer.
- **E: Claim Related to Device Data Loss:** Data loss is not covered unless due to Provider negligence proven; the Seeker is advised on backups; a warranty remedy may apply.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Inflated or repeated claims | Pattern detection triggers review; honest first-time claimants receive the benefit of the doubt. |
| Item is later found | Claim reversed or adjusted; the Seeker keeps goodwill if already refunded and the item is recovered by the Seeker. |
| Claim is on a minor's item | Guardian submits; Safeguarding is considered if conduct is implicated. |
| Provider disappears with items | Guarantor contact, police referral, immediate refund to the Seeker, and ban. |
| Item value exceeds the cap significantly | Seeker is told the cap and offered optional extra cover at the next booking. |
| Vehicle damage during an auto repair or tow | Garage liability and Dextro cap coordination; the Seeker is refunded the covered part first. |

**Experience Enhancers:**
- A calm, empathetic claims experience with a named handler.
- A "We've got you" summary on every booking explaining cover in one line.
- Optional upgraded cover that Seekers can add for valuable items.

**Post-Conditions:**
- A claim record with decision, payout and fault finding exists.
- Reserve and enforcement ledgers update.

---

## Part V — Growth, Experience & Access

### UC-020 — Referral, Share Links & Community Growth Engine
**Module:** `growth-service` · **Primary Actor:** Seeker or Provider · **Applies To:** All categories
**Core Rules:** — · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-003, UC-006, UC-021, UC-038, UC-039

**Purpose:** People trust people. Seekers earn rewards when friends join and complete a booking; Providers get a public profile link and QR code to grow their own client base; communities (schools, churches, offices, estates) can be onboarded as groups. Attribution is tracked fairly and rewards are paid only after genuine completed engagements.

**Trigger:** A user shares a link/code or a new user signs up using one.

**Pre-Conditions:**
- The referrer has a verified account.
- Referral reward rules are configured.

**Success Guarantees:**
- Each user has a personal referral link and code; each Provider also has a public profile link and QR code.
- Referral rewards are issued after the referred person completes their first paid engagement; both sides benefit (credit for both).
- A group referral mode lets a school, church, estate or workplace offer a shared code with a group benefit.
- Providers' own clients who book via their QR link are labelled "Provider's client" and the Provider keeps the relationship while the platform provides protection.
- Rewards, attribution and balances are visible in a dashboard.

**Minimal Guarantees:**
- Rewards are paid only for genuine, distinct users; self-referral and fake accounts are detected and blocked.
- Referral never exposes the referred person's private data to the referrer.
- Provider referral does not allow Providers to move their clients off-platform; the bonuses are tied to on-platform bookings.

**Main Success Scenario:**
1. The referrer taps Share and selects WhatsApp, SMS, social or QR.
2. The referred person opens the link and registers (UC-003).
3. The Growth Service records attribution.
4. The referred person completes a first paid engagement.
5. The reward is granted to both parties as credit, and the referrer is notified.
6. The referrer sees progress toward milestone bonuses.

**Alternative & Exception Flows:**
- **A: Referred Person Already Has an Account:** No reward; they are told politely, and may still be linked for community offers.
- **B: Group Code Used by Many People:** Group rules and caps apply; organisers see aggregate stats only.
- **C: Provider Bonus for Recruiting Providers:** The reward is paid after the recruit clears verification and completes probation (UC-039).

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Fake accounts or device farming | Device and payment fingerprints; clawback and bans. |
| Referral reward on a refunded booking | Reward reversed if the qualifying booking is refunded in full. |
| Referral across cities or countries | Rewards honoured per the referred person's market rules. |
| Minor shares a code | Rewards require an adult account; minors cannot be rewarded directly. |

**Experience Enhancers:**
- Share cards with a friendly message and the Provider's photo.
- Community leaderboards for schools and estates (opt-in) with charitable giving options.
- Seasonal referral drives with surprise bonuses.

**Post-Conditions:**
- Referral and attribution records exist; rewards granted or reversed.

---

### UC-021 — Loyalty Rewards, Subscriptions, Packages & Gift Credits
**Module:** `growth-service` · **Primary Actor:** Seeker · **Applies To:** All categories
**Core Rules:** R-03 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-003, UC-009, UC-018, UC-020, UC-039

**Purpose:** Dextro should be a pleasure to come back to. Loyalty points reward every completed engagement; packages and subscriptions make recurring needs (weekly tuition, monthly lawn care, fortnightly cleaning, regular salon visits) cheaper and effortless; gift credits let people give Dextro services to loved ones. Rewards are always clear, never expire without notice, and never reduce a Provider's earnings: promotions are funded by Dextro or by Providers who opt in.

**Trigger:** A Seeker completes an engagement, buys a package/subscription/gift, or opens the Rewards page.

**Pre-Conditions:**
- • The Seeker has at least one completed engagement or is purchasing a package or subscription.

**Success Guarantees:**
- Points are earned on every completed paid engagement and for thoughtful reviews, referrals and milestones; redeemable toward future discounts.
- Tiered status (Bronze, Silver, Gold) provides disclosed perks such as priority support, free reschedules, and early access.
- Packages (e.g., 10 lessons, 5 cleaning visits) are bought once, escrowed for the package, and released per completed session.
- Subscriptions auto-renew with clear reminders and a one-tap pause or cancel.
- Gift credits can be bought and sent via WhatsApp/SMS with a personal message.
- Provider-funded promotions (e.g., "first lesson half price") are opt-in and clearly labelled.

**Minimal Guarantees:**
- Provider earnings are not reduced by Dextro-funded rewards; Provider-funded promotions are fully opt-in.
- Subscriptions never renew silently; every renewal is preceded by a reminder and is cancellable.
- Points never vanish without notice; account closure forfeits unredeemed points per disclosed terms.
- Gift credits are refundable to the buyer if unclaimed after a stated period.

**Main Success Scenario:**
1. On completion of an engagement, the Growth Service credits points and updates the tier progress.
2. The Seeker sees points, perks and next-tier progress in the Rewards page.
3. The Seeker redeems points at checkout (UC-009) as a discount.
4. When the Seeker buys a package, the system escrows funds and creates the session schedule.
5. Subscription renewals send a reminder and, on confirmation or no objection per the rules, charge and renew.
6. A gift giver buys credits, selects a recipient, message and delivery time; the recipient redeems into their account.
7. Milestone rewards (e.g., 10th booking) trigger surprise gifts.

**Alternative & Exception Flows:**
- **A: Package Is Partly Used and Provider Becomes Unavailable:** Unused sessions are reassigned to an equivalent Provider or refunded pro rata.
- **B: Subscription Payment Fails:** A grace period and retry; sessions pause but loyalty status stays.
- **C: Gift Not Redeemed:** After the stated period, the credit is returned to the buyer.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Points abuse via repeated tiny bookings | Minimum spend and fraud rules for earning. |
| Package refund after partial use | Pro rata with disclosed discount recapture rules. |
| Seeker moves city | Packages are portable where Providers exist; otherwise refunded pro rata. |
| Tier downgrade | Gentle notice and a grace period to maintain status. |

**Experience Enhancers:**
- Seasonal surprises and personal milestones ("You've completed 20 lessons with Ama!").
- A beautiful, simple rewards screen with confetti and shareable achievements.
- Family accounts that pool points across household members.

**Post-Conditions:**
- Point balances, packages, subscriptions and gift credits are recorded in an append-only ledger.

---

### UC-022 — Accessibility, Language, Low-Bandwidth & Feature-Phone Access
**Module:** `experience-service` · **Primary Actor:** Any user · **Applies To:** All categories
**Core Rules:** — · **Compliance:** COMP-DATA, COMP-LABOUR · **Related:** UC-003, UC-007, UC-014, UC-023

**Purpose:** A service people enjoy is one they can use: in their language, on their phone, on their data budget and with their abilities. Dextro supports English, major Ghanaian languages (initially Twi, Ga, Ewe, Hausa; extendable), voice-led flows, USSD/SMS booking for feature phones, a lightweight PWA, accessible design for visual, hearing, motor and cognitive needs, and low-bandwidth modes for virtual services.

**Trigger:** A user selects a language/accessibility preference, dials the USSD code, or uses low-data mode.

**Pre-Conditions:**
- • Localisation resources and the USSD/SMS gateway are configured.

**Success Guarantees:**
- Core journeys (sign-up, search, book, pay, track, review) are available in all supported languages.
- A USSD/SMS flow lets feature-phone users search by category, book a service and pay by mobile money, receiving confirmations via SMS.
- The app meets WCAG 2.1 AA guidelines, supports screen readers, large text, high contrast, captioning and voice input.
- Low-data mode reduces images and video, caches key screens offline and queues actions for sync.
- Providers can serve Seekers with accessibility needs (e.g., sign-language tutors, home visits for those who cannot travel) and are discoverable for it.
- Support is available through voice call, WhatsApp, SMS and in-app chat.

**Minimal Guarantees:**
- No essential function requires a high-end device or constant connectivity.
- Language and accessibility choices persist across devices and are never treated as sensitive profile data beyond their use.
- Machine translation, where used, is disclosed and never used for clinical or legal consent without human validation.

**Main Success Scenario:**
1. User selects a language at first launch or in settings.
2. The UI and notifications render in that language; voice prompts are offered.
3. A feature-phone user dials the Dextro USSD code and navigates menus to book a service and pay.
4. The system confirms by SMS and provides a shareable booking code.
5. A user with accessibility needs sets their requirements; Discovery adapts and Providers are informed with consent.
6. In low connectivity, the app keeps core data cached and syncs when possible.

**Alternative & Exception Flows:**
- **A: Unsupported Language:** The system falls back to English with simple wording and offers assisted booking via call.
- **B: USSD Session Times Out:** The user can resume via SMS code; the booking state is retained.
- **C: Provider Does Not Meet an Accessibility Request on Arrival:** The Seeker is not charged; the Provider is coached; the case is logged.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Multiple languages in one household | Per-user language preferences within a household account. |
| Illiterate users | Voice-first flows and pictorial icons. |
| Hearing-impaired user booking virtual sessions | Captioning and sign-language Provider filters. |
| Telecom outage | Cached data and queued actions; support contact numbers in the offline screen. |

**Experience Enhancers:**
- Friendly voice prompts in local languages.
- Data-saver rewards and "works offline" badge.
- A kid-friendly mode with simple visuals for learners.

**Post-Conditions:**
- User preferences are stored; accessible channels operate; offline queues sync.

---

## Part VI — Education & Counselling (Category A)

### UC-023 — Smart Private Home Tuition (Virtual & Real)
**Module:** `education-service` · **Primary Actor:** Seeker / Guardian (parent) or Adult Learner · **Applies To:** Category A1 — Smart private home tuition: Virtual and Real (in-person)
**Core Rules:** R-02, R-06 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-LABOUR, COMP-EDU · **Related:** UC-003, UC-009, UC-011, UC-013, UC-014, UC-015, UC-024, UC-025

**Purpose:** A tutor should match a learner's level, curriculum, learning style, language and schedule, not just a subject. This use case covers needs assessment (diagnostic quiz or short interview), smart tutor match, a trial lesson, the lesson cycle (virtual or at the learner's home or tutor's venue), homework and progress tracking, and parent visibility. Virtual lessons use the Dextro virtual room (UC-014); real lessons follow UC-013 with child safeguarding rules. Tuition covers all subjects from primary to tertiary level and exam preparation.

**Trigger:** A guardian or adult learner selects "Find a Tutor", or taps a subject recommendation.

**Pre-Conditions:**
- The learner has a profile (UC-003) with class/level, school curriculum (GES/NaCCA, Cambridge, IB, etc.), goals and any learning needs.
- Verified tutors exist with relevant subject credentials (UC-001).

**Success Guarantees:**
- A diagnostic assessment (short quiz, adaptive questions, optional upload of last report card) places the learner and highlights gaps within 10 minutes.
- The matching engine proposes up to three tutors with reasons (subject mastery, level, language, teaching style, availability, results history) and shows verified credentials.
- A trial lesson (shorter, discounted or free per policy) lets the learner and guardian assess fit; if the fit is wrong, a free re-match is guaranteed.
- Lessons can be single, weekly recurring or packages; mode can mix virtual and real.
- After each lesson, the tutor records a summary, topics covered, homework and a next-step recommendation; guardians see it in their feed.
- Termly progress reports show attendance, topics, assessments and growth against the baseline.
- For minors, in-person lessons require guardian consent, a visible adult in the home, and a V3-cleared tutor; virtual lessons follow the observer/consent rules (UC-014).

**Minimal Guarantees:**
- No tutor teaches a minor without V1, V2 (subject credentials) and V3 clearance.
- Pricing stays inside the tutoring band for the level and mode; escrow is released per completed lesson.
- Learner data (grades, learning needs) is visible only to the assigned tutor and guardian.
- Tutors never solicit private arrangements or contact children outside the platform.

**Main Success Scenario:**
1. Guardian selects the learner, subject(s), level and goal (e.g., BECE, WASSCE, university).
2. The learner takes a short diagnostic; results show strengths and gaps.
3. The system recommends tutors; the guardian compares profiles and sample lessons.
4. The guardian books a trial lesson (UC-009), choosing virtual or real.
5. The trial lesson takes place; both sides give quick feedback.
6. The guardian confirms the tutor and chooses a lesson plan or package; recurring slots are scheduled (UC011).
7. Lessons proceed with the tutor logging summary, homework and next steps.
8. The learner takes periodic mini-assessments; the system shows progress and recommends adjustments.
9. Each lesson triggers the escrow release; at term end, a progress report is issued.
10. The guardian is prompted to rebook, pause, or change tutor.

**Alternative & Exception Flows:**
- **A: Tutor Is a Poor Fit:** The guardian triggers a free re-match without penalty within the first two lessons; the tutor receives coaching feedback.
- **B: Learner Falls Behind or Stalls:** The system suggests more frequent lessons, a different tutor style, or an additional support tutor.
- **C: Exam Cram Mode:** An intensive plan with shorter intervals and past-question drills; pricing stays within band.
- **D: Learner Is a Dyslexic/Special-Needs Child:** Tutors with special-needs credentials are filtered; plans note accommodations; the guardian can share assessments securely.
- **E: Group Tuition (siblings or friends):** A group booking splits cost per learner; each learner's guardian consents; group size is capped.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Guardian disagrees with the tutor's approach | A mediation prompt, a switch option, or a reviewer's input; no penalty. |
| Tutor teaches content outside the verified subject scope | Blocked in listing; complaints investigated; scope corrected. |
| Parent not at home for an in-person lesson with a child | The lesson is blocked: an approved adult must be present or the lesson converts to virtual with an observer. |
| Learner is in a different time zone or country | The time zone is displayed and the plan adapts. |
| Exam-time demand spike | Surge availability tools; no price increase beyond the Provider's set band. |
| Plagiarism or answer-doing by the tutor | Policy: tutors teach, not complete assessed work; abuse leads to enforcement. |

**Experience Enhancers:**
- Gamified learning streaks, badges and celebratory reports for children (with parental control).
- A "Parent Pulse" weekly digest in the guardian's language with simple progress charts.
- Free practice questions between lessons and a "Ask your tutor a quick question" micro-chat (within safe rules).

**Post-Conditions:**
- A learner plan, lesson records and progress reports exist.
- Escrow components are released per lesson.

---

### UC-024 — Smart Home Schooling (Virtual & Real)
**Module:** `education-service` · **Primary Actor:** Guardian (parent) · **Applies To:** Category A2 — Smart home schooling: Virtual and Real
**Core Rules:** R-02, R-06 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-LABOUR, COMP-EDU · **Related:** UC-003, UC-009, UC-011, UC-013, UC-014, UC-015, UC-016, UC-017, UC-023, UC-027

**Purpose:** Home schooling is a full-time or part-time alternative to traditional school: a structured curriculum, a timetable, qualified teachers, assessments and records. Dextro offers a Programme archetype: a termly plan with a lead tutor coordinating subject tutors, delivered virtually, in person at home, or hybrid, with continuity, accountability and standards. Dextro does not replace statutory registration obligations; it helps families meet them with proper records.

**Trigger:** A Guardian selects "Start a Home Schooling Programme".

**Pre-Conditions:**
- A Guardian account and Learner profile exist.
- The Guardian has acknowledged their responsibility for regulatory compliance in their jurisdiction.
- Verified lead tutors and subject tutors exist for the level.

**Success Guarantees:**
- The Guardian chooses a curriculum track (Ghanaian national, Cambridge, IB, American or blended), level and subjects, and a delivery mode.
- A Programme Plan is produced: timetable, subjects, assessment calendar, term goals and holiday dates, adjustable by the Guardian.
- A lead tutor is assigned to coordinate and own the learner's overall progress, with subject tutors added as needed.
- Progress tracking includes continuous assessment, termly exams, portfolio and report cards that Guardians can present to authorities or receiving schools.
- Programme fees are paid per term or per month through escrow with instalments; each month's funds release as scheduled lessons and assessments occur.
- Learning materials are available in a digital library and optional printed packs delivered by Riders (UC016).
- For minors, the home visit and virtual observer rules (UC-013, UC-014) apply; sessions that are long (several hours) require breaks and a guardian check-in.

**Minimal Guarantees:**
- Programmes never promise accreditation Dextro cannot provide; accreditation partners and exam registration pathways are described honestly.
- Every lead and subject tutor is V1/V2/V3 verified; unqualified substitutes are not allowed.
- A Guardian can pause, change tutors or end a Programme with clear refund rules.
- A learner's data is kept for the Programme's needs and handed to the Guardian on exit.

**Main Success Scenario:**
1. Guardian provides learner age/level, previous schooling, goals, special needs, and constraints (work schedule, languages).
2. The system suggests curriculum tracks and a draft weekly timetable.
3. Guardian reviews and customises: subjects, hours, mode (virtual/real/hybrid), exam targets.
4. The system assigns a lead tutor and proposes subject tutors; the Guardian approves after intro calls.
5. The Guardian funds the term (or first instalment) into escrow (UC-009).
6. The Programme starts with a baseline assessment; the lead tutor refines the plan.
7. Daily/weekly sessions proceed; attendance and notes are recorded; homework is assigned.
8. Mid-term and end-of-term assessments occur; report cards are issued.
9. Escrow releases monthly or per milestone; unresolved issues follow UC-017.
10. At term end, the Guardian renews, adjusts, or exits; portability records are provided.

**Alternative & Exception Flows:**
- **A: Subject Tutor Leaves Mid-Term:** A replacement is offered within 3 working days; continuity notes are handed over; the Guardian may approve or refund the affected portion.
- **B: Learner Is Behind Grade Level:** The plan includes a bridging track and flexible pacing.
- **C: Guardian Wants a Hybrid Plan:** The timetable splits virtual and in-person days; travel fees are computed per in-person block.
- **D: Learner Transitions Back to a School:** A transition report and recommended placement assessment are produced.
- **E: Multiple Siblings:** Shared timetable, sibling discount rules, and consolidated reporting. 9. Edge Cases and System Responses

**Experience Enhancers:**
- A beautiful learning dashboard with timetable, achievements and next steps.
- Optional field trips and community events hosted with partners (with safety checks).
- A learner-friendly "my goals" board and celebration milestones.

**Post-Conditions:**
- An active Programme with plan, timetable, records and funded escrow exists.
- Reports and portfolio items accumulate for each term.

---

### UC-025 — Smart English as a Second Language (Virtual & Real)
**Module:** `education-service` · **Primary Actor:** Learner (adult or child via Guardian) · **Applies To:** Category A3 — Smart ESL: Virtual and Real
**Core Rules:** R-02, R-06 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-LABOUR, COMP-EDU · **Related:** UC-009, UC-014, UC-022, UC-023, UC-026

**Purpose:** English proficiency opens doors to study, work and migration. This use case provides placement testing (CEFR A1–C2 style), goal-based pathways (everyday, workplace, academic, IELTS/TOEFL), speaking-heavy lessons with native or fluent instructors, and measurable progress. Virtual lessons suit learners anywhere; real lessons suit conversation practice, children and corporate groups.

**Trigger:** A learner selects "Learn English" or an instructor is recommended after a job-offer or education goal.

**Pre-Conditions:**
- A Learner profile and language goals exist.
- Verified ESL instructors (language qualification, teaching credential or equivalent) exist.

**Success Guarantees:**
- A placement test assesses listening, reading, writing and speaking; the system recommends a level and a pathway.
- Instructors can be filtered by native language, accent, specialisation (business, exam, children), and ability to support learners in the learner's first language.
- Lessons include speaking practice, vocabulary, grammar, listening and pronunciation feedback; speech tools provide optional AI pronunciation feedback, disclosed as automated.
- Progress is measured at milestones with re-tests; certificates of completion are issued where Dextro's programme meets defined standards (not accredited exam results).
- Group classes (up to 6) and conversation clubs reduce cost.
- For exam tracks, mock tests simulate IELTS/TOEFL formats with disclosed non-affiliation.

**Minimal Guarantees:**
- Dextro does not claim to issue official language certifications; learners are guided to authorised test centres for official results.
- AI feedback never replaces instructor assessment of speaking level.
- Children's lessons follow minor safeguards (UC-013, UC-014).
- Learners are never humiliated by tools or instructors; error correction follows a supportive policy.

**Main Success Scenario:**
1. Learner chooses the goal (daily English, work, study abroad, exam) and starts the placement test.
2. The system returns a level and recommended plan with weekly hours.
3. Instructors are suggested; learner books a trial lesson.
4. Lessons begin: warm-up conversation, targeted skills, feedback, homework.
5. Instructors log level descriptors achieved and next focus.
6. Learners practise between lessons via an app (vocabulary, audio tasks).
7. Progress checks occur every 8–12 lessons; the plan is adjusted.
8. On reaching goals or levels, the learner receives a completion certificate and a recommendation for official tests if relevant.

**Alternative & Exception Flows:**
- **A: Learner Has Very Low Literacy:** Speaking-first track with picture-based materials; literacy tutoring (UC-026) is offered.
- **B: Learner Wants Business English for a Specific Industry:** Instructors with that domain and a custom syllabus are matched.
- **C: Learner Prefers an Instructor Who Speaks Their Language:** Filtered; the plan balances immersion.
- **D: Corporate Group Booking:** Employer is the Sponsor; progress summaries (not private notes) go to the employer with learner consent.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Instructor accent complaints | Accent is a filter, not a quality metric; unfair complaints are handled by policy. |
| Learner cheats on a placement test | Tests are indicative; instructors validate level in the first lesson. |
| Edge Case / Condition | System Response |
| Time-zone differences with nativespeaker instructors abroad | Slot-matching shows overlap and local times. |
| Learner wants to record lessons for study | Allowed only with instructor consent and recorded consent logs. |
| Learner has speech impairment | Reasonable adjustments; instructors with relevant experience are matched. |
| Exam date nears and the learner is not ready | Honest readiness report and optional postponement advice. |

**Experience Enhancers:**
- A conversation partner mode for casual practice and "English of the day" micro-lessons.
- Badges for fluency milestones and a shareable certificate.
- Cultural exchange sessions with global learners (with safety rules).

**Post-Conditions:**
- Placement, lesson and progress records exist.
- Certificates and recommendations are issued as appropriate.

---

### UC-026 — Smart Adult Education (Virtual & Real)
**Module:** `education-service` · **Primary Actor:** Adult Learner · **Applies To:** Category A4 — Smart adult education: Virtual and Real
**Core Rules:** R-02 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-LABOUR, COMP-EDU · **Related:** UC-004, UC-009, UC-014, UC-025, UC-039

**Purpose:** Adults learn around jobs, families and tight budgets. This use case supports flexible, respectful learning: adult literacy and numeracy, second-chance WASSCE/BECE preparation, vocational and digital skills, professional exams, and personal development. Schedules are flexible (evenings, weekends), modules are short and stackable, and sponsors (employers, associations, NGOs) can fund learners.

**Trigger:** An Adult Learner selects "Learn something new" or follows a sponsor invitation.

**Pre-Conditions:**
- An Adult Learner profile exists; learner is 18+.
- Instructors with relevant credentials are verified (UC-001).

**Success Guarantees:**
- A goals interview and a skills check build an individual learning plan with milestones.
- Programme formats include one-to-one, small group (up to 12), cohort-based courses and self-paced modules with instructor check-ins.
- Flexible scheduling includes evening/weekend options and pauses for life events.
- Sponsors can fund learners, see aggregate progress and attendance (with consent), and receive completion reports.
- Certificates of attendance/completion are issued; accredited qualifications are described only where a named accreditation partner delivers them.
- Learner dignity is protected: no public comparison of adults, no age shaming; assessment is private.

**Minimal Guarantees:**
- Adult learners can leave a course and receive pro rata refunds as disclosed; data is not shared with sponsors beyond consented fields.
- Instructors hold relevant credentials; vocational courses involving safety (welding, electrical) include verified practical components.
- Costs are transparent; hidden fees are not permitted.

**Main Success Scenario:**
1. Learner chooses a goal (literacy, exam, digital skills, trade skills, career change).
2. The system runs a skills check and proposes a plan with timelines and costs.
3. Learner selects an instructor or cohort; sponsor linkage is added if applicable.
4. Learner books and pays (full, instalment, or sponsor-funded) into escrow.
5. Sessions run virtually or in person with materials and practice tasks.
6. Instructors provide feedback and track competency checklists.
7. Mid-course and final assessments occur; certificates are issued.
8. The system recommends next steps (advanced course, job offers on Dextro, apprenticeships).

**Alternative & Exception Flows:**
- **A: Learner Misses Sessions Due to Work:** Catch-up sessions, recorded summaries (with consent) and extended timelines are offered.
- **B: Sponsor Withdraws Funding Mid-Course:** The learner is offered a payment plan, scholarship pool (if any), or pro rata exit; learning records are preserved.
- **C: Learner Needs Literacy Support Before the Course • A bridging module and a literacy tutor are suggested.:** 
- **D: Learner Wants a Trade Apprenticeship:** The system links to Providers offering apprenticeships and to Job Offers (UC-004) where they qualify.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Learner is older and uncomfortable with technology | Tech-buddy sessions and simplified UI. |
| Learner has caring duties (children present) | Flexible cameras-off options; privacy respected. |
| Edge Case / Condition | System Response |
| Cohort dynamics lead to conflict | Instructor moderation and reporting channels. |
| Instructor offers unaccredited certificates as accredited | Policy violation; enforcement (UC-038). |
| Learner disputes assessment grade | Re-marking by a second assessor. |
| Learner wants to switch from virtual to in-person mid-course | Travel and venue costs are re-quoted before switching. |

**Experience Enhancers:**
- Success stories and peer communities.
- Micro-credentials and digital badges shareable on social and CV.
- A "skills-to-jobs" pathway that connects to Dextro job offers and partner employers.

**Post-Conditions:**
- Learning plan, attendance, assessments and certificates are recorded; sponsor reports are issued where consented.

---

### UC-027 — Smart Counselling (Virtual & Real) — Intake, Risk Screening, Confidentiality & Crisis Escalation
**Module:** `care-service` · **Primary Actor:** Seeker (adult), or Guardian for a minor · **Applies To:** Category A5 — Smart counselling: Virtual and Real
**Core Rules:** R-02, R-06, R-07, R-12 · **Compliance:** COMP-DATA, COMP-SAFE, COMP-HEALTH · **Related:** UC-001, UC-003, UC-009, UC-013, UC-014, UC-015, UC-017, UC-034, UC-040

**Purpose:** Counselling is where trust and safety matter most. Only candidates with a psychology degree (and, per policy, supervised practice) are eligible as counsellors. The service offers a discreet intake, risk screening, matching by concern, language and style, confidential sessions (virtual or in person), a defined duty-of-care protocol for crisis, and clinical supervision. Dextro is a marketplace, not an emergency service; it is clear about what it offers and ensures a safe route to urgent help.

**Trigger:** A client selects "Talk to a Counsellor" or taps the care entry from another service (e.g., a learner's stress).

**Pre-Conditions:**
- The client has an account; the adult accepts counselling terms and privacy notice; for minors, guardian consent is on record (policy-defined exceptions go through the Clinical Lead).
- Counsellors are verified V1/V2/V3, including degree and supervision evidence.

**Success Guarantees:**
- Intake collects reasons for seeking help (optional detail), preferences (gender, language, faith-sensitive approach) and a short validated risk screen, with an immediate safety path if the screen indicates risk.
- Matching suggests counsellors by concern area (anxiety, grief, relationships, academic stress, traumainformed practice, child and adolescent), language, availability, and modality (virtual/in person).
- A first session can be a short consultation to check fit; a free re-match is guaranteed.
- Sessions are private, not recorded, and notes are stored in an encrypted clinical record accessible only to the counsellor (and supervisor as needed); clients can request their records.
- A visible, written confidentiality policy explains the limits: risk of serious harm to self or others, child protection, and legal obligations.
- Crisis protocol: if the client expresses acute risk, the counsellor follows a standard plan: assess, stay with the client, contact emergency services/trusted contacts, notify the Safety Desk and Clinical Supervisor, and document.
- Clinical supervision is mandatory for counsellors on the platform.

**Minimal Guarantees:**
- No counsellor works without verified qualifications and supervision; unlicensed or unqualified persons cannot list as counsellors.
- Dextro never advertises counselling as a substitute for emergency or psychiatric care; a prominent "In crisis? Get help now" control is always visible.
- Confidentiality is protected; disclosures occur only per the stated limits and legal requirements.
- Reviews and ratings for counselling never contain clinical content; session payment descriptors are neutral.
- Counsellors do not provide medical diagnosis or prescribe medication; referrals are made to licensed clinicians (UC-034).

**Main Success Scenario:**
1. Client opens Counselling; a short, gentle intake explains what to expect and privacy limits.
2. The client completes the optional intake and risk screening; if the screen indicates immediate risk, the crisis path shows helplines and a "call now" option, and the Safety Desk is alerted.
3. The Care Service suggests counsellors; the client views profiles (approach, languages, credentials).
4. Client books a session (virtual or in person), pays into escrow, and receives a discreet confirmation.
5. Before the session, the client receives joining instructions and privacy tips (private space, headphones).
6. The counsellor conducts the session in the Virtual room (UC-014) or at an agreed safe venue (UC-013).
7. After the session, the counsellor writes a brief note in the secure record and may suggest next steps.
8. Escrow releases on session completion; the client sees a short check-in and optional feedback (restricted form).
9. Ongoing sessions follow the plan; supervision reviews trends without client names where possible.
10. The counsellor and client agree on closure, referral or continuation.

**Alternative & Exception Flows:**
- **A: Client Is a Minor:** The guardian consents; the counsellor follows child-safeguarding rules; the child's confidentiality is balanced with guardians' rights as law and policy require; mandatory reporting is applied where required.
- **B: Acute Risk of Self-Harm or Harm to Others During a Session:** The counsellor follows the crisis protocol: remain engaged, assess, contact emergency services and designated contacts, notify the Safety Desk, document; the escrow is released for the session; followup care is arranged.
- **C: Client Disclosures of Abuse (Child or Adult):** The counsellor follows legal reporting duties and Dextro safeguarding steps (UC-015); the client is told the limits upfront.
- **D: Counsellor Feels the Case Is Beyond Their Scope:** A warm referral to a psychiatrist, clinical psychologist or medical doctor is made via UC-034 with client consent.
- **E: Client Requests Anonymity:** A display name is allowed; identity is still verified by the platform; the counsellor sees only what they need.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Client misses a session after expressing distress earlier | A compassionate check-in protocol is triggered rather than fee enforcement. |
| Counsellor and client have a prior personal relationship | Conflict-of-interest declaration; rematch. |
| Counsellor shares session content with others | Serious breach; immediate suspension and investigation; enforcement. |
| Client threatens the counsellor | Counsellor may end the session safely; Safety Desk reviews. |
| A school/employer sponsor requests session details | Refused; only attendance counts with consent. |
| Technical failure during a crisis moment | Automatic switch to voice call and Safety Desk notification. |
| Client uses counselling as emergency service | The system clarifies scope, shares emergency numbers and local crisis contacts, and offers the soonest session. |

**Experience Enhancers:**
- A warm, calm UI with a private "check-in" mood journal (client-owned).
- Gentle reminders and aftercare resources (breathing exercises, grounding audio) shared by the counsellor.
- Flexible short sessions for first-timers and a no-pressure "try one session" invitation.

**Post-Conditions:**
- A confidential care record, session log and risk flags (where raised) exist.
- Escrow components are released and supervision logs are updated.

---

## Part VII — Services (Category B)

### UC-028 — Smart Landscape & Horticulture (Design, Installation & Recurring Maintenance)
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B1 — Smart landscape and horticulture
**Core Rules:** R-02, R-10 · **Compliance:** COMP-DATA, COMP-TRADE · **Related:** UC-010, UC-011, UC-013, UC-017, UC-019, UC-031

**Purpose:** Gardens are living work: seasonal, weather-dependent and recurring. This use case covers one-off jobs (design, planting, turfing, tree trimming, irrigation) as Quoted Jobs (UC-010) and recurring maintenance (weekly/monthly lawn care, pruning, pest control) as subscriptions with visit-based escrow. Smart tools help Seekers describe the space (photo, dimensions, sun exposure) and receive suitable plant and design suggestions.

**Trigger:** A Seeker taps "Garden & Landscape" or requests a quote.

**Pre-Conditions:**
- A Seeker account and address exist.
- Verified landscape Providers with horticulture skills exist.

**Success Guarantees:**
- Seekers upload photos and a rough size; the system suggests job types, plant options suited to local climate, and an indicative range, flagged as estimate only.
- A site assessment (free or paid per Provider) precedes the formal quote; quotes itemise labour, plants, soil, equipment and waste removal.
- Recurring plans (weekly, fortnightly, monthly) are priced per visit with a seasonal plan; each visit is verified by check-in and photos and releases escrow.
- Plant health guarantee: replacement of dead plants within a disclosed period if care instructions were followed.
- Tree work and chemicals follow safety rules: tree felling requires an approved Provider, and pesticide use follows regulated products only.
- Green waste disposal is included or priced explicitly.

**Minimal Guarantees:**
- Pesticides and herbicides may be used only by Providers with the appropriate certification, and only registered products, with the Seeker informed of re-entry intervals for children and pets.
- Materials are passed through at receipts; no hidden margins.
- Seasonal and weather delays are logged without penalty.
- Protected or restricted trees and local by-laws are respected; Providers must not fell protected species.

**Main Success Scenario:**
1. Seeker submits photos, area, goals (relaxation, vegetable garden, curb appeal), budget and access.
2. The system proposes job type and shows matching Providers.
3. The Provider conducts a site assessment (UC-013) and measures the space.
4. The Provider issues a quote with phases (design, clearing, planting, hardscape).
5. The Seeker accepts and funds escrow (UC-010).
6. Work proceeds with photo proof; plants are delivered/planted; waste is removed.
7. The Seeker confirms; the retention is held until the establishment period ends.
8. For maintenance, the Seeker chooses a plan; visits are scheduled and verified.
9. Seasonal tips and reminders (watering, fertilising, pruning) are sent.

**Alternative & Exception Flows:**
- **A: Plants Die Due to Drought or Pests:** The Provider assesses cause; replacement per guarantee if care instructions followed; otherwise priced.
- **B: Seeker Wants Organic Only:** Filtered Providers and product policy.
- **C: Heavy Rains Wash Out Work:** No-fault reschedule; remediation priced only if the Provider is at fault.
- **D: Neighbour or Estate Rules Block Work (noise, hours):** The Seeker pre-clears permission; the system warns of local rules.
- **E: Dangerous Tree Near Power Lines:** Escalated to qualified arborists and utility guidance; the job is not accepted by unqualified Providers.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider brings machinery (mowers, chainsaws) | Safety checklist and PPE confirmed in the check-in. |
| Unplanned discovery (snakes, buried pipes) | Stop-work, photo, and variation request. |
| Seeker requests plant species that are invasive or illegal | Blocked with explanation. |
| Recurring plan with a Seeker traveling | Pause/skip with notice; unused visits roll or refund per terms. |
| Water restrictions | Provider adapts plan; no penalty. |
| Chemical use near children or pets | Notice and mandatory re-entry interval message. |

**Experience Enhancers:**
- Before/after photo gallery and a "garden diary" with growth tracking.
- Seasonal plant care reminders and plant identification from photos.
- A "garden club" community for tips and local plant swaps.

**Post-Conditions:**
- A job or recurring plan with visit proofs, releases and warranty records exists.

---

### UC-029 — Smart Salon (Hair, Barbering & Grooming — Home, Studio or Salon)
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B2 — Smart salon (service listing and Job Offers: hair dressers and barbers)
**Core Rules:** R-02, R-04, R-06, R-08 · **Compliance:** COMP-DATA, COMP-COSM · **Related:** UC-006, UC-009, UC-011, UC-013, UC-019, UC-033

**Purpose:** Appointments should respect people's time, hair type, style preferences, skin sensitivities and privacy. This use case supports Appointment-archetype bookings at the Provider's salon, at the Seeker's home, or in a shared studio; style catalogues with photos; duration estimates by style and hair type; product allergy declarations; and recurring appointments.

**Trigger:** A Seeker selects a style or Provider and taps Book.

**Pre-Conditions:**
- • A Seeker account exists; Providers are verified; services and durations are set in listings.

**Success Guarantees:**
- Seekers browse styles by photo and select hair type, length and desired look; the system estimates duration and price within the Provider's published ranges.
- Provider availability considers prep time, processing time and buffers; double-booking is prevented.
- Allergy and sensitivity declarations (e.g., hair dye, relaxers, braids pain, scalp conditions) are captured and acknowledged by the Provider, with a patch test recommendation where relevant.
- Home visits include equipment, hygiene and sanitation standards, with gender-matching options for privacy.
- Extensions and materials: Seeker may bring their own or buy via the Provider/Dextro (pass-through at cost with receipts).
- Escrow releases on appointment completion with a short satisfaction confirmation; retouch window (e.g., 3 days) is disclosed.

**Minimal Guarantees:**
- Hygiene standards are mandatory: sanitised tools, clean capes and towels, single-use items where needed.
- Providers must honour declared allergies; use of products against a declared allergy is a serious breach.
- Pricing stays within band; add-ons require approval in-app.
- Minors' services require guardian presence or consent.

**Main Success Scenario:**
1. Seeker chooses style (from a photo or inspiration) and hair details.
2. The system estimates duration and price and shows Provider slots.
3. The Seeker declares allergies/sensitivities and picks home/salon/studio.
4. Payment is funded into escrow (UC-009); the Provider accepts.
5. The Provider arrives or the Seeker visits; check-in/out is recorded (UC-013).
6. Service proceeds with optional progress photos (with consent).
7. The Seeker confirms satisfaction; tip option; escrow releases.
8. Follow-up care tips and a reminder for the next appointment are sent.

**Alternative & Exception Flows:**
- **A: Style Takes Longer Than Estimated:** The Provider requests an overage extension in-app; the Seeker approves or stops at a completable stage; price stays in band.
- **B: Seeker Dislikes the Result:** A retouch window; if unresolved, UC-017 with before/after photos.
- **C: Allergic Reaction or Scalp Injury:** The service stops; first aid advice; Safety Desk and Assurance (UC-019) are engaged; the Provider's product records are reviewed.
- **D: Group Booking (bridal party, family):** Multi-Provider booking with one payer and combined schedule.
- **E: Seeker Wants a Female/Male Stylist:** A filter is honoured with an explanation about privacy.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider is late due to the prior client overrunning | Live ETA and a goodwill credit when beyond tolerance. |
| Seeker arrives late at the salon | The Provider may shorten service or reschedule per policy. |
| Provider uses unregistered or counterfeit products | Reports lead to product audits and enforcement (UC-038). |
| Seeker requests a style harmful to hair/health (e.g., very tight braids on a child) | Provider is empowered to decline with a note; the app shows safety guidance. |
| Photo of client posted publicly by Provider without consent | Prohibited; consent required for portfolio use; removal and enforcement. |
| Provider's tools fail (power outage) | Reschedule; no penalty; battery-powered alternatives noted in listing if available. |

**Experience Enhancers:**
- Style inspiration boards and virtual try-on tools (clearly labelled illustrative).
- Birthday and festive-season reminders with loyalty perks.
- "Same stylist, same style" quick rebooking.

**Post-Conditions:**
- A completed appointment record, optional photos, ratings and payout exist.

---

### UC-030 — Smart Laundry & Cleaning (Custody Orders and Home Cleaning)
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B3 — Smart laundry and cleaning (Laundex capabilities carried over) with Job Offers for laundry and cleaning workers
**Core Rules:** R-02, R-03, R-04, R-08, R-09, R-10 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-009, UC-016, UC-017, UC-019, UC-021

**Purpose:** Laundex proved the model: band-priced, escrow-protected, leg-based pickup and return. Dextro carries it over unchanged for Custody Orders (wash-and-fold, dry cleaning, ironing, express) and extends it with home cleaning (house, office, post-construction, deep clean) as Appointment/Quoted Job hybrids priced per room, per hour or per square metre within band.

**Trigger:** A Seeker selects Laundry or Cleaning and taps Order Now.

**Pre-Conditions:**
- • Seeker, Provider and Rider verification are complete; band-priced listings exist (GHS 15–100/kg for laundry as the initial band).

**Success Guarantees:**
- Seeker selects service type, estimated weight, special instructions; price = Provider's per-kg rate × weight + Rider legs; commission is drawn from Provider and Rider earnings.
- Intake by the Provider records the actual weight, item count and condition photos; adjustments beyond tolerance need the Seeker's approval (UC-009).
- Status tracking: Picked up, Received, Washing, Drying, Ironing, Ready, Return booked, Delivered.
- The Seeker books the return leg only when the order is Ready; Providers cannot force delivery.
- Home cleaning is booked by scope (rooms, size, add-ons like fridge or oven) with a checklist; cleaners check in/out and provide before/after photos; supplies are included or Seeker-provided per listing.
- Seeker has a review window after delivery or cleaning; Provider fee auto-completes if no dispute is raised.

**Minimal Guarantees:**
- Items are never mixed between customers; each order has unique tags and bag seals.
- Stains or damage existing before service are noted at intake; Provider liability applies for damage during service per UC-017/019.
- Cleaners with access to homes are V3 vetted; keys are handled by a signed key protocol.
- Chemicals are used safely and disclosed when relevant to allergies.

**Main Success Scenario:**
1. Seeker selects service and weight/scope; the system computes the itemised price (UC-009).
2. Seeker funds escrow; Provider accepts; pickup Rider is dispatched (UC-016).
3. Rider collects, tags and seals; Provider confirms intake tally and condition photos; pickup Rider is paid.
4. Provider processes the laundry; status updates push to the Seeker.
5. Provider marks Ready; Seeker books return leg and window.
6. Return Rider delivers; Seeker confirms; return Rider is paid.
7. Seeker accepts or the review window passes; Provider fee releases; ratings are requested.
8. For cleaning: Cleaner arrives, checks in, completes the checklist, uploads photos, Seeker confirms, escrow releases.

**Alternative & Exception Flows:**
- **A: Item Missing or Damaged:** See UC-019: the Seeker is refunded first; fault is investigated separately.
- **B: Stain Not Removed:** The Provider documents attempts; partial refund or re-wash per policy.
- **C: Seeker Wants Express Service:** Express add-on within band and Provider opt-in.
- **D: Cleaner Cannot Access Premises • Documented; no-show/fee rules apply.:** 
- **E: Seeker Needs Regular Weekly Laundry:** Subscription package with fixed pickup windows (UC-021).

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Weight differences between Seeker estimate and Provider scale | Photo of the scale and Seeker approval beyond tolerance. |
| Water or power outage at the Provider | Provider notifies; the order is reassigned or delayed with consent. |
| Garment care label forbids standard wash | The Provider recommends dry cleaning; the Seeker approves the change. |
| Item left in pockets (money, keys, documents) | Found items are logged, photographed and returned; this is a trust moment recorded in the order. |
| Contagious or hazardous laundry | Provider may refuse or apply special handling at disclosed cost. |
| Cleaner damages property | Assurance claim path (UC-019). |

**Experience Enhancers:**
- Real-time washing status and a "fresh and folded" delivery notification.
- Eco-friendly options and eco-points.
- Weekly laundry plans with loyalty perks.

**Post-Conditions:**
- Order/cleaning records, statuses, proofs, payouts and reviews exist.

---

### UC-031 — Smart Artisans — Carpenters, Masons, Electricians, Welders, Plumbers, Tilers, Painters & Fumigators
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B4 (a–h) — Carpenters, Masons, Electricians, Welders, Plumbers, Tilers, Painters, Fumigators
**Core Rules:** R-02, R-04, R-07, R-10, R-11 · **Compliance:** COMP-DATA, COMP-TRADE · **Related:** UC-001, UC-006, UC-010, UC-013, UC-015, UC-017, UC-019, UC-028

**Purpose:** Artisan work is physical, risky and often consequential. This use case applies the Quoted Job engine (UC-010) with trade-specific rules: required credentials and safety, materials rules, inspection points, warranties and emergency call-outs. Each trade has a template: electricians (safety isolation, certificate of compliance where applicable), plumbers (leak tests), masons (curing and inspection), carpenters (measurements and finishing), welders (weld inspection), tilers (surface prep and levelling), painters (surface prep, coats), fumigators (chemical safety and re-entry).

**Trigger:** A Seeker selects an artisan trade, taps "Request a Quote" or "Emergency Call-Out".

**Pre-Conditions:**
- Artisans are verified for V1, V2 (trade certification or portfolio plus references) and V3 for in-home work.
- Trade templates, minimum safety requirements and warranty periods are configured (UC-037).

**Success Guarantees:**
- Seekers can start with a photo/video request and choose scheduled or emergency call-out; emergency Providers respond within a disclosed time.
- Quotes are itemised into labour (within band per unit: hour, day, m², point, linear metre) and materials; materials are bought by the Provider (with receipts) or the Seeker, never marked up beyond the cap.
- Trade-specific safety gates: electricians must isolate power and test; plumbers pressure test; welders protect surroundings; fumigators disclose chemicals and re-entry times and use licensed products.
- Milestones and inspection points are template-driven (e.g., rough-in, first fix, second fix, final test) with photos or readings.
- Warranty periods by trade (e.g., plumbing leaks 90 days, electrical 6 months, painting 6 months, tiling 12 months) are disclosed; faults reported within the period are repaired at the Provider's cost.
- Where required, a completion certificate or test record is issued and stored.
- Multi-trade coordination available for larger projects.

**Minimal Guarantees:**
- Electrical, gas-related and structural work is performed only by Providers with verified relevant credentials; Dextro does not allow unqualified Providers to select those tasks.
- Fumigators use registered chemicals and follow safety rules; occupants are advised before and after.
- Workmanship defects remain the Provider's responsibility during the warranty; Dextro assists enforcement.
- Providers who endanger a Seeker (unsafe wiring, structural shortcuts) are suspended pending inspection.

**Main Success Scenario:**
1. Seeker selects the trade and describes the work with media; the system proposes the trade or trades and flags safety-critical symptoms.
2. Matching artisans respond; for emergencies the system sends alerts to nearest verified artisans.
3. The chosen artisan assesses on site, completes the trade checklist and issues a quote with milestones (UC010).
4. The Seeker funds escrow components; materials deposit is released only against purchase receipts.
5. The artisan executes the work with photos and readings at inspection points; Seekers confirm milestones.
6. Safety tests and final checks are completed and recorded; certificate issued where applicable.
7. The Seeker signs off; retention is held until the warranty snag period or earlier on sign-off.
8. The warranty record is created; rating and review are requested.

**Alternative & Exception Flows:**
- **A: Emergency Call-Out (burst pipe, electrical fire risk, locked-in):** A short emergency diagnosis fee is funded; the Provider makes safe; the main job proceeds as a quoted job; urgent risk is escalated to emergency services first.
- **B: Work Needs Permit or Landlord Consent:** The system reminds the Seeker; the Provider cannot start without confirmation recorded.
- **C: Seeker Provides Own Materials:** The Provider checks suitability and records a materials waiver if the Seeker insists on unsuitable items.
- **D: Provider Brings an Unverified Assistant:** Assistants must be declared and verified; otherwise entry is refused.
- **E: Substandard Work Detected by an Inspector:** The Provider must remedy; unresolved work is re-done by a replacement at the Provider's cost from retention.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider suggests a cheaper but unsafe method | The Seeker's warning in-app; inspector flagged; Provider reviewed. |
| Seeker wants the work off-record for cash and no warranty | Dextro advises against; if the Provider agrees, protections void and the case is flagged. |
| Property is rented and landlord forbids changes | The Seeker confirms permission; otherwise the job is blocked. |
| Hidden defects (asbestos, rotten timber, outdated wiring) | Stop-work, safety advisory and Variation process. |
| Weather prevents painting/tiling cure | Documented delay; no penalty. |
| Welding involves fire hazard in a dwelling | Safety checklist and fire extinguisher presence required before ignition. |
| Fumigation with children, pregnant women, pets in the home | Pre-service questionnaire; the Provider chooses safe methods or declines. |
| Rate of materials inflation | Quote validity period and evidence-based adjustment (UC-010). |

**Experience Enhancers:**
- Visual progress timeline, "before/after" slider and completion certificates.
- Transparent materials estimator to demystify costs.
- "Trusted Artisan of the Month" recognition and pro badges for Providers.

**Post-Conditions:**
- A completed Quoted Job with certificates, warranty, and payouts exists.

---

### UC-032 — Smart Fashion Designing & Dressmaking (Measurements, Fittings, Fabric Custody & Deadlines)
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B5 — Smart fashion designing/dressmaking (and Job Offers: fashion designers, dressmakers)
**Core Rules:** R-02, R-04, R-06, R-08, R-09, R-10, R-12 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-009, UC-010, UC-011, UC-016, UC-017, UC-019, UC-033

**Purpose:** Custom clothing relies on precise measurements, clear design briefs, fabric custody and deadlines tied to events (weddings, funerals, graduations, festivals). This use case manages digital measurement capture, design briefs with reference photos, fabric supply and custody, fitting sessions, milestone payments and deadline protection.

**Trigger:** A Seeker selects "Custom Outfit" or a designer's profile and taps Book.

**Pre-Conditions:**
- • Verified designers/dressmakers with portfolios exist; Seeker has a profile.

**Success Guarantees:**
- Measurement capture by guided photo/video or tape measure with a diagram and a confirmed measurement profile saved to the account (private).
- Design brief includes reference images, fabric type, colour, lining, embellishments, and event date; the designer provides a sketch/mockup or a sample swatch for approval.
- Pricing by garment type within band (per item/style) plus fabric and materials at cost; deposit for materials, milestone for cutting, first fitting, final fitting, and delivery.
- Fabric custody: the Seeker's fabric is photographed and logged; any shortage or wastage is documented.
- Fittings in person at the designer's studio or at the Seeker's home; alterations are included per disclosed limit.
- Deadline protection: if the designer misses an agreed deadline for an event date, compensation rules apply (partial refund or expedited remake at designer's cost) as disclosed upfront.
- Delivery by the Seeker or by Rider legs (UC-016) after final confirmation.

**Minimal Guarantees:**
- Measurements and photos are private and never shared beyond the assigned designer.
- Designers cannot demand extra fabric or charges without in-app variation approval.
- Designs from third-party brands are not copied for sale; designers respect intellectual property.
- Minors' measurements require guardian consent and appropriate fitting practices (guardian present).

**Main Success Scenario:**
1. Seeker selects the garment type and event date; the system shows designers available for that deadline.
2. Seeker provides measurements (guided) and inspiration images and chooses fabric supply (own or designer-sourced).
3. Designer provides sketch/estimate and confirms timeline.
4. Seeker funds escrow (materials deposit and milestones).
5. Fabric is handed over (Rider leg if needed) with condition photos and a custody record.
6. Designer cuts and sews; the first fitting occurs (virtual photo/video check or in person).
7. Adjustments are made; final fitting is confirmed.
8. Garment is delivered or collected; the Seeker confirms; escrow releases; review prompt follows.

**Alternative & Exception Flows:**
- **A: Seeker's Measurements Change (weight change, pregnancy) • Re-measure; adjustments priced fairly; deadline re-negotiated.:** 
- **B: Designer Cannot Meet Deadline:** Early alert; Seeker may accept a new date, switch designers with fabric transfer, or refund the unspent milestones.
- **C: Seeker Provides Insufficient Fabric:** Designer notifies early; options include extra fabric, design change, or lining substitution.
- **D: Garment Fit Is Wrong:** Alteration rounds per policy; unresolved goes to UC-017 with measurement and photos.
- **E: Group Orders (bridal party, uniforms):** Batch ordering with sizes, shared design brief and staged deliveries.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Fabric damaged during cutting | Designer liability and Assurance claim path (UC-019). |
| Seeker changes the design mid-way | Variation with price/time impact approved in-app. |
| Event cancelled | Cancellation per policy with materials already purchased reimbursed. |
| Designer wants to showcase the garment on social media | Needs Seeker consent. |
| Fabric inflation or shortage | Alternative approved by the Seeker. |
| Cultural or religious attire requirements | Designers with relevant expertise are filtered; respect and privacy emphasised. |

**Experience Enhancers:**
- A "digital wardrobe" storing past designs and measurements for quick re-orders.
- Style mood boards, fabric swatch cards and event countdowns with progress updates.
- "Designer spotlight" features and shareable outfit photos.

**Post-Conditions:**
- A garment order with measurement profile, milestones, custody records and final delivery exists.

---

### UC-033 — Smart Beauticians & Beauty Products (Services, Product Catalogue & Safety)
**Module:** `services-catalog` · **Primary Actor:** Seeker · **Applies To:** Category B6 — Smart beauticians/beauty products (and Job Offers: beauticians, beauty products)
**Core Rules:** R-02, R-06, R-08, R-09 · **Compliance:** COMP-DATA, COMP-COSM · **Related:** UC-009, UC-016, UC-017, UC-019, UC-029, UC-034

**Purpose:** Beauty services (makeup, skincare, nails, lashes, waxing, massage) and beauty products require care about skin, allergies, hygiene and product authenticity. This use case supports Appointment bookings and a verified product catalogue where Providers and vendors sell registered products. It includes patch testing, ingredient disclosure, counterfeit prevention and returns.

**Trigger:** A Seeker selects Beauty or a product and taps Book/Buy.

**Pre-Conditions:**
- • Beauticians hold relevant training or certificates (V2); vendors provide product registration evidence where applicable.

**Success Guarantees:**
- Services have disclosed durations, aftercare and contraindications; Seekers complete a short health/skin questionnaire (private) before certain services.
- Patch tests are recommended or required for products that risk reactions.
- The product catalogue lists ingredients, batch numbers, expiry and regulatory registration; counterfeit or unregistered products are removed.
- Product orders are Custody Orders (UC-016): escrow releases on delivery confirmation with a short return window for unopened items.
- Bundles (service + product) are supported with transparent splits.
- Reviews on products and services help Seekers choose.

**Minimal Guarantees:**
- Unregistered, expired or banned products are never listed; skin-lightening or harmful-ingredient products are blocked per regulation.
- Services involving skin contact require hygiene, single-use items where applicable, and consent.
- Medical-grade or clinical aesthetic procedures are outside scope unless the Provider holds the right clinical licence and the listing is under UC-034.
- Minors' treatments need guardian consent and are limited by policy.

**Main Success Scenario:**
1. Seeker explores services/products by concern (acne, makeup, nails) and sees verified Providers/vendors.
2. Seeker completes a skin questionnaire where required and sees any contraindication warnings.
3. Seeker books an appointment or adds products to a basket.
4. Payment is funded in escrow; the Provider or vendor accepts.
5. Service delivered at studio/home (UC-013) or products delivered via Rider.
6. Seeker confirms; escrow releases; product warranty or return window opens.
7. Aftercare guidance and reorder reminders are sent.

**Alternative & Exception Flows:**
- **A: Allergic Reaction After Service or Product:** The Seeker reports; the Provider/vendor must respond; refund and medical referral advice; product batch quarantine if needed; Assurance claim as relevant.
- **B: Product Authenticity Doubt:** Batch and registration checks; removal and investigation if counterfeit.
- **C: Out-of-Stock Product:** Seeker is notified and offered alternatives or refund.
- **D: Seeker Wants a Service Outside Scope (e.g., injectables):** The system declines and guides them to licensed clinical Providers (UC-034).

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Beautician uses unlabelled or decanted products | Violation; enforcement. |
| Edge Case / Condition | System Response |
| Product delivery in heat spoils goods | Packaging standards and a return policy. |
| Unclear ingredient disclosure for sensitive users | Ingredient lists are mandatory; missing lists block publication. |
| Seeker abuse of returns (used product) | Policy requires unopened/unused; evidence photo for returns. |
| Home visit lacks safe space or hygiene | The Provider may decline; the Seeker is informed. |
| Provider recommends harmful or unregulated remedies | Reported and enforced. |

**Experience Enhancers:**
- Personalised skincare routine builder with reminders.
- Sample sizes and first-time bundles.
- Beauty community posts with Provider tips (moderated).

**Post-Conditions:**
- Service/product orders with ingredient and batch records and outcomes exist.

---

### UC-034 — Smart Medical Services (Paramedic Home Visits, TeleConsultations, Triage & Escalation)
**Module:** `care-service` · **Primary Actor:** Patient (Seeker) or Guardian · **Applies To:** Category B7 — Smart medical services (and Job Offers: paramedics)
**Core Rules:** R-02, R-06, R-07, R-12 · **Compliance:** COMP-DATA, COMP-HEALTH · **Related:** UC-001, UC-009, UC-013, UC-014, UC-015, UC-017, UC-019, UC-027, UC-040

**Purpose:** Dextro offers non-emergency medical services through licensed professionals: paramedic home visits (vitals checks, wound care, injections ordered by a prescriber, post-discharge care, health screenings), teleconsultations, referrals to partner facilities and lab sample collection. It is not an emergency service. A triage step ensures that urgent symptoms are redirected to emergency care rather than a booking. Clinical records are protected as sensitive personal data. Dextro does not practise medicine; licensed Providers do, within their scope.

**Trigger:** A patient selects Medical Services and starts triage, or a clinician refers a patient for follow-up care.

**Pre-Conditions:**
- Providers hold valid registration with the relevant health regulator and indemnity cover (V1/V2/V3).
- Clinical Governance Lead has approved the service catalogue, scope limits and protocols.
- Patient consent for health-data processing is obtained.

**Success Guarantees:**
- An emergency check appears first: red-flag symptoms (e.g., chest pain, difficulty breathing, severe bleeding, stroke signs, seizures, suspected poisoning, severe injury) trigger a prominent instruction to call emergency services immediately; the booking flow does not proceed for emergencies.
- The service catalogue lists only what the Provider is licensed and equipped to do; scope-of-practice rules are enforced in listings.
- Visits include identity confirmation, consent, vitals/assessment, treatment per orders or protocols, and a visit note stored in a secure record.
- Prescription-based services (e.g., injections, dressings) require a valid prescription or order from a licensed prescriber, verified by the Provider; Dextro does not allow diagnosis or prescribing by nonqualified Providers.
- Tele-consultations follow UC-014 with clinical-grade privacy; no recording by default.
- Referral pathways to labs, pharmacies and clinics are offered; the patient decides.
- Equipment, sterile supplies and sharps disposal follow protocols; infection control is mandatory.

**Minimal Guarantees:**
- Dextro never replaces emergency care; any indication of an emergency leads to emergency instructions first and the Safety Desk follow-up.
- Providers practise only within their licensed scope; scope breaches are enforced immediately.
- Clinical records are accessible only to the patient, the treating Provider and authorised clinical governance; they are never used for marketing.
- Pricing stays within band; consumables are listed at cost.
- Clinical outcomes are the licensed Provider's professional responsibility; Dextro Assurance does not cover clinical outcomes (UC-019).

**Main Success Scenario:**
1. Patient opens Medical Services; the triage screen asks about red-flag symptoms and presents emergency instructions if any apply.
2. If no red flags, the patient describes the need (e.g., blood-pressure monitoring, wound dressing, postsurgery care, injection, vaccination schedule, elderly care).
3. The Care Service filters Providers by licence scope, language, gender preference and availability.
4. The patient books a home visit or tele-consult and funds escrow (UC-009).
5. Before the visit, the patient completes a short history form and uploads any prescription.
6. The Provider verifies identity, consent and prescription, performs the assessment/treatment and records vitals and notes.
7. The Provider provides aftercare advice and, if needed, a referral; the patient may book a follow-up.
Step. Action
8. Escrow releases on visit completion; a restricted-content feedback form is offered.
9. The visit note is stored securely; the patient can access or export it.

**Alternative & Exception Flows:**
- **A: Red-Flag Condition Found During a Visit:** The Provider stabilises as per protocol, calls emergency services, informs the Safety Desk and escorts to care if safe; the visit is recorded; the fee is released for time spent.
- **B: Prescription Missing or Invalid:** The service requiring it is not performed; the call-out fee rule applies; the patient is guided to a prescriber (tele-consult).
- **C: Patient Is a Minor or Lacks Capacity:** Guardian consent and presence are required; capacity concerns are escalated to the Safeguarding Lead.
- **D: Infectious Disease Suspected:** Infection control, PPE and public-health notification duties apply as required by law.
- **E: Provider Reaches Their Scope Limit:** Referral to a higher level of care; no outside-scope interventions. 9. Edge Cases and System Responses

**Experience Enhancers:**
- Medication and appointment reminders in the patient's language.
- Family care dashboard for elderly parents (with consent) so diaspora children can coordinate visits.
- Health education nuggets and screening reminders.

**Post-Conditions:**
- A medical visit record, consent records and outcomes exist.
- Referrals and follow-ups are scheduled if applicable.

---

## Part VIII — Repairs & Maintenance (Category C)

### UC-035 — Smart Device Repairs (Phone & Laptop) — Diagnosis, Data Privacy, Parts & Warranty
**Module:** `repairs-catalog` · **Primary Actor:** Seeker · **Applies To:** Category C1 — Smart device repairs: phone and laptop (and Job Offers: trained repairers and IT professionals)
**Core Rules:** R-02, R-03, R-04, R-08, R-09, R-10, R-11, R-12 · **Compliance:** COMP-DATA, COMP-PAY, COMP-TRADE · **Related:** UC-002, UC-009, UC-010, UC-016, UC-017, UC-019, UC-038

**Purpose:** People trust repairers with their photos, messages, banking apps and identity. This use case governs a custody-based, diagnosis-first repair: the Seeker describes the fault, a pickup Rider collects the sealed device (or the Seeker drops off), the repairer diagnoses and quotes within the band, the Seeker approves, the repair is done with disclosed part quality, and the device returns with a warranty. Data privacy and anti-theft controls are embedded throughout.

**Trigger:** A Seeker selects Phone or Laptop Repair and describes the fault.

**Pre-Conditions:**
- Repairers are verified V1/V2 (training or certification, bench test) and V3 where home visits occur.
- Seeker acknowledges backup and privacy advice before submitting a device.

**Success Guarantees:**
- Seeker provides device make/model, symptoms, photos/videos; a smart triage suggests likely causes and a price range (non-binding).
- The device is handed over with serial/IMEI capture, passcode handling policy and a condition photo set; the Seeker is advised to back up and sign out of accounts where possible.
- Diagnosis fee (credited if repair proceeds) is disclosed; a formal quote lists parts
- (original/OEM/aftermarket quality grade) and labour within band; the Seeker approves before any repair beyond diagnosis.
- Repair steps are logged; replaced parts are returned if requested; part sources and batch numbers are recorded.
- A functional test checklist is completed and photographed; devices return with a warranty period for the repair and replaced parts.
- Dextro Assurance covers loss/theft/accident in custody (UC-019) but not pre-existing data loss.

**Minimal Guarantees:**
- Repairers are prohibited from accessing personal data (photos, messages, banking apps); device passcodes are used only for testing and are never changed; any data access is a ground for immediate ban.
- Stolen-device screening: serial/IMEI is checked against available blocklists; suspect devices are held and reported to authorities.
- Devices are never sold, disassembled for parts or swapped; any substitution is a criminal matter.
- Quotes are binding unless a Variation is approved in-app.

**Main Success Scenario:**
1. Seeker describes the problem and uploads photos/video; the system suggests probable causes and price ranges.
2. Seeker chooses a repairer and funds the diagnosis fee into escrow; selects pickup or drop-off.
3. The Rider collects the device sealed, capturing IMEI/serial and condition photos; the Seeker confirms with a code.
4. The repairer logs receipt, verifies the seal and serial, and diagnoses.
5. The repairer issues a quote with parts quality and labour; the Seeker approves or declines (UC-010).
6. On approval, the Seeker funds the repair components; the repairer completes the repair and test checklist.
7. The repairer marks Ready; the Seeker books the return leg; the device is delivered; the Seeker verifies functions with a quick checklist.
8. Escrow releases; warranty record is created; the review is requested.

**Alternative & Exception Flows:**
- **A: Seeker Declines the Quote:** The device is returned; the diagnosis fee is paid; return leg is booked.
- **B: Repair Not Possible or Uneconomic:** A written report; the Seeker pays the diagnosis fee only; options for trade-in/recycling are offered.
- **C: Additional Fault Found During Repair:** Variation approval; no further work without consent.
- **D: Device Has a Lock (iCloud/FRP) the Seeker Cannot Prove Ownership For:** The repairer declines; proof of purchase is requested; suspected theft is escalated.
- **E: Warranty Return:** Free re-repair within the period if the same fault recurs; physical or liquid damage voids unless otherwise agreed.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Device returned with scratches or missing parts | Intake/outtake photo comparison decides; Assurance and UC-017. |
| Seeker alleges data was accessed | Audit logs and the repairer's statement; a forensic check if warranted; serious breaches lead to bans and law-enforcement referral. |
| Parts shortage leads to a long wait | The Seeker is notified; may cancel without penalty if beyond the promised time. |
| Aftermarket screen causes touch issues | Part grade disclosure ensures informed consent; remedy per warranty. |
| Seeker wants the device returned unrepaired because of price | Allowed; diagnosis fee applies. |
| Device is water-damaged and fails on return | Pre-repair disclosure of risk and a no-fix/no-fee option if agreed. |
| Seeker asks for data recovery | Separate specialist service with explicit consent, NDA and higher fees. |

**Experience Enhancers:**
- Live repair tracker with photos of key steps.
- Maintenance reminders (battery health, storage) and loyalty perks for repeat Seekers.
- Trade-in/recycle option and e-waste education.

**Post-Conditions:**
- Repair record with custody log, diagnosis, quote, parts, tests and warranty exists.

---

### UC-036 — Smart Automobile Repairs (Mobile Mechanic, Garage Repair, Diagnostics & Towing)
**Module:** `repairs-catalog` · **Primary Actor:** Seeker (vehicle owner/driver) · **Applies To:** Category C2 — Smart automobile repairs (and Job Offers: qualified automechanics/fitters)
**Core Rules:** R-02, R-03, R-04, R-07, R-08, R-10 · **Compliance:** COMP-DATA, COMP-ROAD · **Related:** UC-009, UC-010, UC-011, UC-013, UC-015, UC-017, UC-019, UC-038

**Purpose:** A broken vehicle is a stressful, costly and sometimes dangerous event, and few services suffer more from information asymmetry. Dextro provides diagnosis-first, quote-approved, milestone-escrowed repair, with options for mobile mechanics (roadside and home), garage repair, and towing. Safety-critical repairs (brakes, steering, tyres) have additional checks. Parts are traceable and quality-graded.

**Trigger:** A Seeker selects Auto Repair, Roadside Help or Towing.

**Pre-Conditions:**
- Mechanics and garages are verified (V1/V2: trade certification and bench/diagnostic test; garage registration where applicable).
- Seeker provides vehicle details (make, model, year, plate, symptoms) and ownership/authorisation.

**Success Guarantees:**
- A triage step captures symptoms, warning lights (photo), mileage and urgency; unsafe conditions (smoke, brake failure, fuel leak) show safety guidance and tow options first.
- Roadside assistance: nearby mobile mechanics respond with ETA; a call-out fee is disclosed and funded in escrow; simple fixes (jump-start, tyre change) can be done on the spot.
- Garage repair: diagnosis (fee credited), written quote with parts (OEM/aftermarket/used, with grades) and labour within band, timeline and warranty; Seeker approves before work starts.
- Vehicle custody: condition photos, odometer, fuel level and personal belongings are recorded at dropoff; key handling protocols apply.
- Parts: invoices and part numbers are recorded; replaced parts can be returned to the Seeker.
- Milestones: diagnosis, parts procurement, repair, road test; escrow released accordingly; retention held for a short snag period.
- Warranty by repair type (e.g., 30–90 days or distance); safety-critical repairs include a safety inspection note.

**Minimal Guarantees:**
- No work beyond the approved quote without a Variation approval, except documented safety-critical emergency stops.
- Vehicle theft prevention: vehicle ownership/authorisation is verified; unusual patterns (e.g., repeated plates under different Seekers) are flagged.
- Mechanics must not use the Seeker's vehicle for personal purposes; telematics or mileage checks detect abuse.
- Test drives are limited to a disclosed distance and recorded.

**Main Success Scenario:**
1. Seeker captures vehicle details and symptoms; the system suggests the likely system affected and an urgency level.
2. Seeker picks a mobile mechanic, a garage or a tow; the call-out or tow fee is funded.
3. The mechanic/tow arrives; check-in and vehicle condition photos are recorded (UC-013).
4. Diagnosis is done; the quote is issued with parts grades and labour within band (UC-010).
5. Seeker approves and funds the repair components; parts are purchased with receipts.
6. Repair is performed with milestone photos; a road test is logged.
7. Seeker inspects and signs off; the vehicle is returned or collected; keys and belongings are returned with a checklist.
8. Escrow and retention release per rules; warranty record is created; review requested.

**Alternative & Exception Flows:**
- **A: Roadside Emergency (highway breakdown, accident):** Safety first: advise hazard lights, safe spot, emergency services if injuries; nearest verified mechanic/tow dispatched; Safety Desk monitors vulnerable situations (night, lone traveller).
- **B: Mechanic Can't Fix On Site:** The vehicle is towed to a partner garage with a new quote; the call-out fee is credited if the repair proceeds.
- **C: Seeker Wants Used or Cheaper Parts:** Options and safety implications are disclosed; informed consent is recorded.
- **D: Vehicle Is Financed/Leased:** The Seeker confirms permission where required; warranties may be impacted.
- **E: Garage Holds a Vehicle Over a Payment Dispute:** Not allowed to retain the vehicle without a documented dispute process; UC-017 prioritised; escalated to law enforcement if wrongful retention occurs. 9. Edge Cases and System Responses

**Experience Enhancers:**
- Maintenance reminders (service interval, insurance, roadworthy) and a digital service history.
- A simple vehicle health scorecard after each visit.
- Loyalty perks and membership for roadside assistance.

**Post-Conditions:**
- A repair record with custody log, parts, tests, warranty and payouts exists.

---

## Part IX — Platform Governance, Trust & Privacy

### UC-037 — Admin, Compliance & Category Configuration (Bands, Tiers, Templates & Policies)
**Module:** `admin-service` · **Primary Actor:** Platform Administrator · **Applies To:** All categories
**Core Rules:** R-01, R-04 · **Compliance:** COMP-DATA, COMP-PAY · **Related:** UC-001, UC-004, UC-006, UC-009, UC-010, UC-012, UC-017, UC-018, UC-038

**Purpose:** Dextro spans education, services, repairs and healthcare, and its rules differ by category. This use case is the control room: it lets authorised staff configure price bands, commission rates, verification tiers, cancellation tiers, warranty periods, milestone templates, safety rules and regulatory notices per category, with approvals, versioning and an audit trail so that nothing changes silently and nothing is hard-coded.

**Trigger:** An authorised user opens the Admin console and selects a configuration area.

**Pre-Conditions:**
- The Administrator is authenticated with role-based permissions and multi-factor authentication.
- A change-approval workflow (maker-checker) is configured.

**Success Guarantees:**
- Every configurable item is versioned with effective dates; changes to money, safety or verification rules require two-person approval.
- Price bands are set per category, per delivery mode and, where needed, per city; the initial values are in Appendix E and must be validated by market research before launch.
- Verification tier requirements are set per category (Appendix D), including which credentials, which registries and which clearance checks.
- Policy changes include impact previews (how many Providers, listings and open engagements are affected) before publishing.
- Regulatory notices (e.g., licence rule changes, curriculum changes) can be pushed to affected Providers with deadlines.
- All changes are logged immutably and can be rolled back by a new version.

**Minimal Guarantees:**
- No change applies retroactively to funded engagements; they honour the rules effective at funding.
- No single administrator can alter commission, bands or clearance rules alone.
- Admin actions on sensitive data are restricted, logged and reviewed.
- Emergency safety changes (e.g., suspending a service category) can be applied immediately by designated roles and reviewed afterward.

**Main Success Scenario:**
1. Administrator selects a category and configuration area (bands, tiers, templates, policies).
2. The system shows current values, history and impact preview for a proposed change.
3. Administrator submits the change with justification and effective date.
4. Approver reviews and approves or rejects with comments.
5. On approval, the system schedules the change; affected users are notified with notice periods where required.
6. At the effective time, the new configuration activates.
7. The audit log records who, what, when, why and the diff.
8. Monitoring dashboards track effects (price changes, supply, conversions, disputes).

**Alternative & Exception Flows:**
- **A: Change Would Break Funded Engagements:** The system blocks the change or applies it only to future engagements.
- **B: Regulatory Emergency (e.g., licence rule change, public-health directive):** A fast-track change with post-hoc approval within a defined window.
- **C: Provider Requests a Band Exception:** A Support ticket with evidence; the decision is logged; exceptions are time-bound.
- **D: Configuration Error Detected After Publishing:** Rollback by publishing a new version; affected parties are informed.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Band is tightened below some Providers' current prices | Providers receive notice; prices re-validated on next edit; existing funded engagements unaffected. |
| Commission is changed for a category | Applies from effective date to new engagements; shown transparently. |
| Admin attempts to approve own change | Blocked. |
| Admin account compromised | MFA, session monitoring, auto-lock and immediate revocation procedures. |
| Different cities need different bands | City-level overrides with fallback to the national band. |
| New category launched | Template cloning, tier selection, and legal review before activation. |

**Experience Enhancers:**
- Dashboards that show category health and Provider/Seeker satisfaction to guide decisions.
- Experiments (A/B) tooling for non-sensitive UX features.
- A changelog visible to Providers explaining updates in simple language.

**Post-Conditions:**
- A versioned, audited configuration state exists and is the single source for services.

---

### UC-038 — Fraud, Off-Platform Leakage & Account Enforcement (Warnings, Suspension, Ban & Appeal)
**Module:** `trust-service` · **Primary Actor:** Trust & Safety Analyst · **Applies To:** All categories
**Core Rules:** R-11 · **Compliance:** COMP-DATA, COMP-SAFE · **Related:** UC-001, UC-002, UC-008, UC-016, UC-017, UC-019, UC-020, UC-037

**Purpose:** A trusted marketplace needs consistent, fair enforcement. This use case detects and handles fraud (fake accounts, review rings, payment fraud, stolen devices), off-platform leakage (taking clients or payments outside Dextro to dodge fees and protections), safety violations and policy breaches. Enforcement is graduated, evidence-based and appealable, with a bias to education for first, minor lapses and swift action for serious harm.

**Trigger:** A detection alert, user report, dispute outcome or audit finding creates an enforcement case.

**Pre-Conditions:**
- • Detection signals are configured; enforcement policy tiers are defined (UC-037).

**Success Guarantees:**
- Detection combines rules and models: duplicate identities, device farms, abnormal cancellations, payment anomalies, contact-sharing in chat, repeated off-platform payment requests, review manipulation, geo-spoofing, suspicious device serials.
- Alerts create cases with evidence and risk scores for analyst review; no sanction is automatic for serious cases without human review.
- Graduated actions: educational nudge, warning, temporary restriction, suspension, permanent ban; immediate suspension is reserved for safety and criminal risk.
- Both parties receive notice of actions with reasons (without exposing reporter identity), a clear appeal route and timelines.
- Appeals are reviewed by someone other than the original analyst within a disclosed time.
- Criminal conduct is referred to law enforcement with the Guarantor record when appropriate (UC019).

**Minimal Guarantees:**
- No Provider or Seeker is sanctioned on a model score alone for serious actions; human review is required.
- Reporters are protected from retaliation; their identity is not disclosed to the subject.
- Enforcement is consistent and logged; similar cases receive similar outcomes.
- Banned persons cannot re-register with the same identity, device or Guarantor patterns.

**Main Success Scenario:**
1. A detection signal or report creates a case with evidence attached.
2. The analyst reviews evidence and context, and may contact the subject for their account.
3. The analyst determines the outcome using the enforcement matrix.
4. The system applies the action (e.g., restriction, suspension), adjusts open engagements and notifies the subject with reasons and appeal steps.
5. Affected counterparties are protected (refunds, replacements, reassignments).
6. The subject may appeal within a defined window.
7. The Appeals Panel reviews and upholds, modifies or overturns the decision.
8. Outcomes feed model training and policy updates.

**Alternative & Exception Flows:**
- **A: Provider Asks Clients to Pay Cash Directly:** First reported instance: warning and education; repeated or large-scale: suspension; the Seeker receives guidance on safe booking and goodwill credit if they report.
- **B: Suspected Stolen Device or Vehicle:** The item is held safely; law enforcement is informed; the Rider/Provider is protected by the custody log.
- **C: Mass Review Manipulation:** Reviews are quarantined; scores recalculated; participants are sanctioned.
- **D: Subject Is a Minor or Vulnerable Person:** Safeguarding lead involved; sanctions are protective, not punitive.
- **E: Legal Hold or Court Order:** Data is preserved, accounts handled per instruction, with Legal oversight. 9. Edge Cases and System Responses

**Experience Enhancers:**
- Clear, kind language in warnings and a "how to get back on track" guide.
- A transparency report summarising enforcement trends.
- A rewards system for users who report genuine issues responsibly.

**Post-Conditions:**
- A case record with evidence, decision, action and appeal outcome exists.

---

### UC-039 — Provider Growth, Training, Career Pathways & Retention
**Module:** `talent-service` · **Primary Actor:** Provider · **Applies To:** All categories
**Core Rules:** R-05 · **Compliance:** COMP-DATA, COMP-LABOUR · **Related:** UC-001, UC-004, UC-005, UC-008, UC-020, UC-021

**Purpose:** Providers are the heart of Dextro; when they thrive, Seekers get better service. This use case supports them with training, certification, tooling, financing, recognition and career pathways: an apprentice becomes an artisan, a teaching assistant becomes a tutor, a repairer becomes a shop owner. It also feeds the Job Offer pipeline (UC-004) with progression opportunities.

**Trigger:** A Provider opens the Growth hub or reaches a performance milestone.

**Pre-Conditions:**
- • The Provider has an active account.

**Success Guarantees:**
- A personalised growth dashboard shows earnings trends, ratings, skill gaps and recommended learning paths.
- Micro-courses and certifications are available (safety, customer service, subject upskilling, business basics) with completion badges that feed Trust Scores where relevant.
- Mentorship and apprenticeship matching connect experienced Providers with newcomers; apprentices work under supervision with distinct rates and verification.
- Financial tools: advance on earnings (disclosed fee), equipment financing via partners, savings and micro-insurance options.
- Recognition: monthly awards, seasonal bonuses, top-tier status with priority in Discovery based only on performance (never payment).
- Provider wellbeing: support lines, fatigue and safety nudges, and community forums.

**Minimal Guarantees:**
- Training or financing is optional and never a condition of fair access to bookings beyond mandatory safety/quality modules.
- Earnings advances are fairly priced and capped; no predatory terms.
- Providers can see exactly how performance affects ranking and earnings.
- Provider data used for growth analytics is not shared with third parties without consent.

**Main Success Scenario:**
1. The Provider opens the Growth hub and views insights and recommended actions.
2. The Provider selects a course or certification and completes it on the app.
3. On completion, a badge is added to the profile and the Provider's ranking factors update where applicable.
4. The Provider applies for equipment financing or an earnings advance; eligibility is computed fairly with disclosed terms.
5. The Provider may become a mentor or join an apprenticeship pathway.
6. The system congratulates milestones and suggests the next step (e.g., add a new service, apply for an advanced job offer).
7. Provider retention is monitored; at-risk Providers receive proactive support.

**Alternative & Exception Flows:**
- **A: Provider Wants to Open Their Own Studio/Shop:** A guide and templates for business registration, a shop listing in Dextro and partner financing options.
- **B: Provider Burnout or Safety Concerns:** Support, reduced load suggestions, and a pause mode without ranking penalty for a defined time.
- **C: Provider Leaves Dextro:** Offboarding: payout settlement, data export, reference letter, and farewell survey.
- **D: Apprentice Graduates:** Verification upgrade, price band shift and referral rewards for the mentor.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| Provider relies on financing and cannot repay | Flexible repayment, early support; no harassment. |
| Fake certificates uploaded | Verified at source; enforcement. |
| Mentor exploits an apprentice | Reports and safeguards; mentorship suspended. |
| Language barriers in training | Multilingual and audio courses. |
| Edge Case / Condition | System Response |
| Limited data/time to train | Offline modules and paid training time credits where available. |

**Experience Enhancers:**
- Celebratory milestones and shareable badges.
- Peer communities by trade or subject and annual Dextro Awards.
- Transparent income calculators showing the impact of new skills.

**Post-Conditions:**
- Learning, badge, financing and mentorship records exist; retention actions are logged.

---

### UC-040 — Privacy, Consent Management & Data Subject Rights (Access, Correction, Export, Closure)
**Module:** `privacy-service` · **Primary Actor:** Any account holder · **Applies To:** All categories
**Core Rules:** R-06, R-12 · **Compliance:** COMP-DATA · **Related:** UC-001, UC-003, UC-014, UC-027, UC-034, UC-038

**Purpose:** Dextro processes sensitive personal data: national IDs, biometrics, children's learning records, therapy and health information, locations, device contents and payment details. This use case provides granular consents, transparent notices, and the rights to access, correct, export, restrict, object and erase data, plus account closure that respects legal retention, safeguarding and financial-audit duties.

**Trigger:** A user opens Privacy Settings, changes a consent, or requests export/correction/closure; or a breach/regulatory request occurs.

**Pre-Conditions:**
- • The user is authenticated; additional verification is required for high-risk requests.

**Success Guarantees:**
- A privacy centre shows what data is held, why, who can see it and how long it is retained; consents are granular and revocable (marketing, location sharing, recording, analytics, health data).
- Sensitive categories (health, counselling, children's data) have separate, explicit consents and stricter access controls with all access logged.
- Data export is delivered in a portable format within a disclosed period; correction requests are processed or explained.
- Account closure: soft-close with a cooling-off period; data erased or anonymised unless retention is legally or safety required (financial records, safeguarding cases, enforcement history, Guarantor records); the user is told exactly what is kept and why.
- Guardians control the data of minors; at age of majority, the former minor is given control and a notice.
- Data breaches are handled per policy with timely notifications to affected persons and the regulator.

**Minimal Guarantees:**
- Sensitive data is never used for advertising or sold to third parties.
- Retention periods are minimal and documented; expired data is purged automatically.
- Cross-border transfers (e.g., diaspora sponsors, cloud hosting) comply with applicable law and safeguards.
- Requests are never ignored; refusal is explained with the legal basis and a route to complain.

**Main Success Scenario:**
1. The user opens the Privacy Centre and views data categories and consents.
2. The user changes a consent or requests export/correction/closure.
3. The system authenticates the request (extra verification for export/closure).
4. The Privacy Service compiles or modifies the data and checks retention duties and legal holds.
5. The user receives the export, confirmation of correction, or closure schedule with explanation of retained data.
6. Third parties (processors) are instructed to follow where applicable.
7. The system logs the request, actions taken and timelines for audit.
8. After the cooling-off period, deletion or anonymisation executes and the user is notified.

**Alternative & Exception Flows:**
- **A: Closure Requested With Open Engagements or Disputes:** Closure is deferred until engagements settle; the user can still restrict marketing and visibility immediately.
- **B: Provider Requests Erasure but Has an Active Safeguarding or Enforcement Case:** Data is retained under legal basis; the Provider is told what and why.
- **C: Guardian and Child Disagree on Data Use:** The Safeguarding Lead and DPO assess the child's best interests under policy.
- **D: Third-Party Data Request (police, court):** Verified legal order only; Legal review; minimal disclosure; user notified unless prohibited.
- **E: Breach Occurs:** Containment, assessment, notifications to affected users and the regulator, and remediation.

**Edge Cases:**
| Condition | System Response |
| --- | --- |
| User forgets login and requests export | Alternative verification via ID and live selfie. |
| Request from someone impersonating the user | Strong verification; suspicious attempts are flagged. |
| Deceased user's family requests data | A documented process with legal proof; sensitive data restrictions apply. |
| Voice recordings or session recordings | Deleted per retention schedule or on consent withdrawal unless legally required. |
| User revokes location consent midengagement | The service continues with fallbacks; safety features explain limitations. |
| Guarantor requests removal after Provider closure | Retained for the legal period; contact details restricted. |

**Experience Enhancers:**
- A friendly privacy dashboard with clear toggles and plain-language explanations.
- "Privacy checkups" a few times a year with one-tap actions.
- Transparency into who accessed data and why (for sensitive records).

**Post-Conditions:**
- Consents, rights requests, closures and breach records are auditable.

---

## Appendix D — Category Coverage Matrix

| Category | Archetype | Delivery | Price Unit | Tiers | Use Cases | Job Offer |
| --- | --- | --- | --- | --- | --- | --- |
| A1 Smart private home tuition — virtual / real | Session, Programme | Virtual; Real (home or venue) | Per hour; package | V1 V2 V3 | UC-009, 013, 014, 023 | Teachers/instructors, all subjects |
| A2 Smart home schooling — virtual / real | Programme | Virtual; Real; hybrid | Per term/month; per hour | V1 V2 V3 | UC-009, 013, 014, 024 | Teachers/instructors, all subjects |
| A3 Smart ESL — virtual / real | Session, Programme | Virtual; Real | Per hour; group; package | V1 V2 (V3 if minors) | UC-014, 025 | Teachers/instructors |
| A4 Smart adult education — virtual / real | Programme, Session | Virtual; Real | Per hour; per course | V1 V2 | UC-014, 026 | Teachers/instructors |
| A5 Smart counselling — virtual / real | Session | Virtual; Real (safe venue) | Per session | V1 V2 V3 + supervised practice | UC-014, 015, 027 | Candidates with a psychology degree |
| B1 Smart landscape and horticulture | Quoted Job; recurring Appointment | Real (site) | Per day/unit + materials; per visit | V1 V2 V3 | UC-010, 028 | Gardeners |
| B2 Smart salon | Appointment | Real (salon, home, studio) | Per style/service | V1 V2 (V3 home) | UC-009, 029 | Hair dressers and barbers |
| B3 Smart laundry and cleaning | Custody Order; Appointment | Pickup-andreturn; Real | Per kg; per scope | V1 (V3 cleaners) | UC-009, 016, 030 | Laundry/cleaning workers |
| B4 Smart artisans (carpenters, masons, electricians, welders, plumbers, tilers, painters, fumigators) | Quoted Job | Real (site) | Per day/unit + materials | V1 V2 V3 | UC-010, 013, 031 | Carpenters, masons, electricians, welders, plumbers, tilers, painters |
| B5 Smart fashion designing / dressmaking | Custody Order; Quoted Job | Studio; home; pickup-andreturn | Per garment + materials | V1 V2 | UC-009, 010, 016, 032 | Fashion designers, dressmakers |
| B6 Smart beauticians / beauty products | Appointment; Custody Order | Real; delivery | Per service; per product | V1 V2 | UC-009, 016, 033 | Beauticians, beauty products |
| B7 Smart medical services | Appointment; Session | Real (home visit); Virtual | Per visit; per consult | V1 V2 V3 + licence | UC-013, 014, 034 | Paramedics |
| C1 Smart device repairs — phone, laptop | Custody Order + Quoted Job | Pickup-andreturn; drop-off | Diagnosis fee + quote | V1 V2 | UC-010, 016, 035 | Trained repairers; IT professionals |
| C2 Smart automobile repairs | Quoted Job (+ custody) | Mobile; garage; tow | Call-out + quote | V1 V2 | UC-010, 013, 036 | Qualified automechanics (fitters) |

## Appendix E — Initial Price Bands & Policy Defaults

| Category / Unit | Band (GHS) | Notes | Status |
| --- | --- | --- | --- |
| Laundry — per kg | 15 – 100 | From Laundex | Carried over |
| Rider — per km | 10 – 30 | From Laundex; per leg | Carried over |
| Tuition (virtual) — per hour | 30 – 250 | By level; exam prep higher end | Illustrative |
| Tuition (real) — per hour | 40 – 350 | Plus travel fee within band | Illustrative |
| Home schooling — per teaching hour | 40 – 300 | Programme priced per term | Illustrative |
| ESL / adult education — per hour | 30 – 300 | Group classes priced per learner | Illustrative |
| Counselling — per 50-minute session | 100 – 500 | Virtual and real | Illustrative |
| Landscape — labour per day | 100 – 500 | Plus materials at cost | Illustrative |
| Artisan trades — labour per day | 120 – 700 | Specialist trades toward upper end | Illustrative |
| Salon / beauty — per service | 30 – 800 | Wide range by style/treatment | Illustrative |
| Dressmaking — per garment (labour) | 80 – 2,500 | Fabric separate | Illustrative |
| Paramedic home visit — per visit | 100 – 600 | Consumables at cost | Illustrative |
| Tele-consultation — per consult | 50 – 400 | By Provider class | Illustrative |
| Phone / laptop repair — labour per job | 30 – 800 | Diagnosis fee credited on repair | Illustrative |
| Auto repair — labour per hour | 50 – 400 | Call-out and tow fees separate | Illustrative |

| Policy | Initial Value |
| --- | --- |
| Platform commission | 15% of each earner's own share, at release time; configurable per category; none on pass-through materials; none on tips |
| Provider response windows | Urgent 30 minutes; standard 4 hours |
| Seeker review window after delivery | 48 hours for Custody Orders; 24 hours after session/appointment; milestone review 48 hours |
| Retention on Quoted Jobs | Up to 10% until the snag period ends or sign-off |

## Appendix F — Technical Architecture Mapping

| Module | Responsibility |
| --- | --- |
| `identity-service` | V1/V2/V3 verification workflows, Guarantor, credentials, Seeker and Dependant profiles, consents (UC-001 to 003) |
| `talent-service` | Job offers, applications, assessments, onboarding, growth (UC-004, 005, 039) |
| `provider-service / discoveryservice` | Listings, bands, availability; geo and fit-based matching, smart intake (UC-006, 007) |
| `reputation-service` | Reviews, trust scores (UC-008) |
| `order-service / schedulingservice` | Engagement state machine for five archetypes, quotes, variations, calendars, reminders, cancellations (UC-009 to 012) |
| `delivery-service / virtualservice` | GPS check-in, codes, proofs; WebRTC-based rooms with low-bandwidth modes, consent logging (UC-013, 014) |
| `safety-service` | SOS, lone-worker, safeguarding cases, Safety Desk console (UC-015) |
| `dispatch-service` | Rider matching, routing, custody logs, leg payouts (UC-016) |
| `dispute-service / insuranceservice` | Disputes, Ombudsman, Assurance claims and reserve (UC-017, 019) |
| `payment-service / escrowservice` | Append-only ledger, components, commissions, payouts (UC-018) |
| `growth-service / experienceservice` | Referral, loyalty, packages, subscriptions, language, accessibility, USSD/SMS (UC-020 to 022) |
| `care-service` | Triage, risk screening, clinical and counselling records with field-level encryption (UC027, 034) |
| `admin-service / trust-service / privacy-service` | Configuration, enforcement, consent and data rights (UC-037, 038, 040) |

- One engagement state machine, five archetypes. Session, Programme, Appointment, Custody Order and Quoted Job share states (Draft, Funding, Confirmed, Scheduled, In Progress, Completed, Disputed, Closed) with archetype-specific sub-states and release rules, so new categories are configuration plus templates, not new code paths.
- Escrow ledger. An append-only, idempotency-keyed ledger tracks components (Provider fee, Rider legs, materials deposit, milestones, retention, call-out). Commission is computed at release time. The Assurance reserve is a segregated balance funded from commission revenue.
- Event bus (NATS or Kafka) carries cross-cutting events (booking funded, check-in, session completed, milestone certified, SOS raised, payout released).
- Verification pipeline runs as asynchronous workers against the Ghana Card partner, credential registries and clearance providers; checks never block the rest of onboarding.
- Geo and matching. A geospatial index supports hard radius and road-distance filtering; ranking is a separate, explainable layer. AI-assisted intake (text, voice, photo) produces suggestions with uncertainty and never final diagnoses; human review remains authoritative for safety, clinical and enforcement decisions.
- Virtual rooms use WebRTC with adaptive bitrate, audio-only fallback and a telephony bridge; recording is off by default and consent-logged.
- Offline-first PWA for Providers and Riders: check-ins, proofs and handoff confirmations queue locally with original timestamps and GPS and sync idempotently.
- USSD/SMS gateway for feature-phone booking and payment (UC-022).
- Security and privacy. Role-based access with least privilege; field-level encryption for clinical, counselling, biometric and ID data; immutable access logs for sensitive records; data-retention jobs; regional hosting and transfer safeguards.

## Appendix G — Cross-Cutting Edge-Case Catalogue

| Condition | Standard Response | Owner |
| --- | --- | --- |
| Mobile-money charge succeeds but callback is lost | Hold in "Confirming payment"; reconcile with the gateway; resolve automatically | UC-009 |
| Duplicate payment or double submit | Idempotency keys; auto-refund or credit | UC-009, 018 |
| Power cut or data loss during a session or visit | Pause timer, voice bridge, offline queue, make-up time; no unfair loss of paid time | UC-014, 013 |
| Flood, heavy rain, strike, road closure | No-fault reschedule for both parties; no penalties | UC-012 |
| Provider becomes unavailable after funding | Replacement offers or full refund; ranking not harmed for genuine emergencies | UC-012 |
| Seeker cannot be reached or located | Call attempts, wait period, documented no-show rules | UC-012, 013 |
| Provider arrives with an unverified person | Entry refused; incident logged; Provider reviewed | UC-013, 015 |
| Request involves a minor without guardian consent | Blocked until consent recorded | UC-003, 015 |
| Acute risk disclosed in counselling or a medical visit | Crisis protocol; emergency services; Safety Desk; documentation | UC-027, 034 |
| Item lost, stolen or damaged | Refund first from Assurance; fault later; Guarantor and police where a crime is confirmed | UC-019 |
| Device or vehicle suspected stolen | Hold safely; report; custody log protects honest Riders and Providers | UC-035, 036, 038 |
| Off-platform payment demanded | In-app warning; report; graduated enforcement | UC-038, 010 |
| Review threats or manipulation | Hold review; flag; moderate; enforce | UC-008, 038 |
| Credential expires or licence suspended | Category suspended for new bookings; open bookings triaged | UC-001 |
| Provider disputes commission or payout amount | Itemised statement; Finance response in 2 working days | UC-018 |
| Platform or gateway outage | Graceful degradation; queued actions; no silent loss; status communication | UC-022, App. F |
| Legal or court request for data | Verified order; Legal review; minimal disclosure | UC-040 |
| Death or incapacity of an account holder | Documented process; funds and data handled per law and proof | UC-040, 018 |
| Language or literacy barrier | Voice-first flows; local languages; assisted booking by phone | UC-022 |
| Conflict of interest (relative, neighbour, same person in two roles) | Declaration; automatic block where a Rider/assessor would serve their own case | UC-002, 005 |

## Appendix H — Assumptions, Open Questions & Next Steps

- Regulation. All statutory and regulatory references are indicative. Counsel should confirm licensing and scope rules for counselling, medical services, electrical work, pesticides/fumigation, vehicle repair and device repair; data-protection registration and cross-border rules; the Assurance reserve structure (self-funded versus an insurance partner); and e-money and escrow arrangements with a licensed institution.
- Medical scope. Which paramedic and tele-consult services are permitted at home, under what supervision and with what indemnity cover, must be fixed by a Clinical Governance Lead and the relevant regulators before the service category is switched on.
- Counselling and minors. The age at which a minor may consent to counselling without a guardian, and the reporting duties that apply, require legal and clinical advice. The specification defaults to guardian consent.
- Verification coverage. Availability of credential registries, police or background clearance and noncitizen identity verification in Ghana should be confirmed with partners; where source verification is unavailable, manual issuer confirmation is the fallback.
- Pricing. Bands in Appendix E (other than Laundex's) are placeholders and must come from market research, ideally per city.
- Phasing. A sensible rollout is: Phase 1 laundry and cleaning, tuition (virtual), device repairs and artisans; Phase 2 salon, beauty, fashion, landscape, in-person tuition, ESL and adult education; Phase 3 home schooling, counselling and automobile repairs; Phase 4 medical services after regulatory clearance. Job Offers run from Phase 1 to build supply ahead of demand.
- Operations. The Safety Desk, Compliance, Clinical Governance, Safeguarding and Ombudsman functions are staffed teams, not just software, and need hiring and training plans.
- Metrics. Define success measures per category (booking completion, on-time rate, dispute rate, repeat rate, safety incidents per 1,000 engagements, Provider earnings and retention, learner outcomes) before launch.
