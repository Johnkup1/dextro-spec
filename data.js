window.DEXTRO_DATA = {
  "meta": {
    "title": "Dextro Use Case Specification",
    "version": "1.0 (Deduplicated)",
    "date": "1 October 2026",
    "basis": "Laundex Use Case Specification v1.0",
    "market": "Ghana (GHS; mobile money; Ghana Card)",
    "status": "Draft for stakeholder review"
  },
  "docControl": {
    "Document": "Dextro — Use Case Specification",
    "Version": "1.0 (draft)",
    "Date": "1 October 2026",
    "Basis": "Laundex Use Case Specification v1.0 (UC-001 to UC-016, 81 pages), expanded from a single laundry marketplace to a multi-category services platform",
    "Primary market": "Ghana (GHS; mobile money; Ghana Card). Designed to be adaptable to other markets through configuration (UC-037).",
    "Scope": "Part A Education (tuition, home schooling, ESL, adult education, counselling; each virtual and real where applicable); Part B Services (landscape and horticulture, salon, laundry and cleaning, eight artisan trades, fashion designing, beauticians and beauty products, medical services); Part C Repairs/Maintenance (phone, laptop, automobile); Job Offers across all categories.",
    "Audience": "Product, engineering, operations, compliance, legal, trust & safety, finance and partner teams"
  },
  "stats": {
    "rawWords": 39584,
    "dedupedWords": 33989,
    "wordsSaved": 5595,
    "reductionPct": 14.1,
    "rawPages": 159,
    "totalUseCases": 40,
    "rawRegWords": 990,
    "dedupedRegWords": 277,
    "regCitationsBefore": 90,
    "regCitationsAfter": 27,
    "intraCellDuplicatesRemoved": 3,
    "redundantHeaderRowsRemoved": 160,
    "redundantTocPagesRemoved": 4,
    "coreRulesHoisted": 12,
    "compliancePacks": 9,
    "redundancyCategories": [
      {
        "area": "Repeated Regulatory Boilerplate",
        "before": "90 repeated statutory references (990 words) across 40 UC tables — including 3 exact intra-cell duplicates (e.g. Labour Act cited twice in UC-004 & UC-005; Children's Act cited twice in UC-027).",
        "after": "9 canonical Compliance Packs (`COMP-*`, 277 words), linked by ID from each UC."
      },
      {
        "area": "Repeated UC Metadata Headers",
        "before": "Every UC repeated an ID, Title, Scope (identical to Module), and Level ('User Goal' on all 40 UCs) table — 160 redundant rows plus 159 running page headers/footers and a Word TOC placeholder.",
        "after": "Single normalized schema per UC: ID, Title, Part, Module, Primary Actor, Stakeholders, Applies To."
      },
      {
        "area": "Duplicated Cross-Cutting Rules",
        "before": "V1 Three-Guarantee Gate, 15% commission, escrow-before-notification, guardian consent, no-fault force majeure, refund-first Assurance, and anti-leakage rules were restated verbatim across 8–16 UCs each.",
        "after": "12 canonical Core Rules (`R-01`–`R-12`), referenced cleanly by tag across every affected UC."
      },
      {
        "area": "Duplicate Index & TOC Listings",
        "before": "Full 40-UC titles appeared 3 times: Word Table of Contents (pp. 3–4), Platform Use Case Index (pp. 7–8), and UC headings.",
        "after": "One single source of truth (`useCases` array) powers navigation, search, matrix links, and Markdown export."
      }
    ]
  },
  "thesis": {
    "intro": [
      "Laundex proved that a trust-and-escrow marketplace can make strangers comfortable trading something personal (clothes) for money. Dextro takes that same discipline and applies it to the services a household actually needs: a tutor for a child, a counsellor for a hard season, an electrician before nightfall, a stylist for Saturday, a paramedic for a parent, a fitter for a stalled car, a repairer for a cracked screen. Different services carry different risks, so Dextro generalises Laundex's engine rather than copying it: one verification framework with tiers that scale with risk, one escrow ledger with release rules that fit each kind of work, one safety net, and one experience that people enjoy coming back to.",
      "Dextro is also a two-sided opportunity engine. Alongside the marketplace, it publishes Job Offers for every category so skilled people (teachers of all subjects, psychology graduates, gardeners, hair dressers and barbers, laundry and cleaning workers, carpenters, masons, electricians, welders, plumbers, tilers, painters, fashion designers and dressmakers, beauticians, paramedics, phone and laptop repairers and IT professionals, and qualified auto-mechanics) can be recruited, assessed, onboarded and grown on the platform. Supply is built deliberately, not hoped for."
    ],
    "retained": [
      "The three-guarantee gate (V1): a verified Ghana Card, a location-identity proof and a mandatory, never-waived Guarantor, applied to every Provider and Rider.",
      "Hard geographic filtering for in-person services: a Provider who cannot reach an address is never shown for it.",
      "Escrow before notification: a Seeker's payment is committed before a Provider is told a booking exists, and moves only on verified events.",
      "Band-enforced, self-set pricing with commission (initially 15%) drawn from each earner's own share, never added on top of the Seeker's price.",
      "Leg-based Rider dispatch and payout for custody orders, now extended to devices, garments and beauty products.",
      "Platform-funded loss protection: the Seeker is refunded first; fault is determined afterwards.",
      "Trust ranking, referral and loyalty engines."
    ],
    "newInDextro": [
      "Five engagement archetypes (Session, Programme, Appointment, Custody Order, Quoted Job) that let one platform serve very different work with the right payment and release logic for each.",
      "Tiered verification (V1, V2, V3): identity, credentials, and safeguarding/clearance, applied by category risk, so a counsellor and a house painter are each vetted for what they actually do.",
      "Virtual and real delivery for education and counselling, with a resilient virtual room built for patchy data and power cuts.",
      "Safeguarding by design: guardian and dependant profiles, child-safety rules for every minor-facing service, SOS, lone-worker protection and a staffed Safety Desk.",
      "Care pathways for counselling and medical services: risk screening, crisis escalation, scope-of-practice enforcement and sensitive-data handling.",
      "Quote-to-milestone engine with variations and retention for trades, landscape and repairs.",
      "Job Offers and Talent Pipeline with assessments, probation, mentoring and career growth.",
      "Experience layer: multilingual and feature-phone access, accessibility, packages and subscriptions, family and sponsor accounts, progress reports, and many small moments of delight."
    ],
    "designPrinciples": [
      "Safety before money; refund before blame. Where safety or loss is in doubt, protect the person first and determine fault later.",
      "Evidence over argument. GPS, codes, timers, photos, custody logs and signed handoffs settle most disagreements without anyone having to prove a negative.",
      "Least data, least access. Sensitive information (health, therapy, children's records, device contents) is visible only to those who need it.",
      "Never leave anyone in silence. Applicants, Seekers and Providers always see a status, a next step and a human route.",
      "Fair to the honest. Policies are graduated and appealable; enforcement targets harm and fraud, not mistakes.",
      "Works on a basic phone and a poor connection."
    ]
  },
  "coreRules": [
    {
      "id": "R-01",
      "title": "Three-Guarantee Gate (V1)",
      "category": "Trust & Identity",
      "summary": "Every Provider and Rider must clear three independent, never-waived checks before activation: verified Ghana Card + live selfie (or passport + work/residence permit for non-citizens), fixed location-identity proof, and a reachable confirmed Guarantor.",
      "details": "Guarantor records are permanent, immutable (replacements create new records), and released to law enforcement only for confirmed offences through formal channels. Strong V2 credentials never substitute for V1.",
      "owner": "UC-001",
      "appliesTo": [
        "UC-001",
        "UC-002",
        "UC-004",
        "UC-005",
        "UC-019",
        "UC-037"
      ]
    },
    {
      "id": "R-02",
      "title": "Tiered Risk Verification (V1–V3)",
      "category": "Trust & Identity",
      "summary": "Verification scales proportionally with category risk: V1 (identity, location, Guarantor) for all Providers/Riders; V2 (source-verified credentials, licences, bench tests) for skilled categories; V3 (clearance & safeguarding briefing) for minors, homes, clinical, or counselling.",
      "details": "Tiers compound and never substitute for one another. Expiry triggers 60/30/7-day reminders and automatic suspension of the affected category on lapse.",
      "owner": "UC-001",
      "appliesTo": [
        "UC-001",
        "UC-004",
        "UC-005",
        "UC-006",
        "UC-023",
        "UC-024",
        "UC-025",
        "UC-026",
        "UC-027",
        "UC-028",
        "UC-029",
        "UC-030",
        "UC-031",
        "UC-032",
        "UC-033",
        "UC-034",
        "UC-035",
        "UC-036"
      ]
    },
    {
      "id": "R-03",
      "title": "Escrow Before Notification & Idempotency",
      "category": "Payments & Escrow",
      "summary": "A Seeker's payment is captured into an append-only, idempotency-keyed escrow ledger before the Provider is notified. Funds release strictly per component on verified events, never retroactively altered by later price/rate edits.",
      "details": "Delayed payment callbacks hold in 'Confirming payment' until gateway reconciliation resolves them. Double-charges auto-refund or credit. Disputed components freeze while undisputed components release.",
      "owner": "UC-009",
      "appliesTo": [
        "UC-009",
        "UC-010",
        "UC-012",
        "UC-016",
        "UC-017",
        "UC-018",
        "UC-021",
        "UC-030",
        "UC-035",
        "UC-036"
      ]
    },
    {
      "id": "R-04",
      "title": "Band-Enforced Pricing & 15% Earner Commission",
      "category": "Payments & Escrow",
      "summary": "Providers and Riders set their own prices server-side within configurable category bands (Appendix E). Dextro's commission (initial default: 15%) is deducted from each earner's own share at release — never added on top of the Seeker's price.",
      "details": "Commission never applies to pass-through materials (with receipts) or tips (100% to earner). Tightened bands never alter already-funded engagements.",
      "owner": "UC-006",
      "appliesTo": [
        "UC-001",
        "UC-002",
        "UC-004",
        "UC-006",
        "UC-009",
        "UC-010",
        "UC-016",
        "UC-018",
        "UC-029",
        "UC-030",
        "UC-031",
        "UC-032",
        "UC-035",
        "UC-036",
        "UC-037"
      ]
    },
    {
      "id": "R-05",
      "title": "Hard Filtering & Zero Paid Placement",
      "category": "Discovery & Trust",
      "summary": "Discovery applies hard eligibility filters first (road distance for in-person, time zone/language for virtual, required V1–V3 tiers, active status). Suspended or ineligible Providers never appear. Paid/sponsored ranking is prohibited.",
      "details": "Rankings are explainable ('Teaches WASSCE maths, speaks Twi, available Tue 5pm') and continuously reflect genuine reviews, punctuality, completion, disputes, and verification depth.",
      "owner": "UC-007",
      "appliesTo": [
        "UC-006",
        "UC-007",
        "UC-008",
        "UC-039"
      ]
    },
    {
      "id": "R-06",
      "title": "Minor Safeguarding & Guardian Consent",
      "category": "Safety & Safeguarding",
      "summary": "No minor (<18) may hold an independent account or book alone. Every minor-facing service requires verified guardian consent (versioned & timestamped), V3-cleared Providers, and an approved adult present or silent observer rules.",
      "details": "Statutory child-protection concerns escalate immediately to the Safeguarding Lead and authorities. Reviews and photos never publish a child's identifying details.",
      "owner": "UC-003",
      "appliesTo": [
        "UC-003",
        "UC-008",
        "UC-009",
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-023",
        "UC-024",
        "UC-025",
        "UC-027",
        "UC-029",
        "UC-032",
        "UC-033",
        "UC-034",
        "UC-040"
      ]
    },
    {
      "id": "R-07",
      "title": "Safety Before Money & Lone-Worker Protection",
      "category": "Safety & Safeguarding",
      "summary": "SOS, silent alarms, share-my-trip, and a staffed Safety Desk operate across every engagement. Either party may leave an unsafe situation immediately without financial penalty; investigation determines fault afterwards.",
      "details": "Providers have Lone Worker check-ins. Unverified 'helpers' are prohibited on site. Acute medical or mental-health crises bypass booking and route straight to emergency services.",
      "owner": "UC-015",
      "appliesTo": [
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-027",
        "UC-031",
        "UC-034",
        "UC-036"
      ]
    },
    {
      "id": "R-08",
      "title": "Refund-First Assurance (Dextro Assurance)",
      "category": "Protection & Disputes",
      "summary": "For lost, stolen, or damaged items in custody or accidental in-home property damage, the Seeker is refunded first from the segregated Assurance reserve; fault investigation and recovery happen separately afterwards.",
      "details": "Excludes clinical outcomes (covered by licensed Providers' professional indemnity) and pre-existing device data loss unless negligence is proven.",
      "owner": "UC-019",
      "appliesTo": [
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-029",
        "UC-030",
        "UC-032",
        "UC-033",
        "UC-035",
        "UC-036"
      ]
    },
    {
      "id": "R-09",
      "title": "Leg-Based Custody & Independent Rider Payout",
      "category": "Dispatch & Logistics",
      "summary": "Custody orders split into separate pickup and return legs, each priced from platform-computed road distance × Rider's per-km band rate (GHS 10–30/km). Each leg pays immediately on verified handoff code/tally, independent of later quality disputes.",
      "details": "Devices travel strictly sealed with tamper-evident bags and serial/IMEI capture; Riders never open or power them on.",
      "owner": "UC-016",
      "appliesTo": [
        "UC-002",
        "UC-016",
        "UC-018",
        "UC-030",
        "UC-032",
        "UC-033",
        "UC-035"
      ]
    },
    {
      "id": "R-10",
      "title": "Evidence Over Argument & No-Fault Force Majeure",
      "category": "Delivery & Operations",
      "summary": "GPS check-ins, 4-digit start codes, timers, photos, custody logs, and offline-queued sync settle disagreements objectively. Weather, floods, power cuts, strikes, or connectivity drops trigger no-fault reschedules or paused timers — never unfair penalties.",
      "details": "Extras and scope changes require approved in-app Variations before work begins, except documented safety-critical emergency stops.",
      "owner": "UC-013",
      "appliesTo": [
        "UC-010",
        "UC-011",
        "UC-012",
        "UC-013",
        "UC-014",
        "UC-017",
        "UC-028",
        "UC-030",
        "UC-031",
        "UC-032",
        "UC-035",
        "UC-036"
      ]
    },
    {
      "id": "R-11",
      "title": "Anti-Leakage & Graduated, Appealable Enforcement",
      "category": "Governance & Integrity",
      "summary": "Demanding off-platform cash, fake accounts, review manipulation, or credential forgery trigger graduated human-reviewed enforcement (nudge → warning → restriction → suspension → ban) with an independent appeal panel.",
      "details": "Voluntary cash tips are allowed; main payments stay in-app. No serious sanction is applied on an automated model score alone. Reporters are protected from retaliation.",
      "owner": "UC-038",
      "appliesTo": [
        "UC-006",
        "UC-008",
        "UC-010",
        "UC-014",
        "UC-016",
        "UC-031",
        "UC-035",
        "UC-038"
      ]
    },
    {
      "id": "R-12",
      "title": "Least Data, Discreet Billing & Granular Privacy",
      "category": "Privacy & Data Rights",
      "summary": "Sensitive records (IDs, biometrics, children's notes, counselling/clinical records) are field-level encrypted with need-to-know access and immutable audit logs. Lock-screen reminders and bank/MoMo descriptors stay neutral ('Dextro Services').",
      "details": "Sensitive data is never sold or used for marketing. Reviews in counselling/medical contexts use restricted forms blocking clinical disclosures. Data access, correction, export, and soft closure are self-service.",
      "owner": "UC-040",
      "appliesTo": [
        "UC-001",
        "UC-003",
        "UC-008",
        "UC-009",
        "UC-011",
        "UC-014",
        "UC-027",
        "UC-032",
        "UC-034",
        "UC-035",
        "UC-040"
      ]
    }
  ],
  "compliancePacks": [
    {
      "id": "COMP-DATA",
      "title": "Data Protection, Electronic Transactions & Cybersecurity",
      "statutes": [
        "Ghana Data Protection Act, 2012 (Act 843) & Data Protection Commission guidance",
        "Electronic Transactions Act, 2008 (Act 772)",
        "Cybersecurity Act, 2020 (Act 1038) (where applicable to virtual/device data)",
        "National Identification Authority (NIA) Ghana Card integration terms"
      ]
    },
    {
      "id": "COMP-PAY",
      "title": "Payments, Escrow & Tax Compliance",
      "statutes": [
        "Bank of Ghana Payment Systems and Services Act, 2019 (Act 987)",
        "Escrow / trust-account & stored-value handling rules",
        "Income Tax Act & platform payment reporting requirements",
        "Consumer-protection principles on transparent pricing & promotions"
      ]
    },
    {
      "id": "COMP-SAFE",
      "title": "Child Protection & Criminal Safety",
      "statutes": [
        "Children's Act, 1998 (Act 560)",
        "Domestic Violence Act, 2007 (Act 732)",
        "Criminal Offences Act, 1960 (Act 29)"
      ]
    },
    {
      "id": "COMP-LABOUR",
      "title": "Labour, Anti-Discrimination & Accessibility",
      "statutes": [
        "Labour Act, 2003 (Act 651) — engagement & anti-discrimination terms",
        "Persons with Disability Act, 2006 (Act 715) — equal opportunity & accessibility"
      ]
    },
    {
      "id": "COMP-EDU",
      "title": "Education & Examination Standards",
      "statutes": [
        "Ghana Education Service (GES) & NaCCA curriculum frameworks",
        "WAEC examination regulations"
      ]
    },
    {
      "id": "COMP-HEALTH",
      "title": "Health, Mental Health & Clinical Governance",
      "statutes": [
        "Health Professions Regulatory Bodies Act, 2013 (Act 857) (MDC, NMC & relevant bodies)",
        "Mental Health Act, 2012 (Act 846) & professional counselling ethical codes",
        "Public Health Act, 2012 (Act 851) & GHS / HeFRA guidance"
      ]
    },
    {
      "id": "COMP-COSM",
      "title": "Cosmetics, Sanitation & Product Safety",
      "statutes": [
        "FDA cosmetic product regulations (Public Health Act, 2012, Act 851)",
        "Local assembly health-and-sanitation by-laws",
        "Ghana Standards Authority (GSA) standards"
      ]
    },
    {
      "id": "COMP-TRADE",
      "title": "Trades, Electrical, Environmental & Building Safety",
      "statutes": [
        "Energy Commission wiring-licence regulations",
        "Environmental Protection Agency (EPA) pesticide & waste regulations",
        "Building, plumbing & welding safety standards; Ghana Standards Authority",
        "Customs & e-waste regulations (for device repairs)"
      ]
    },
    {
      "id": "COMP-ROAD",
      "title": "Road Traffic, Vehicles & Insurance",
      "statutes": [
        "Road Traffic Act & DVLA licensing / vehicle regulations",
        "Insurance Act, 2021 (Act 1061) (for Dextro Assurance reserve / partner cover)"
      ]
    }
  ],
  "parts": [
    {
      "id": "Part I",
      "title": "Identity, Onboarding & Job Offers",
      "description": "Who may offer, receive and carry services on Dextro, how supply is recruited, and how each person is verified in proportion to risk."
    },
    {
      "id": "Part II",
      "title": "Listings, Smart Discovery & Reputation",
      "description": "How Providers present themselves, how Seekers find the right one, and how trust is earned."
    },
    {
      "id": "Part III",
      "title": "The Booking, Quote & Scheduling Engine",
      "description": "How money is committed, how time is coordinated, and how plans change fairly."
    },
    {
      "id": "Part IV",
      "title": "Delivery, Safety, Dispatch & Money",
      "description": "What happens when the service is delivered, in person or virtually, how people stay safe, how items travel, how disputes and losses are resolved, and how people get paid."
    },
    {
      "id": "Part V",
      "title": "Growth, Experience & Access",
      "description": "The features that make Dextro worth coming back to, and that make it usable by everyone."
    },
    {
      "id": "Part VI",
      "title": "Education & Counselling (Category A)",
      "description": "Private tuition, home schooling, English as a second language, adult education and counselling, each in virtual and real modes where applicable."
    },
    {
      "id": "Part VII",
      "title": "Services (Category B)",
      "description": "Landscape and horticulture, salon, laundry and cleaning, artisan trades, fashion design, beauty and medical services."
    },
    {
      "id": "Part VIII",
      "title": "Repairs & Maintenance (Category C)",
      "description": "Phone, laptop and automobile repairs."
    },
    {
      "id": "Part IX",
      "title": "Platform Governance, Trust & Privacy",
      "description": "The control room, enforcement and data rights that keep the platform fair and lawful."
    }
  ],
  "modules": [
    "admin-service",
    "care-service",
    "delivery-service",
    "discovery-service",
    "dispatch-service",
    "dispute-service",
    "education-service",
    "experience-service",
    "growth-service",
    "identity-service",
    "insurance-service",
    "order-service",
    "payment-service",
    "privacy-service",
    "provider-service",
    "repairs-catalog",
    "reputation-service",
    "safety-service",
    "scheduling-service",
    "services-catalog",
    "talent-service",
    "trust-service",
    "virtual-service"
  ],
  "useCases": [
    {
      "id": "UC-001",
      "title": "Provider Self-Registration & Tiered Identity Verification",
      "part": "Part I",
      "partTitle": "Identity, Onboarding & Job Offers",
      "module": "identity-service",
      "primaryActor": "Prospective Provider",
      "stakeholders": "Prospective Provider; Identity Service; Ghana Card Verification Partner (NIA integration); Guarantor; Credential Issuers (schools, councils, licensing bodies); Compliance Review Team; Safeguarding Lead",
      "appliesTo": "Every Provider category in Parts A, B and C (tutors, counsellors, artisans, salon, beauty, medical, repairers, etc.)",
      "purpose": "Dextro puts strangers into classrooms with children, into homes with electrical tools, into private conversations about mental health and into the care of a body. No Provider reaches a Seeker until they clear a tiered gate. Tier V1 is the Laundex three-guarantee gate, kept identical and never waived: a verified Ghana Card (who they are), a location-identity proof (where they can be found) and — always, even when the location proof is in their own name — a confirmed Guarantor (who Dextro can hold accountable). Tier V2 adds category credentials (degree, trade certificate, licence, portfolio). Tier V3 adds safeguarding and clearance checks for categories that touch minors, private homes, clinical care or vulnerable people. The category decides which tiers apply; no Provider skips a tier their category requires.",
      "preconditions": [
        "The identity-service, Ghana Card Verification Partner integration and credential-verification workflow are operational.",
        "The applicant holds a valid Ghana Card, or a passport plus valid residence/work permit if a non-citizen (see Alternative Flow D), and has a smartphone or browser.",
        "The applicant has chosen at least one Dextro category and delivery mode (virtual, in-person, or both)."
      ],
      "successGuarantees": [
        "Ghana Card number and live selfie are checked and returned as Match, No Match or Needs Manual Review within 5 minutes.",
        "A location-identity document is accepted as evidence of a genuine fixed operating address, whether or not it is in the applicant's own name.",
        "A Guarantor is collected and verified on every application (name, phone, Ghana Card number, relationship, address), confirmed by SMS/app link and call, and is never waived.",
        "Category credentials (V2) are verified at source wherever possible (issuer registry, council register, or direct issuer confirmation) and each credential record carries issuer, number, expiry and verification method.",
        "Safeguarding checks (V3) are completed where the category requires them, with a recorded outcome and reviewer.",
        "Each Provider sees a live checklist showing which tiers are Verified, Pending or Rejected, and what is needed next, so the application never feels like a black box.",
        "A fully verified account becomes eligible to build a listing (UC-006) within 24 hours of all required tiers clearing."
      ],
      "minimalGuarantees": [
        "No Provider is activated or visible to Seekers until every tier required for their category independently clears; a strong V2 credential never substitutes for V1, and an impeccable utility bill never substitutes for a Guarantor.",
        "A Guarantor's own identity and reachability are lightly checked before their vouch counts.",
        "No application silently expires into approval; it stays Pending or Rejected until a human or partner resolves it.",
        "Credentials are never accepted on a bare upload alone where a source check exists; unverifiable credentials route to manual review.",
        "Sensitive documents (ID, certificates, clearance results) are stored encrypted and visible only to roles that need them."
      ],
      "trigger": "A prospective Provider opens \"Become a Dextro Provider\" and selects one or more categories, or arrives via an accepted job offer (UC-005).",
      "actors": [
        {
          "actor": "Prospective Provider",
          "role": "Submits identity, location proof, Guarantor, credentials and clearance consents."
        },
        {
          "actor": "Identity Service",
          "role": "Orchestrates V1/V2/V3 checks and gates activation on every required tier."
        },
        {
          "actor": "Ghana Card Verification Partner",
          "role": "Confirms the card and biometric match for applicant and, at a lighter tier, the Guarantor."
        },
        {
          "actor": "Guarantor",
          "role": "Independent accountability contact who confirms the relationship and their own reachability."
        },
        {
          "actor": "Credential Issuer / Registry",
          "role": "Confirms degrees, trade certificates, licences and registrations."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Resolves manual-review cases, appeals and expiring credentials."
        },
        {
          "actor": "Safeguarding Lead",
          "role": "Reviews clearance outcomes for categories involving minors, homes, clinical or counselling work."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Applicant opens registration, selects category(ies) and delivery mode(s); the system displays the exact tiers, documents and fees (if any) required, before any data is entered."
        },
        {
          "step": "Step",
          "action": "Action"
        },
        {
          "step": "2",
          "action": "Applicant enters full name, phone, business/trading name (optional), service area or operating venue, and languages spoken."
        },
        {
          "step": "3",
          "action": "Applicant uploads Ghana Card front/back and a live selfie for liveness and face match; the Identity Service submits to the Verification Partner."
        },
        {
          "step": "4",
          "action": "Applicant uploads a location-identity document (utility bill or equivalent)."
        },
        {
          "step": "5",
          "action": "Applicant names a Guarantor; the Guarantor receives an SMS/app link and a confirmation call and must actively confirm relationship and reachability."
        },
        {
          "step": "6",
          "action": "Applicant uploads category credentials (e.g., degree transcript, trade certificate, council licence, portfolio, workshop registration); the system queries the issuer or registry or opens an issuer-confirmation request."
        },
        {
          "step": "7",
          "action": "Where the category requires V3, the applicant consents to and completes a clearance check and, for inperson work with minors or vulnerable adults, a short safeguarding briefing and code-of-conduct acceptance."
        },
        {
          "step": "8",
          "action": "Applicant accepts the Provider Agreement: pricing bands, 15% commission model, cancellation and conduct rules, escrow release rules, and the confidentiality obligations of their category."
        },
        {
          "step": "9",
          "action": "When every required tier is Verified the Identity Service marks the account Verified, notifies the Provider, and hands over to Listing creation (UC-006)."
        },
        {
          "step": "10",
          "action": "The Provider receives a welcome checklist (complete profile, set availability, set rate, take the category onboarding module) and a named support contact."
        }
      ],
      "altFlows": [
        {
          "label": "A: Ghana Card Check Returns Needs Manual Review",
          "detail": "The application queues for Compliance with an honest \"Under Review — up to 48 hours\" status; Compliance may request a clearer photo or video liveness."
        },
        {
          "label": "B: Guarantor Does Not Respond or None Is Available",
          "detail": "After 72 hours the application stays blocked, not auto-approved; the Provider is prompted to name another Guarantor and offered guidance on acceptable relationships (employer, landlord, community or religious leader, family member). The requirement is never dropped."
        },
        {
          "label": "C: Credential Cannot Be Verified at Source",
          "detail": "The case routes to manual review; Compliance contacts the issuer directly or asks for a certified copy. Unverifiable credentials never activate the category; the Provider may activate a different category they are verified for."
        },
        {
          "label": "D: Non-Citizen or Foreign-Qualified Applicant (e.g., native-speaker ESL tutor, specialist)",
          "detail": "Passport plus residence/work permit replaces the Ghana Card at V1; foreign credentials require recognised-equivalence confirmation or verification through the issuing institution; the Guarantor must be a Ghana-resident, reachable person (or the sponsoring employer/institution)."
        },
        {
          "label": "E: Applicant Applies for Multiple Categories",
          "detail": "Tiers are evaluated per category; shared V1 evidence is reused once, and each category activates independently as its own V2/V3 clears."
        },
        {
          "label": "F: Clearance Check Returns an Adverse or Unclear Result",
          "detail": "The case goes to the Safeguarding Lead, never auto-rejected on a bare flag; the applicant is told they may respond and appeal, and categories not requiring V3 are unaffected unless the finding is disqualifying platform-wide."
        }
      ],
      "edgeCases": [
        {
          "condition": "Same Ghana Card submitted by two accounts",
          "response": "The second submission is blocked and flagged as possible duplicate or stolen identity; the original holder is notified."
        },
        {
          "condition": "Selfie and card photo do not match closely enough",
          "response": "Manual review shows both images side by side to a reviewer; never silently approved or rejected."
        },
        {
          "condition": "Credential document appears altered or issuer denies issuing it",
          "response": "Application is frozen, the credential is rejected, the incident is logged and Compliance decides whether to ban; the Guarantor is notified if fraud is confirmed."
        },
        {
          "condition": "Provider's credential expires or licence lapses while active",
          "response": "Reminders are sent 60/30/7 days before expiry; on lapse the affected category is suspended for new bookings (existing bookings are reassigned or completed by policy), never silently left live."
        },
        {
          "condition": "Provider holds a credential in a regulated profession but their licence is suspended by the regulator",
          "response": "On discovery, the category is suspended immediately, open bookings are triaged to replacement Providers (UC-012), and Compliance reviews."
        },
        {
          "condition": "Guarantor later asks to withdraw",
          "response": "The Provider is given 14 days to name a replacement; failing that, newbooking eligibility is suspended. The old record is retained, never edited."
        },
        {
          "condition": "Applicant is a minor, or under the minimum age for the category",
          "response": "Registration is declined; the applicant is directed to eligible alternatives such as learner/assistant programmes where offered."
        },
        {
          "condition": "Provider serves Seekers in more than one city",
          "response": "Location proof covers the home base; additional service areas are added through UC-006 and do not require new V1 evidence, but in-person categories require the Provider to be reachable in each stated area."
        }
      ],
      "enhancers": [
        "A visible progress tracker with estimated completion times and a \"what happens next\" explanation at each stage.",
        "WhatsApp/SMS status nudges in the Provider's preferred language when a check clears or needs action.",
        "A verified-badge system showing which tiers a Provider holds, which Seekers see as plain-language trust signals.",
        "A short, friendly category onboarding module (service standards, how to impress first-time Seekers) with a completion certificate."
      ],
      "postConditions": [
        "A Provider identity record exists with independent Verified/Pending/Rejected status for each tier and each category.",
        "A confirmed Guarantor record is permanently retained.",
        "Credential records with verification method, expiry and reminders are on file.",
        "A verified Provider can proceed to listing creation (UC-006)."
      ],
      "relatedUcs": [
        "UC-002",
        "UC-005",
        "UC-006",
        "UC-008",
        "UC-015",
        "UC-019",
        "UC-037",
        "UC-040"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR"
      ],
      "coreRules": [
        "R-01",
        "R-02",
        "R-04",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-002",
      "title": "Rider Self-Registration, Identity Verification & Rate Configuration",
      "part": "Part I",
      "partTitle": "Identity, Onboarding & Job Offers",
      "module": "identity-service",
      "primaryActor": "Prospective Rider",
      "stakeholders": "Prospective Rider; Identity Service; Ghana Card Verification Partner; Guarantor; Compliance Review Team",
      "appliesTo": "Categories using pickup-and-return legs: laundry, dressmaking, device repairs, beauty products, and vehicle/part runs where enabled",
      "purpose": "A Rider handles custody of a Seeker's clothes, garments, phone, laptop, or beauty goods and enters two homes or businesses. Riders clear the same V1 three-guarantee gate as Providers — Ghana Card, locationidentity proof and a mandatory Guarantor — plus a reachability check, vehicle details and a per-kilometre rate configured within the platform band. Because devices carry personal data and high value, Riders handling devices accept an additional custody-and-tamper-seal protocol.",
      "preconditions": [
        "Identity Service and Verification Partner are operational.",
        "The applicant holds a valid Ghana Card and a phone able to receive SMS/app notifications.",
        "If a motorised vehicle is used, a valid driver's licence and vehicle registration are available."
      ],
      "successGuarantees": [
        "V1 gate completes exactly as in UC-001, with the Guarantor never waived.",
        "Phone reachability is confirmed by one-time code before activation.",
        "Vehicle type (bicycle, motorbike, tricycle, car, on-foot), registration and, where applicable, licence validity are captured and verified.",
        "The submitted per-kilometre rate is validated against the currently disclosed band at submission; outof-band values are rejected immediately with the valid range shown.",
        "A Rider is told which item classes they may carry (clothes, garments, small devices, laptops, beauty goods) and completes the device-custody module before they are eligible for device legs.",
        "A verified Rider with a valid rate is eligible for dispatch within 24 hours of all checks clearing."
      ],
      "minimalGuarantees": [
        "No Rider is dispatchable until every V1 guarantee and reachability independently clear.",
        "A Rider's contact number can never change silently; a change re-triggers the reachability check.",
        "A rate is re-validated against the current band whenever it changes and is never grandfathered outside a tightened band.",
        "A Rider with an expired licence or insurance (where required) is removed from dispatch for the affected vehicle type automatically."
      ],
      "trigger": "A prospective Rider opens \"Become a Dextro Rider\".",
      "actors": [
        {
          "actor": "Prospective Rider",
          "role": "Submits identity, location proof, Guarantor, vehicle and rate."
        },
        {
          "actor": "Identity Service",
          "role": "Runs the V1 pipeline, reachability check and rate-band enforcement."
        },
        {
          "actor": "Ghana Card Verification Partner",
          "role": "Confirms card and biometric match."
        },
        {
          "actor": "Guarantor",
          "role": "Independent accountability contact."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Resolves manual-review cases and appeals."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Rider opens registration and chooses vehicle type and the categories they are willing to serve."
        },
        {
          "step": "2",
          "action": "Rider enters name, phone and base area; a one-time code verifies the phone."
        },
        {
          "step": "3",
          "action": "Rider uploads Ghana Card front/back and a selfie for liveness and face match."
        },
        {
          "step": "4",
          "action": "Rider uploads a location-identity document."
        },
        {
          "step": "5",
          "action": "Rider names a Guarantor who is contacted and must confirm."
        },
        {
          "step": "6",
          "action": "Rider uploads licence and vehicle registration where applicable; the system checks validity and expiry."
        },
        {
          "step": "7",
          "action": "Rider sets a per-kilometre rate inside the band; the system validates it and shows the valid range if rejected."
        },
        {
          "step": "8",
          "action": "Rider completes the custody-and-handling module (photo proof, tamper seals, no-open-bag rule for devices) and accepts the Rider Agreement and commission model."
        },
        {
          "step": "9",
          "action": "Identity Service marks the Rider Verified and enables dispatch eligibility."
        }
      ],
      "altFlows": [
        {
          "label": "A: Rate Outside Band",
          "detail": "The submission is rejected instantly with the valid range; the Rider cannot go live until a compliant rate is saved."
        },
        {
          "label": "B: Needs Manual Review or Guarantor Unresponsive",
          "detail": "Handled exactly as UC-001 Alternative Flows A and B."
        },
        {
          "label": "C: Rider Changes Vehicle Type",
          "detail": "A re-check of licence/registration is triggered for the new type; dispatch eligibility updates after it clears."
        }
      ],
      "edgeCases": [
        {
          "condition": "Rider has no motorised vehicle and wants to serve bicycle/on-foot short legs only",
          "response": "Allowed; the dispatch engine only offers legs within a defined shortdistance cap for that mode."
        },
        {
          "condition": "Rider's licence expires mid-month",
          "response": "Reminders at 30/7 days; on expiry, motorised dispatch is paused automatically."
        },
        {
          "condition": "Rider is a Provider too",
          "response": "Allowed with separate identity checks for each role but shared V1 evidence; a Rider may never be assigned a leg for their own Provider order (conflict of interest block)."
        },
        {
          "condition": "Rider reports a vehicle accident or breakdown during onboarding verification",
          "response": "No effect on onboarding; rider may suspend availability and resume when ready."
        },
        {
          "condition": "Rider submits a rate that changes the economics of already-quoted legs",
          "response": "New rate applies only to new bookings; funded legs keep the rate fixed at funding."
        }
      ],
      "enhancers": [
        "A \"first-week\" earnings estimator showing likely income by area and hours.",
        "In-app map of demand hotspots and a simple, friendly custody training with quizzes and a badge.",
        "A welcome starter pack (reflective bag, seals, phone-holder) offered through partners where available."
      ],
      "postConditions": [
        "A Rider identity record with independent guarantee statuses and a valid rate exists.",
        "A confirmed Guarantor record is retained.",
        "The Rider is eligible for dispatch (UC-016)."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-016",
        "UC-018",
        "UC-019",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR",
        "COMP-ROAD"
      ],
      "coreRules": [
        "R-01",
        "R-04",
        "R-09"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-003",
      "title": "Seeker Self-Registration, Household Profiles & Guardian Consent",
      "part": "Part I",
      "partTitle": "Identity, Onboarding & Job Offers",
      "module": "identity-service",
      "primaryActor": "Seeker (adult account holder)",
      "stakeholders": "Seeker; Dependant (child or adult under care); Guardian; Sponsor (payer); Identity Service; Notification Service; Safeguarding Lead",
      "appliesTo": "All categories",
      "purpose": "Seekers are held to a lighter phone-verification standard than Providers, but Dextro serves households: parents booking for children, adult children arranging care for parents, diaspora relatives paying for tuition, employers sponsoring staff. This use case creates the Seeker account and three optional role extensions: Dependant profiles (a child or vulnerable adult who receives a service), Guardian consent (a legal guardian's authorisation for services involving a minor), and Sponsor mode (a payer who is not the recipient). Each extension has explicit consent and visibility rules so the right person sees the right information, no more.",
      "preconditions": [
        "The Seeker has a phone number able to receive an OTP.",
        "The Seeker is 18 or older, or is registering through a guardian (see Alternative Flow B)."
      ],
      "successGuarantees": [
        "Phone verification by OTP completes in under 2 minutes; email and social sign-in are optional.",
        "Location (home address and saved places such as office, parents' house) is captured with GPS-assisted confirmation and optional landmark notes suited to Ghanaian addressing (GPS digital address, landmark text).",
        "A Seeker can add Dependants with name, age band, needs, language, accessibility needs and any health or learning notes; health-related notes are stored with stricter access.",
        "For any Dependant under 18, the booking flow requires the account holder to confirm they are the parent or legal guardian, and records the consent version and timestamp.",
        "A Sponsor can pay for a service for another Seeker; the recipient controls scheduling and sees the service, while the Sponsor sees only agreed items (progress summary, receipts) never counselling or medical content.",
        "Preferences (gender of Provider, language, time windows, communication channel) are stored and reused."
      ],
      "minimalGuarantees": [
        "No minor can hold an independent account or book independently; every service for a minor is attached to a verified guardian.",
        "A Seeker's phone number can never change silently; change triggers re-verification.",
        "Sensitive Dependant information is visible only to the assigned Provider category that needs it, for the duration of the engagement.",
        "A Seeker's data export and closure rights (UC-040) are available from the first day."
      ],
      "trigger": "A person opens Dextro and chooses \"Sign up\", or taps a Provider share link/QR code or a referral invitation.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Registers, adds Dependants, sets preferences, and consents."
        },
        {
          "actor": "Dependant",
          "role": "Receives services; for minors acts only through a guardian."
        },
        {
          "actor": "Guardian",
          "role": "Authorises services for a minor or vulnerable adult."
        },
        {
          "actor": "Sponsor",
          "role": "Pays for a service received by someone else."
        },
        {
          "actor": "Identity Service",
          "role": "Verifies the phone and applies consent rules."
        },
        {
          "actor": "Safeguarding Lead",
          "role": "Reviews any irregularities in guardian/minor relationships."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker opens the app or web page and enters phone number; an OTP is sent and verified."
        },
        {
          "step": "2",
          "action": "Seeker enters name, optional email, preferred language and communication channel (SMS, WhatsApp, inapp, voice)."
        },
        {
          "step": "3",
          "action": "Seeker confirms a primary address via map pin and GPS digital address and may add landmark directions and additional saved places."
        },
        {
          "step": "4",
          "action": "Seeker chooses interests (education, services, repairs) to personalise the home screen, which they may skip."
        },
        {
          "step": "5",
          "action": "Seeker optionally adds Dependants and any accessibility, learning or health notes, with an explanation of who will see them."
        },
        {
          "step": "6",
          "action": "If a Dependant is a minor, Seeker confirms guardian status and accepts the Guardian Consent statement."
        },
        {
          "step": "7",
          "action": "Seeker accepts Terms, Privacy Notice and cancellation/escrow rules in plain language with a short summary."
        },
        {
          "step": "8",
          "action": "Account is created; the Seeker lands on a personalised home with suggested categories, a first-booking incentive (UC-021) and a safety overview (UC-015)."
        }
      ],
      "altFlows": [
        {
          "label": "A: Seeker Under 18 Attempts to Register",
          "detail": "Registration is blocked with a friendly redirect: \"Ask a parent or guardian to create the account and add you as a learner.\""
        },
        {
          "label": "B: Guardian Role Cannot Be Established (e.g., claimed guardian is a relative who is not the legal guardian)",
          "detail": "The Seeker may continue with services not involving the minor; services involving the minor stay blocked until a guardian completes consent. Safeguarding is alerted if inconsistencies appear."
        },
        {
          "label": "C: Sponsor Pays for Someone Without an Account",
          "detail": "The Sponsor invites the recipient by phone; the recipient creates an account to claim the service. Funds remain in escrow, refundable to the Sponsor if unclaimed within the window."
        },
        {
          "label": "D: Seeker Registers via Share Link or Referral",
          "detail": "Attribution is recorded and the Provider or referrer rewarded after the first completed engagement (UC-020)."
        }
      ],
      "edgeCases": [
        {
          "condition": "OTP not received (network delay, SIM swap)",
          "response": "Alternative channels (voice OTP, WhatsApp) are offered; repeated failures trigger a soft lock and support route."
        },
        {
          "condition": "Phone number previously used by a closed account",
          "response": "Reactivation offered; old data restored only if the Seeker can pass the reverification challenge."
        },
        {
          "condition": "Two guardians disagree on the services for the child",
          "response": "The booking is held until the account holder confirms; either guardian may raise a concern to Safeguarding; Dextro never acts as arbiter of custody."
        },
        {
          "condition": "Address cannot be located (no GPS coverage, informal settlement)",
          "response": "The Seeker supplies landmarks and a voice note; Providers see a clear directions card; real-service bookings require a successful pre-visit call before dispatch."
        },
        {
          "condition": "Seeker uses a shared device",
          "response": "Optional app lock; sensitive content (counselling/medical notes) requires re-authentication."
        },
        {
          "condition": "Seeker abroad booking virtual services",
          "response": "Time zone and currency are shown; the payer may pay by international card and the escrow converts at disclosed rates."
        }
      ],
      "enhancers": [
        "Personalised onboarding that adapts to goals (e.g., \"WASSCE help\", \"fix my leaking tap\").",
        "One-tap family switching between household members.",
        "A \"first-time user\" guide with a free 5-minute trial of the video classroom to test their connection."
      ],
      "postConditions": [
        "A Seeker profile exists with verified phone, address(es), preferences and consent records.",
        "Zero or more Dependant profiles exist with guardian attribution.",
        "Sponsor links, where used, are recorded with the permitted visibility scope."
      ],
      "relatedUcs": [
        "UC-007",
        "UC-009",
        "UC-015",
        "UC-020",
        "UC-022",
        "UC-040"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-LABOUR"
      ],
      "coreRules": [
        "R-06",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-004",
      "title": "Job Offer Creation, Publication & Talent Pipeline Management",
      "part": "Part I",
      "partTitle": "Identity, Onboarding & Job Offers",
      "module": "talent-service",
      "primaryActor": "Dextro Talent Manager",
      "stakeholders": "Talent Manager; Category Operations Lead; Compliance Review Team; Prospective Applicants; Partner Institutions (teacher training colleges, TVET institutes, universities, health training institutions)",
      "appliesTo": "All Job Offer categories: Education (teachers/instructors, psychology graduates), Services (gardeners, hair dressers/barbers, laundry/cleaning workers, carpenters, masons, electricians, welders, plumbers, tilers, painters, fashion designers/dressmakers, beauticians/beauty products, paramedics), Repairs (phone and laptop repairers, IT professionals, qualified auto-mechanics/fitters)",
      "purpose": "Dextro does not wait for supply to appear; it recruits it. Dextro publishes job offers, by category and city, so that skilled people can earn through the platform as engaged service professionals. A job offer defines the role, the qualifications required (for example, \"all subjects\" teachers; candidates with a psychology degree for counselling roles; qualified auto-mechanics (fitters); trained phone and laptop repairers; IT professionals), the engagement model (platform-listed independent professional, contracted partner, or employed), pay structure and the pipeline that follows: apply, assess, offer, onboard (UC-005). This use case governs how job offers are created, published, balanced against demand, and retired.",
      "preconditions": [
        "The Talent Manager is authenticated with the role permission to publish for the target category.",
        "The category's required tiers (UC-001, UC-037) and pricing band are configured.",
        "A demand signal exists for the category and city (unmet bookings, waitlist, search with no results) or a strategic expansion decision."
      ],
      "successGuarantees": [
        "Each job offer states: category, sub-specialisation (e.g., Mathematics/Science for tutors; electricians; phone repair), required qualifications, required verification tiers, engagement model, earnings model (price band, commission, bonuses), location and delivery mode, and application deadline.",
        "Offers carry the verification requirements openly so applicants know up front what documents they need (e.g., psychology degree and supervised practice evidence for counselling; trade certificate/portfolio for artisans; relevant health-profession registration for paramedics).",
        "Offers are published on the Dextro app, web careers page and shareable links, with optional distribution through partner institutions and social channels.",
        "The Talent Manager sees a live dashboard of applicants by stage, time in stage, drop-off, and supplyversus-demand per category and city.",
        "Offers can be duplicated, edited, paused, closed or auto-closed on target fill rate, with edits versioned."
      ],
      "minimalGuarantees": [
        "No offer promises earnings or employment terms that contradict the Provider Agreement or the price band; all earnings statements are marked \"typical, not guaranteed\" and based on real data.",
        "Equal-opportunity wording is enforced: discriminatory requirements (gender, ethnicity, religion, tribe, marital status) are blocked unless a bona fide occupational basis is documented and approved by Compliance (e.g., a gender preference stated by a Seeker is handled in matching, not in hiring).",
        "Offers for regulated or safeguarding categories cannot publish without V2/V3 requirements attached.",
        "An offer that is closed never leaves applicants without a status update."
      ],
      "trigger": "A Talent Manager selects \"Create Job Offer\", or the system proposes an offer based on a supply gap alert.",
      "actors": [
        {
          "actor": "Talent Manager",
          "role": "Creates, publishes and monitors job offers."
        },
        {
          "actor": "Category Operations Lead",
          "role": "Provides demand data, quality standards and capacity targets."
        },
        {
          "actor": "Talent Service",
          "role": "Stores offers, applicants and pipeline stages."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Approves requirements and wording for regulated categories."
        },
        {
          "actor": "Partner Institutions",
          "role": "Optionally refer qualified candidates (e.g., teacher training colleges, TVET institutes, nursing/paramedic schools)."
        },
        {
          "actor": "Prospective Applicant",
          "role": "Reads and applies to offers (UC-005)."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Talent Manager selects a category and city and views the supply-demand panel and suggested capacity target."
        },
        {
          "step": "2",
          "action": "Talent Manager chooses an offer template for the category (pre-filled requirements, tiers, and assessment type) and edits as needed."
        },
        {
          "step": "3",
          "action": "The system validates requirements against the category rules (UC-037) and flags missing mandatory items such as V3 for roles with minors."
        },
        {
          "step": "4",
          "action": "Talent Manager sets earnings information (price band, commission, bonuses, probation terms) and the engagement model."
        },
        {
          "step": "5",
          "action": "Talent Manager configures the assessment steps: document screening, skills test, interview, practical trial, and probation."
        },
        {
          "step": "6",
          "action": "Compliance approves where the category is flagged as regulated."
        },
        {
          "step": "7",
          "action": "The offer is published to selected channels with trackable apply links and QR codes."
        },
        {
          "step": "Step",
          "action": "Action"
        },
        {
          "step": "8",
          "action": "The system routes applications into the pipeline (UC-005) and updates the dashboard in real time."
        },
        {
          "step": "9",
          "action": "On reaching the target fill or deadline, the offer is auto-paused; the Talent Manager may extend, close or reopen it."
        },
        {
          "step": "10",
          "action": "Closed offers send a courteous status to all applicants who remain in pipeline, with an option to stay in the talent pool for future roles."
        }
      ],
      "altFlows": [
        {
          "label": "A: Offer Requires Compliance Approval",
          "detail": "The offer is held in Draft/Pending Approval; the Talent Manager sees reviewer comments; approval is logged."
        },
        {
          "label": "B: Offer Is Duplicated for Another City",
          "detail": "Requirements remain; local fields (city, price band local bounds, transport norms) are re-validated before publish."
        },
        {
          "label": "C: Demand Collapses or Category Is Paused",
          "detail": "Offers auto-pause; applicants in progress are told honestly and offered a place in the talent pool; inprogress onboarding continues if already past offer stage."
        },
        {
          "label": "D: Partner Institution Bulk-Refers a Cohort",
          "detail": "Referred candidates arrive tagged and still pass every verification tier; no fast-track bypasses V1/V2/V3."
        }
      ],
      "edgeCases": [
        {
          "condition": "Offer wording is discriminatory or promises guaranteed income",
          "response": "Publication is blocked with the offending text highlighted and a compliant alternative suggested."
        },
        {
          "condition": "A role requires a credential not issued in Ghana (e.g., foreign teaching qualification)",
          "response": "The offer states the equivalence-verification route; the requirement is not dropped."
        },
        {
          "condition": "Offer attracts far more applicants than needed",
          "response": "Auto-pause on cap; remaining qualified applicants enter a ranked talent pool, not a silent reject."
        },
        {
          "condition": "Seasonal spikes (e.g., exam periods, school vacation, festive hair season)",
          "response": "Seasonal offers are templated with end dates and short-engagement terms."
        },
        {
          "condition": "Same person applies to several offers",
          "response": "One applicant profile with multiple applications; documents are reused, tests are reused where valid."
        },
        {
          "condition": "Offer states a city where Dextro has no operations yet",
          "response": "The offer becomes a \"register interest\" listing that does not promise start dates."
        }
      ],
      "enhancers": [
        "A careers page in simple language and local languages with short video explaining how Dextro earnings work.",
        "Applicants can save and share offers, and receive a match percentage showing how well their profile fits.",
        "Referral bonuses for existing Providers who recommend qualified colleagues (UC-020, UC-039)."
      ],
      "postConditions": [
        "A versioned job offer exists with approved requirements and publication status.",
        "Applications (UC-005) flow into a tracked pipeline.",
        "Supply targets by category/city are visible on the dashboard."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-005",
        "UC-020",
        "UC-037",
        "UC-039"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR"
      ],
      "coreRules": [
        "R-01",
        "R-02",
        "R-04"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-005",
      "title": "Job Application, Skills Assessment, Offer Acceptance & Provider Onboarding",
      "part": "Part I",
      "partTitle": "Identity, Onboarding & Job Offers",
      "module": "talent-service",
      "primaryActor": "Job Applicant",
      "stakeholders": "Applicant; Talent Manager; Assessor / Interviewer; Identity Service; Trainer; Guarantor; Compliance Review Team",
      "appliesTo": "All Job Offer categories listed in UC-004",
      "purpose": "An applicant sees a job offer, applies in minutes, proves their skill through assessments proportionate to the category, accepts an offer and is carried straight into V1/V2/V3 verification (UC-001) and category training. This is the supply pipeline that lets Dextro grow with demand while keeping quality: a gardener proves plant knowledge and safe tool handling, a tutor delivers a short demonstration lesson, a counsellor completes a case-scenario assessment and supervised-practice review, a phone repairer completes a bench test, an automechanic (fitter) completes a diagnostic scenario, and a paramedic completes a clinical scenario assessment alongside registration checks.",
      "preconditions": [
        "A published job offer exists (UC-004).",
        "The applicant has a phone or browser and the documents described in the offer."
      ],
      "successGuarantees": [
        "Application takes under 10 minutes on a phone; progress auto-saves and can resume after interruptions.",
        "Each applicant sees the stage, the expected timeline and the next action at all times.",
        "Assessments are role-appropriate and fair: tutors by sample lesson; counsellors by scenario/ethics assessment; artisans by practical test or verified portfolio plus reference; repairers by bench or practical test; paramedics by scenario assessment plus licence verification; stylists/barbers by practical demonstration; drivers/fitters by diagnostic scenario.",
        "Decisions are communicated within a disclosed turnaround; no applicant is left in silence.",
        "Accepted applicants move directly into UC-001 with pre-filled data and are not asked to re-enter information.",
        "Probation terms, first-month supervision and mentoring are explained before acceptance."
      ],
      "minimalGuarantees": [
        "No applicant becomes a Provider without clearing the same tiers as any other Provider; a job offer is a pipeline into verification, not a shortcut around it.",
        "Assessment results are retained only as long as necessary and used only for hiring and quality purposes.",
        "Rejection reasons are shared in a respectful, actionable way where possible and a re-application path is stated.",
        "Assessors declare conflicts of interest; relatives or close associates cannot assess an applicant."
      ],
      "trigger": "An applicant taps \"Apply\" on a job offer.",
      "actors": [
        {
          "actor": "Applicant",
          "role": "Completes the application, assessments and offer acceptance."
        },
        {
          "actor": "Talent Manager",
          "role": "Screens, schedules and decides."
        },
        {
          "actor": "Assessor / Interviewer",
          "role": "Runs practical tests, demo lessons, scenarios and interviews."
        },
        {
          "actor": "Identity Service",
          "role": "Takes accepted applicants through UC-001."
        },
        {
          "actor": "Trainer",
          "role": "Delivers category onboarding and probation mentoring."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Reviews special cases and appeals."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Applicant opens the offer and taps Apply; basic details and CV or profile are captured and documents are uploaded."
        },
        {
          "step": "2",
          "action": "The system runs an automatic pre-screen against mandatory requirements and shows the applicant any missing items immediately."
        },
        {
          "step": "3",
          "action": "Qualified applicants are scheduled for the category assessment (virtual or in person), with reminders and a preparation guide."
        },
        {
          "step": "4",
          "action": "The assessor records scores against a published rubric, with notes and evidence."
        },
        {
          "step": "5",
          "action": "The Talent Manager reviews results and decides: Offer, Hold (talent pool) or Decline."
        },
        {
          "step": "6",
          "action": "An Offer is issued with role summary, pricing band, commission, probation terms and start steps; the applicant accepts digitally."
        },
        {
          "step": "7",
          "action": "The applicant is carried into UC-001 verification with data pre-filled and a named onboarding buddy."
        },
        {
          "step": "8",
          "action": "The applicant completes the category training and a practice engagement (mock session, shadow job, supervised first booking)."
        },
        {
          "step": "9",
          "action": "The new Provider enters a probation window with capped bookings, enhanced Seeker feedback and a supervisor check-in."
        },
        {
          "step": "10",
          "action": "At the end of probation, performance is reviewed and the Provider graduates to full status or receives a development plan."
        }
      ],
      "altFlows": [
        {
          "label": "A: Applicant Fails an Assessment",
          "detail": "A tailored feedback note and a re-test date are offered; repeated failure limits further attempts for a defined period."
        },
        {
          "label": "B: Applicant Declines the Offer",
          "detail": "The decision is recorded; the applicant can remain in the talent pool."
        },
        {
          "label": "C: Applicant Is Disqualified on Verification (UC-001)",
          "detail": "The offer is withdrawn with an explanation and appeal path; assessments are not invalidated if the reason is unrelated to skills."
        },
        {
          "label": "D: Probation Review Is Unsatisfactory",
          "detail": "A development plan with a defined retry or an orderly offboarding is applied; open bookings are reassigned."
        }
      ],
      "edgeCases": [
        {
          "condition": "Applicant is already a Provider in another category",
          "response": "The system reuses existing verification and only runs the new category's assessment and V2/V3."
        },
        {
          "condition": "Applicant cannot attend an assessment due to location or disability",
          "response": "A virtual or accessible alternative is offered, with reasonable adjustments recorded."
        },
        {
          "condition": "Applicant needs data/transport support to reach an assessment",
          "response": "Where budgeted, a small stipend or virtual option is offered."
        },
        {
          "condition": "Applicant is accepted but cannot start for weeks",
          "response": "The offer holds for a defined time; reactivation of assessments is required past a defined staleness window."
        },
        {
          "condition": "A cohort from one institution has abnormally uniform answers",
          "response": "Assessment-integrity checks flag it; the Talent Manager reviews and may require re-testing."
        },
        {
          "condition": "An assessor is accused of bias or misconduct",
          "response": "Compliance reviews; affected applicants may be re-assessed by another assessor."
        }
      ],
      "enhancers": [
        "A \"my application\" tracker with friendly stage names and an approximate timeline.",
        "A practice mode for sample lesson recording and a mock bench test to reduce nerves.",
        "A starter learning path with micro-lessons on the Dextro service standard and tips for earning more."
      ],
      "postConditions": [
        "An application, assessment records and offer decision exist.",
        "Accepted applicants are in UC-001 with pre-filled data and a probation plan.",
        "Declined or held applicants are in the talent pool with status communicated."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-004",
        "UC-006",
        "UC-039",
        "UC-040"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR"
      ],
      "coreRules": [
        "R-01",
        "R-02"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-006",
      "title": "Provider Service Listing, Pricing Band & Availability Lifecycle",
      "part": "Part II",
      "partTitle": "Listings, Smart Discovery & Reputation",
      "module": "provider-service",
      "primaryActor": "Verified Provider",
      "stakeholders": "Provider; Provider Service; Admin (band configuration); Discovery Service",
      "appliesTo": "All categories",
      "purpose": "A listing is how a Provider appears to Seekers. Because Dextro spans very different services, a listing is built from a category template that fixes the pricing model, the units, the delivery modes, the lead times and the required disclosures. Providers set their own price within the category band, define availability, service area (for in-person work) or time zone and languages (for virtual work), and publish what they will and will not do. The listing is a living record: it can be paused for holidays, widened as skills grow, and delisted without destroying history.",
      "preconditions": [
        "The Provider has cleared the verification tiers required for the category (UC-001).",
        "Category templates, pricing bands and lead-time rules are configured (UC-037)."
      ],
      "successGuarantees": [
        "A listing is created from the category template with required fields: services offered, delivery modes (virtual, at Seeker's location, at Provider's venue, pickup-and-return), price and unit, availability, service area/radius or virtual reach, languages, and policies.",
        "Price is validated server-side against the category band at submission and every edit; out-of-band values are rejected with the valid range shown.",
        "Pricing models supported: per hour or per session (tutoring, counselling), per package or term (home schooling, programmes), per kilogram (laundry), per item or style (salon, dressmaking), per visit with call-out fee (medical, repairs), per day or per unit with materials passed through at cost (artisans, landscape), and diagnostic fee plus quote (repairs).",
        "Availability is expressed as recurring weekly slots plus exceptions and syncs with the Provider's calendar (UC-011).",
        "A Provider can add a portfolio (photos of work, sample lessons, before/after images) with originality checks and consent from people shown.",
        "Changes to price or terms never alter an already-funded engagement."
      ],
      "minimalGuarantees": [
        "No Provider is visible in Discovery until the listing passes completeness and policy checks.",
        "Prices outside band are never accepted; bands that tighten later are re-applied on the Provider's next edit, and funded engagements are unaffected.",
        "A listing never claims credentials the Provider does not hold; claimed qualifications display only if verified.",
        "Delisting or pausing a listing never deletes order, review or dispute history."
      ],
      "trigger": "A verified Provider opens \"My Listings\" and selects Create, Edit, Pause or Delist.",
      "actors": [
        {
          "actor": "Provider",
          "role": "Creates and maintains listings, pricing, availability and policies."
        },
        {
          "actor": "Provider Service",
          "role": "Validates and stores listings; enforces templates."
        },
        {
          "actor": "Admin / Category Operations",
          "role": "Maintain templates, bands, mandatory disclosures."
        },
        {
          "actor": "Discovery Service",
          "role": "Indexes listings and honours pauses and availability."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Reviews flagged listings (misleading claims, prohibited services)."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Provider selects the category and delivery modes; the template loads with required fields and plainlanguage guidance."
        },
        {
          "step": "2",
          "action": "Provider sets services, descriptions, prices and units; the system validates the price band and shows a market comparison range."
        },
        {
          "step": "3",
          "action": "Provider sets availability (weekly pattern, lead time, buffer, maximum jobs per day) and travel limits or virtual coverage."
        },
        {
          "step": "4",
          "action": "Provider uploads portfolio items, sample lesson clips or certifications to display."
        },
        {
          "step": "5",
          "action": "Provider sets policies: cancellation window tier, rescheduling rules, materials policy, warranty/guarantee period, languages, and special accommodations."
        },
        {
          "step": "6",
          "action": "The system runs completeness and policy checks and generates a public profile preview."
        },
        {
          "step": "7",
          "action": "Provider publishes; the listing is indexed for Discovery and a share link and QR code are generated (UC020)."
        },
        {
          "step": "8",
          "action": "Provider receives a \"listing live\" notification with tips to improve conversion (profile photo, response time, packages)."
        },
        {
          "step": "9",
          "action": "Provider may later pause (holiday/vacation mode), edit, add services or delist; each change is versioned."
        }
      ],
      "altFlows": [
        {
          "label": "A: Price Outside Band",
          "detail": "Rejected with valid range and a reason; the Provider may request a band review through Support if they believe the band is wrong for their niche (UC-037)."
        },
        {
          "label": "B: Listing Fails Policy Check",
          "detail": "The listing remains Draft with specific issues identified (e.g., unverifiable claim, prohibited service, copied portfolio image)."
        },
        {
          "label": "C: Provider Adds a New Category",
          "detail": "The Provider returns to UC-001 for any additional tiers; the new listing stays hidden until they clear."
        },
        {
          "label": "D: Provider Pauses During Active Engagements",
          "detail": "Existing engagements continue; the pause only blocks new bookings. Providers who must stop engagements use UC-012."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider sets different prices for virtual and in-person delivery",
          "response": "Allowed; each mode has its own price within its band."
        },
        {
          "condition": "Provider lists services outside their verified competence (e.g., electrician listing gas work)",
          "response": "Blocked; service tags are tied to verified credentials and category scope."
        },
        {
          "condition": "Provider posts portfolio images that are stock or taken from another Provider",
          "response": "Reverse-image check and a report-by-others mechanism; confirmed theft leads to enforcement (UC-038)."
        },
        {
          "condition": "Provider is overbooked",
          "response": "The system enforces max-jobs-per-day and hides unavailable slots; a waitlist can be offered to Seekers."
        },
        {
          "condition": "Provider changes availability after Seekers have booked",
          "response": "Booked slots are protected; changes only affect future open slots."
        },
        {
          "condition": "Provider lists a price at band minimum to win business and then asks for extra cash on-site",
          "response": "Reported violations trigger a leakage investigation (UC-038); extras must be added as approved in-app variations (UC-010)."
        }
      ],
      "enhancers": [
        "Smart suggestions: \"Tutors who add a free 15-minute intro call get 30% more bookings.\" • Bundles and packages (e.g., 8 lessons at a discount) that Providers can enable with a few taps.",
        "A profile strength meter and weekly insights on views, bookings and ratings."
      ],
      "postConditions": [
        "A versioned, band-valid listing exists or has been paused/delisted.",
        "The listing is indexed in Discovery with a share link and QR code."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-007",
        "UC-008",
        "UC-011",
        "UC-020",
        "UC-037"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-02",
        "R-04",
        "R-05",
        "R-11"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-007",
      "title": "Smart Discovery, Matching & Recommendation",
      "part": "Part II",
      "partTitle": "Listings, Smart Discovery & Reputation",
      "module": "discovery-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Discovery Service; Provider; Location/Routing Service; Reputation Service",
      "appliesTo": "All categories",
      "purpose": "Discovery must make the right Provider obvious in a few seconds, for six different situations: a tutor for a child struggling with maths, a counsellor who speaks Twi, an electrician before dark, a stylist for Saturday, a fitter for a stalled car, a phone repairer who can collect today. Discovery applies hard filters first (anything a Provider cannot do is never shown), then ranks by fit, price and trust. For in-person services geography is a hard filter, for virtual services geography is replaced by time zone, language and curriculum fit. Smart features suggest, never decide: the Seeker can always override.",
      "preconditions": [
        "The Seeker has an account or is browsing as a guest (guests can search but cannot book).",
        "At least one verified, listed Provider exists in the category."
      ],
      "successGuarantees": [
        "Hard filters: delivery mode, category/sub-service, service area (in-person), availability window, language, and safety-sensitive requirements (e.g., V3-verified only for minors; female/male Provider preference where the Seeker requests it).",
        "Ranking considers relevance to the request, price band position, trust score, response time, distance (in-person), availability fit and the Seeker's history.",
        "Each result shows verified badges, price in the correct unit, rating summary, response time, next available slot, languages, distance or time-zone overlap and a clear reason for the match (\"Teaches WASSCE maths, speaks Twi, available Tue 5pm\").",
        "Smart intake: the Seeker may describe a need in free text, voice note or photo (e.g., a photo of a leaking pipe or cracked screen); the system suggests the category, urgency and a probable job type with clear uncertainty, and never presents guesses as diagnosis.",
        "Search results load in under 3 seconds on a typical mobile connection and degrade gracefully on slow networks.",
        "A \"no results\" state always gives a path forward: widen radius, change time, switch to virtual, join waitlist, or post a request that matching Providers can respond to."
      ],
      "minimalGuarantees": [
        "A Provider outside a Seeker's required geography, language or credential requirement is never shown, however highly rated or cheap.",
        "Paid placement never exists; sponsored ranking is not offered.",
        "Suspended, paused or unverified Providers never appear.",
        "Photo and voice inputs are processed only for the stated purpose and not retained beyond need."
      ],
      "trigger": "A Seeker searches, browses a category, taps a suggested need, or follows a share link.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Describes the need and chooses a Provider."
        },
        {
          "actor": "Discovery Service",
          "role": "Filters, ranks, explains and learns."
        },
        {
          "actor": "Location/Routing Service",
          "role": "Computes distances and travel times."
        },
        {
          "actor": "Reputation Service",
          "role": "Supplies trust scores and review summaries."
        },
        {
          "actor": "Provider",
          "role": "Is shown, responds to requests, and may auto-accept within rules."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker selects a category or describes the need by text, voice or photo."
        },
        {
          "step": "2",
          "action": "The system asks at most three clarifying questions where needed (e.g., child's class and subject; device model; vehicle type and symptom; hair type)."
        },
        {
          "step": "3",
          "action": "Seeker confirms location (in-person) or time zone and language (virtual)."
        },
        {
          "step": "4",
          "action": "The Discovery Service applies hard filters, then ranks and returns results with match reasons."
        },
        {
          "step": "5",
          "action": "Seeker refines with filters (price, rating, gender preference, languages, availability, verified tiers) and may compare up to three Providers side by side."
        },
        {
          "step": "6",
          "action": "Seeker opens a profile to view credentials, sample lessons/portfolio, reviews and policies."
        },
        {
          "step": "7",
          "action": "Seeker saves a Provider as a favourite or taps Book (UC-009 for time/appointment/custody services or UC010 for quoted jobs)."
        },
        {
          "step": "8",
          "action": "If the Seeker places an urgent request, the system broadcasts to eligible Providers who respond within a window and the Seeker picks from responders."
        }
      ],
      "altFlows": [
        {
          "label": "A: No Providers Match",
          "detail": "The Seeker is offered a wider radius, virtual alternative, different time, a waitlist alert, or a posted request to nearby Providers."
        },
        {
          "label": "B: Urgent Request (e.g., burst pipe, electrical fault, breakdown, medical concern)",
          "detail": "Urgent Mode prioritises Providers who are available now; for medical concerns, an emergency check displays first (UC-034) so serious symptoms are directed to emergency care rather than a booking."
        },
        {
          "label": "C: Seeker Wants a Specific Provider (from share link)",
          "detail": "The profile loads directly; if the Provider is unavailable, similar Providers are offered."
        },
        {
          "label": "D: Guest User Tries to Book",
          "detail": "Prompted to sign up with phone OTP; search context is preserved. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "Visual search for repairs: snap a photo and see matching repair types with typical price ranges.",
        "\"Rebook\" and \"Your favourites\" rows so repeat service is one tap.",
        "Seasonal suggestions (exam-time tutors, back-to-school uniforms, rainy-season roofing and drainage checks)."
      ],
      "postConditions": [
        "A ranked, explained result set exists; the Seeker either selects a Provider, saves one, posts a request, or joins a waitlist.",
        "Search signals are logged to improve relevance without retaining sensitive inputs."
      ],
      "relatedUcs": [
        "UC-006",
        "UC-008",
        "UC-009",
        "UC-010",
        "UC-022",
        "UC-034",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-05"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-008",
      "title": "Ratings, Reviews & Trust Ranking Engine",
      "part": "Part II",
      "partTitle": "Listings, Smart Discovery & Reputation",
      "module": "reputation-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Provider; Rider; Reputation Service; Compliance Review Team; Guardian (for minors)",
      "appliesTo": "All categories",
      "purpose": "Trust is earned order by order. After a completed engagement, the Seeker (or the guardian on behalf of a minor) rates the Provider and, where applicable, the Rider, on dimensions fitted to the category: for example teaching clarity and progress (education), listening and respect (counselling, with special privacy rules), workmanship and cleanliness (artisans), punctuality and communication (all), and item care (laundry, repairs). Ratings continuously move a Provider's Trust Score, which feeds Discovery. Reviews must be fair, safe and privacy-respecting, particularly in counselling and medical contexts.",
      "preconditions": [
        "A completed or auto-completed engagement exists.",
        "The Seeker or guardian is the genuine engagement owner."
      ],
      "successGuarantees": [
        "A review prompt is delivered within 24 hours of completion and remains open for 14 days.",
        "Ratings are multi-dimensional with a category-specific question set, plus optional text and photos.",
        "Only genuine, completed engagements can be reviewed; each engagement allows one review per party.",
        "Providers may publicly respond once; they cannot edit or remove reviews.",
        "Providers and Riders can see the factors behind their score and what moves it.",
        "Counselling and medical reviews use a restricted form: structured ratings and a free-text field with automated screening that blocks disclosure of clinical or personal details.",
        "Trust Scores combine rating averages, completion rate, punctuality, cancellation behaviour, dispute outcomes, response time and verification depth, weighted by recency and engagement count."
      ],
      "minimalGuarantees": [
        "No Provider can purchase, edit, hide or delete a review.",
        "Reviews exposing a person's sensitive information (diagnosis, therapy content, a child's name and school) are held for redaction.",
        "Retaliatory or abusive reviews are screened; both parties are protected from harassment.",
        "A score is never decided by one outlier; small samples are shown with a \"new Provider\" label rather than an exaggerated rating."
      ],
      "trigger": "A completed engagement triggers a review prompt, or a Seeker opens \"Rate\" from order history.",
      "actors": [
        {
          "actor": "Seeker / Guardian",
          "role": "Submits a rating and optional text."
        },
        {
          "actor": "Provider / Rider",
          "role": "Views feedback and responds once."
        },
        {
          "actor": "Reputation Service",
          "role": "Calculates Trust Score and enforces review integrity."
        },
        {
          "actor": "Compliance Review Team",
          "role": "Handles flagged or disputed reviews."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "The system sends a review prompt with a short, category-specific form."
        },
        {
          "step": "2",
          "action": "The Seeker rates the dimensions and optionally adds text and photos; for minors the guardian completes the form (with the child's input captured only as an optional emoji or short comment where policy allows)."
        },
        {
          "step": "3",
          "action": "The Reputation Service validates the review (genuine engagement, language screening, privacy screening)."
        },
        {
          "step": "4",
          "action": "The review is published or held for moderation; the Provider is notified."
        },
        {
          "step": "5",
          "action": "The Provider may publish one public response."
        },
        {
          "step": "6",
          "action": "Trust Scores recalculate within minutes and the Provider's dashboard shows the movement and reasons."
        },
        {
          "step": "7",
          "action": "Discovery re-ranks using the new score on its next index refresh."
        }
      ],
      "altFlows": [
        {
          "label": "A: Review Contains Prohibited Content",
          "detail": "It is held; the Seeker is asked to edit; if repeated, a moderator decides."
        },
        {
          "label": "B: Provider Reports an Unfair Review",
          "detail": "Compliance reviews with evidence; a review is removed only if it violates policy, never because it is negative."
        },
        {
          "label": "C: Seeker Leaves Only a Rating Without Text • Accepted and counted; text is optional.",
          "detail": ""
        },
        {
          "label": "D: Seeker Rates Very Low While a Dispute Is Open",
          "detail": "The review is held until the dispute outcome (UC-017) so the outcome informs the review state."
        }
      ],
      "edgeCases": [
        {
          "condition": "Review ring or bribes",
          "response": "Anomaly detection and ID-linked checks; offending accounts reviewed and enforcement applied (UC-038)."
        },
        {
          "condition": "Seeker threatens a bad review to extract a refund",
          "response": "Reported and recorded; the review is flagged for context during moderation."
        },
        {
          "condition": "A Provider handles a very small number of engagements",
          "response": "Display \"New\" and weigh the score with a prior to avoid distortion."
        },
        {
          "condition": "Review in a local language or codemixed text (Pidgin, Twi, Ga)",
          "response": "Screened with multilingual models and human fallback."
        },
        {
          "condition": "Reviewer is a minor or the engagement was for a minor",
          "response": "A guardian completes the review; no child's identifying details are published."
        },
        {
          "condition": "Provider changes category or identity details",
          "response": "Scores are category-specific and follow the verified person, not a re-created profile."
        }
      ],
      "enhancers": [
        "A short celebration screen and badge for positive reviews and milestones (\"Top Rated Tutor\", \"Neighbourhood Favourite\").",
        "Seekers earn loyalty points for thoughtful reviews (UC-021).",
        "Providers receive \"thank-you\" cards they can share on social media."
      ],
      "postConditions": [
        "A review record exists, tied to one engagement, published or moderated.",
        "Trust Scores are updated and Discovery re-ranked."
      ],
      "relatedUcs": [
        "UC-007",
        "UC-017",
        "UC-021",
        "UC-038",
        "UC-039"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-05",
        "R-06",
        "R-11",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-009",
      "title": "Booking, Band-Enforced Pricing & Escrow Funding (Sessions, Appointments, Programmes & Custody Orders)",
      "part": "Part III",
      "partTitle": "The Booking, Quote & Scheduling Engine",
      "module": "order-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Order Service; Escrow Service; Payment Gateway; Provider; Dispatch Service; Guardian/Sponsor",
      "appliesTo": "Engagement archetypes: Session, Programme, Appointment and Custody Order (quoted jobs use UC-010)",
      "purpose": "Every Dextro engagement is committed to escrow before the Provider is notified, and nothing moves to the Provider until their specific part of the job is verifiably done. This use case is that commitment moment for four archetypes: a Session (one tutoring or counselling session), a Programme (a multi-session plan such as a term of home schooling), an Appointment (a salon, beauty or medical visit at a fixed time) and a Custody Order (laundry, garments, devices) which may need courier legs. The Seeker sees a fully itemised price, built from the Provider's band-enforced rate, any call-out or courier legs, and any optional protection, before paying.",
      "preconditions": [
        "The Seeker has chosen a Provider whose listing matches the request (UC-007).",
        "The Seeker has a payment method (mobile money, card, bank/voucher) ready.",
        "Where a Dependant is involved, guardian consent is on record (UC-003)."
      ],
      "successGuarantees": [
        "An itemised price is shown before payment: Provider rate × units (hours, sessions, kg, items), call-out or travel fee for in-person services, courier legs for custody orders, optional protection cover, and a plain disclosure that Dextro's commission is drawn from the Provider's and Rider's own earnings, never added on top of the Seeker's price.",
        "Distances and travel fees are computed by the platform from confirmed addresses, never typed by Providers.",
        "Escrow funding is captured and confirmed within 2 minutes of authorisation; the Provider is notified within 1 minute of funding clearing, never before.",
        "Programmes can be paid in full or in scheduled instalments; each instalment is escrowed for its own period and release schedule.",
        "The Seeker sees the cancellation and refund terms for the specific booking before paying.",
        "Declared item value (laundry, garments, devices) is captured optionally for protection (UC-019).",
        "Currency is Ghana cedis; international cards for diaspora sponsors are converted at a disclosed rate."
      ],
      "minimalGuarantees": [
        "A Provider's or Rider's rate is applied exactly as published at the moment of booking confirmation; later changes never affect a funded booking.",
        "Escrowed funds are accessible only through defined release, refund or claim conditions.",
        "Double-charging, partial failures and retried callbacks never create duplicate bookings or duplicate escrow entries (idempotency keys).",
        "No booking is confirmed to a Provider before funding clears."
      ],
      "trigger": "A Seeker taps Book (or Order Now) on a Provider profile.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Builds the booking, reviews the price and authorises payment."
        },
        {
          "actor": "Order Service",
          "role": "Assembles the booking and prices it."
        },
        {
          "actor": "Escrow Service",
          "role": "Holds funds and releases per component."
        },
        {
          "actor": "Payment Gateway",
          "role": "Processes mobile money, card and bank charges."
        },
        {
          "actor": "Provider",
          "role": "Accepts or declines within the response window."
        },
        {
          "actor": "Dispatch Service",
          "role": "Supplies courier rates and assignments for custody orders."
        },
        {
          "actor": "Guardian / Sponsor",
          "role": "Authorises and pays where applicable."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker selects the service, mode (virtual, at my place, at Provider's venue, pickup-and-return) and time slot or pickup window."
        },
        {
          "step": "2",
          "action": "The system calculates the price: Provider rate × units, call-out/travel (if any), courier legs (if any), optional protection."
        },
        {
          "step": "3",
          "action": "For Programmes, the Seeker chooses a package plan and payment schedule; the schedule of sessions is generated with proposed times."
        },
        {
          "step": "4",
          "action": "For Dependants, the Seeker confirms the Dependant and any required notes; consent is recorded."
        },
        {
          "step": "5",
          "action": "The Seeker reviews the full itemised total and the cancellation terms and may apply loyalty points, vouchers or referral credit (UC-021)."
        },
        {
          "step": "6",
          "action": "The Seeker authorises payment; the Payment Gateway charges and the funds are placed in the booking's Escrow record in separate components."
        },
        {
          "step": "Step",
          "action": "Action"
        },
        {
          "step": "7",
          "action": "On confirmed funding, the booking is marked Confirmed and the Provider is notified with all details; sensitive notes are revealed only after acceptance."
        },
        {
          "step": "8",
          "action": "The Provider accepts within the response window (e.g., 30 minutes for urgent, 4 hours for standard) or declines with a reason."
        },
        {
          "step": "9",
          "action": "On acceptance, calendar invites, reminders, directions or virtual-room links are issued to both parties (UC011); for custody orders, a pickup Rider is dispatched (UC-016)."
        }
      ],
      "altFlows": [
        {
          "label": "A: Provider Does Not Respond in Time",
          "detail": "The booking returns to the Seeker with a one-tap option to choose another Provider; funds stay in escrow and move to the new booking or refund in full."
        },
        {
          "label": "B: Weight, Quantity or Scope Differs on Arrival (e.g., laundry weight, number of garments)",
          "detail": "The actual figure is recorded at intake (UC-030, UC-032); any adjustment above the tolerance needs the Seeker's explicit one-tap approval; the new price stays in the Provider's band."
        },
        {
          "label": "C: Provider Declines",
          "detail": "The Seeker is notified instantly with alternatives; no fee applies."
        },
        {
          "label": "D: Seeker Uses a Sponsor",
          "detail": "The Sponsor pays; the Seeker controls scheduling; refunds return to the Sponsor unless the Sponsor assigns them otherwise."
        },
        {
          "label": "E: Programme Instalment Fails",
          "detail": "The Programme enters a grace period with reminders; sessions already funded continue; further sessions pause until payment resolves; no penalty beyond cancellation of unfunded sessions."
        }
      ],
      "edgeCases": [
        {
          "condition": "Payment succeeds but the callback is delayed or lost",
          "response": "The booking remains in \"Confirming payment\"; reconciliation against the gateway resolves it automatically; neither party is falsely told it failed or succeeded."
        },
        {
          "condition": "Seeker pays twice by accident",
          "response": "Idempotency keys detect it; the duplicate is auto-refunded or credited as the Seeker chooses."
        },
        {
          "condition": "Provider changes price while the Seeker is on the payment screen",
          "response": "The Seeker is shown the new price and asked to reconfirm; no silent change."
        },
        {
          "condition": "Mobile money wallet has insufficient funds / transaction times out",
          "response": "The booking stays unfunded and expires; the Seeker is offered a retry, another method or a pay-later reservation of the slot (short hold)."
        },
        {
          "condition": "The Seeker books two Providers for the same slot",
          "response": "A soft warning is shown; both bookings are allowed but tracked separately."
        },
        {
          "condition": "Mobile network or power outage during payment",
          "response": "State is recoverable from the server; no data loss on resume."
        },
        {
          "condition": "A Provider becomes unavailable after funding but before acceptance (illness, accident, suspension)",
          "response": "Automatic reassignment offers; the Seeker may accept an equivalent Provider or refund (UC-012)."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Sensitive-category booking (counselling, medical) for a Dependant",
          "response": "Details are shown to the assigned Provider only after acceptance; payment descriptors on statements are neutral (e.g., \"Dextro Services\")."
        }
      ],
      "enhancers": [
        "Neutral, discreet payment descriptors for sensitive services.",
        "One-tap \"Book again\" with saved preferences and a gentle reminder at the right interval (e.g., 6 weeks for haircuts).",
        "A \"Surprise me\" credit: small random bonus points on selected bookings."
      ],
      "postConditions": [
        "A funded booking with itemised, separately tracked Escrow components exists.",
        "The Provider has been notified and has accepted, or the booking has returned to Discovery.",
        "The booking is ready for scheduling and, where relevant, dispatch."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-006",
        "UC-007",
        "UC-011",
        "UC-012",
        "UC-016",
        "UC-017",
        "UC-018",
        "UC-019",
        "UC-021"
      ],
      "compliancePacks": [
        "COMP-PAY"
      ],
      "coreRules": [
        "R-03",
        "R-04",
        "R-06",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-010",
      "title": "Quote Request, Site Assessment, Variations & Milestone Escrow (Quoted Jobs)",
      "part": "Part III",
      "partTitle": "The Booking, Quote & Scheduling Engine",
      "module": "order-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Provider; Order Service; Escrow Service; Dispute Service; Dextro Inspector (optional)",
      "appliesTo": "Landscape & horticulture, all artisan trades (carpentry, masonry, electrical, welding, plumbing, tiling, painting, fumigation), automobile repairs, device repairs (postdiagnosis), larger dressmaking commissions",
      "purpose": "Work whose scope cannot be known before someone sees it must still be priced fairly and paid safely. Quoted Jobs follow a four-step pattern: Request, Assess, Quote, Milestones. The Seeker describes the problem with photos and video, the Provider assesses on site or remotely, a fixed quote is produced inside the band and itemised into labour and materials, and escrow is released milestone by milestone as defined work is verifiably done. Variations (extra work) require Seeker approval before the work starts so there are no surprises on invoice day.",
      "preconditions": [
        "The Seeker has selected a Provider or opened an open request for matching Providers.",
        "A category quote template with milestone types is configured (UC-037)."
      ],
      "successGuarantees": [
        "Seeker request includes description, photos/videos/voice note, location, access notes, urgency and budget range (optional).",
        "Providers can respond with a free remote estimate range, then a paid or free site assessment (call-out fee disclosed up front and creditable to the final job).",
        "A formal quote includes labour (within band by unit), materials (itemised, passed through at cost or with a capped handling margin, supplier receipts required), timeline, milestones, warranty and exclusions.",
        "The quote expires after a stated period; the Seeker can accept, ask for changes, or request quotes from others.",
        "On acceptance, the quote total is held in escrow in components: deposit for materials, milestone payments, and a retention holdback (e.g., 10% held until the snag-free period passes).",
        "Variations are added only through an in-app Variation Request with price and reason; no variation work starts or is paid before approval, except safety-critical emergency stops documented by photo.",
        "Milestone verification uses photo/video proof and Seeker confirmation, with a defined review window and auto-approval if the Seeker is silent."
      ],
      "minimalGuarantees": [
        "No full payment is released before the work milestone is verified; deposits are limited to materials actually purchased, with receipts.",
        "Providers cannot demand cash outside the app; reported attempts trigger UC-038.",
        "Materials and labour are tracked separately; commission applies to labour, not to pass-through materials.",
        "A Seeker who rejects a milestone is guided to a structured response (UC-017) rather than a deadlock."
      ],
      "trigger": "A Seeker taps \"Request a Quote\" or the Provider's Book flow routes to a Quoted Job.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Describes the job, approves quote, variations and milestones."
        },
        {
          "actor": "Provider",
          "role": "Assesses, quotes, executes and proves milestones."
        },
        {
          "actor": "Order Service",
          "role": "Manages the job lifecycle and variations."
        },
        {
          "actor": "Escrow Service",
          "role": "Holds and releases milestone components and retention."
        },
        {
          "actor": "Dextro Inspector",
          "role": "Optionally attends high-value or disputed jobs to certify milestones."
        },
        {
          "actor": "Dispute Service",
          "role": "Handles milestone disagreement."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker submits the request with photos, voice note and location; the system suggests the likely trade and flags safety concerns (e.g., exposed wiring, gas smell)."
        },
        {
          "step": "2",
          "action": "Matching Providers respond with availability and, optionally, a remote estimate range."
        },
        {
          "step": "3",
          "action": "The Seeker selects a Provider; the site assessment is scheduled and any call-out fee is funded in escrow."
        },
        {
          "step": "4",
          "action": "The Provider attends (check-in via GPS and photo, UC-013), assesses, and records findings, photos and measurements."
        },
        {
          "step": "5",
          "action": "The Provider creates the quote with labour units inside the band, materials list, milestones and timeline; the system validates the labour rates."
        },
        {
          "step": "6",
          "action": "The Seeker reviews the quote and either accepts, requests changes, or declines (the call-out fee is credited to the final price if accepted)."
        },
        {
          "step": "7",
          "action": "On acceptance, the Seeker funds the escrow components; the Provider is notified to schedule the work."
        },
        {
          "step": "8",
          "action": "The Provider executes the work, uploads milestone evidence; the Seeker confirms or raises an issue within the review window."
        },
        {
          "step": "Step",
          "action": "Action"
        },
        {
          "step": "9",
          "action": "Confirmed milestones release the corresponding escrow components; the retention is released after the snag period or earlier on Seeker sign-off."
        },
        {
          "step": "10",
          "action": "Final completion is certified with a completion certificate and warranty record; the review prompt (UC008) follows."
        }
      ],
      "altFlows": [
        {
          "label": "A: Scope Changes During the Job (Variation)",
          "detail": "The Provider submits a Variation Request with reason, evidence and price; the Seeker approves, declines or negotiates; declined variations do not stop agreed scope unless safety requires."
        },
        {
          "label": "B: Seeker Rejects the Quote",
          "detail": "The call-out fee remains with the Provider per the disclosed policy; the Seeker may request other quotes."
        },
        {
          "label": "C: Seeker Disputes a Milestone",
          "detail": "Evidence is assembled automatically and the case moves to UC-017; undisputed components continue where safe."
        },
        {
          "label": "D: Materials Price Spike Between Quote and Purchase",
          "detail": "Providers may request a materials adjustment only with supplier evidence and Seeker approval; otherwise the quote price holds."
        },
        {
          "label": "E: Provider Abandons the Job Mid-Way",
          "detail": "Work-in-progress is documented; the Seeker is offered a replacement Provider; the abandoning Provider's unreleased milestones are not paid and may be used to fund completion; enforcement applies (UC-038)."
        }
      ],
      "edgeCases": [
        {
          "condition": "Seeker asks for off-platform cash payment to avoid fees",
          "response": "The system warns about loss of protection and records the report if the Provider requests it; a pattern triggers enforcement."
        },
        {
          "condition": "Materials are bought but the job is cancelled",
          "response": "Receipts determine the reimbursable materials; the Provider is paid for verified purchases and work done, and the Seeker receives or keeps the materials."
        },
        {
          "condition": "Hidden defects discovered (e.g., rotten roof beam, faulty wiring)",
          "response": "A documented Variation process begins; the Seeker may stop and pay for work done."
        },
        {
          "condition": "Job spans several days and the Provider needs a day-by-day check-in",
          "response": "Daily check-in/out with GPS and photos; the Seeker sees a progress timeline."
        },
        {
          "condition": "Seeker is absent and cannot provide access",
          "response": "Documented access failure; call-out/rescheduling rules apply (UC-012)."
        },
        {
          "condition": "Power outage or rain prevents work",
          "response": "Weather/power delay is logged without penalty; the timeline extends."
        },
        {
          "condition": "Dispute arises after retention release",
          "response": "Warranty claim path (UC-017) applies for the stated warranty period."
        },
        {
          "condition": "Multi-trade job needs coordination (e.g., plumber then tiler then painter)",
          "response": "A Job Coordinator view sequences trades with dependencies; each trade has its own quote and milestones."
        }
      ],
      "enhancers": [
        "Before/after sliders and a shareable completion card.",
        "A \"job timeline\" view with progress photos like a parcel tracker for the work.",
        "A materials checklist with local supplier price references to help Seekers understand costs."
      ],
      "postConditions": [
        "An accepted quote, funded escrow components, milestone records and variations exist.",
        "A completion certificate and warranty record exist on final sign-off."
      ],
      "relatedUcs": [
        "UC-006",
        "UC-009",
        "UC-012",
        "UC-013",
        "UC-017",
        "UC-019",
        "UC-028",
        "UC-031",
        "UC-036"
      ],
      "compliancePacks": [
        "COMP-PAY",
        "COMP-TRADE"
      ],
      "coreRules": [
        "R-03",
        "R-04",
        "R-10",
        "R-11"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-011",
      "title": "Scheduling, Reminders, Calendar Sync & Rescheduling",
      "part": "Part III",
      "partTitle": "The Booking, Quote & Scheduling Engine",
      "module": "scheduling-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Provider; Rider; Scheduling Service; Notification Service; Guardian",
      "appliesTo": "All categories",
      "purpose": "Good service is a matter of showing up when promised. Scheduling coordinates three calendars (Seeker, Provider, Rider) across virtual and real services, time zones, public holidays, school terms and weather. Smart reminders reduce no-shows; clear rescheduling rules protect both sides.",
      "preconditions": [
        "A funded booking exists (UC-009/010).",
        "Provider availability is current (UC-006)."
      ],
      "successGuarantees": [
        "Slots shown are real: Provider availability minus existing bookings, buffers, travel time and lead time.",
        "Bookings generate calendar events (Google/Apple/Outlook download links) and in-app reminders at configurable intervals (e.g., 24h, 2h, 15 min).",
        "Rescheduling inside the free window is one tap for both parties; changes outside the window follow UC-012 rules.",
        "Recurring sessions (weekly tutoring, monthly lawn care, regular counselling) auto-generate and can be paused or skipped with notice.",
        "For in-person services, \"on my way\" and live ETA are shared with consent; for virtual sessions, the join link, device check and backup phone number are provided.",
        "Time zones are displayed in both parties' local times and the Provider's currently configured time zone."
      ],
      "minimalGuarantees": [
        "No double-booking of a Provider, Seeker, Dependant or Rider across engagements.",
        "Reminders never contain sensitive content (e.g., therapy or medical details) in lock-screen text.",
        "A reschedule never silently changes price; the funded terms remain.",
        "A holiday or school-term calendar is respected for education engagements."
      ],
      "trigger": "A booking is accepted, a reminder time is reached, or a party requests a reschedule.",
      "actors": [
        {
          "actor": "Seeker / Guardian",
          "role": "Picks times and requests changes."
        },
        {
          "actor": "Provider",
          "role": "Maintains availability, accepts/declines reschedule."
        },
        {
          "actor": "Rider",
          "role": "Receives pickup/delivery windows."
        },
        {
          "actor": "Scheduling Service",
          "role": "Generates slots, reminders and event invites."
        },
        {
          "actor": "Notification Service",
          "role": "Delivers SMS, push, WhatsApp, email and voice reminders."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "On acceptance the Scheduling Service reserves the slot and creates calendar events for all parties."
        },
        {
          "step": "2",
          "action": "Reminders are sent at the configured intervals, with confirm/reschedule actions."
        },
        {
          "step": "3",
          "action": "For in-person sessions the Provider taps \"On my way\"; the Seeker sees ETA."
        },
        {
          "step": "4",
          "action": "For virtual sessions, the Seeker and Provider can run a device and bandwidth check 10 minutes before."
        },
        {
          "step": "5",
          "action": "A party requests a reschedule; the system proposes three alternative slots matching both calendars."
        },
        {
          "step": "6",
          "action": "The other party accepts or counter-proposes; accepted changes update calendars and reminders."
        },
        {
          "step": "7",
          "action": "Recurring series are extended automatically up to the funded horizon."
        },
        {
          "step": "8",
          "action": "After the session or visit, the slot is closed and the system proposes the next booking or a follow-up."
        }
      ],
      "altFlows": [
        {
          "label": "A: Counterparty Does Not Respond to a Reschedule Request",
          "detail": "After the response window, the original time stands; if the requester cannot attend, UC-012 applies."
        },
        {
          "label": "B: Public Holiday or Exam Period Conflict",
          "detail": "The system warns and suggests alternatives; Providers can set holiday overrides."
        },
        {
          "label": "C: Rider Delay Cascades to a Provider Window",
          "detail": "The Provider is notified with the revised ETA and may reschedule without penalty if the delay exceeds the tolerance."
        },
        {
          "label": "D: Seeker Wants Same-Day Booking Outside Lead Time",
          "detail": "Offered as \"Express\" with disclosed surcharge only if the Provider opted in and within band; otherwise suggested alternatives."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider accepts overlapping bookings via two devices",
          "response": "Server-side locking prevents it; the second is rejected with a clear message."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Seeker's phone is off at reminder time",
          "response": "Fallback channels (SMS, voice) and a missed-reminder log protect against no-show penalties for non-delivery."
        },
        {
          "condition": "Daylight/time zone confusion for diaspora Seekers",
          "response": "All times display with zone labels; calendar invites carry the correct zone."
        },
        {
          "condition": "A session runs over",
          "response": "Overage can be added with both parties' consent in-app; unpaid overage is not forced."
        },
        {
          "condition": "Provider travels between jobs and is delayed by traffic or floods",
          "response": "Live ETA triggers automatic notification; the buffer rule adapts to historical delays."
        },
        {
          "condition": "Provider's calendar sync fails",
          "response": "The platform calendar remains authoritative; the Provider is alerted to relink."
        }
      ],
      "enhancers": [
        "Smart suggestions for the best time (e.g., \"Most families book maths at 5pm on weekdays; this tutor is free then\").",
        "One-tap \"add to calendar\", WhatsApp reminders and voice reminders in local languages.",
        "A weekly agenda summary for Providers with route optimisation for multi-visit days."
      ],
      "postConditions": [
        "Calendar entries and reminders exist for every confirmed booking.",
        "Changes are logged with who requested what and when."
      ],
      "relatedUcs": [
        "UC-006",
        "UC-009",
        "UC-012",
        "UC-014",
        "UC-016",
        "UC-022"
      ],
      "compliancePacks": [
        "COMP-DATA"
      ],
      "coreRules": [
        "R-10",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-012",
      "title": "Cancellation, Late Arrival, No-Show & Provider Replacement",
      "part": "Part III",
      "partTitle": "The Booking, Quote & Scheduling Engine",
      "module": "order-service",
      "primaryActor": "Seeker or Provider",
      "stakeholders": "Seeker; Provider; Rider; Order Service; Escrow Service; Dispute Service; Guardian",
      "appliesTo": "All categories",
      "purpose": "Plans change. Dextro makes both parties' obligations clear before money moves, and applies them consistently: graduated cancellation windows, fair compensation for time and travel already invested, protection of the Seeker when a Provider fails, and automatic replacement so the Seeker still gets service. Cancellation of sensitive services (counselling, medical) is handled with extra compassion and flexibility.",
      "preconditions": [
        "A funded booking exists.",
        "The cancellation policy tier was disclosed at booking (UC-009)."
      ],
      "successGuarantees": [
        "Policy tiers (Flexible, Standard, Strict, Quoted-Job) apply by category and are disclosed at booking.",
        "A Seeker cancelling inside the free window is refunded in full automatically; later cancellations release only the disclosed percentage to the Provider (and a travel fee if the Provider was already en route), refunding the rest.",
        "A Provider cancelling for any reason refunds the Seeker in full instantly; Dextro triggers an automatic replacement search.",
        "Late arrival beyond tolerance gives the Seeker a free reschedule or cancellation and a small goodwill credit; repeated lateness reduces Provider ranking.",
        "A no-show by the Provider is recorded by GPS/check-in absence and is penalised; a no-show by the Seeker is verified by Provider check-in evidence, and the disclosed fee is released after a short grace period.",
        "Replacement offers show equivalent or better Providers at the same or lower price, or the Seeker may refund."
      ],
      "minimalGuarantees": [
        "No cancellation penalty is applied without evidence and notice; a Seeker with a genuine emergency can appeal.",
        "Refunds return to the original payment method or to the Dextro wallet by choice, within disclosed timelines.",
        "Providers are never penalised for Seeker-caused cancellations or force majeure events (floods, power outages, strikes, emergency).",
        "Counselling and medical no-shows are handled by a care-first protocol, never by automatic punitive fees for the first lapse."
      ],
      "trigger": "A party taps Cancel/Reschedule, a Provider or Seeker fails to check in, or lateness crosses the tolerance.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Cancels or reschedules; contests a no-show."
        },
        {
          "actor": "Provider",
          "role": "Cancels, reports Seeker no-show, accepts replacement."
        },
        {
          "actor": "Order Service",
          "role": "Applies policy and state transitions."
        },
        {
          "actor": "Escrow Service",
          "role": "Executes partial or full refunds and releases."
        },
        {
          "actor": "Dispute Service",
          "role": "Handles contested cases."
        },
        {
          "actor": "Support Agent",
          "role": "Handles exceptions and goodwill."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "The party selects Cancel/Reschedule; the system shows the policy tier, time to booking and the exact refund/fee outcome before confirming."
        },
        {
          "step": "2",
          "action": "The party confirms and optionally selects a reason from a list (used for analytics and fairness)."
        },
        {
          "step": "3",
          "action": "The Order Service updates the booking and the Escrow Service refunds or releases as per policy."
        },
        {
          "step": "4",
          "action": "If the Provider cancelled, the system immediately searches for replacements and presents options to the Seeker."
        },
        {
          "step": "5",
          "action": "The other party is notified with the new status and options."
        },
        {
          "step": "6",
          "action": "If a no-show is suspected, the system waits through the grace period, checks check-in evidence, and attempts contact by call/SMS."
        },
        {
          "step": "7",
          "action": "If a no-show is confirmed, funds are refunded or released per policy and the event is logged to both profiles."
        },
        {
          "step": "8",
          "action": "Follow-up: Seeker receives a one-tap rebooking option and any goodwill credit."
        }
      ],
      "altFlows": [
        {
          "label": "A: Seeker Emergency (illness, bereavement, accident)",
          "detail": "The Seeker may submit a short note or evidence; Support may waive fees; no penalty to the Provider because the Provider is compensated by the Dextro goodwill reserve in qualifying cases."
        },
        {
          "label": "B: Provider Emergency",
          "detail": "A one-tap \"emergency cancel\" refunds the Seeker in full and starts replacement; repeated use is reviewed for abuse."
        },
        {
          "label": "C: Weather, Floods, Power Outage, Strike or Road Closure",
          "detail": "No-fault reschedule for both parties; neither is penalised; the system proposes the next available slot."
        },
        {
          "label": "D: Seeker Contests a Provider's No-Show Claim",
          "detail": "The case goes to UC-017 with GPS, call logs and messages as evidence."
        },
        {
          "label": "E: Partial Cancellation of a Programme (stop remaining sessions)",
          "detail": "Completed sessions stay paid; unfulfilled sessions are refunded net of the disclosed early-termination terms."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider arrives but the Seeker is unreachable at the address",
          "response": "Check-in evidence, three call attempts and a 15-minute wait are required before the no-show is declared."
        },
        {
          "condition": "Seeker cancels after a Rider is already en route or the garment is already in process",
          "response": "Courier leg is paid (UC-016) and the processed portion is paid to the Provider; the rest refunded."
        },
        {
          "condition": "Provider cancels repeatedly",
          "response": "Ranking reduction, coaching, and escalating enforcement (UC-038)."
        },
        {
          "condition": "Child is absent from a lesson because of illness",
          "response": "Free reschedule once per term; additional reschedules follow tiers."
        },
        {
          "condition": "A booking is cancelled during a payment reconciliation window",
          "response": "The system waits for the reconciliation result before refunding to avoid double handling."
        },
        {
          "condition": "Disaster or national event closes schools or roads",
          "response": "Bulk reschedule tool for Providers and Seekers with no penalties."
        }
      ],
      "enhancers": [
        "Compassionate language and an easy \"I need a different time\" path.",
        "Auto-refund to mobile money with instant confirmation and a \"we made it right\" credit for Providercaused failures.",
        "Replacement Providers are shown with \"Same price or better\" badges."
      ],
      "postConditions": [
        "The booking is Cancelled, Rescheduled or Replaced with a clear financial outcome.",
        "Both parties' reliability records are updated."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-010",
        "UC-011",
        "UC-016",
        "UC-017",
        "UC-018",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-PAY"
      ],
      "coreRules": [
        "R-03",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-013",
      "title": "In-Person Service Delivery, Check-In/Out & Proof of Service",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "delivery-service",
      "primaryActor": "Provider",
      "stakeholders": "Provider; Seeker; Dependant; Delivery Service; Safety Desk; Escrow Service",
      "appliesTo": "All real (in-person) services: home tuition and schooling, in-person counselling, salon and beauty home visits, medical home visits, artisans, landscape, cleaning, on-site repairs",
      "purpose": "For services performed in someone's home, a venue or a workshop, trust depends on three things: that the right person arrives, that the work happens as described, and that there is evidence of both. This use case defines identity-assured arrival, GPS check-in, a start code that confirms the Seeker and Provider are together, timed work, proof of service and mutual check-out. It also defines the Seeker's experience of safety and professionalism.",
      "preconditions": [
        "A confirmed booking with schedule and address exists.",
        "The Provider's verification and credentials are current."
      ],
      "successGuarantees": [
        "Seekers receive the Provider's verified photo, name, ID badge number and live ETA before arrival.",
        "Provider check-in requires GPS within a defined radius of the address and a photo of the work area where appropriate; a 4-digit start code, shown to the Seeker, is entered by the Provider to begin the timed engagement.",
        "Time-based services start and stop with a visible timer; the Seeker sees elapsed and remaining time.",
        "Proof of service is category appropriate: lesson summary and progress notes (education), session-held confirmation without clinical content (counselling), before/after photos (artisans, landscape, cleaning), treatment summary and aftercare note (salon, beauty), visit note stored in the medical record (medical).",
        "Check-out requires the Seeker's confirmation (tap, code or e-signature) and records final duration; if the Seeker is unavailable, a documented auto-confirmation after a short window applies.",
        "Safety tools (SOS, share-my-trip, silent alert) are available in the same screen for both parties (UC-015)."
      ],
      "minimalGuarantees": [
        "No timed engagement starts without the start code or an evidenced exception.",
        "Geo-location is recorded only during the engagement and travel to it, and is never used for other purposes.",
        "A Provider who arrives with a different person than the verified Provider is refused entry by policy and can be reported; unverified \"helpers\" are not allowed to perform the service.",
        "Photos taken in private spaces follow consent: children's faces and intimate areas are never photographed."
      ],
      "trigger": "The scheduled start time approaches and the Provider taps \"On my way\", or arrives at the address.",
      "actors": [
        {
          "actor": "Provider",
          "role": "Travels, checks in, delivers, documents, checks out."
        },
        {
          "actor": "Seeker / Guardian",
          "role": "Receives the Provider, confirms start/finish."
        },
        {
          "actor": "Dependant",
          "role": "Receives a service in the presence of a guardian or approved adult where required."
        },
        {
          "actor": "Delivery Service",
          "role": "Captures GPS, codes, timer, proofs."
        },
        {
          "actor": "Safety Desk",
          "role": "Monitors alerts and is reachable."
        },
        {
          "actor": "Escrow Service",
          "role": "Releases funds on verified completion."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Provider taps \"On my way\"; the Seeker sees ETA and verified profile and ID badge number."
        },
        {
          "step": "2",
          "action": "On arrival, the Provider checks in with GPS and enters the start code the Seeker shows or reads out."
        },
        {
          "step": "3",
          "action": "The Provider confirms identity for sensitive categories (e.g., presenting the badge) and the Seeker confirms the scope in brief."
        },
        {
          "step": "4",
          "action": "The timer starts; the Provider delivers the service following category standards."
        },
        {
          "step": "5",
          "action": "During the engagement, the Provider logs milestones or notes and takes the required proof photos."
        },
        {
          "step": "6",
          "action": "On completion, the Provider taps \"Finish\" and summarises work done and recommendations."
        },
        {
          "step": "7",
          "action": "The Seeker reviews the summary and confirms completion; unresolved issues are flagged immediately rather than later."
        },
        {
          "step": "8",
          "action": "The system records duration and triggers escrow release per archetype (UC-009/010) and prompts the review (UC-008)."
        }
      ],
      "altFlows": [
        {
          "label": "A: Seeker Is Not Present at Start",
          "detail": "Provider contacts via in-app call; grace period applies; then UC-012 no-show."
        },
        {
          "label": "B: Start Code Fails or Seeker Has No Phone",
          "detail": "A fallback check via call to the registered number or a printed code from the confirmation SMS is used; the Safety Desk logs the exception."
        },
        {
          "label": "C: Provider Cannot Complete (illness, accident, missing tool)",
          "detail": "Partial completion is recorded; the system proposes a continuation visit; fees follow the proportion completed."
        },
        {
          "label": "D: Seeker Disputes the Finished Work at Check-Out",
          "detail": "The Seeker marks \"Issue\" with a reason and photo; the Provider may fix immediately; if unresolved, UC-017 begins and funds stay in escrow."
        },
        {
          "label": "E: Third-Party Property Access (gated community, security post)",
          "detail": "The Seeker pre-registers the Provider's name and badge number with security through the app's visitor pass."
        }
      ],
      "edgeCases": [
        {
          "condition": "GPS drift places the Provider outside the radius at a large compound or highrise",
          "response": "A \"manual check-in with photo\" path and a confirm-by-call fallback prevent false no-shows."
        },
        {
          "condition": "Seeker leaves the Provider alone in the home for a long time",
          "response": "Policy allows it only for categories with trust-based entry; guardians must be present for minors; Provider behaviour rules still apply."
        },
        {
          "condition": "A Provider asks to extend the work for extra pay",
          "response": "Only through an in-app Variation or overage request approved by the Seeker."
        },
        {
          "condition": "Provider is asked by the Seeker to do work outside the booked scope or unsafe work",
          "response": "Provider may decline; unsafe or illegal requests are reported; the Seeker is educated by the app."
        },
        {
          "condition": "Network is lost on site",
          "response": "The Provider app queues check-in/out and proofs offline and syncs when back online with original timestamps and GPS."
        },
        {
          "condition": "Seeker alleges the Provider was never present but GPS shows presence",
          "response": "Evidence is assembled (GPS trail, code entry, photos, call logs) for UC-017."
        }
      ],
      "enhancers": [
        "Friendly arrival notification: \"Kofi is 5 minutes away in a Dextro vest.\"",
        "A \"service passport\" showing the work done with photos, notes and next-service recommendation.",
        "A one-tap tip option after completion."
      ],
      "postConditions": [
        "A time-stamped service record with proofs, duration and confirmations exists.",
        "Escrow release is triggered or deferred pending dispute."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-010",
        "UC-012",
        "UC-015",
        "UC-017",
        "UC-019"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE"
      ],
      "coreRules": [
        "R-06",
        "R-07",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-014",
      "title": "Virtual Session Delivery, Recording Consent & Connectivity Resilience",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "virtual-service",
      "primaryActor": "Provider (tutor, instructor, counsellor, consultant)",
      "stakeholders": "Provider; Seeker; Dependant; Guardian; Virtual Session Service; Safety Desk",
      "appliesTo": "Virtual tuition, home schooling, ESL, adult education, counselling, and virtual medical consultations",
      "purpose": "Virtual service lets a student in Tamale learn from a tutor in Accra, a diaspora parent sit in on a lesson, a counsellor reach someone who cannot travel. It must also work on patchy data and during power cuts. Dextro's virtual room is the single place where sessions happen: identity-checked, device-checked, optionally recorded with explicit consent, resilient to dropped connections and safe for minors and vulnerable adults.",
      "preconditions": [
        "A funded virtual booking exists (UC-009).",
        "Both parties have a device and connectivity; a phone-call fallback number is on file."
      ],
      "successGuarantees": [
        "The join link is tokenised, time-boxed and tied to authenticated users; guests need approval.",
        "A device and bandwidth test runs before the session and recommends an audio-only or low-bandwidth mode if needed.",
        "Rooms include video, audio, chat, screen sharing, shared whiteboard, document sharing, and a lessonmaterials library; low-data mode reduces video quality automatically.",
        "Recording is off by default; any recording requires explicit, logged consent from all participants (guardian for minors) and is never allowed for counselling or medical consultations unless the Seeker explicitly opts in and the clinical policy allows it.",
        "If connectivity drops, the session timer pauses after a grace period and a one-tap \"call me\" bridges to voice; interrupted time is credited or made up per rules.",
        "For minors, a guardian or approved adult can observe silently; sessions are never private one-to-one video with a minor without these safeguards if the policy for that age requires an observer.",
        "Attendance and participation signals (join time, duration) feed progress reporting but never video content analysis beyond consented, disclosed purposes."
      ],
      "minimalGuarantees": [
        "No session runs for a minor without verified guardian consent and the Provider's V3 clearance.",
        "No participant can be added, recorded or joined without the consent rules of the category.",
        "Technical failure never causes a Seeker to lose paid time unfairly; credits or make-up time are applied automatically.",
        "Session recordings, where made, are encrypted, retained for a limited period and accessible only to the participants."
      ],
      "trigger": "The scheduled start of a virtual session approaches, and a participant taps Join.",
      "actors": [
        {
          "actor": "Provider",
          "role": "Hosts the session and manages materials."
        },
        {
          "actor": "Seeker / Dependant",
          "role": "Attends; guardian may observe."
        },
        {
          "actor": "Virtual Session Service",
          "role": "Provides rooms, device checks, connectivity fallback, consent logging."
        },
        {
          "actor": "Safety Desk",
          "role": "Intervenes on reported misconduct or safety flags."
        },
        {
          "actor": "Notification Service",
          "role": "Sends join reminders and fallbacks."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Ten minutes before the start, both parties receive a reminder and may run the device check."
        },
        {
          "step": "2",
          "action": "Participants join via the tokenised link; the system verifies identity and the booking."
        },
        {
          "step": "3",
          "action": "The room opens with the agenda; recording consent prompts appear if the Provider wishes to record (education only)."
        },
        {
          "step": "4",
          "action": "The Provider delivers the session using the shared whiteboard, documents and materials."
        },
        {
          "step": "5",
          "action": "If a participant has poor connectivity, the room suggests audio-only mode or a call-me bridge."
        },
        {
          "step": "6",
          "action": "The timer runs and logs actual duration and attendance."
        },
        {
          "step": "7",
          "action": "The session ends; both parties confirm completion; the Provider uploads summary/homework/materials."
        },
        {
          "step": "8",
          "action": "Escrow releases per the archetype rules and the review prompt is issued."
        }
      ],
      "altFlows": [
        {
          "label": "A: Participant Cannot Join (power cut, data exhausted)",
          "detail": "Auto-reminder, voice call bridge, and a free 10-minute grace window; after that, a reschedule without penalty if the cause is verified or the Seeker's first lapse."
        },
        {
          "label": "B: Provider Connection Fails",
          "detail": "The Provider has 5 minutes to recover; otherwise the session is rescheduled or refunded without penalty to the Seeker and the lapse recorded."
        },
        {
          "label": "C: Misconduct During a Session (inappropriate comment, content or behaviour)",
          "detail": "A \"Report & Leave\" button ends the session, preserves metadata and any consented recording, and escalates to the Safety Desk (UC-015)."
        },
        {
          "label": "D: Third Person Appears (e.g., friend of the Seeker)",
          "detail": "Allowed if the Seeker discloses; in counselling or medical sessions, unexpected third parties pause the session until consent is clarified."
        },
        {
          "label": "E: Cross-Border Sessions",
          "detail": "Time zones, VAT/tax rules and data-transfer notices are applied as configured. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "A friendly virtual waiting room with a short warm-up activity for children.",
        "Auto-generated session notes (for education only, with consent) that the Provider can edit and share.",
        "A \"low data\" badge to reassure families on prepaid data bundles."
      ],
      "postConditions": [
        "A session record (duration, attendance, notes, optional consented recording) exists.",
        "Escrow release or credit/make-up is initiated."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-011",
        "UC-015",
        "UC-022",
        "UC-023",
        "UC-024",
        "UC-025",
        "UC-026",
        "UC-027",
        "UC-034"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE"
      ],
      "coreRules": [
        "R-06",
        "R-07",
        "R-10",
        "R-11",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-015",
      "title": "Safety, SOS & Safeguarding (Minors, Vulnerable Adults & Lone Workers)",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "safety-service",
      "primaryActor": "Any Dextro user in need",
      "stakeholders": "Seeker; Provider; Rider; Dependant; Safety Desk; Safeguarding Lead; Emergency Services; Law Enforcement; Guarantor",
      "appliesTo": "All categories",
      "purpose": "Dextro puts people into private spaces and sometimes alone with children, so safety is not a feature; it is the foundation. This use case consolidates the safety net: an SOS button for every party, share-my-trip, silent alarms, a staffed Safety Desk, a safeguarding protocol for children and vulnerable adults, and the lone-worker protections that Providers (especially women, evening visits and remote sites) deserve just as much as Seekers.",
      "preconditions": [
        "A user is signed in or is a contact on a shared safety link.",
        "The Safety Desk is staffed during service hours and escalates to on-call after hours."
      ],
      "successGuarantees": [
        "An always-visible SOS control during engagements triggers an immediate alert with location, booking details and a voice-call connection to the Safety Desk.",
        "A silent SOS (e.g., press power button five times or a decoy \"pause\" screen) is available.",
        "Contacts nominated by the user receive a share-my-trip link during in-person engagements.",
        "Safeguarding reports about a child, vulnerable adult or Dextro staff are accepted by any channel (app, call, SMS, WhatsApp) and are triaged within 15 minutes for urgent matters.",
        "The Safety Desk can call the user, dispatch a verified Rider/security partner, notify emergency services (e.g., 112 and relevant services), and contact the Guarantor where a Provider or Rider is implicated.",
        "The Safeguarding Lead can suspend a Provider instantly pending investigation without prejudice, and preserve evidence.",
        "Providers have a Lone Worker mode with scheduled check-ins and auto-alert if they fail to check in."
      ],
      "minimalGuarantees": [
        "An SOS is never ignored or rate-limited; false alarms are handled kindly, never punished unless malicious and repeated.",
        "Child safeguarding concerns are escalated to the relevant statutory authorities as required by law; Dextro never investigates alone nor discourages reporting.",
        "Both Seekers and Providers can leave an unsafe engagement immediately without financial penalty; investigation determines fault later.",
        "Safeguarding records are confidential and accessible only on a need-to-know basis."
      ],
      "trigger": "A user taps SOS or Report, the Safety Desk receives an automatic anomaly alert, or a Provider misses a loneworker check-in.",
      "actors": [
        {
          "actor": "User in need",
          "role": "Triggers SOS or files a report."
        },
        {
          "actor": "Safety Desk",
          "role": "Triages alerts, contacts users, dispatches help."
        },
        {
          "actor": "Safeguarding Lead",
          "role": "Handles child and vulnerable-adult concerns and suspensions."
        },
        {
          "actor": "Emergency Services / Law Enforcement",
          "role": "Respond to incidents."
        },
        {
          "actor": "Guarantor",
          "role": "Is contacted where a Provider or Rider is implicated."
        },
        {
          "actor": "Seeker / Guardian",
          "role": "Receives updates appropriate to the case."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "A user triggers SOS (or the system detects a missed lone-worker check-in or crash/fall signal)."
        },
        {
          "step": "2",
          "action": "The system sends location, engagement details and identities to the Safety Desk and opens a call to the user."
        },
        {
          "step": "3",
          "action": "The Safety Desk agent confirms the situation and urgency and, if serious, contacts emergency services and any emergency contacts."
        },
        {
          "step": "4",
          "action": "The agent informs the other party if appropriate and instructs on safe withdrawal."
        },
        {
          "step": "5",
          "action": "The engagement is flagged and escrow is frozen pending review."
        },
        {
          "step": "6",
          "action": "A case is opened; evidence (GPS trail, messages, call logs, photos) is preserved."
        },
        {
          "step": "7",
          "action": "The Safeguarding Lead decides on suspension, support to affected parties, and mandatory external reporting."
        },
        {
          "step": "8",
          "action": "Outcome is communicated to the affected party and, where appropriate, to the Provider; follow-up support is offered (counselling referral, legal aid information)."
        },
        {
          "step": "9",
          "action": "Lessons learned are fed into training and risk models."
        }
      ],
      "altFlows": [
        {
          "label": "A: Child Disclosure or Suspected Abuse",
          "detail": "The Safeguarding Lead is paged immediately; the app shows the reporter a calm confirmation; the guardian is informed unless informing them would increase risk; statutory reporting follows law."
        },
        {
          "label": "B: Provider Is the Alleged Victim (harassment by a Seeker)",
          "detail": "The Seeker is blocked and reviewed; the Provider receives support; no penalty to the Provider's ranking for cancelled bookings."
        },
        {
          "label": "C: Allegation Is Unfounded or Malicious",
          "detail": "Outcome recorded; a Provider cleared of wrongdoing is reinstated with an apology and ranking restored."
        },
        {
          "label": "D: Alert From Area With No Network",
          "detail": "The app caches and sends on reconnection; Safety Desk attempts voice/SMS to the contact numbers."
        },
        {
          "label": "E: Emergency Is Medical",
          "detail": "The Safety Desk directs the user to emergency medical care and follows up; Dextro never delays emergency response for administrative steps."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider claims they felt unsafe but offers no detail",
          "response": "The engagement ends without penalty; a welfare check is made; further detail is optional and never required to be paid."
        },
        {
          "condition": "Seeker refuses entry to a Provider because the identity does not match",
          "response": "Praised as correct; the Provider is investigated."
        },
        {
          "condition": "Provider and Seeker know each other (family, neighbours)",
          "response": "Conflicts-of-interest flags and an optional \"know them\" declaration."
        },
        {
          "condition": "Repeated false SOS from one account",
          "response": "Support outreach first; escalating response only for deliberate abuse."
        },
        {
          "condition": "Hostile or intoxicated Seeker",
          "response": "Providers may leave immediately; the Seeker is flagged and may be banned."
        },
        {
          "condition": "Allegation involves a Rider handling a device with sensitive photos",
          "response": "Evidence handling follows privacy protocols and law enforcement referral; the Guarantor is engaged (UC-019)."
        }
      ],
      "enhancers": [
        "Friendly safety onboarding with a short video and a practice SOS drill.",
        "A \"Verified Dextro vest/badge\" that Seekers can recognise.",
        "A visible \"we have your back\" safety summary at the top of each booking."
      ],
      "postConditions": [
        "An incident record exists with evidence and outcome.",
        "Affected Providers/Seekers are supported and any enforcement is logged."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-003",
        "UC-013",
        "UC-014",
        "UC-017",
        "UC-019",
        "UC-027",
        "UC-034",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE"
      ],
      "coreRules": [
        "R-06",
        "R-07"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-016",
      "title": "Courier Dispatch, Distance-Based Rider Fee & Leg-Based Payout",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "dispatch-service",
      "primaryActor": "Rider",
      "stakeholders": "Rider; Seeker; Provider; Dispatch Service; Escrow Service; Order Service",
      "appliesTo": "Custody Orders: laundry, garments, device repairs, beauty products, and other pickupand-return work",
      "purpose": "Dextro retains Laundex's leg-based Rider model and extends it: a pickup leg takes an item from the Seeker to the Provider, a return leg brings it back, and each leg is paid when its own handoff is verified, independent of what the Seeker later decides about quality. For devices and high-value items, tamper-evident bags, photo and serial capture, and a signed handoff protect Riders and Seekers alike.",
      "preconditions": [
        "A funded Custody Order exists with Provider acceptance (UC-009).",
        "At least one verified Rider is available within range."
      ],
      "successGuarantees": [
        "Leg fee = platform-computed road distance × Rider's per-kilometre rate within the GHS 10–30/km band (initial value; configurable), with a minimum fee and waiting-time rules disclosed.",
        "A pickup Rider is assigned within a target time; Seekers and Providers see the Rider's verified profile and live location during the leg.",
        "Pickup handoff requires item count/photo, tamper-seal code for devices, serial number or IMEI capture for devices, and Seeker confirmation by code.",
        "The pickup Rider is paid on the Provider's confirmed intake tally; the return Rider is paid on confirmed delivery to the Seeker (code and signature/photo).",
        "The return leg is booked by the Seeker only when the Provider marks the order ready; the Seeker may choose Rider, time window and delivery address.",
        "Both legs are tracked on the same timeline; each leg's Rider fee and 15% commission are computed at release time."
      ],
      "minimalGuarantees": [
        "A Rider is never paid for a leg without a verified handoff; a Seeker's item is never handed over without the matching code.",
        "Rider fee for a leg is not delayed by a later quality dispute about the Provider's work.",
        "Devices are never opened, powered on or tested by Riders; they are handled strictly sealed.",
        "A Rider cannot alter their rate after a leg is funded."
      ],
      "trigger": "A Provider accepts a Custody Order that requires pickup, or a Seeker books a return delivery.",
      "actors": [
        {
          "actor": "Rider",
          "role": "Collects and delivers items, records proofs."
        },
        {
          "actor": "Dispatch Service",
          "role": "Matches Riders, computes distance and fees, tracks legs."
        },
        {
          "actor": "Seeker",
          "role": "Hands over and receives items with codes."
        },
        {
          "actor": "Provider",
          "role": "Confirms intake and marks ready."
        },
        {
          "actor": "Escrow Service",
          "role": "Releases leg payments on verification."
        },
        {
          "actor": "Order Service",
          "role": "Updates the status timeline."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Dispatch matches the nearest eligible Rider using distance, rating, vehicle suitability and item class (e.g., laptop-safe)."
        },
        {
          "step": "2",
          "action": "The Rider accepts the leg within the response window; the pickup fee is finalised from the Rider's published rate."
        },
        {
          "step": "3",
          "action": "The Rider travels, with live tracking visible to the Seeker."
        },
        {
          "step": "4",
          "action": "At pickup, the Rider photographs the item(s), captures tamper-seal and serial/IMEI for devices, and the Seeker confirms with the code."
        },
        {
          "step": "5",
          "action": "The Rider delivers to the Provider; the Provider counts and inspects and confirms the intake tally (UC-030, UC-035) in the app."
        },
        {
          "step": "6",
          "action": "The pickup Rider's fee is released on the intake confirmation, net of the 15% commission."
        },
        {
          "step": "7",
          "action": "When the work is done, the Provider marks Ready; the Seeker books the return leg, selecting delivery time and address."
        },
        {
          "step": "8",
          "action": "The return Rider collects from the Provider with a handoff check, delivers to the Seeker, who confirms by code; the return fee is released net of commission."
        }
      ],
      "altFlows": [
        {
          "label": "A: No Rider Available",
          "detail": "The system widens search, offers later windows, allows Seeker self-drop-off/pickup at the Provider, or auto-cancels with refund."
        },
        {
          "label": "B: Rider Cancels En Route",
          "detail": "A replacement is dispatched immediately; any distance already covered is compensated; repeated cancellations affect ranking."
        },
        {
          "label": "C: Seeker Not Present at Pickup or Delivery",
          "detail": "Call attempts, wait time, rebooking; fees follow the no-show rule (UC-012); items are returned to the Provider's safe storage if undeliverable."
        },
        {
          "label": "D: Provider Disputes the Intake Count or Condition",
          "detail": "Evidence photos and sealed-bag codes decide; mismatches go to UC-017 and UC-019 for unresolved loss."
        },
        {
          "label": "E: Item Class Not Allowed (e.g., hazardous, prohibited)",
          "detail": "The Rider declines and the case is logged; the Seeker is informed of what is not carried. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "Live map tracking with friendly status (\"Ama is 8 minutes away with your laundry\").",
        "Rider streak bonuses and clear earnings dashboards.",
        "Seeker one-tap \"same Rider again\" if they liked the service."
      ],
      "postConditions": [
        "Leg records with proofs, distances, fees and payouts exist.",
        "The Custody Order's timeline updates and the next stage proceeds."
      ],
      "relatedUcs": [
        "UC-002",
        "UC-009",
        "UC-012",
        "UC-017",
        "UC-018",
        "UC-019",
        "UC-030",
        "UC-035"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY",
        "COMP-ROAD"
      ],
      "coreRules": [
        "R-03",
        "R-04",
        "R-08",
        "R-09",
        "R-11"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-017",
      "title": "Dispute Resolution, Refunds & Ombudsman Review",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "dispute-service",
      "primaryActor": "Seeker or Provider",
      "stakeholders": "Seeker; Provider; Rider; Dispute Service; Ombudsman Team; Escrow Service; Domain Reviewer (educator, clinician, trade expert)",
      "appliesTo": "All categories",
      "purpose": "Disagreement is inevitable in a platform with many different services. Dextro's promise is a fast, fair, evidence-based resolution that does not leave either party out of pocket for being honest. Disputes cover quality, completeness, no-show, conduct, wrongly charged variations, workmanship defects and warranty claims. Domain reviewers (for example, a senior educator, a master electrician, a licensed clinician) assess technical merits.",
      "preconditions": [
        "A disputable engagement exists and the dispute window is open.",
        "Escrow components relevant to the dispute are still held or a warranty claim is within the warranty period."
      ],
      "successGuarantees": [
        "Either party can open a dispute with a reason, evidence and a desired outcome; the system collects automatic evidence (check-ins, photos, messages, timers, logs).",
        "The other party has 48 hours (24 for urgent) to respond.",
        "Disputed components are frozen; undisputed components release normally.",
        "Resolution targets: simple disputes within 3 working days; complex within 10; safety or conduct matters are prioritised.",
        "Outcomes include full refund, partial refund, redo/repair at Provider cost, replacement Provider at Dextro cost (goodwill), release to Provider, or split.",
        "An Ombudsman Team reviews appeals; decisions are explained in writing and tied to evidence.",
        "Dispute outcomes feed Trust Scores fairly and are retained permanently."
      ],
      "minimalGuarantees": [
        "No Provider is paid for unverified work in a disputed component; no Seeker is refunded without evidence review.",
        "Counselling and medical disputes are handled by clinicians and restricted staff; clinical content is not exposed to general reviewers.",
        "Retaliation against a party for opening a dispute is prohibited and enforced.",
        "Domain reviewers are independent of the parties and disclose conflicts."
      ],
      "trigger": "A party taps \"Report a problem\" or \"Dispute\", or the system detects a failed milestone or auto-flag.",
      "actors": [
        {
          "actor": "Claimant",
          "role": "Opens the dispute and supplies evidence."
        },
        {
          "actor": "Respondent",
          "role": "Responds and supplies evidence."
        },
        {
          "actor": "Dispute Service",
          "role": "Assembles evidence and tracks deadlines."
        },
        {
          "actor": "Domain Reviewer",
          "role": "Provides technical assessment."
        },
        {
          "actor": "Ombudsman Team",
          "role": "Final review and appeals."
        },
        {
          "actor": "Escrow Service",
          "role": "Executes the outcome."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Claimant selects the engagement and problem type (quality, completeness, no-show, conduct, safety, price, other)."
        },
        {
          "step": "2",
          "action": "The system pre-fills automatic evidence and guides the claimant to add photos, video and a short description."
        },
        {
          "step": "3",
          "action": "The Dispute Service notifies the respondent and asks for their account within the response window."
        },
        {
          "step": "4",
          "action": "Early resolution is offered: the system suggests fair remedies (redo, partial refund) that both can accept with one tap."
        },
        {
          "step": "5",
          "action": "If unresolved, a reviewer examines the evidence, optionally consults a domain reviewer, and may request an inspection."
        },
        {
          "step": "6",
          "action": "The reviewer issues a decision with reasons and remedies."
        },
        {
          "step": "7",
          "action": "The Escrow Service executes the outcome and notifies all parties."
        },
        {
          "step": "8",
          "action": "Either party may appeal once to the Ombudsman Team within 7 days with new evidence."
        },
        {
          "step": "9",
          "action": "The final outcome is recorded; the review state (UC-008) updates accordingly."
        }
      ],
      "altFlows": [
        {
          "label": "A: Respondent Does Not Reply",
          "detail": "The decision proceeds on the available evidence with a clear notice and a reopening path if good cause is shown."
        },
        {
          "label": "B: Safety or Criminal Conduct Alleged",
          "detail": "The case is moved to UC-015 and law enforcement referral where necessary; the dispute is paused for that part."
        },
        {
          "label": "C: Quality Dispute Between a Child's Progress and a Tutor",
          "detail": "A domain reviewer examines lesson notes, assessments and attendance; outcomes may be a free trial lesson with another tutor, partial refund, or no change if evidence shows delivery."
        },
        {
          "label": "D: Workmanship Defect After Completion",
          "detail": "Warranty claim: the Provider must repair at their cost within a stated period; if they fail, a replacement trade is dispatched and the cost is recovered from the retention or the Provider's future earnings."
        },
        {
          "label": "E: Both Sides Make Plausible Claims With Little Evidence",
          "detail": "A split outcome or goodwill resolution within the platform's policy and a note for future evidence requirements."
        }
      ],
      "edgeCases": [
        {
          "condition": "Dispute opened long after the window",
          "response": "Refused for ordinary disputes; allowed for safety, fraud or warranty items within warranty."
        },
        {
          "condition": "Seeker threatens a negative review to force a refund",
          "response": "Logged; a review hold applies until the outcome."
        },
        {
          "condition": "Provider alleges a Seeker's false claim",
          "response": "Evidence checks may result in warnings or restrictions for abusers."
        },
        {
          "condition": "Evidence is edited or fabricated",
          "response": "Metadata checks; confirmed fabrication leads to enforcement (UC-038)."
        },
        {
          "condition": "Currency or payment method prevents refund to the original source",
          "response": "Refund to the wallet or an alternative method with the Seeker's consent."
        },
        {
          "condition": "Insurance-type loss emerges (lost item)",
          "response": "Redirects to UC-019 so the Seeker is refunded first and fault is resolved separately."
        }
      ],
      "enhancers": [
        "Plain-language progress tracker (\"We've received your evidence; the Provider has until Friday to respond\").",
        "Quick-fix suggestions before escalation to save time on both sides.",
        "A follow-up check-in after resolution to ensure the Seeker feels heard."
      ],
      "postConditions": [
        "A dispute case with evidence, decision and executed financial outcome exists.",
        "Related reviews and trust data are updated."
      ],
      "relatedUcs": [
        "UC-008",
        "UC-010",
        "UC-012",
        "UC-013",
        "UC-015",
        "UC-018",
        "UC-019",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-PAY"
      ],
      "coreRules": [
        "R-03",
        "R-08",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-018",
      "title": "Provider & Rider Payout Management (Leg- and MilestoneBased, Net of Commission)",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "payment-service",
      "primaryActor": "Provider or Rider",
      "stakeholders": "Provider; Rider; Payment Service; Escrow Service; Payment Gateway; Compliance Team; Tax Authority (reporting)",
      "appliesTo": "All categories",
      "purpose": "Providers and Riders are paid fast, accurately and transparently. Payouts are triggered by verified events: session completed, appointment completed, intake confirmed, delivery confirmed, milestone certified, programme period completed. Dextro deducts its 15% commission (initial rate, configurable per category) from the earnings of the Provider or Rider, never from the Seeker's price, and never on pass-through materials. Payout destinations are mobile money or bank, protected by re-verification and cooling-off.",
      "preconditions": [
        "A release trigger has occurred for an escrow component.",
        "The earner has a verified payout destination."
      ],
      "successGuarantees": [
        "Each payout shows gross, commission, adjustments (tips, bonuses, penalties), taxes if applicable and net, with a clear reference to the engagement.",
        "Payouts to mobile money are credited within minutes of release (target under 15 minutes); to banks within the next business day.",
        "Earners can choose instant payout (with a disclosed small fee) or free standard payout.",
        "Commission is calculated at release time, so changes to the rate never apply retroactively to funded engagements.",
        "Tips go 100% to the earner.",
        "Statements, monthly summaries and tax-ready exports are available."
      ],
      "minimalGuarantees": [
        "Payout destinations cannot be changed silently; changes require re-verification and a 24-hour coolingoff for large amounts.",
        "Funds under dispute are held; undisputed components pay normally.",
        "Payouts never exceed the verified release amount; reversals are new ledger entries, never edits.",
        "An earner with an unresolved fraud flag may have payouts held pending review with notice."
      ],
      "trigger": "An escrow release trigger fires, or the earner requests payout of an available balance.",
      "actors": [
        {
          "actor": "Provider / Rider",
          "role": "Receives payouts and manages destinations."
        },
        {
          "actor": "Payment Service",
          "role": "Computes net and instructs payout."
        },
        {
          "actor": "Escrow Service",
          "role": "Releases funds on triggers."
        },
        {
          "actor": "Payment Gateway",
          "role": "Executes the transfer."
        },
        {
          "actor": "Compliance Team",
          "role": "Reviews holds and suspicious patterns."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "A release trigger occurs and the Escrow Service marks the component Released."
        },
        {
          "step": "2",
          "action": "The Payment Service computes commission, adjustments and net payout."
        },
        {
          "step": "3",
          "action": "The earner's wallet balance is credited and a notification with an itemised breakdown is sent."
        },
        {
          "step": "4",
          "action": "The earner chooses instant or standard payout to a verified destination, or leaves the balance for later."
        },
        {
          "step": "5",
          "action": "The Payment Gateway executes the transfer and returns confirmation."
        },
        {
          "step": "6",
          "action": "The ledger records the payout with an idempotency key; the statement updates."
        },
        {
          "step": "7",
          "action": "Failed transfers retry automatically and then alert the earner to fix the destination."
        },
        {
          "step": "8",
          "action": "Monthly statements and tax reports are generated."
        }
      ],
      "altFlows": [
        {
          "label": "A: Payout Destination Fails",
          "detail": "The funds remain safe in the wallet; the earner is prompted to update the destination; retries do not duplicate transfers."
        },
        {
          "label": "B: Chargeback or Reversal After Payout",
          "detail": "Dextro recovers from future payouts per disclosed terms, or covers via the reserve if the Provider is not at fault."
        },
        {
          "label": "C: Earner Wants Daily Payout",
          "detail": "Allowed for verified earners; subject to fraud-risk thresholds."
        },
        {
          "label": "D: Commission Waiver for Promotions",
          "detail": "Applied at release time and shown on the statement."
        }
      ],
      "edgeCases": [
        {
          "condition": "SIM swap suspected on payout number",
          "response": "Payout number changes freeze for review and require stronger verification."
        },
        {
          "condition": "Earner is under investigation",
          "response": "Payouts for implicated engagements are held; unrelated payouts proceed unless law requires otherwise."
        },
        {
          "condition": "Exchange-rate differences for international card payments",
          "response": "The Seeker pays the converted amount; earnings are in GHS at the disclosed rate."
        },
        {
          "condition": "Provider disputes the commission amount",
          "response": "Statement transparency and a one-tap query; Finance responds within 2 working days."
        },
        {
          "condition": "Provider earns across multiple categories",
          "response": "A unified wallet with per-category statement lines."
        },
        {
          "condition": "Government tax rules change",
          "response": "Configuration updated; changes apply only to future payouts."
        }
      ],
      "enhancers": [
        "Instant \"you've been paid\" notification with a celebratory micro-animation.",
        "Earnings insights (\"You earned 18% more this week; your best day was Saturday\").",
        "Savings goals and optional micro-savings features through partners."
      ],
      "postConditions": [
        "A net payout and statement line exist per release.",
        "Ledger balances reconcile with escrow and gateway records."
      ],
      "relatedUcs": [
        "UC-002",
        "UC-009",
        "UC-010",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-PAY"
      ],
      "coreRules": [
        "R-03",
        "R-04",
        "R-09"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-019",
      "title": "Item, Property & Workmanship Protection (Dextro Assurance)",
      "part": "Part IV",
      "partTitle": "Delivery, Safety, Dispatch & Money",
      "module": "insurance-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Provider; Rider; Insurance Service; Compliance Team; Guarantor; Law Enforcement; Insurance Partner (optional)",
      "appliesTo": "All categories",
      "purpose": "Dextro Assurance is a platform-funded protection for what goes wrong in transit or on site: lost, stolen or damaged items entrusted to Providers and Riders (clothes, garments, phones, laptops), accidental damage to a Seeker's property during an in-home service, and workmanship defects. The Seeker is refunded first, quickly, without having to investigate who is at fault; fault is determined afterwards, and the Guarantor record is used where a crime is confirmed. Dextro Assurance does not cover clinical outcomes, which remain the responsibility of the licensed Provider's professional indemnity.",
      "preconditions": [
        "A funded or completed engagement exists in the claim window.",
        "The Seeker (or guardian) reports the loss/damage with evidence."
      ],
      "successGuarantees": [
        "Standard coverage caps are disclosed by item class; the Seeker may declare item value at booking (UC009) for higher caps, with a plausibility check.",
        "The claim is acknowledged in minutes and a decision is made within 3 working days for standard claims.",
        "Approved claims are refunded in full up to the cap: the escrow fee and the item's verified value, funded from the Dextro insurance reserve, regardless of which party caused it.",
        "Property damage during in-home service is covered up to a disclosed cap, with photos, a Provider statement and an assessor if needed.",
        "Fault investigation is separate and may result in recovery from the Provider, enforcement, and criminal referral where warranted.",
        "The chain-of-custody log, photos, serial/IMEI records, GPS trails and codes form the standard evidence set."
      ],
      "minimalGuarantees": [
        "The Seeker is never asked to pursue the Provider or Rider themselves to be made whole.",
        "Providers and Riders are not charged for a loss without a fair process and evidence of fault or negligence.",
        "The Guarantor record is shared with law enforcement only for a confirmed offence and via formal requests.",
        "Fraudulent claims are detected and acted on without penalising honest Seekers."
      ],
      "trigger": "A Seeker reports a missing, stolen or damaged item or property, or a Provider/Rider reports a loss in their custody.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Reports and evidences the loss."
        },
        {
          "actor": "Provider / Rider",
          "role": "Respond with their evidence and custody log."
        },
        {
          "actor": "Insurance Service",
          "role": "Assesses, decides, pays."
        },
        {
          "actor": "Compliance Team",
          "role": "Investigates suspected fraud/crime."
        },
        {
          "actor": "Guarantor",
          "role": "Contacted if a Provider or Rider is implicated in an offence."
        },
        {
          "actor": "Law Enforcement",
          "role": "Handles criminal complaints."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker opens Assurance claim from the engagement, selects item/property and describes the loss."
        },
        {
          "step": "2",
          "action": "Seeker uploads evidence (photos, purchase proof, declared value record, serial numbers)."
        },
        {
          "step": "3",
          "action": "The Insurance Service gathers custody logs and notifies Provider/Rider to respond within 24 hours."
        },
        {
          "step": "4",
          "action": "An assessor reviews the evidence; for high-value items, a second review applies."
        },
        {
          "step": "5",
          "action": "A decision is made: approve full, approve partial with explanation, or request more evidence."
        },
        {
          "step": "6",
          "action": "On approval, the Seeker is refunded from the reserve."
        },
        {
          "step": "7",
          "action": "A fault investigation starts in parallel: negligence, accident or crime."
        },
        {
          "step": "8",
          "action": "Recovery or enforcement actions are applied to implicated parties per findings."
        }
      ],
      "altFlows": [
        {
          "label": "A: Value Disputed (new vs used, undeclared valuables)",
          "detail": "The assessor uses depreciation guidelines and receipts; undeclared high-value items are capped at the standard cap."
        },
        {
          "label": "B: Accident Without Fault",
          "detail": "Covered by the reserve; no penalty applied to the Provider or Rider."
        },
        {
          "label": "C: Crime Suspected",
          "detail": "The Compliance Team assists the Seeker to file a police report; the Guarantor record is used per law."
        },
        {
          "label": "D: Property Damage From a Trade Job",
          "detail": "Assessor may require a repair quote; payment goes to the Seeker or to an approved repairer."
        },
        {
          "label": "E: Claim Related to Device Data Loss",
          "detail": "Data loss is not covered unless due to Provider negligence proven; the Seeker is advised on backups; a warranty remedy may apply."
        }
      ],
      "edgeCases": [
        {
          "condition": "Inflated or repeated claims",
          "response": "Pattern detection triggers review; honest first-time claimants receive the benefit of the doubt."
        },
        {
          "condition": "Item is later found",
          "response": "Claim reversed or adjusted; the Seeker keeps goodwill if already refunded and the item is recovered by the Seeker."
        },
        {
          "condition": "Claim is on a minor's item",
          "response": "Guardian submits; Safeguarding is considered if conduct is implicated."
        },
        {
          "condition": "Provider disappears with items",
          "response": "Guarantor contact, police referral, immediate refund to the Seeker, and ban."
        },
        {
          "condition": "Item value exceeds the cap significantly",
          "response": "Seeker is told the cap and offered optional extra cover at the next booking."
        },
        {
          "condition": "Vehicle damage during an auto repair or tow",
          "response": "Garage liability and Dextro cap coordination; the Seeker is refunded the covered part first."
        }
      ],
      "enhancers": [
        "A calm, empathetic claims experience with a named handler.",
        "A \"We've got you\" summary on every booking explaining cover in one line.",
        "Optional upgraded cover that Seekers can add for valuable items."
      ],
      "postConditions": [
        "A claim record with decision, payout and fault finding exists.",
        "Reserve and enforcement ledgers update."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-002",
        "UC-009",
        "UC-010",
        "UC-016",
        "UC-017",
        "UC-035",
        "UC-036",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY",
        "COMP-ROAD"
      ],
      "coreRules": [
        "R-01",
        "R-08"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-020",
      "title": "Referral, Share Links & Community Growth Engine",
      "part": "Part V",
      "partTitle": "Growth, Experience & Access",
      "module": "growth-service",
      "primaryActor": "Seeker or Provider",
      "stakeholders": "Seeker; Provider; Referred Person; Growth Service; Payment Service; Fraud Team",
      "appliesTo": "All categories",
      "purpose": "People trust people. Seekers earn rewards when friends join and complete a booking; Providers get a public profile link and QR code to grow their own client base; communities (schools, churches, offices, estates) can be onboarded as groups. Attribution is tracked fairly and rewards are paid only after genuine completed engagements.",
      "preconditions": [
        "The referrer has a verified account.",
        "Referral reward rules are configured."
      ],
      "successGuarantees": [
        "Each user has a personal referral link and code; each Provider also has a public profile link and QR code.",
        "Referral rewards are issued after the referred person completes their first paid engagement; both sides benefit (credit for both).",
        "A group referral mode lets a school, church, estate or workplace offer a shared code with a group benefit.",
        "Providers' own clients who book via their QR link are labelled \"Provider's client\" and the Provider keeps the relationship while the platform provides protection.",
        "Rewards, attribution and balances are visible in a dashboard."
      ],
      "minimalGuarantees": [
        "Rewards are paid only for genuine, distinct users; self-referral and fake accounts are detected and blocked.",
        "Referral never exposes the referred person's private data to the referrer.",
        "Provider referral does not allow Providers to move their clients off-platform; the bonuses are tied to on-platform bookings."
      ],
      "trigger": "A user shares a link/code or a new user signs up using one.",
      "actors": [
        {
          "actor": "Referrer",
          "role": "Shares link/code."
        },
        {
          "actor": "Referred Person",
          "role": "Registers and completes a first booking."
        },
        {
          "actor": "Growth Service",
          "role": "Tracks attribution and issues rewards."
        },
        {
          "actor": "Fraud Team",
          "role": "Reviews anomalies."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "The referrer taps Share and selects WhatsApp, SMS, social or QR."
        },
        {
          "step": "2",
          "action": "The referred person opens the link and registers (UC-003)."
        },
        {
          "step": "3",
          "action": "The Growth Service records attribution."
        },
        {
          "step": "4",
          "action": "The referred person completes a first paid engagement."
        },
        {
          "step": "5",
          "action": "The reward is granted to both parties as credit, and the referrer is notified."
        },
        {
          "step": "6",
          "action": "The referrer sees progress toward milestone bonuses."
        }
      ],
      "altFlows": [
        {
          "label": "A: Referred Person Already Has an Account",
          "detail": "No reward; they are told politely, and may still be linked for community offers."
        },
        {
          "label": "B: Group Code Used by Many People",
          "detail": "Group rules and caps apply; organisers see aggregate stats only."
        },
        {
          "label": "C: Provider Bonus for Recruiting Providers",
          "detail": "The reward is paid after the recruit clears verification and completes probation (UC-039)."
        }
      ],
      "edgeCases": [
        {
          "condition": "Fake accounts or device farming",
          "response": "Device and payment fingerprints; clawback and bans."
        },
        {
          "condition": "Referral reward on a refunded booking",
          "response": "Reward reversed if the qualifying booking is refunded in full."
        },
        {
          "condition": "Referral across cities or countries",
          "response": "Rewards honoured per the referred person's market rules."
        },
        {
          "condition": "Minor shares a code",
          "response": "Rewards require an adult account; minors cannot be rewarded directly."
        }
      ],
      "enhancers": [
        "Share cards with a friendly message and the Provider's photo.",
        "Community leaderboards for schools and estates (opt-in) with charitable giving options.",
        "Seasonal referral drives with surprise bonuses."
      ],
      "postConditions": [
        "Referral and attribution records exist; rewards granted or reversed."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-006",
        "UC-021",
        "UC-038",
        "UC-039"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-021",
      "title": "Loyalty Rewards, Subscriptions, Packages & Gift Credits",
      "part": "Part V",
      "partTitle": "Growth, Experience & Access",
      "module": "growth-service",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Growth Service; Payment Service; Provider; Sponsor",
      "appliesTo": "All categories",
      "purpose": "Dextro should be a pleasure to come back to. Loyalty points reward every completed engagement; packages and subscriptions make recurring needs (weekly tuition, monthly lawn care, fortnightly cleaning, regular salon visits) cheaper and effortless; gift credits let people give Dextro services to loved ones. Rewards are always clear, never expire without notice, and never reduce a Provider's earnings: promotions are funded by Dextro or by Providers who opt in.",
      "preconditions": [
        "• The Seeker has at least one completed engagement or is purchasing a package or subscription."
      ],
      "successGuarantees": [
        "Points are earned on every completed paid engagement and for thoughtful reviews, referrals and milestones; redeemable toward future discounts.",
        "Tiered status (Bronze, Silver, Gold) provides disclosed perks such as priority support, free reschedules, and early access.",
        "Packages (e.g., 10 lessons, 5 cleaning visits) are bought once, escrowed for the package, and released per completed session.",
        "Subscriptions auto-renew with clear reminders and a one-tap pause or cancel.",
        "Gift credits can be bought and sent via WhatsApp/SMS with a personal message.",
        "Provider-funded promotions (e.g., \"first lesson half price\") are opt-in and clearly labelled."
      ],
      "minimalGuarantees": [
        "Provider earnings are not reduced by Dextro-funded rewards; Provider-funded promotions are fully opt-in.",
        "Subscriptions never renew silently; every renewal is preceded by a reminder and is cancellable.",
        "Points never vanish without notice; account closure forfeits unredeemed points per disclosed terms.",
        "Gift credits are refundable to the buyer if unclaimed after a stated period."
      ],
      "trigger": "A Seeker completes an engagement, buys a package/subscription/gift, or opens the Rewards page.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Earns and redeems rewards; buys packages."
        },
        {
          "actor": "Growth Service",
          "role": "Calculates points and tiers."
        },
        {
          "actor": "Payment Service",
          "role": "Handles renewals and refunds."
        },
        {
          "actor": "Provider",
          "role": "Opts into promotions and delivers package sessions."
        },
        {
          "actor": "Sponsor / Gift Giver",
          "role": "Buys gift credits."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "On completion of an engagement, the Growth Service credits points and updates the tier progress."
        },
        {
          "step": "2",
          "action": "The Seeker sees points, perks and next-tier progress in the Rewards page."
        },
        {
          "step": "3",
          "action": "The Seeker redeems points at checkout (UC-009) as a discount."
        },
        {
          "step": "4",
          "action": "When the Seeker buys a package, the system escrows funds and creates the session schedule."
        },
        {
          "step": "5",
          "action": "Subscription renewals send a reminder and, on confirmation or no objection per the rules, charge and renew."
        },
        {
          "step": "6",
          "action": "A gift giver buys credits, selects a recipient, message and delivery time; the recipient redeems into their account."
        },
        {
          "step": "7",
          "action": "Milestone rewards (e.g., 10th booking) trigger surprise gifts."
        }
      ],
      "altFlows": [
        {
          "label": "A: Package Is Partly Used and Provider Becomes Unavailable",
          "detail": "Unused sessions are reassigned to an equivalent Provider or refunded pro rata."
        },
        {
          "label": "B: Subscription Payment Fails",
          "detail": "A grace period and retry; sessions pause but loyalty status stays."
        },
        {
          "label": "C: Gift Not Redeemed",
          "detail": "After the stated period, the credit is returned to the buyer."
        }
      ],
      "edgeCases": [
        {
          "condition": "Points abuse via repeated tiny bookings",
          "response": "Minimum spend and fraud rules for earning."
        },
        {
          "condition": "Package refund after partial use",
          "response": "Pro rata with disclosed discount recapture rules."
        },
        {
          "condition": "Seeker moves city",
          "response": "Packages are portable where Providers exist; otherwise refunded pro rata."
        },
        {
          "condition": "Tier downgrade",
          "response": "Gentle notice and a grace period to maintain status."
        }
      ],
      "enhancers": [
        "Seasonal surprises and personal milestones (\"You've completed 20 lessons with Ama!\").",
        "A beautiful, simple rewards screen with confetti and shareable achievements.",
        "Family accounts that pool points across household members."
      ],
      "postConditions": [
        "Point balances, packages, subscriptions and gift credits are recorded in an append-only ledger."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-009",
        "UC-018",
        "UC-020",
        "UC-039"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-03"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-022",
      "title": "Accessibility, Language, Low-Bandwidth & Feature-Phone Access",
      "part": "Part V",
      "partTitle": "Growth, Experience & Access",
      "module": "experience-service",
      "primaryActor": "Any user",
      "stakeholders": "Seeker; Provider; Rider; Support Team; Language/Localisation Team; Telecom Partners",
      "appliesTo": "All categories",
      "purpose": "A service people enjoy is one they can use: in their language, on their phone, on their data budget and with their abilities. Dextro supports English, major Ghanaian languages (initially Twi, Ga, Ewe, Hausa; extendable), voice-led flows, USSD/SMS booking for feature phones, a lightweight PWA, accessible design for visual, hearing, motor and cognitive needs, and low-bandwidth modes for virtual services.",
      "preconditions": [
        "• Localisation resources and the USSD/SMS gateway are configured."
      ],
      "successGuarantees": [
        "Core journeys (sign-up, search, book, pay, track, review) are available in all supported languages.",
        "A USSD/SMS flow lets feature-phone users search by category, book a service and pay by mobile money, receiving confirmations via SMS.",
        "The app meets WCAG 2.1 AA guidelines, supports screen readers, large text, high contrast, captioning and voice input.",
        "Low-data mode reduces images and video, caches key screens offline and queues actions for sync.",
        "Providers can serve Seekers with accessibility needs (e.g., sign-language tutors, home visits for those who cannot travel) and are discoverable for it.",
        "Support is available through voice call, WhatsApp, SMS and in-app chat."
      ],
      "minimalGuarantees": [
        "No essential function requires a high-end device or constant connectivity.",
        "Language and accessibility choices persist across devices and are never treated as sensitive profile data beyond their use.",
        "Machine translation, where used, is disclosed and never used for clinical or legal consent without human validation."
      ],
      "trigger": "A user selects a language/accessibility preference, dials the USSD code, or uses low-data mode.",
      "actors": [
        {
          "actor": "User",
          "role": "Chooses language, accessibility and channels."
        },
        {
          "actor": "Experience Service",
          "role": "Delivers localisation and accessibility settings."
        },
        {
          "actor": "USSD/SMS Gateway",
          "role": "Supports feature-phone flows."
        },
        {
          "actor": "Support Team",
          "role": "Assists via multiple channels."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "User selects a language at first launch or in settings."
        },
        {
          "step": "2",
          "action": "The UI and notifications render in that language; voice prompts are offered."
        },
        {
          "step": "3",
          "action": "A feature-phone user dials the Dextro USSD code and navigates menus to book a service and pay."
        },
        {
          "step": "4",
          "action": "The system confirms by SMS and provides a shareable booking code."
        },
        {
          "step": "5",
          "action": "A user with accessibility needs sets their requirements; Discovery adapts and Providers are informed with consent."
        },
        {
          "step": "6",
          "action": "In low connectivity, the app keeps core data cached and syncs when possible."
        }
      ],
      "altFlows": [
        {
          "label": "A: Unsupported Language",
          "detail": "The system falls back to English with simple wording and offers assisted booking via call."
        },
        {
          "label": "B: USSD Session Times Out",
          "detail": "The user can resume via SMS code; the booking state is retained."
        },
        {
          "label": "C: Provider Does Not Meet an Accessibility Request on Arrival",
          "detail": "The Seeker is not charged; the Provider is coached; the case is logged."
        }
      ],
      "edgeCases": [
        {
          "condition": "Multiple languages in one household",
          "response": "Per-user language preferences within a household account."
        },
        {
          "condition": "Illiterate users",
          "response": "Voice-first flows and pictorial icons."
        },
        {
          "condition": "Hearing-impaired user booking virtual sessions",
          "response": "Captioning and sign-language Provider filters."
        },
        {
          "condition": "Telecom outage",
          "response": "Cached data and queued actions; support contact numbers in the offline screen."
        }
      ],
      "enhancers": [
        "Friendly voice prompts in local languages.",
        "Data-saver rewards and \"works offline\" badge.",
        "A kid-friendly mode with simple visuals for learners."
      ],
      "postConditions": [
        "User preferences are stored; accessible channels operate; offline queues sync."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-007",
        "UC-014",
        "UC-023"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR"
      ],
      "coreRules": [],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-023",
      "title": "Smart Private Home Tuition (Virtual & Real)",
      "part": "Part VI",
      "partTitle": "Education & Counselling (Category A)",
      "module": "education-service",
      "primaryActor": "Seeker / Guardian (parent) or Adult Learner",
      "stakeholders": "Learner; Guardian; Tutor; Education Service; Matching Engine; Safeguarding Lead",
      "appliesTo": "Category A1 — Smart private home tuition: Virtual and Real (in-person)",
      "purpose": "A tutor should match a learner's level, curriculum, learning style, language and schedule, not just a subject. This use case covers needs assessment (diagnostic quiz or short interview), smart tutor match, a trial lesson, the lesson cycle (virtual or at the learner's home or tutor's venue), homework and progress tracking, and parent visibility. Virtual lessons use the Dextro virtual room (UC-014); real lessons follow UC-013 with child safeguarding rules. Tuition covers all subjects from primary to tertiary level and exam preparation.",
      "preconditions": [
        "The learner has a profile (UC-003) with class/level, school curriculum (GES/NaCCA, Cambridge, IB, etc.), goals and any learning needs.",
        "Verified tutors exist with relevant subject credentials (UC-001)."
      ],
      "successGuarantees": [
        "A diagnostic assessment (short quiz, adaptive questions, optional upload of last report card) places the learner and highlights gaps within 10 minutes.",
        "The matching engine proposes up to three tutors with reasons (subject mastery, level, language, teaching style, availability, results history) and shows verified credentials.",
        "A trial lesson (shorter, discounted or free per policy) lets the learner and guardian assess fit; if the fit is wrong, a free re-match is guaranteed.",
        "Lessons can be single, weekly recurring or packages; mode can mix virtual and real.",
        "After each lesson, the tutor records a summary, topics covered, homework and a next-step recommendation; guardians see it in their feed.",
        "Termly progress reports show attendance, topics, assessments and growth against the baseline.",
        "For minors, in-person lessons require guardian consent, a visible adult in the home, and a V3-cleared tutor; virtual lessons follow the observer/consent rules (UC-014)."
      ],
      "minimalGuarantees": [
        "No tutor teaches a minor without V1, V2 (subject credentials) and V3 clearance.",
        "Pricing stays inside the tutoring band for the level and mode; escrow is released per completed lesson.",
        "Learner data (grades, learning needs) is visible only to the assigned tutor and guardian.",
        "Tutors never solicit private arrangements or contact children outside the platform."
      ],
      "trigger": "A guardian or adult learner selects \"Find a Tutor\", or taps a subject recommendation.",
      "actors": [
        {
          "actor": "Learner",
          "role": "Attends lessons and completes work."
        },
        {
          "actor": "Guardian",
          "role": "Selects tutor, consents, monitors progress, pays."
        },
        {
          "actor": "Tutor",
          "role": "Teaches, assesses, reports."
        },
        {
          "actor": "Education Service",
          "role": "Manages assessments, lesson records and progress."
        },
        {
          "actor": "Matching Engine",
          "role": "Recommends tutors."
        },
        {
          "actor": "Safeguarding Lead",
          "role": "Oversees child-safety rules and incidents."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Guardian selects the learner, subject(s), level and goal (e.g., BECE, WASSCE, university)."
        },
        {
          "step": "2",
          "action": "The learner takes a short diagnostic; results show strengths and gaps."
        },
        {
          "step": "3",
          "action": "The system recommends tutors; the guardian compares profiles and sample lessons."
        },
        {
          "step": "4",
          "action": "The guardian books a trial lesson (UC-009), choosing virtual or real."
        },
        {
          "step": "5",
          "action": "The trial lesson takes place; both sides give quick feedback."
        },
        {
          "step": "6",
          "action": "The guardian confirms the tutor and chooses a lesson plan or package; recurring slots are scheduled (UC011)."
        },
        {
          "step": "7",
          "action": "Lessons proceed with the tutor logging summary, homework and next steps."
        },
        {
          "step": "8",
          "action": "The learner takes periodic mini-assessments; the system shows progress and recommends adjustments."
        },
        {
          "step": "9",
          "action": "Each lesson triggers the escrow release; at term end, a progress report is issued."
        },
        {
          "step": "10",
          "action": "The guardian is prompted to rebook, pause, or change tutor."
        }
      ],
      "altFlows": [
        {
          "label": "A: Tutor Is a Poor Fit",
          "detail": "The guardian triggers a free re-match without penalty within the first two lessons; the tutor receives coaching feedback."
        },
        {
          "label": "B: Learner Falls Behind or Stalls",
          "detail": "The system suggests more frequent lessons, a different tutor style, or an additional support tutor."
        },
        {
          "label": "C: Exam Cram Mode",
          "detail": "An intensive plan with shorter intervals and past-question drills; pricing stays within band."
        },
        {
          "label": "D: Learner Is a Dyslexic/Special-Needs Child",
          "detail": "Tutors with special-needs credentials are filtered; plans note accommodations; the guardian can share assessments securely."
        },
        {
          "label": "E: Group Tuition (siblings or friends)",
          "detail": "A group booking splits cost per learner; each learner's guardian consents; group size is capped."
        }
      ],
      "edgeCases": [
        {
          "condition": "Guardian disagrees with the tutor's approach",
          "response": "A mediation prompt, a switch option, or a reviewer's input; no penalty."
        },
        {
          "condition": "Tutor teaches content outside the verified subject scope",
          "response": "Blocked in listing; complaints investigated; scope corrected."
        },
        {
          "condition": "Parent not at home for an in-person lesson with a child",
          "response": "The lesson is blocked: an approved adult must be present or the lesson converts to virtual with an observer."
        },
        {
          "condition": "Learner is in a different time zone or country",
          "response": "The time zone is displayed and the plan adapts."
        },
        {
          "condition": "Exam-time demand spike",
          "response": "Surge availability tools; no price increase beyond the Provider's set band."
        },
        {
          "condition": "Plagiarism or answer-doing by the tutor",
          "response": "Policy: tutors teach, not complete assessed work; abuse leads to enforcement."
        }
      ],
      "enhancers": [
        "Gamified learning streaks, badges and celebratory reports for children (with parental control).",
        "A \"Parent Pulse\" weekly digest in the guardian's language with simple progress charts.",
        "Free practice questions between lessons and a \"Ask your tutor a quick question\" micro-chat (within safe rules)."
      ],
      "postConditions": [
        "A learner plan, lesson records and progress reports exist.",
        "Escrow components are released per lesson."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-009",
        "UC-011",
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-024",
        "UC-025"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-LABOUR",
        "COMP-EDU"
      ],
      "coreRules": [
        "R-02",
        "R-06"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-024",
      "title": "Smart Home Schooling (Virtual & Real)",
      "part": "Part VI",
      "partTitle": "Education & Counselling (Category A)",
      "module": "education-service",
      "primaryActor": "Guardian (parent)",
      "stakeholders": "Learner; Guardian; Lead Tutor; Subject Tutors; Education Service; Quality Assurance Lead; Education Authorities",
      "appliesTo": "Category A2 — Smart home schooling: Virtual and Real",
      "purpose": "Home schooling is a full-time or part-time alternative to traditional school: a structured curriculum, a timetable, qualified teachers, assessments and records. Dextro offers a Programme archetype: a termly plan with a lead tutor coordinating subject tutors, delivered virtually, in person at home, or hybrid, with continuity, accountability and standards. Dextro does not replace statutory registration obligations; it helps families meet them with proper records.",
      "preconditions": [
        "A Guardian account and Learner profile exist.",
        "The Guardian has acknowledged their responsibility for regulatory compliance in their jurisdiction.",
        "Verified lead tutors and subject tutors exist for the level."
      ],
      "successGuarantees": [
        "The Guardian chooses a curriculum track (Ghanaian national, Cambridge, IB, American or blended), level and subjects, and a delivery mode.",
        "A Programme Plan is produced: timetable, subjects, assessment calendar, term goals and holiday dates, adjustable by the Guardian.",
        "A lead tutor is assigned to coordinate and own the learner's overall progress, with subject tutors added as needed.",
        "Progress tracking includes continuous assessment, termly exams, portfolio and report cards that Guardians can present to authorities or receiving schools.",
        "Programme fees are paid per term or per month through escrow with instalments; each month's funds release as scheduled lessons and assessments occur.",
        "Learning materials are available in a digital library and optional printed packs delivered by Riders (UC016).",
        "For minors, the home visit and virtual observer rules (UC-013, UC-014) apply; sessions that are long (several hours) require breaks and a guardian check-in."
      ],
      "minimalGuarantees": [
        "Programmes never promise accreditation Dextro cannot provide; accreditation partners and exam registration pathways are described honestly.",
        "Every lead and subject tutor is V1/V2/V3 verified; unqualified substitutes are not allowed.",
        "A Guardian can pause, change tutors or end a Programme with clear refund rules.",
        "A learner's data is kept for the Programme's needs and handed to the Guardian on exit."
      ],
      "trigger": "A Guardian selects \"Start a Home Schooling Programme\".",
      "actors": [
        {
          "actor": "Guardian",
          "role": "Selects curriculum, approves plan, monitors, pays."
        },
        {
          "actor": "Learner",
          "role": "Learns and is assessed."
        },
        {
          "actor": "Lead Tutor",
          "role": "Plans, coordinates, reports."
        },
        {
          "actor": "Subject Tutors",
          "role": "Deliver specific subjects."
        },
        {
          "actor": "Education Service",
          "role": "Timetables, records, reports."
        },
        {
          "actor": "Quality Assurance Lead",
          "role": "Audits quality and handles complaints."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Guardian provides learner age/level, previous schooling, goals, special needs, and constraints (work schedule, languages)."
        },
        {
          "step": "2",
          "action": "The system suggests curriculum tracks and a draft weekly timetable."
        },
        {
          "step": "3",
          "action": "Guardian reviews and customises: subjects, hours, mode (virtual/real/hybrid), exam targets."
        },
        {
          "step": "4",
          "action": "The system assigns a lead tutor and proposes subject tutors; the Guardian approves after intro calls."
        },
        {
          "step": "5",
          "action": "The Guardian funds the term (or first instalment) into escrow (UC-009)."
        },
        {
          "step": "6",
          "action": "The Programme starts with a baseline assessment; the lead tutor refines the plan."
        },
        {
          "step": "7",
          "action": "Daily/weekly sessions proceed; attendance and notes are recorded; homework is assigned."
        },
        {
          "step": "8",
          "action": "Mid-term and end-of-term assessments occur; report cards are issued."
        },
        {
          "step": "9",
          "action": "Escrow releases monthly or per milestone; unresolved issues follow UC-017."
        },
        {
          "step": "10",
          "action": "At term end, the Guardian renews, adjusts, or exits; portability records are provided."
        }
      ],
      "altFlows": [
        {
          "label": "A: Subject Tutor Leaves Mid-Term",
          "detail": "A replacement is offered within 3 working days; continuity notes are handed over; the Guardian may approve or refund the affected portion."
        },
        {
          "label": "B: Learner Is Behind Grade Level",
          "detail": "The plan includes a bridging track and flexible pacing."
        },
        {
          "label": "C: Guardian Wants a Hybrid Plan",
          "detail": "The timetable splits virtual and in-person days; travel fees are computed per in-person block."
        },
        {
          "label": "D: Learner Transitions Back to a School",
          "detail": "A transition report and recommended placement assessment are produced."
        },
        {
          "label": "E: Multiple Siblings",
          "detail": "Shared timetable, sibling discount rules, and consolidated reporting. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "A beautiful learning dashboard with timetable, achievements and next steps.",
        "Optional field trips and community events hosted with partners (with safety checks).",
        "A learner-friendly \"my goals\" board and celebration milestones."
      ],
      "postConditions": [
        "An active Programme with plan, timetable, records and funded escrow exists.",
        "Reports and portfolio items accumulate for each term."
      ],
      "relatedUcs": [
        "UC-003",
        "UC-009",
        "UC-011",
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-016",
        "UC-017",
        "UC-023",
        "UC-027"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-LABOUR",
        "COMP-EDU"
      ],
      "coreRules": [
        "R-02",
        "R-06"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-025",
      "title": "Smart English as a Second Language (Virtual & Real)",
      "part": "Part VI",
      "partTitle": "Education & Counselling (Category A)",
      "module": "education-service",
      "primaryActor": "Learner (adult or child via Guardian)",
      "stakeholders": "Learner; Guardian; ESL Instructor; Education Service; Assessment Partner",
      "appliesTo": "Category A3 — Smart ESL: Virtual and Real",
      "purpose": "English proficiency opens doors to study, work and migration. This use case provides placement testing (CEFR A1–C2 style), goal-based pathways (everyday, workplace, academic, IELTS/TOEFL), speaking-heavy lessons with native or fluent instructors, and measurable progress. Virtual lessons suit learners anywhere; real lessons suit conversation practice, children and corporate groups.",
      "preconditions": [
        "A Learner profile and language goals exist.",
        "Verified ESL instructors (language qualification, teaching credential or equivalent) exist."
      ],
      "successGuarantees": [
        "A placement test assesses listening, reading, writing and speaking; the system recommends a level and a pathway.",
        "Instructors can be filtered by native language, accent, specialisation (business, exam, children), and ability to support learners in the learner's first language.",
        "Lessons include speaking practice, vocabulary, grammar, listening and pronunciation feedback; speech tools provide optional AI pronunciation feedback, disclosed as automated.",
        "Progress is measured at milestones with re-tests; certificates of completion are issued where Dextro's programme meets defined standards (not accredited exam results).",
        "Group classes (up to 6) and conversation clubs reduce cost.",
        "For exam tracks, mock tests simulate IELTS/TOEFL formats with disclosed non-affiliation."
      ],
      "minimalGuarantees": [
        "Dextro does not claim to issue official language certifications; learners are guided to authorised test centres for official results.",
        "AI feedback never replaces instructor assessment of speaking level.",
        "Children's lessons follow minor safeguards (UC-013, UC-014).",
        "Learners are never humiliated by tools or instructors; error correction follows a supportive policy."
      ],
      "trigger": "A learner selects \"Learn English\" or an instructor is recommended after a job-offer or education goal.",
      "actors": [
        {
          "actor": "Learner",
          "role": "Takes the placement test and lessons."
        },
        {
          "actor": "Guardian",
          "role": "Consents and monitors for minors."
        },
        {
          "actor": "ESL Instructor",
          "role": "Teaches and assesses."
        },
        {
          "actor": "Education Service",
          "role": "Placement, plans, progress."
        },
        {
          "actor": "Assessment Partner",
          "role": "Optional official exam provider."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Learner chooses the goal (daily English, work, study abroad, exam) and starts the placement test."
        },
        {
          "step": "2",
          "action": "The system returns a level and recommended plan with weekly hours."
        },
        {
          "step": "3",
          "action": "Instructors are suggested; learner books a trial lesson."
        },
        {
          "step": "4",
          "action": "Lessons begin: warm-up conversation, targeted skills, feedback, homework."
        },
        {
          "step": "5",
          "action": "Instructors log level descriptors achieved and next focus."
        },
        {
          "step": "6",
          "action": "Learners practise between lessons via an app (vocabulary, audio tasks)."
        },
        {
          "step": "7",
          "action": "Progress checks occur every 8–12 lessons; the plan is adjusted."
        },
        {
          "step": "8",
          "action": "On reaching goals or levels, the learner receives a completion certificate and a recommendation for official tests if relevant."
        }
      ],
      "altFlows": [
        {
          "label": "A: Learner Has Very Low Literacy",
          "detail": "Speaking-first track with picture-based materials; literacy tutoring (UC-026) is offered."
        },
        {
          "label": "B: Learner Wants Business English for a Specific Industry",
          "detail": "Instructors with that domain and a custom syllabus are matched."
        },
        {
          "label": "C: Learner Prefers an Instructor Who Speaks Their Language",
          "detail": "Filtered; the plan balances immersion."
        },
        {
          "label": "D: Corporate Group Booking",
          "detail": "Employer is the Sponsor; progress summaries (not private notes) go to the employer with learner consent."
        }
      ],
      "edgeCases": [
        {
          "condition": "Instructor accent complaints",
          "response": "Accent is a filter, not a quality metric; unfair complaints are handled by policy."
        },
        {
          "condition": "Learner cheats on a placement test",
          "response": "Tests are indicative; instructors validate level in the first lesson."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Time-zone differences with nativespeaker instructors abroad",
          "response": "Slot-matching shows overlap and local times."
        },
        {
          "condition": "Learner wants to record lessons for study",
          "response": "Allowed only with instructor consent and recorded consent logs."
        },
        {
          "condition": "Learner has speech impairment",
          "response": "Reasonable adjustments; instructors with relevant experience are matched."
        },
        {
          "condition": "Exam date nears and the learner is not ready",
          "response": "Honest readiness report and optional postponement advice."
        }
      ],
      "enhancers": [
        "A conversation partner mode for casual practice and \"English of the day\" micro-lessons.",
        "Badges for fluency milestones and a shareable certificate.",
        "Cultural exchange sessions with global learners (with safety rules)."
      ],
      "postConditions": [
        "Placement, lesson and progress records exist.",
        "Certificates and recommendations are issued as appropriate."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-014",
        "UC-022",
        "UC-023",
        "UC-026"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-LABOUR",
        "COMP-EDU"
      ],
      "coreRules": [
        "R-02",
        "R-06"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-026",
      "title": "Smart Adult Education (Virtual & Real)",
      "part": "Part VI",
      "partTitle": "Education & Counselling (Category A)",
      "module": "education-service",
      "primaryActor": "Adult Learner",
      "stakeholders": "Adult Learner; Sponsor (employer/NGO); Instructor; Education Service; Accreditation Partners",
      "appliesTo": "Category A4 — Smart adult education: Virtual and Real",
      "purpose": "Adults learn around jobs, families and tight budgets. This use case supports flexible, respectful learning: adult literacy and numeracy, second-chance WASSCE/BECE preparation, vocational and digital skills, professional exams, and personal development. Schedules are flexible (evenings, weekends), modules are short and stackable, and sponsors (employers, associations, NGOs) can fund learners.",
      "preconditions": [
        "An Adult Learner profile exists; learner is 18+.",
        "Instructors with relevant credentials are verified (UC-001)."
      ],
      "successGuarantees": [
        "A goals interview and a skills check build an individual learning plan with milestones.",
        "Programme formats include one-to-one, small group (up to 12), cohort-based courses and self-paced modules with instructor check-ins.",
        "Flexible scheduling includes evening/weekend options and pauses for life events.",
        "Sponsors can fund learners, see aggregate progress and attendance (with consent), and receive completion reports.",
        "Certificates of attendance/completion are issued; accredited qualifications are described only where a named accreditation partner delivers them.",
        "Learner dignity is protected: no public comparison of adults, no age shaming; assessment is private."
      ],
      "minimalGuarantees": [
        "Adult learners can leave a course and receive pro rata refunds as disclosed; data is not shared with sponsors beyond consented fields.",
        "Instructors hold relevant credentials; vocational courses involving safety (welding, electrical) include verified practical components.",
        "Costs are transparent; hidden fees are not permitted."
      ],
      "trigger": "An Adult Learner selects \"Learn something new\" or follows a sponsor invitation.",
      "actors": [
        {
          "actor": "Adult Learner",
          "role": "Studies and is assessed."
        },
        {
          "actor": "Sponsor",
          "role": "Funds and receives agreed progress info."
        },
        {
          "actor": "Instructor",
          "role": "Delivers learning and assessment."
        },
        {
          "actor": "Education Service",
          "role": "Plans, schedules, records."
        },
        {
          "actor": "Accreditation Partner",
          "role": "Provides recognised exams or certificates."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Learner chooses a goal (literacy, exam, digital skills, trade skills, career change)."
        },
        {
          "step": "2",
          "action": "The system runs a skills check and proposes a plan with timelines and costs."
        },
        {
          "step": "3",
          "action": "Learner selects an instructor or cohort; sponsor linkage is added if applicable."
        },
        {
          "step": "4",
          "action": "Learner books and pays (full, instalment, or sponsor-funded) into escrow."
        },
        {
          "step": "5",
          "action": "Sessions run virtually or in person with materials and practice tasks."
        },
        {
          "step": "6",
          "action": "Instructors provide feedback and track competency checklists."
        },
        {
          "step": "7",
          "action": "Mid-course and final assessments occur; certificates are issued."
        },
        {
          "step": "8",
          "action": "The system recommends next steps (advanced course, job offers on Dextro, apprenticeships)."
        }
      ],
      "altFlows": [
        {
          "label": "A: Learner Misses Sessions Due to Work",
          "detail": "Catch-up sessions, recorded summaries (with consent) and extended timelines are offered."
        },
        {
          "label": "B: Sponsor Withdraws Funding Mid-Course",
          "detail": "The learner is offered a payment plan, scholarship pool (if any), or pro rata exit; learning records are preserved."
        },
        {
          "label": "C: Learner Needs Literacy Support Before the Course • A bridging module and a literacy tutor are suggested.",
          "detail": ""
        },
        {
          "label": "D: Learner Wants a Trade Apprenticeship",
          "detail": "The system links to Providers offering apprenticeships and to Job Offers (UC-004) where they qualify."
        }
      ],
      "edgeCases": [
        {
          "condition": "Learner is older and uncomfortable with technology",
          "response": "Tech-buddy sessions and simplified UI."
        },
        {
          "condition": "Learner has caring duties (children present)",
          "response": "Flexible cameras-off options; privacy respected."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Cohort dynamics lead to conflict",
          "response": "Instructor moderation and reporting channels."
        },
        {
          "condition": "Instructor offers unaccredited certificates as accredited",
          "response": "Policy violation; enforcement (UC-038)."
        },
        {
          "condition": "Learner disputes assessment grade",
          "response": "Re-marking by a second assessor."
        },
        {
          "condition": "Learner wants to switch from virtual to in-person mid-course",
          "response": "Travel and venue costs are re-quoted before switching."
        }
      ],
      "enhancers": [
        "Success stories and peer communities.",
        "Micro-credentials and digital badges shareable on social and CV.",
        "A \"skills-to-jobs\" pathway that connects to Dextro job offers and partner employers."
      ],
      "postConditions": [
        "Learning plan, attendance, assessments and certificates are recorded; sponsor reports are issued where consented."
      ],
      "relatedUcs": [
        "UC-004",
        "UC-009",
        "UC-014",
        "UC-025",
        "UC-039"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-LABOUR",
        "COMP-EDU"
      ],
      "coreRules": [
        "R-02"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-027",
      "title": "Smart Counselling (Virtual & Real) — Intake, Risk Screening, Confidentiality & Crisis Escalation",
      "part": "Part VI",
      "partTitle": "Education & Counselling (Category A)",
      "module": "care-service",
      "primaryActor": "Seeker (adult), or Guardian for a minor",
      "stakeholders": "Client; Guardian; Counsellor; Clinical Supervisor; Safety Desk; Emergency Services; Care Service; Compliance Team",
      "appliesTo": "Category A5 — Smart counselling: Virtual and Real",
      "purpose": "Counselling is where trust and safety matter most. Only candidates with a psychology degree (and, per policy, supervised practice) are eligible as counsellors. The service offers a discreet intake, risk screening, matching by concern, language and style, confidential sessions (virtual or in person), a defined duty-of-care protocol for crisis, and clinical supervision. Dextro is a marketplace, not an emergency service; it is clear about what it offers and ensures a safe route to urgent help.",
      "preconditions": [
        "The client has an account; the adult accepts counselling terms and privacy notice; for minors, guardian consent is on record (policy-defined exceptions go through the Clinical Lead).",
        "Counsellors are verified V1/V2/V3, including degree and supervision evidence."
      ],
      "successGuarantees": [
        "Intake collects reasons for seeking help (optional detail), preferences (gender, language, faith-sensitive approach) and a short validated risk screen, with an immediate safety path if the screen indicates risk.",
        "Matching suggests counsellors by concern area (anxiety, grief, relationships, academic stress, traumainformed practice, child and adolescent), language, availability, and modality (virtual/in person).",
        "A first session can be a short consultation to check fit; a free re-match is guaranteed.",
        "Sessions are private, not recorded, and notes are stored in an encrypted clinical record accessible only to the counsellor (and supervisor as needed); clients can request their records.",
        "A visible, written confidentiality policy explains the limits: risk of serious harm to self or others, child protection, and legal obligations.",
        "Crisis protocol: if the client expresses acute risk, the counsellor follows a standard plan: assess, stay with the client, contact emergency services/trusted contacts, notify the Safety Desk and Clinical Supervisor, and document.",
        "Clinical supervision is mandatory for counsellors on the platform."
      ],
      "minimalGuarantees": [
        "No counsellor works without verified qualifications and supervision; unlicensed or unqualified persons cannot list as counsellors.",
        "Dextro never advertises counselling as a substitute for emergency or psychiatric care; a prominent \"In crisis? Get help now\" control is always visible.",
        "Confidentiality is protected; disclosures occur only per the stated limits and legal requirements.",
        "Reviews and ratings for counselling never contain clinical content; session payment descriptors are neutral.",
        "Counsellors do not provide medical diagnosis or prescribe medication; referrals are made to licensed clinicians (UC-034)."
      ],
      "trigger": "A client selects \"Talk to a Counsellor\" or taps the care entry from another service (e.g., a learner's stress).",
      "actors": [
        {
          "actor": "Client",
          "role": "Seeks support; consents."
        },
        {
          "actor": "Guardian",
          "role": "Consents for minors; limited visibility."
        },
        {
          "actor": "Counsellor",
          "role": "Delivers sessions; maintains records."
        },
        {
          "actor": "Clinical Supervisor",
          "role": "Supervises counsellors and advises on risk."
        },
        {
          "actor": "Safety Desk",
          "role": "Supports crisis response."
        },
        {
          "actor": "Emergency Services",
          "role": "Respond to imminent danger."
        },
        {
          "actor": "Care Service",
          "role": "Intake, matching, records, risk flags."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Client opens Counselling; a short, gentle intake explains what to expect and privacy limits."
        },
        {
          "step": "2",
          "action": "The client completes the optional intake and risk screening; if the screen indicates immediate risk, the crisis path shows helplines and a \"call now\" option, and the Safety Desk is alerted."
        },
        {
          "step": "3",
          "action": "The Care Service suggests counsellors; the client views profiles (approach, languages, credentials)."
        },
        {
          "step": "4",
          "action": "Client books a session (virtual or in person), pays into escrow, and receives a discreet confirmation."
        },
        {
          "step": "5",
          "action": "Before the session, the client receives joining instructions and privacy tips (private space, headphones)."
        },
        {
          "step": "6",
          "action": "The counsellor conducts the session in the Virtual room (UC-014) or at an agreed safe venue (UC-013)."
        },
        {
          "step": "7",
          "action": "After the session, the counsellor writes a brief note in the secure record and may suggest next steps."
        },
        {
          "step": "8",
          "action": "Escrow releases on session completion; the client sees a short check-in and optional feedback (restricted form)."
        },
        {
          "step": "9",
          "action": "Ongoing sessions follow the plan; supervision reviews trends without client names where possible."
        },
        {
          "step": "10",
          "action": "The counsellor and client agree on closure, referral or continuation."
        }
      ],
      "altFlows": [
        {
          "label": "A: Client Is a Minor",
          "detail": "The guardian consents; the counsellor follows child-safeguarding rules; the child's confidentiality is balanced with guardians' rights as law and policy require; mandatory reporting is applied where required."
        },
        {
          "label": "B: Acute Risk of Self-Harm or Harm to Others During a Session",
          "detail": "The counsellor follows the crisis protocol: remain engaged, assess, contact emergency services and designated contacts, notify the Safety Desk, document; the escrow is released for the session; followup care is arranged."
        },
        {
          "label": "C: Client Disclosures of Abuse (Child or Adult)",
          "detail": "The counsellor follows legal reporting duties and Dextro safeguarding steps (UC-015); the client is told the limits upfront."
        },
        {
          "label": "D: Counsellor Feels the Case Is Beyond Their Scope",
          "detail": "A warm referral to a psychiatrist, clinical psychologist or medical doctor is made via UC-034 with client consent."
        },
        {
          "label": "E: Client Requests Anonymity",
          "detail": "A display name is allowed; identity is still verified by the platform; the counsellor sees only what they need."
        }
      ],
      "edgeCases": [
        {
          "condition": "Client misses a session after expressing distress earlier",
          "response": "A compassionate check-in protocol is triggered rather than fee enforcement."
        },
        {
          "condition": "Counsellor and client have a prior personal relationship",
          "response": "Conflict-of-interest declaration; rematch."
        },
        {
          "condition": "Counsellor shares session content with others",
          "response": "Serious breach; immediate suspension and investigation; enforcement."
        },
        {
          "condition": "Client threatens the counsellor",
          "response": "Counsellor may end the session safely; Safety Desk reviews."
        },
        {
          "condition": "A school/employer sponsor requests session details",
          "response": "Refused; only attendance counts with consent."
        },
        {
          "condition": "Technical failure during a crisis moment",
          "response": "Automatic switch to voice call and Safety Desk notification."
        },
        {
          "condition": "Client uses counselling as emergency service",
          "response": "The system clarifies scope, shares emergency numbers and local crisis contacts, and offers the soonest session."
        }
      ],
      "enhancers": [
        "A warm, calm UI with a private \"check-in\" mood journal (client-owned).",
        "Gentle reminders and aftercare resources (breathing exercises, grounding audio) shared by the counsellor.",
        "Flexible short sessions for first-timers and a no-pressure \"try one session\" invitation."
      ],
      "postConditions": [
        "A confidential care record, session log and risk flags (where raised) exist.",
        "Escrow components are released and supervision logs are updated."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-003",
        "UC-009",
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-017",
        "UC-034",
        "UC-040"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE",
        "COMP-HEALTH"
      ],
      "coreRules": [
        "R-02",
        "R-06",
        "R-07",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-028",
      "title": "Smart Landscape & Horticulture (Design, Installation & Recurring Maintenance)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Gardener / Landscaper; Order Service; Escrow Service; Supplier (plants, soil, equipment)",
      "appliesTo": "Category B1 — Smart landscape and horticulture",
      "purpose": "Gardens are living work: seasonal, weather-dependent and recurring. This use case covers one-off jobs (design, planting, turfing, tree trimming, irrigation) as Quoted Jobs (UC-010) and recurring maintenance (weekly/monthly lawn care, pruning, pest control) as subscriptions with visit-based escrow. Smart tools help Seekers describe the space (photo, dimensions, sun exposure) and receive suitable plant and design suggestions.",
      "preconditions": [
        "A Seeker account and address exist.",
        "Verified landscape Providers with horticulture skills exist."
      ],
      "successGuarantees": [
        "Seekers upload photos and a rough size; the system suggests job types, plant options suited to local climate, and an indicative range, flagged as estimate only.",
        "A site assessment (free or paid per Provider) precedes the formal quote; quotes itemise labour, plants, soil, equipment and waste removal.",
        "Recurring plans (weekly, fortnightly, monthly) are priced per visit with a seasonal plan; each visit is verified by check-in and photos and releases escrow.",
        "Plant health guarantee: replacement of dead plants within a disclosed period if care instructions were followed.",
        "Tree work and chemicals follow safety rules: tree felling requires an approved Provider, and pesticide use follows regulated products only.",
        "Green waste disposal is included or priced explicitly."
      ],
      "minimalGuarantees": [
        "Pesticides and herbicides may be used only by Providers with the appropriate certification, and only registered products, with the Seeker informed of re-entry intervals for children and pets.",
        "Materials are passed through at receipts; no hidden margins.",
        "Seasonal and weather delays are logged without penalty.",
        "Protected or restricted trees and local by-laws are respected; Providers must not fell protected species."
      ],
      "trigger": "A Seeker taps \"Garden & Landscape\" or requests a quote.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Describes the space, approves quote and visits."
        },
        {
          "actor": "Gardener / Landscaper",
          "role": "Assesses, quotes, executes, maintains."
        },
        {
          "actor": "Order Service",
          "role": "Manages jobs and plans."
        },
        {
          "actor": "Escrow Service",
          "role": "Milestone/visit-based releases."
        },
        {
          "actor": "Supplier",
          "role": "Provides plants and materials (optional partnerships)."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker submits photos, area, goals (relaxation, vegetable garden, curb appeal), budget and access."
        },
        {
          "step": "2",
          "action": "The system proposes job type and shows matching Providers."
        },
        {
          "step": "3",
          "action": "The Provider conducts a site assessment (UC-013) and measures the space."
        },
        {
          "step": "4",
          "action": "The Provider issues a quote with phases (design, clearing, planting, hardscape)."
        },
        {
          "step": "5",
          "action": "The Seeker accepts and funds escrow (UC-010)."
        },
        {
          "step": "6",
          "action": "Work proceeds with photo proof; plants are delivered/planted; waste is removed."
        },
        {
          "step": "7",
          "action": "The Seeker confirms; the retention is held until the establishment period ends."
        },
        {
          "step": "8",
          "action": "For maintenance, the Seeker chooses a plan; visits are scheduled and verified."
        },
        {
          "step": "9",
          "action": "Seasonal tips and reminders (watering, fertilising, pruning) are sent."
        }
      ],
      "altFlows": [
        {
          "label": "A: Plants Die Due to Drought or Pests",
          "detail": "The Provider assesses cause; replacement per guarantee if care instructions followed; otherwise priced."
        },
        {
          "label": "B: Seeker Wants Organic Only",
          "detail": "Filtered Providers and product policy."
        },
        {
          "label": "C: Heavy Rains Wash Out Work",
          "detail": "No-fault reschedule; remediation priced only if the Provider is at fault."
        },
        {
          "label": "D: Neighbour or Estate Rules Block Work (noise, hours)",
          "detail": "The Seeker pre-clears permission; the system warns of local rules."
        },
        {
          "label": "E: Dangerous Tree Near Power Lines",
          "detail": "Escalated to qualified arborists and utility guidance; the job is not accepted by unqualified Providers."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider brings machinery (mowers, chainsaws)",
          "response": "Safety checklist and PPE confirmed in the check-in."
        },
        {
          "condition": "Unplanned discovery (snakes, buried pipes)",
          "response": "Stop-work, photo, and variation request."
        },
        {
          "condition": "Seeker requests plant species that are invasive or illegal",
          "response": "Blocked with explanation."
        },
        {
          "condition": "Recurring plan with a Seeker traveling",
          "response": "Pause/skip with notice; unused visits roll or refund per terms."
        },
        {
          "condition": "Water restrictions",
          "response": "Provider adapts plan; no penalty."
        },
        {
          "condition": "Chemical use near children or pets",
          "response": "Notice and mandatory re-entry interval message."
        }
      ],
      "enhancers": [
        "Before/after photo gallery and a \"garden diary\" with growth tracking.",
        "Seasonal plant care reminders and plant identification from photos.",
        "A \"garden club\" community for tips and local plant swaps."
      ],
      "postConditions": [
        "A job or recurring plan with visit proofs, releases and warranty records exists."
      ],
      "relatedUcs": [
        "UC-010",
        "UC-011",
        "UC-013",
        "UC-017",
        "UC-019",
        "UC-031"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-TRADE"
      ],
      "coreRules": [
        "R-02",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-029",
      "title": "Smart Salon (Hair, Barbering & Grooming — Home, Studio or Salon)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Hair Dresser / Barber; Order Service; Escrow Service",
      "appliesTo": "Category B2 — Smart salon (service listing and Job Offers: hair dressers and barbers)",
      "purpose": "Appointments should respect people's time, hair type, style preferences, skin sensitivities and privacy. This use case supports Appointment-archetype bookings at the Provider's salon, at the Seeker's home, or in a shared studio; style catalogues with photos; duration estimates by style and hair type; product allergy declarations; and recurring appointments.",
      "preconditions": [
        "• A Seeker account exists; Providers are verified; services and durations are set in listings."
      ],
      "successGuarantees": [
        "Seekers browse styles by photo and select hair type, length and desired look; the system estimates duration and price within the Provider's published ranges.",
        "Provider availability considers prep time, processing time and buffers; double-booking is prevented.",
        "Allergy and sensitivity declarations (e.g., hair dye, relaxers, braids pain, scalp conditions) are captured and acknowledged by the Provider, with a patch test recommendation where relevant.",
        "Home visits include equipment, hygiene and sanitation standards, with gender-matching options for privacy.",
        "Extensions and materials: Seeker may bring their own or buy via the Provider/Dextro (pass-through at cost with receipts).",
        "Escrow releases on appointment completion with a short satisfaction confirmation; retouch window (e.g., 3 days) is disclosed."
      ],
      "minimalGuarantees": [
        "Hygiene standards are mandatory: sanitised tools, clean capes and towels, single-use items where needed.",
        "Providers must honour declared allergies; use of products against a declared allergy is a serious breach.",
        "Pricing stays within band; add-ons require approval in-app.",
        "Minors' services require guardian presence or consent."
      ],
      "trigger": "A Seeker selects a style or Provider and taps Book.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Chooses style, time, place."
        },
        {
          "actor": "Hair Dresser / Barber",
          "role": "Delivers service."
        },
        {
          "actor": "Order Service",
          "role": "Appointment lifecycle."
        },
        {
          "actor": "Escrow Service",
          "role": "Release on completion."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker chooses style (from a photo or inspiration) and hair details."
        },
        {
          "step": "2",
          "action": "The system estimates duration and price and shows Provider slots."
        },
        {
          "step": "3",
          "action": "The Seeker declares allergies/sensitivities and picks home/salon/studio."
        },
        {
          "step": "4",
          "action": "Payment is funded into escrow (UC-009); the Provider accepts."
        },
        {
          "step": "5",
          "action": "The Provider arrives or the Seeker visits; check-in/out is recorded (UC-013)."
        },
        {
          "step": "6",
          "action": "Service proceeds with optional progress photos (with consent)."
        },
        {
          "step": "7",
          "action": "The Seeker confirms satisfaction; tip option; escrow releases."
        },
        {
          "step": "8",
          "action": "Follow-up care tips and a reminder for the next appointment are sent."
        }
      ],
      "altFlows": [
        {
          "label": "A: Style Takes Longer Than Estimated",
          "detail": "The Provider requests an overage extension in-app; the Seeker approves or stops at a completable stage; price stays in band."
        },
        {
          "label": "B: Seeker Dislikes the Result",
          "detail": "A retouch window; if unresolved, UC-017 with before/after photos."
        },
        {
          "label": "C: Allergic Reaction or Scalp Injury",
          "detail": "The service stops; first aid advice; Safety Desk and Assurance (UC-019) are engaged; the Provider's product records are reviewed."
        },
        {
          "label": "D: Group Booking (bridal party, family)",
          "detail": "Multi-Provider booking with one payer and combined schedule."
        },
        {
          "label": "E: Seeker Wants a Female/Male Stylist",
          "detail": "A filter is honoured with an explanation about privacy."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider is late due to the prior client overrunning",
          "response": "Live ETA and a goodwill credit when beyond tolerance."
        },
        {
          "condition": "Seeker arrives late at the salon",
          "response": "The Provider may shorten service or reschedule per policy."
        },
        {
          "condition": "Provider uses unregistered or counterfeit products",
          "response": "Reports lead to product audits and enforcement (UC-038)."
        },
        {
          "condition": "Seeker requests a style harmful to hair/health (e.g., very tight braids on a child)",
          "response": "Provider is empowered to decline with a note; the app shows safety guidance."
        },
        {
          "condition": "Photo of client posted publicly by Provider without consent",
          "response": "Prohibited; consent required for portfolio use; removal and enforcement."
        },
        {
          "condition": "Provider's tools fail (power outage)",
          "response": "Reschedule; no penalty; battery-powered alternatives noted in listing if available."
        }
      ],
      "enhancers": [
        "Style inspiration boards and virtual try-on tools (clearly labelled illustrative).",
        "Birthday and festive-season reminders with loyalty perks.",
        "\"Same stylist, same style\" quick rebooking."
      ],
      "postConditions": [
        "A completed appointment record, optional photos, ratings and payout exist."
      ],
      "relatedUcs": [
        "UC-006",
        "UC-009",
        "UC-011",
        "UC-013",
        "UC-019",
        "UC-033"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-COSM"
      ],
      "coreRules": [
        "R-02",
        "R-04",
        "R-06",
        "R-08"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-030",
      "title": "Smart Laundry & Cleaning (Custody Orders and Home Cleaning)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Laundry Provider; Cleaner; Rider; Order Service; Escrow Service",
      "appliesTo": "Category B3 — Smart laundry and cleaning (Laundex capabilities carried over) with Job Offers for laundry and cleaning workers",
      "purpose": "Laundex proved the model: band-priced, escrow-protected, leg-based pickup and return. Dextro carries it over unchanged for Custody Orders (wash-and-fold, dry cleaning, ironing, express) and extends it with home cleaning (house, office, post-construction, deep clean) as Appointment/Quoted Job hybrids priced per room, per hour or per square metre within band.",
      "preconditions": [
        "• Seeker, Provider and Rider verification are complete; band-priced listings exist (GHS 15–100/kg for laundry as the initial band)."
      ],
      "successGuarantees": [
        "Seeker selects service type, estimated weight, special instructions; price = Provider's per-kg rate × weight + Rider legs; commission is drawn from Provider and Rider earnings.",
        "Intake by the Provider records the actual weight, item count and condition photos; adjustments beyond tolerance need the Seeker's approval (UC-009).",
        "Status tracking: Picked up, Received, Washing, Drying, Ironing, Ready, Return booked, Delivered.",
        "The Seeker books the return leg only when the order is Ready; Providers cannot force delivery.",
        "Home cleaning is booked by scope (rooms, size, add-ons like fridge or oven) with a checklist; cleaners check in/out and provide before/after photos; supplies are included or Seeker-provided per listing.",
        "Seeker has a review window after delivery or cleaning; Provider fee auto-completes if no dispute is raised."
      ],
      "minimalGuarantees": [
        "Items are never mixed between customers; each order has unique tags and bag seals.",
        "Stains or damage existing before service are noted at intake; Provider liability applies for damage during service per UC-017/019.",
        "Cleaners with access to homes are V3 vetted; keys are handled by a signed key protocol.",
        "Chemicals are used safely and disclosed when relevant to allergies."
      ],
      "trigger": "A Seeker selects Laundry or Cleaning and taps Order Now.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Orders and confirms."
        },
        {
          "actor": "Laundry Provider / Cleaner",
          "role": "Process items or clean premises."
        },
        {
          "actor": "Rider",
          "role": "Pickup and return legs."
        },
        {
          "actor": "Order Service",
          "role": "Status and pricing."
        },
        {
          "actor": "Escrow Service",
          "role": "Component releases."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker selects service and weight/scope; the system computes the itemised price (UC-009)."
        },
        {
          "step": "2",
          "action": "Seeker funds escrow; Provider accepts; pickup Rider is dispatched (UC-016)."
        },
        {
          "step": "3",
          "action": "Rider collects, tags and seals; Provider confirms intake tally and condition photos; pickup Rider is paid."
        },
        {
          "step": "4",
          "action": "Provider processes the laundry; status updates push to the Seeker."
        },
        {
          "step": "5",
          "action": "Provider marks Ready; Seeker books return leg and window."
        },
        {
          "step": "6",
          "action": "Return Rider delivers; Seeker confirms; return Rider is paid."
        },
        {
          "step": "7",
          "action": "Seeker accepts or the review window passes; Provider fee releases; ratings are requested."
        },
        {
          "step": "8",
          "action": "For cleaning: Cleaner arrives, checks in, completes the checklist, uploads photos, Seeker confirms, escrow releases."
        }
      ],
      "altFlows": [
        {
          "label": "A: Item Missing or Damaged",
          "detail": "See UC-019: the Seeker is refunded first; fault is investigated separately."
        },
        {
          "label": "B: Stain Not Removed",
          "detail": "The Provider documents attempts; partial refund or re-wash per policy."
        },
        {
          "label": "C: Seeker Wants Express Service",
          "detail": "Express add-on within band and Provider opt-in."
        },
        {
          "label": "D: Cleaner Cannot Access Premises • Documented; no-show/fee rules apply.",
          "detail": ""
        },
        {
          "label": "E: Seeker Needs Regular Weekly Laundry",
          "detail": "Subscription package with fixed pickup windows (UC-021)."
        }
      ],
      "edgeCases": [
        {
          "condition": "Weight differences between Seeker estimate and Provider scale",
          "response": "Photo of the scale and Seeker approval beyond tolerance."
        },
        {
          "condition": "Water or power outage at the Provider",
          "response": "Provider notifies; the order is reassigned or delayed with consent."
        },
        {
          "condition": "Garment care label forbids standard wash",
          "response": "The Provider recommends dry cleaning; the Seeker approves the change."
        },
        {
          "condition": "Item left in pockets (money, keys, documents)",
          "response": "Found items are logged, photographed and returned; this is a trust moment recorded in the order."
        },
        {
          "condition": "Contagious or hazardous laundry",
          "response": "Provider may refuse or apply special handling at disclosed cost."
        },
        {
          "condition": "Cleaner damages property",
          "response": "Assurance claim path (UC-019)."
        }
      ],
      "enhancers": [
        "Real-time washing status and a \"fresh and folded\" delivery notification.",
        "Eco-friendly options and eco-points.",
        "Weekly laundry plans with loyalty perks."
      ],
      "postConditions": [
        "Order/cleaning records, statuses, proofs, payouts and reviews exist."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-021"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-02",
        "R-03",
        "R-04",
        "R-08",
        "R-09",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-031",
      "title": "Smart Artisans — Carpenters, Masons, Electricians, Welders, Plumbers, Tilers, Painters & Fumigators",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Artisan; Order Service; Escrow Service; Dextro Inspector; Regulators/Licensing Bodies",
      "appliesTo": "Category B4 (a–h) — Carpenters, Masons, Electricians, Welders, Plumbers, Tilers, Painters, Fumigators",
      "purpose": "Artisan work is physical, risky and often consequential. This use case applies the Quoted Job engine (UC-010) with trade-specific rules: required credentials and safety, materials rules, inspection points, warranties and emergency call-outs. Each trade has a template: electricians (safety isolation, certificate of compliance where applicable), plumbers (leak tests), masons (curing and inspection), carpenters (measurements and finishing), welders (weld inspection), tilers (surface prep and levelling), painters (surface prep, coats), fumigators (chemical safety and re-entry).",
      "preconditions": [
        "Artisans are verified for V1, V2 (trade certification or portfolio plus references) and V3 for in-home work.",
        "Trade templates, minimum safety requirements and warranty periods are configured (UC-037)."
      ],
      "successGuarantees": [
        "Seekers can start with a photo/video request and choose scheduled or emergency call-out; emergency Providers respond within a disclosed time.",
        "Quotes are itemised into labour (within band per unit: hour, day, m², point, linear metre) and materials; materials are bought by the Provider (with receipts) or the Seeker, never marked up beyond the cap.",
        "Trade-specific safety gates: electricians must isolate power and test; plumbers pressure test; welders protect surroundings; fumigators disclose chemicals and re-entry times and use licensed products.",
        "Milestones and inspection points are template-driven (e.g., rough-in, first fix, second fix, final test) with photos or readings.",
        "Warranty periods by trade (e.g., plumbing leaks 90 days, electrical 6 months, painting 6 months, tiling 12 months) are disclosed; faults reported within the period are repaired at the Provider's cost.",
        "Where required, a completion certificate or test record is issued and stored.",
        "Multi-trade coordination available for larger projects."
      ],
      "minimalGuarantees": [
        "Electrical, gas-related and structural work is performed only by Providers with verified relevant credentials; Dextro does not allow unqualified Providers to select those tasks.",
        "Fumigators use registered chemicals and follow safety rules; occupants are advised before and after.",
        "Workmanship defects remain the Provider's responsibility during the warranty; Dextro assists enforcement.",
        "Providers who endanger a Seeker (unsafe wiring, structural shortcuts) are suspended pending inspection."
      ],
      "trigger": "A Seeker selects an artisan trade, taps \"Request a Quote\" or \"Emergency Call-Out\".",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Describes work, approves quotes and variations."
        },
        {
          "actor": "Artisan",
          "role": "Assesses, quotes, executes."
        },
        {
          "actor": "Order Service",
          "role": "Quoted Job lifecycle."
        },
        {
          "actor": "Escrow Service",
          "role": "Milestones and retention."
        },
        {
          "actor": "Dextro Inspector",
          "role": "Independent inspection for high-risk or high-value jobs."
        },
        {
          "actor": "Licensing Body",
          "role": "Source of credential verification."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker selects the trade and describes the work with media; the system proposes the trade or trades and flags safety-critical symptoms."
        },
        {
          "step": "2",
          "action": "Matching artisans respond; for emergencies the system sends alerts to nearest verified artisans."
        },
        {
          "step": "3",
          "action": "The chosen artisan assesses on site, completes the trade checklist and issues a quote with milestones (UC010)."
        },
        {
          "step": "4",
          "action": "The Seeker funds escrow components; materials deposit is released only against purchase receipts."
        },
        {
          "step": "5",
          "action": "The artisan executes the work with photos and readings at inspection points; Seekers confirm milestones."
        },
        {
          "step": "6",
          "action": "Safety tests and final checks are completed and recorded; certificate issued where applicable."
        },
        {
          "step": "7",
          "action": "The Seeker signs off; retention is held until the warranty snag period or earlier on sign-off."
        },
        {
          "step": "8",
          "action": "The warranty record is created; rating and review are requested."
        }
      ],
      "altFlows": [
        {
          "label": "A: Emergency Call-Out (burst pipe, electrical fire risk, locked-in)",
          "detail": "A short emergency diagnosis fee is funded; the Provider makes safe; the main job proceeds as a quoted job; urgent risk is escalated to emergency services first."
        },
        {
          "label": "B: Work Needs Permit or Landlord Consent",
          "detail": "The system reminds the Seeker; the Provider cannot start without confirmation recorded."
        },
        {
          "label": "C: Seeker Provides Own Materials",
          "detail": "The Provider checks suitability and records a materials waiver if the Seeker insists on unsuitable items."
        },
        {
          "label": "D: Provider Brings an Unverified Assistant",
          "detail": "Assistants must be declared and verified; otherwise entry is refused."
        },
        {
          "label": "E: Substandard Work Detected by an Inspector",
          "detail": "The Provider must remedy; unresolved work is re-done by a replacement at the Provider's cost from retention."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider suggests a cheaper but unsafe method",
          "response": "The Seeker's warning in-app; inspector flagged; Provider reviewed."
        },
        {
          "condition": "Seeker wants the work off-record for cash and no warranty",
          "response": "Dextro advises against; if the Provider agrees, protections void and the case is flagged."
        },
        {
          "condition": "Property is rented and landlord forbids changes",
          "response": "The Seeker confirms permission; otherwise the job is blocked."
        },
        {
          "condition": "Hidden defects (asbestos, rotten timber, outdated wiring)",
          "response": "Stop-work, safety advisory and Variation process."
        },
        {
          "condition": "Weather prevents painting/tiling cure",
          "response": "Documented delay; no penalty."
        },
        {
          "condition": "Welding involves fire hazard in a dwelling",
          "response": "Safety checklist and fire extinguisher presence required before ignition."
        },
        {
          "condition": "Fumigation with children, pregnant women, pets in the home",
          "response": "Pre-service questionnaire; the Provider chooses safe methods or declines."
        },
        {
          "condition": "Rate of materials inflation",
          "response": "Quote validity period and evidence-based adjustment (UC-010)."
        }
      ],
      "enhancers": [
        "Visual progress timeline, \"before/after\" slider and completion certificates.",
        "Transparent materials estimator to demystify costs.",
        "\"Trusted Artisan of the Month\" recognition and pro badges for Providers."
      ],
      "postConditions": [
        "A completed Quoted Job with certificates, warranty, and payouts exists."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-006",
        "UC-010",
        "UC-013",
        "UC-015",
        "UC-017",
        "UC-019",
        "UC-028"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-TRADE"
      ],
      "coreRules": [
        "R-02",
        "R-04",
        "R-07",
        "R-10",
        "R-11"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-032",
      "title": "Smart Fashion Designing & Dressmaking (Measurements, Fittings, Fabric Custody & Deadlines)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Fashion Designer / Dressmaker; Rider; Order Service; Escrow Service",
      "appliesTo": "Category B5 — Smart fashion designing/dressmaking (and Job Offers: fashion designers, dressmakers)",
      "purpose": "Custom clothing relies on precise measurements, clear design briefs, fabric custody and deadlines tied to events (weddings, funerals, graduations, festivals). This use case manages digital measurement capture, design briefs with reference photos, fabric supply and custody, fitting sessions, milestone payments and deadline protection.",
      "preconditions": [
        "• Verified designers/dressmakers with portfolios exist; Seeker has a profile."
      ],
      "successGuarantees": [
        "Measurement capture by guided photo/video or tape measure with a diagram and a confirmed measurement profile saved to the account (private).",
        "Design brief includes reference images, fabric type, colour, lining, embellishments, and event date; the designer provides a sketch/mockup or a sample swatch for approval.",
        "Pricing by garment type within band (per item/style) plus fabric and materials at cost; deposit for materials, milestone for cutting, first fitting, final fitting, and delivery.",
        "Fabric custody: the Seeker's fabric is photographed and logged; any shortage or wastage is documented.",
        "Fittings in person at the designer's studio or at the Seeker's home; alterations are included per disclosed limit.",
        "Deadline protection: if the designer misses an agreed deadline for an event date, compensation rules apply (partial refund or expedited remake at designer's cost) as disclosed upfront.",
        "Delivery by the Seeker or by Rider legs (UC-016) after final confirmation."
      ],
      "minimalGuarantees": [
        "Measurements and photos are private and never shared beyond the assigned designer.",
        "Designers cannot demand extra fabric or charges without in-app variation approval.",
        "Designs from third-party brands are not copied for sale; designers respect intellectual property.",
        "Minors' measurements require guardian consent and appropriate fitting practices (guardian present)."
      ],
      "trigger": "A Seeker selects \"Custom Outfit\" or a designer's profile and taps Book.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Provides measurements, brief and approvals."
        },
        {
          "actor": "Designer / Dressmaker",
          "role": "Designs, sews, fits, delivers."
        },
        {
          "actor": "Rider",
          "role": "Fabric and garment legs."
        },
        {
          "actor": "Order Service",
          "role": "Milestone tracking."
        },
        {
          "actor": "Escrow Service",
          "role": "Milestone and final release."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker selects the garment type and event date; the system shows designers available for that deadline."
        },
        {
          "step": "2",
          "action": "Seeker provides measurements (guided) and inspiration images and chooses fabric supply (own or designer-sourced)."
        },
        {
          "step": "3",
          "action": "Designer provides sketch/estimate and confirms timeline."
        },
        {
          "step": "4",
          "action": "Seeker funds escrow (materials deposit and milestones)."
        },
        {
          "step": "5",
          "action": "Fabric is handed over (Rider leg if needed) with condition photos and a custody record."
        },
        {
          "step": "6",
          "action": "Designer cuts and sews; the first fitting occurs (virtual photo/video check or in person)."
        },
        {
          "step": "7",
          "action": "Adjustments are made; final fitting is confirmed."
        },
        {
          "step": "8",
          "action": "Garment is delivered or collected; the Seeker confirms; escrow releases; review prompt follows."
        }
      ],
      "altFlows": [
        {
          "label": "A: Seeker's Measurements Change (weight change, pregnancy) • Re-measure; adjustments priced fairly; deadline re-negotiated.",
          "detail": ""
        },
        {
          "label": "B: Designer Cannot Meet Deadline",
          "detail": "Early alert; Seeker may accept a new date, switch designers with fabric transfer, or refund the unspent milestones."
        },
        {
          "label": "C: Seeker Provides Insufficient Fabric",
          "detail": "Designer notifies early; options include extra fabric, design change, or lining substitution."
        },
        {
          "label": "D: Garment Fit Is Wrong",
          "detail": "Alteration rounds per policy; unresolved goes to UC-017 with measurement and photos."
        },
        {
          "label": "E: Group Orders (bridal party, uniforms)",
          "detail": "Batch ordering with sizes, shared design brief and staged deliveries."
        }
      ],
      "edgeCases": [
        {
          "condition": "Fabric damaged during cutting",
          "response": "Designer liability and Assurance claim path (UC-019)."
        },
        {
          "condition": "Seeker changes the design mid-way",
          "response": "Variation with price/time impact approved in-app."
        },
        {
          "condition": "Event cancelled",
          "response": "Cancellation per policy with materials already purchased reimbursed."
        },
        {
          "condition": "Designer wants to showcase the garment on social media",
          "response": "Needs Seeker consent."
        },
        {
          "condition": "Fabric inflation or shortage",
          "response": "Alternative approved by the Seeker."
        },
        {
          "condition": "Cultural or religious attire requirements",
          "response": "Designers with relevant expertise are filtered; respect and privacy emphasised."
        }
      ],
      "enhancers": [
        "A \"digital wardrobe\" storing past designs and measurements for quick re-orders.",
        "Style mood boards, fabric swatch cards and event countdowns with progress updates.",
        "\"Designer spotlight\" features and shareable outfit photos."
      ],
      "postConditions": [
        "A garment order with measurement profile, milestones, custody records and final delivery exists."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-010",
        "UC-011",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-033"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-02",
        "R-04",
        "R-06",
        "R-08",
        "R-09",
        "R-10",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-033",
      "title": "Smart Beauticians & Beauty Products (Services, Product Catalogue & Safety)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "services-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Beautician; Product Vendor; Order Service; Escrow Service; Food and Drugs Authority (reference)",
      "appliesTo": "Category B6 — Smart beauticians/beauty products (and Job Offers: beauticians, beauty products)",
      "purpose": "Beauty services (makeup, skincare, nails, lashes, waxing, massage) and beauty products require care about skin, allergies, hygiene and product authenticity. This use case supports Appointment bookings and a verified product catalogue where Providers and vendors sell registered products. It includes patch testing, ingredient disclosure, counterfeit prevention and returns.",
      "preconditions": [
        "• Beauticians hold relevant training or certificates (V2); vendors provide product registration evidence where applicable."
      ],
      "successGuarantees": [
        "Services have disclosed durations, aftercare and contraindications; Seekers complete a short health/skin questionnaire (private) before certain services.",
        "Patch tests are recommended or required for products that risk reactions.",
        "The product catalogue lists ingredients, batch numbers, expiry and regulatory registration; counterfeit or unregistered products are removed.",
        "Product orders are Custody Orders (UC-016): escrow releases on delivery confirmation with a short return window for unopened items.",
        "Bundles (service + product) are supported with transparent splits.",
        "Reviews on products and services help Seekers choose."
      ],
      "minimalGuarantees": [
        "Unregistered, expired or banned products are never listed; skin-lightening or harmful-ingredient products are blocked per regulation.",
        "Services involving skin contact require hygiene, single-use items where applicable, and consent.",
        "Medical-grade or clinical aesthetic procedures are outside scope unless the Provider holds the right clinical licence and the listing is under UC-034.",
        "Minors' treatments need guardian consent and are limited by policy."
      ],
      "trigger": "A Seeker selects Beauty or a product and taps Book/Buy.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Books services or buys products."
        },
        {
          "actor": "Beautician",
          "role": "Delivers services and advice."
        },
        {
          "actor": "Product Vendor",
          "role": "Lists and ships products."
        },
        {
          "actor": "Order Service",
          "role": "Manages bookings and orders."
        },
        {
          "actor": "Escrow Service",
          "role": "Releases on completion/delivery."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker explores services/products by concern (acne, makeup, nails) and sees verified Providers/vendors."
        },
        {
          "step": "2",
          "action": "Seeker completes a skin questionnaire where required and sees any contraindication warnings."
        },
        {
          "step": "3",
          "action": "Seeker books an appointment or adds products to a basket."
        },
        {
          "step": "4",
          "action": "Payment is funded in escrow; the Provider or vendor accepts."
        },
        {
          "step": "5",
          "action": "Service delivered at studio/home (UC-013) or products delivered via Rider."
        },
        {
          "step": "6",
          "action": "Seeker confirms; escrow releases; product warranty or return window opens."
        },
        {
          "step": "7",
          "action": "Aftercare guidance and reorder reminders are sent."
        }
      ],
      "altFlows": [
        {
          "label": "A: Allergic Reaction After Service or Product",
          "detail": "The Seeker reports; the Provider/vendor must respond; refund and medical referral advice; product batch quarantine if needed; Assurance claim as relevant."
        },
        {
          "label": "B: Product Authenticity Doubt",
          "detail": "Batch and registration checks; removal and investigation if counterfeit."
        },
        {
          "label": "C: Out-of-Stock Product",
          "detail": "Seeker is notified and offered alternatives or refund."
        },
        {
          "label": "D: Seeker Wants a Service Outside Scope (e.g., injectables)",
          "detail": "The system declines and guides them to licensed clinical Providers (UC-034)."
        }
      ],
      "edgeCases": [
        {
          "condition": "Beautician uses unlabelled or decanted products",
          "response": "Violation; enforcement."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Product delivery in heat spoils goods",
          "response": "Packaging standards and a return policy."
        },
        {
          "condition": "Unclear ingredient disclosure for sensitive users",
          "response": "Ingredient lists are mandatory; missing lists block publication."
        },
        {
          "condition": "Seeker abuse of returns (used product)",
          "response": "Policy requires unopened/unused; evidence photo for returns."
        },
        {
          "condition": "Home visit lacks safe space or hygiene",
          "response": "The Provider may decline; the Seeker is informed."
        },
        {
          "condition": "Provider recommends harmful or unregulated remedies",
          "response": "Reported and enforced."
        }
      ],
      "enhancers": [
        "Personalised skincare routine builder with reminders.",
        "Sample sizes and first-time bundles.",
        "Beauty community posts with Provider tips (moderated)."
      ],
      "postConditions": [
        "Service/product orders with ingredient and batch records and outcomes exist."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-029",
        "UC-034"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-COSM"
      ],
      "coreRules": [
        "R-02",
        "R-06",
        "R-08",
        "R-09"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-034",
      "title": "Smart Medical Services (Paramedic Home Visits, TeleConsultations, Triage & Escalation)",
      "part": "Part VII",
      "partTitle": "Services (Category B)",
      "module": "care-service",
      "primaryActor": "Patient (Seeker) or Guardian",
      "stakeholders": "Patient; Guardian; Paramedic / Licensed Health Professional; Care Service; Clinical Governance Lead; Safety Desk; Emergency Services; Partner Facilities (clinics, labs, pharmacies)",
      "appliesTo": "Category B7 — Smart medical services (and Job Offers: paramedics)",
      "purpose": "Dextro offers non-emergency medical services through licensed professionals: paramedic home visits (vitals checks, wound care, injections ordered by a prescriber, post-discharge care, health screenings), teleconsultations, referrals to partner facilities and lab sample collection. It is not an emergency service. A triage step ensures that urgent symptoms are redirected to emergency care rather than a booking. Clinical records are protected as sensitive personal data. Dextro does not practise medicine; licensed Providers do, within their scope.",
      "preconditions": [
        "Providers hold valid registration with the relevant health regulator and indemnity cover (V1/V2/V3).",
        "Clinical Governance Lead has approved the service catalogue, scope limits and protocols.",
        "Patient consent for health-data processing is obtained."
      ],
      "successGuarantees": [
        "An emergency check appears first: red-flag symptoms (e.g., chest pain, difficulty breathing, severe bleeding, stroke signs, seizures, suspected poisoning, severe injury) trigger a prominent instruction to call emergency services immediately; the booking flow does not proceed for emergencies.",
        "The service catalogue lists only what the Provider is licensed and equipped to do; scope-of-practice rules are enforced in listings.",
        "Visits include identity confirmation, consent, vitals/assessment, treatment per orders or protocols, and a visit note stored in a secure record.",
        "Prescription-based services (e.g., injections, dressings) require a valid prescription or order from a licensed prescriber, verified by the Provider; Dextro does not allow diagnosis or prescribing by nonqualified Providers.",
        "Tele-consultations follow UC-014 with clinical-grade privacy; no recording by default.",
        "Referral pathways to labs, pharmacies and clinics are offered; the patient decides.",
        "Equipment, sterile supplies and sharps disposal follow protocols; infection control is mandatory."
      ],
      "minimalGuarantees": [
        "Dextro never replaces emergency care; any indication of an emergency leads to emergency instructions first and the Safety Desk follow-up.",
        "Providers practise only within their licensed scope; scope breaches are enforced immediately.",
        "Clinical records are accessible only to the patient, the treating Provider and authorised clinical governance; they are never used for marketing.",
        "Pricing stays within band; consumables are listed at cost.",
        "Clinical outcomes are the licensed Provider's professional responsibility; Dextro Assurance does not cover clinical outcomes (UC-019)."
      ],
      "trigger": "A patient selects Medical Services and starts triage, or a clinician refers a patient for follow-up care.",
      "actors": [
        {
          "actor": "Patient",
          "role": "Seeks care; consents."
        },
        {
          "actor": "Guardian",
          "role": "Consents for minors or dependants."
        },
        {
          "actor": "Paramedic / Licensed Provider",
          "role": "Assesses and treats within scope."
        },
        {
          "actor": "Clinical Governance Lead",
          "role": "Approves protocols, audits quality."
        },
        {
          "actor": "Care Service",
          "role": "Triage, scheduling, records."
        },
        {
          "actor": "Safety Desk",
          "role": "Handles escalation."
        },
        {
          "actor": "Emergency Services",
          "role": "Respond to emergencies."
        },
        {
          "actor": "Partner Facilities",
          "role": "Labs, pharmacies, clinics."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Patient opens Medical Services; the triage screen asks about red-flag symptoms and presents emergency instructions if any apply."
        },
        {
          "step": "2",
          "action": "If no red flags, the patient describes the need (e.g., blood-pressure monitoring, wound dressing, postsurgery care, injection, vaccination schedule, elderly care)."
        },
        {
          "step": "3",
          "action": "The Care Service filters Providers by licence scope, language, gender preference and availability."
        },
        {
          "step": "4",
          "action": "The patient books a home visit or tele-consult and funds escrow (UC-009)."
        },
        {
          "step": "5",
          "action": "Before the visit, the patient completes a short history form and uploads any prescription."
        },
        {
          "step": "6",
          "action": "The Provider verifies identity, consent and prescription, performs the assessment/treatment and records vitals and notes."
        },
        {
          "step": "7",
          "action": "The Provider provides aftercare advice and, if needed, a referral; the patient may book a follow-up."
        },
        {
          "step": "Step",
          "action": "Action"
        },
        {
          "step": "8",
          "action": "Escrow releases on visit completion; a restricted-content feedback form is offered."
        },
        {
          "step": "9",
          "action": "The visit note is stored securely; the patient can access or export it."
        }
      ],
      "altFlows": [
        {
          "label": "A: Red-Flag Condition Found During a Visit",
          "detail": "The Provider stabilises as per protocol, calls emergency services, informs the Safety Desk and escorts to care if safe; the visit is recorded; the fee is released for time spent."
        },
        {
          "label": "B: Prescription Missing or Invalid",
          "detail": "The service requiring it is not performed; the call-out fee rule applies; the patient is guided to a prescriber (tele-consult)."
        },
        {
          "label": "C: Patient Is a Minor or Lacks Capacity",
          "detail": "Guardian consent and presence are required; capacity concerns are escalated to the Safeguarding Lead."
        },
        {
          "label": "D: Infectious Disease Suspected",
          "detail": "Infection control, PPE and public-health notification duties apply as required by law."
        },
        {
          "label": "E: Provider Reaches Their Scope Limit",
          "detail": "Referral to a higher level of care; no outside-scope interventions. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "Medication and appointment reminders in the patient's language.",
        "Family care dashboard for elderly parents (with consent) so diaspora children can coordinate visits.",
        "Health education nuggets and screening reminders."
      ],
      "postConditions": [
        "A medical visit record, consent records and outcomes exist.",
        "Referrals and follow-ups are scheduled if applicable."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-009",
        "UC-013",
        "UC-014",
        "UC-015",
        "UC-017",
        "UC-019",
        "UC-027",
        "UC-040"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-HEALTH"
      ],
      "coreRules": [
        "R-02",
        "R-06",
        "R-07",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-035",
      "title": "Smart Device Repairs (Phone & Laptop) — Diagnosis, Data Privacy, Parts & Warranty",
      "part": "Part VIII",
      "partTitle": "Repairs & Maintenance (Category C)",
      "module": "repairs-catalog",
      "primaryActor": "Seeker",
      "stakeholders": "Seeker; Device Repairer / IT Professional; Rider; Order Service; Escrow Service; Parts Supplier",
      "appliesTo": "Category C1 — Smart device repairs: phone and laptop (and Job Offers: trained repairers and IT professionals)",
      "purpose": "People trust repairers with their photos, messages, banking apps and identity. This use case governs a custody-based, diagnosis-first repair: the Seeker describes the fault, a pickup Rider collects the sealed device (or the Seeker drops off), the repairer diagnoses and quotes within the band, the Seeker approves, the repair is done with disclosed part quality, and the device returns with a warranty. Data privacy and anti-theft controls are embedded throughout.",
      "preconditions": [
        "Repairers are verified V1/V2 (training or certification, bench test) and V3 where home visits occur.",
        "Seeker acknowledges backup and privacy advice before submitting a device."
      ],
      "successGuarantees": [
        "Seeker provides device make/model, symptoms, photos/videos; a smart triage suggests likely causes and a price range (non-binding).",
        "The device is handed over with serial/IMEI capture, passcode handling policy and a condition photo set; the Seeker is advised to back up and sign out of accounts where possible.",
        "Diagnosis fee (credited if repair proceeds) is disclosed; a formal quote lists parts",
        "(original/OEM/aftermarket quality grade) and labour within band; the Seeker approves before any repair beyond diagnosis.",
        "Repair steps are logged; replaced parts are returned if requested; part sources and batch numbers are recorded.",
        "A functional test checklist is completed and photographed; devices return with a warranty period for the repair and replaced parts.",
        "Dextro Assurance covers loss/theft/accident in custody (UC-019) but not pre-existing data loss."
      ],
      "minimalGuarantees": [
        "Repairers are prohibited from accessing personal data (photos, messages, banking apps); device passcodes are used only for testing and are never changed; any data access is a ground for immediate ban.",
        "Stolen-device screening: serial/IMEI is checked against available blocklists; suspect devices are held and reported to authorities.",
        "Devices are never sold, disassembled for parts or swapped; any substitution is a criminal matter.",
        "Quotes are binding unless a Variation is approved in-app."
      ],
      "trigger": "A Seeker selects Phone or Laptop Repair and describes the fault.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Submits device, approves quote."
        },
        {
          "actor": "Device Repairer / IT Professional",
          "role": "Diagnoses, repairs, tests."
        },
        {
          "actor": "Rider",
          "role": "Collects and returns the device sealed."
        },
        {
          "actor": "Order Service",
          "role": "Repair lifecycle."
        },
        {
          "actor": "Escrow Service",
          "role": "Diagnosis and repair components."
        },
        {
          "actor": "Parts Supplier",
          "role": "Provides parts with traceability."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker describes the problem and uploads photos/video; the system suggests probable causes and price ranges."
        },
        {
          "step": "2",
          "action": "Seeker chooses a repairer and funds the diagnosis fee into escrow; selects pickup or drop-off."
        },
        {
          "step": "3",
          "action": "The Rider collects the device sealed, capturing IMEI/serial and condition photos; the Seeker confirms with a code."
        },
        {
          "step": "4",
          "action": "The repairer logs receipt, verifies the seal and serial, and diagnoses."
        },
        {
          "step": "5",
          "action": "The repairer issues a quote with parts quality and labour; the Seeker approves or declines (UC-010)."
        },
        {
          "step": "6",
          "action": "On approval, the Seeker funds the repair components; the repairer completes the repair and test checklist."
        },
        {
          "step": "7",
          "action": "The repairer marks Ready; the Seeker books the return leg; the device is delivered; the Seeker verifies functions with a quick checklist."
        },
        {
          "step": "8",
          "action": "Escrow releases; warranty record is created; the review is requested."
        }
      ],
      "altFlows": [
        {
          "label": "A: Seeker Declines the Quote",
          "detail": "The device is returned; the diagnosis fee is paid; return leg is booked."
        },
        {
          "label": "B: Repair Not Possible or Uneconomic",
          "detail": "A written report; the Seeker pays the diagnosis fee only; options for trade-in/recycling are offered."
        },
        {
          "label": "C: Additional Fault Found During Repair",
          "detail": "Variation approval; no further work without consent."
        },
        {
          "label": "D: Device Has a Lock (iCloud/FRP) the Seeker Cannot Prove Ownership For",
          "detail": "The repairer declines; proof of purchase is requested; suspected theft is escalated."
        },
        {
          "label": "E: Warranty Return",
          "detail": "Free re-repair within the period if the same fault recurs; physical or liquid damage voids unless otherwise agreed."
        }
      ],
      "edgeCases": [
        {
          "condition": "Device returned with scratches or missing parts",
          "response": "Intake/outtake photo comparison decides; Assurance and UC-017."
        },
        {
          "condition": "Seeker alleges data was accessed",
          "response": "Audit logs and the repairer's statement; a forensic check if warranted; serious breaches lead to bans and law-enforcement referral."
        },
        {
          "condition": "Parts shortage leads to a long wait",
          "response": "The Seeker is notified; may cancel without penalty if beyond the promised time."
        },
        {
          "condition": "Aftermarket screen causes touch issues",
          "response": "Part grade disclosure ensures informed consent; remedy per warranty."
        },
        {
          "condition": "Seeker wants the device returned unrepaired because of price",
          "response": "Allowed; diagnosis fee applies."
        },
        {
          "condition": "Device is water-damaged and fails on return",
          "response": "Pre-repair disclosure of risk and a no-fix/no-fee option if agreed."
        },
        {
          "condition": "Seeker asks for data recovery",
          "response": "Separate specialist service with explicit consent, NDA and higher fees."
        }
      ],
      "enhancers": [
        "Live repair tracker with photos of key steps.",
        "Maintenance reminders (battery health, storage) and loyalty perks for repeat Seekers.",
        "Trade-in/recycle option and e-waste education."
      ],
      "postConditions": [
        "Repair record with custody log, diagnosis, quote, parts, tests and warranty exists."
      ],
      "relatedUcs": [
        "UC-002",
        "UC-009",
        "UC-010",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY",
        "COMP-TRADE"
      ],
      "coreRules": [
        "R-02",
        "R-03",
        "R-04",
        "R-08",
        "R-09",
        "R-10",
        "R-11",
        "R-12"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-036",
      "title": "Smart Automobile Repairs (Mobile Mechanic, Garage Repair, Diagnostics & Towing)",
      "part": "Part VIII",
      "partTitle": "Repairs & Maintenance (Category C)",
      "module": "repairs-catalog",
      "primaryActor": "Seeker (vehicle owner/driver)",
      "stakeholders": "Seeker; Auto-Mechanic (Fitter); Garage Owner; Tow Operator; Order Service; Escrow Service; Parts Supplier",
      "appliesTo": "Category C2 — Smart automobile repairs (and Job Offers: qualified automechanics/fitters)",
      "purpose": "A broken vehicle is a stressful, costly and sometimes dangerous event, and few services suffer more from information asymmetry. Dextro provides diagnosis-first, quote-approved, milestone-escrowed repair, with options for mobile mechanics (roadside and home), garage repair, and towing. Safety-critical repairs (brakes, steering, tyres) have additional checks. Parts are traceable and quality-graded.",
      "preconditions": [
        "Mechanics and garages are verified (V1/V2: trade certification and bench/diagnostic test; garage registration where applicable).",
        "Seeker provides vehicle details (make, model, year, plate, symptoms) and ownership/authorisation."
      ],
      "successGuarantees": [
        "A triage step captures symptoms, warning lights (photo), mileage and urgency; unsafe conditions (smoke, brake failure, fuel leak) show safety guidance and tow options first.",
        "Roadside assistance: nearby mobile mechanics respond with ETA; a call-out fee is disclosed and funded in escrow; simple fixes (jump-start, tyre change) can be done on the spot.",
        "Garage repair: diagnosis (fee credited), written quote with parts (OEM/aftermarket/used, with grades) and labour within band, timeline and warranty; Seeker approves before work starts.",
        "Vehicle custody: condition photos, odometer, fuel level and personal belongings are recorded at dropoff; key handling protocols apply.",
        "Parts: invoices and part numbers are recorded; replaced parts can be returned to the Seeker.",
        "Milestones: diagnosis, parts procurement, repair, road test; escrow released accordingly; retention held for a short snag period.",
        "Warranty by repair type (e.g., 30–90 days or distance); safety-critical repairs include a safety inspection note."
      ],
      "minimalGuarantees": [
        "No work beyond the approved quote without a Variation approval, except documented safety-critical emergency stops.",
        "Vehicle theft prevention: vehicle ownership/authorisation is verified; unusual patterns (e.g., repeated plates under different Seekers) are flagged.",
        "Mechanics must not use the Seeker's vehicle for personal purposes; telematics or mileage checks detect abuse.",
        "Test drives are limited to a disclosed distance and recorded."
      ],
      "trigger": "A Seeker selects Auto Repair, Roadside Help or Towing.",
      "actors": [
        {
          "actor": "Seeker",
          "role": "Describes the issue and approves quotes."
        },
        {
          "actor": "Auto-Mechanic / Garage",
          "role": "Diagnoses and repairs."
        },
        {
          "actor": "Tow Operator",
          "role": "Moves the vehicle safely."
        },
        {
          "actor": "Order Service",
          "role": "Repair lifecycle."
        },
        {
          "actor": "Escrow Service",
          "role": "Component releases."
        },
        {
          "actor": "Parts Supplier",
          "role": "Provides traceable parts."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Seeker captures vehicle details and symptoms; the system suggests the likely system affected and an urgency level."
        },
        {
          "step": "2",
          "action": "Seeker picks a mobile mechanic, a garage or a tow; the call-out or tow fee is funded."
        },
        {
          "step": "3",
          "action": "The mechanic/tow arrives; check-in and vehicle condition photos are recorded (UC-013)."
        },
        {
          "step": "4",
          "action": "Diagnosis is done; the quote is issued with parts grades and labour within band (UC-010)."
        },
        {
          "step": "5",
          "action": "Seeker approves and funds the repair components; parts are purchased with receipts."
        },
        {
          "step": "6",
          "action": "Repair is performed with milestone photos; a road test is logged."
        },
        {
          "step": "7",
          "action": "Seeker inspects and signs off; the vehicle is returned or collected; keys and belongings are returned with a checklist."
        },
        {
          "step": "8",
          "action": "Escrow and retention release per rules; warranty record is created; review requested."
        }
      ],
      "altFlows": [
        {
          "label": "A: Roadside Emergency (highway breakdown, accident)",
          "detail": "Safety first: advise hazard lights, safe spot, emergency services if injuries; nearest verified mechanic/tow dispatched; Safety Desk monitors vulnerable situations (night, lone traveller)."
        },
        {
          "label": "B: Mechanic Can't Fix On Site",
          "detail": "The vehicle is towed to a partner garage with a new quote; the call-out fee is credited if the repair proceeds."
        },
        {
          "label": "C: Seeker Wants Used or Cheaper Parts",
          "detail": "Options and safety implications are disclosed; informed consent is recorded."
        },
        {
          "label": "D: Vehicle Is Financed/Leased",
          "detail": "The Seeker confirms permission where required; warranties may be impacted."
        },
        {
          "label": "E: Garage Holds a Vehicle Over a Payment Dispute",
          "detail": "Not allowed to retain the vehicle without a documented dispute process; UC-017 prioritised; escalated to law enforcement if wrongful retention occurs. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "Maintenance reminders (service interval, insurance, roadworthy) and a digital service history.",
        "A simple vehicle health scorecard after each visit.",
        "Loyalty perks and membership for roadside assistance."
      ],
      "postConditions": [
        "A repair record with custody log, parts, tests, warranty and payouts exists."
      ],
      "relatedUcs": [
        "UC-009",
        "UC-010",
        "UC-011",
        "UC-013",
        "UC-015",
        "UC-017",
        "UC-019",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-ROAD"
      ],
      "coreRules": [
        "R-02",
        "R-03",
        "R-04",
        "R-07",
        "R-08",
        "R-10"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-037",
      "title": "Admin, Compliance & Category Configuration (Bands, Tiers, Templates & Policies)",
      "part": "Part IX",
      "partTitle": "Platform Governance, Trust & Privacy",
      "module": "admin-service",
      "primaryActor": "Platform Administrator",
      "stakeholders": "Administrator; Category Operations Lead; Compliance Officer; Finance; Legal Counsel; Clinical Governance Lead; Safeguarding Lead",
      "appliesTo": "All categories",
      "purpose": "Dextro spans education, services, repairs and healthcare, and its rules differ by category. This use case is the control room: it lets authorised staff configure price bands, commission rates, verification tiers, cancellation tiers, warranty periods, milestone templates, safety rules and regulatory notices per category, with approvals, versioning and an audit trail so that nothing changes silently and nothing is hard-coded.",
      "preconditions": [
        "The Administrator is authenticated with role-based permissions and multi-factor authentication.",
        "A change-approval workflow (maker-checker) is configured."
      ],
      "successGuarantees": [
        "Every configurable item is versioned with effective dates; changes to money, safety or verification rules require two-person approval.",
        "Price bands are set per category, per delivery mode and, where needed, per city; the initial values are in Appendix E and must be validated by market research before launch.",
        "Verification tier requirements are set per category (Appendix D), including which credentials, which registries and which clearance checks.",
        "Policy changes include impact previews (how many Providers, listings and open engagements are affected) before publishing.",
        "Regulatory notices (e.g., licence rule changes, curriculum changes) can be pushed to affected Providers with deadlines.",
        "All changes are logged immutably and can be rolled back by a new version."
      ],
      "minimalGuarantees": [
        "No change applies retroactively to funded engagements; they honour the rules effective at funding.",
        "No single administrator can alter commission, bands or clearance rules alone.",
        "Admin actions on sensitive data are restricted, logged and reviewed.",
        "Emergency safety changes (e.g., suspending a service category) can be applied immediately by designated roles and reviewed afterward."
      ],
      "trigger": "An authorised user opens the Admin console and selects a configuration area.",
      "actors": [
        {
          "actor": "Administrator",
          "role": "Proposes configuration changes."
        },
        {
          "actor": "Approver (second person)",
          "role": "Reviews and approves."
        },
        {
          "actor": "Compliance Officer",
          "role": "Ensures regulatory alignment."
        },
        {
          "actor": "Category Operations Lead",
          "role": "Provides operational input."
        },
        {
          "actor": "Admin Service",
          "role": "Stores versions, applies effective dates, logs audit."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "Administrator selects a category and configuration area (bands, tiers, templates, policies)."
        },
        {
          "step": "2",
          "action": "The system shows current values, history and impact preview for a proposed change."
        },
        {
          "step": "3",
          "action": "Administrator submits the change with justification and effective date."
        },
        {
          "step": "4",
          "action": "Approver reviews and approves or rejects with comments."
        },
        {
          "step": "5",
          "action": "On approval, the system schedules the change; affected users are notified with notice periods where required."
        },
        {
          "step": "6",
          "action": "At the effective time, the new configuration activates."
        },
        {
          "step": "7",
          "action": "The audit log records who, what, when, why and the diff."
        },
        {
          "step": "8",
          "action": "Monitoring dashboards track effects (price changes, supply, conversions, disputes)."
        }
      ],
      "altFlows": [
        {
          "label": "A: Change Would Break Funded Engagements",
          "detail": "The system blocks the change or applies it only to future engagements."
        },
        {
          "label": "B: Regulatory Emergency (e.g., licence rule change, public-health directive)",
          "detail": "A fast-track change with post-hoc approval within a defined window."
        },
        {
          "label": "C: Provider Requests a Band Exception",
          "detail": "A Support ticket with evidence; the decision is logged; exceptions are time-bound."
        },
        {
          "label": "D: Configuration Error Detected After Publishing",
          "detail": "Rollback by publishing a new version; affected parties are informed."
        }
      ],
      "edgeCases": [
        {
          "condition": "Band is tightened below some Providers' current prices",
          "response": "Providers receive notice; prices re-validated on next edit; existing funded engagements unaffected."
        },
        {
          "condition": "Commission is changed for a category",
          "response": "Applies from effective date to new engagements; shown transparently."
        },
        {
          "condition": "Admin attempts to approve own change",
          "response": "Blocked."
        },
        {
          "condition": "Admin account compromised",
          "response": "MFA, session monitoring, auto-lock and immediate revocation procedures."
        },
        {
          "condition": "Different cities need different bands",
          "response": "City-level overrides with fallback to the national band."
        },
        {
          "condition": "New category launched",
          "response": "Template cloning, tier selection, and legal review before activation."
        }
      ],
      "enhancers": [
        "Dashboards that show category health and Provider/Seeker satisfaction to guide decisions.",
        "Experiments (A/B) tooling for non-sensitive UX features.",
        "A changelog visible to Providers explaining updates in simple language."
      ],
      "postConditions": [
        "A versioned, audited configuration state exists and is the single source for services."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-004",
        "UC-006",
        "UC-009",
        "UC-010",
        "UC-012",
        "UC-017",
        "UC-018",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-PAY"
      ],
      "coreRules": [
        "R-01",
        "R-04"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-038",
      "title": "Fraud, Off-Platform Leakage & Account Enforcement (Warnings, Suspension, Ban & Appeal)",
      "part": "Part IX",
      "partTitle": "Platform Governance, Trust & Privacy",
      "module": "trust-service",
      "primaryActor": "Trust & Safety Analyst",
      "stakeholders": "Analyst; Provider; Seeker; Rider; Compliance Team; Law Enforcement; Appeals Panel",
      "appliesTo": "All categories",
      "purpose": "A trusted marketplace needs consistent, fair enforcement. This use case detects and handles fraud (fake accounts, review rings, payment fraud, stolen devices), off-platform leakage (taking clients or payments outside Dextro to dodge fees and protections), safety violations and policy breaches. Enforcement is graduated, evidence-based and appealable, with a bias to education for first, minor lapses and swift action for serious harm.",
      "preconditions": [
        "• Detection signals are configured; enforcement policy tiers are defined (UC-037)."
      ],
      "successGuarantees": [
        "Detection combines rules and models: duplicate identities, device farms, abnormal cancellations, payment anomalies, contact-sharing in chat, repeated off-platform payment requests, review manipulation, geo-spoofing, suspicious device serials.",
        "Alerts create cases with evidence and risk scores for analyst review; no sanction is automatic for serious cases without human review.",
        "Graduated actions: educational nudge, warning, temporary restriction, suspension, permanent ban; immediate suspension is reserved for safety and criminal risk.",
        "Both parties receive notice of actions with reasons (without exposing reporter identity), a clear appeal route and timelines.",
        "Appeals are reviewed by someone other than the original analyst within a disclosed time.",
        "Criminal conduct is referred to law enforcement with the Guarantor record when appropriate (UC019)."
      ],
      "minimalGuarantees": [
        "No Provider or Seeker is sanctioned on a model score alone for serious actions; human review is required.",
        "Reporters are protected from retaliation; their identity is not disclosed to the subject.",
        "Enforcement is consistent and logged; similar cases receive similar outcomes.",
        "Banned persons cannot re-register with the same identity, device or Guarantor patterns."
      ],
      "trigger": "A detection alert, user report, dispute outcome or audit finding creates an enforcement case.",
      "actors": [
        {
          "actor": "Trust & Safety Analyst",
          "role": "Investigates and decides."
        },
        {
          "actor": "Provider / Seeker / Rider",
          "role": "Subject or reporter."
        },
        {
          "actor": "Compliance Team",
          "role": "Handles policy and legal escalations."
        },
        {
          "actor": "Appeals Panel",
          "role": "Reviews contested decisions."
        },
        {
          "actor": "Law Enforcement",
          "role": "Handles criminal referrals."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "A detection signal or report creates a case with evidence attached."
        },
        {
          "step": "2",
          "action": "The analyst reviews evidence and context, and may contact the subject for their account."
        },
        {
          "step": "3",
          "action": "The analyst determines the outcome using the enforcement matrix."
        },
        {
          "step": "4",
          "action": "The system applies the action (e.g., restriction, suspension), adjusts open engagements and notifies the subject with reasons and appeal steps."
        },
        {
          "step": "5",
          "action": "Affected counterparties are protected (refunds, replacements, reassignments)."
        },
        {
          "step": "6",
          "action": "The subject may appeal within a defined window."
        },
        {
          "step": "7",
          "action": "The Appeals Panel reviews and upholds, modifies or overturns the decision."
        },
        {
          "step": "8",
          "action": "Outcomes feed model training and policy updates."
        }
      ],
      "altFlows": [
        {
          "label": "A: Provider Asks Clients to Pay Cash Directly",
          "detail": "First reported instance: warning and education; repeated or large-scale: suspension; the Seeker receives guidance on safe booking and goodwill credit if they report."
        },
        {
          "label": "B: Suspected Stolen Device or Vehicle",
          "detail": "The item is held safely; law enforcement is informed; the Rider/Provider is protected by the custody log."
        },
        {
          "label": "C: Mass Review Manipulation",
          "detail": "Reviews are quarantined; scores recalculated; participants are sanctioned."
        },
        {
          "label": "D: Subject Is a Minor or Vulnerable Person",
          "detail": "Safeguarding lead involved; sanctions are protective, not punitive."
        },
        {
          "label": "E: Legal Hold or Court Order",
          "detail": "Data is preserved, accounts handled per instruction, with Legal oversight. 9. Edge Cases and System Responses"
        }
      ],
      "edgeCases": [],
      "enhancers": [
        "Clear, kind language in warnings and a \"how to get back on track\" guide.",
        "A transparency report summarising enforcement trends.",
        "A rewards system for users who report genuine issues responsibly."
      ],
      "postConditions": [
        "A case record with evidence, decision, action and appeal outcome exists."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-002",
        "UC-008",
        "UC-016",
        "UC-017",
        "UC-019",
        "UC-020",
        "UC-037"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-SAFE"
      ],
      "coreRules": [
        "R-11"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-039",
      "title": "Provider Growth, Training, Career Pathways & Retention",
      "part": "Part IX",
      "partTitle": "Platform Governance, Trust & Privacy",
      "module": "talent-service",
      "primaryActor": "Provider",
      "stakeholders": "Provider; Rider; Talent Service; Trainers; Partner Institutions; Financial Partners",
      "appliesTo": "All categories",
      "purpose": "Providers are the heart of Dextro; when they thrive, Seekers get better service. This use case supports them with training, certification, tooling, financing, recognition and career pathways: an apprentice becomes an artisan, a teaching assistant becomes a tutor, a repairer becomes a shop owner. It also feeds the Job Offer pipeline (UC-004) with progression opportunities.",
      "preconditions": [
        "• The Provider has an active account."
      ],
      "successGuarantees": [
        "A personalised growth dashboard shows earnings trends, ratings, skill gaps and recommended learning paths.",
        "Micro-courses and certifications are available (safety, customer service, subject upskilling, business basics) with completion badges that feed Trust Scores where relevant.",
        "Mentorship and apprenticeship matching connect experienced Providers with newcomers; apprentices work under supervision with distinct rates and verification.",
        "Financial tools: advance on earnings (disclosed fee), equipment financing via partners, savings and micro-insurance options.",
        "Recognition: monthly awards, seasonal bonuses, top-tier status with priority in Discovery based only on performance (never payment).",
        "Provider wellbeing: support lines, fatigue and safety nudges, and community forums."
      ],
      "minimalGuarantees": [
        "Training or financing is optional and never a condition of fair access to bookings beyond mandatory safety/quality modules.",
        "Earnings advances are fairly priced and capped; no predatory terms.",
        "Providers can see exactly how performance affects ranking and earnings.",
        "Provider data used for growth analytics is not shared with third parties without consent."
      ],
      "trigger": "A Provider opens the Growth hub or reaches a performance milestone.",
      "actors": [
        {
          "actor": "Provider",
          "role": "Learns, earns badges, accesses tools."
        },
        {
          "actor": "Talent Service",
          "role": "Recommends paths and tracks progress."
        },
        {
          "actor": "Trainers / Partner Institutions",
          "role": "Deliver courses and certifications."
        },
        {
          "actor": "Financial Partners",
          "role": "Provide advances and equipment financing."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "The Provider opens the Growth hub and views insights and recommended actions."
        },
        {
          "step": "2",
          "action": "The Provider selects a course or certification and completes it on the app."
        },
        {
          "step": "3",
          "action": "On completion, a badge is added to the profile and the Provider's ranking factors update where applicable."
        },
        {
          "step": "4",
          "action": "The Provider applies for equipment financing or an earnings advance; eligibility is computed fairly with disclosed terms."
        },
        {
          "step": "5",
          "action": "The Provider may become a mentor or join an apprenticeship pathway."
        },
        {
          "step": "6",
          "action": "The system congratulates milestones and suggests the next step (e.g., add a new service, apply for an advanced job offer)."
        },
        {
          "step": "7",
          "action": "Provider retention is monitored; at-risk Providers receive proactive support."
        }
      ],
      "altFlows": [
        {
          "label": "A: Provider Wants to Open Their Own Studio/Shop",
          "detail": "A guide and templates for business registration, a shop listing in Dextro and partner financing options."
        },
        {
          "label": "B: Provider Burnout or Safety Concerns",
          "detail": "Support, reduced load suggestions, and a pause mode without ranking penalty for a defined time."
        },
        {
          "label": "C: Provider Leaves Dextro",
          "detail": "Offboarding: payout settlement, data export, reference letter, and farewell survey."
        },
        {
          "label": "D: Apprentice Graduates",
          "detail": "Verification upgrade, price band shift and referral rewards for the mentor."
        }
      ],
      "edgeCases": [
        {
          "condition": "Provider relies on financing and cannot repay",
          "response": "Flexible repayment, early support; no harassment."
        },
        {
          "condition": "Fake certificates uploaded",
          "response": "Verified at source; enforcement."
        },
        {
          "condition": "Mentor exploits an apprentice",
          "response": "Reports and safeguards; mentorship suspended."
        },
        {
          "condition": "Language barriers in training",
          "response": "Multilingual and audio courses."
        },
        {
          "condition": "Edge Case / Condition",
          "response": "System Response"
        },
        {
          "condition": "Limited data/time to train",
          "response": "Offline modules and paid training time credits where available."
        }
      ],
      "enhancers": [
        "Celebratory milestones and shareable badges.",
        "Peer communities by trade or subject and annual Dextro Awards.",
        "Transparent income calculators showing the impact of new skills."
      ],
      "postConditions": [
        "Learning, badge, financing and mentorship records exist; retention actions are logged."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-004",
        "UC-005",
        "UC-008",
        "UC-020",
        "UC-021"
      ],
      "compliancePacks": [
        "COMP-DATA",
        "COMP-LABOUR"
      ],
      "coreRules": [
        "R-05"
      ],
      "regulatoryNotes": ""
    },
    {
      "id": "UC-040",
      "title": "Privacy, Consent Management & Data Subject Rights (Access, Correction, Export, Closure)",
      "part": "Part IX",
      "partTitle": "Platform Governance, Trust & Privacy",
      "module": "privacy-service",
      "primaryActor": "Any account holder",
      "stakeholders": "Account holder; Guardian; Data Protection Officer; Privacy Service; Compliance Team; Regulator (Data Protection Commission)",
      "appliesTo": "All categories",
      "purpose": "Dextro processes sensitive personal data: national IDs, biometrics, children's learning records, therapy and health information, locations, device contents and payment details. This use case provides granular consents, transparent notices, and the rights to access, correct, export, restrict, object and erase data, plus account closure that respects legal retention, safeguarding and financial-audit duties.",
      "preconditions": [
        "• The user is authenticated; additional verification is required for high-risk requests."
      ],
      "successGuarantees": [
        "A privacy centre shows what data is held, why, who can see it and how long it is retained; consents are granular and revocable (marketing, location sharing, recording, analytics, health data).",
        "Sensitive categories (health, counselling, children's data) have separate, explicit consents and stricter access controls with all access logged.",
        "Data export is delivered in a portable format within a disclosed period; correction requests are processed or explained.",
        "Account closure: soft-close with a cooling-off period; data erased or anonymised unless retention is legally or safety required (financial records, safeguarding cases, enforcement history, Guarantor records); the user is told exactly what is kept and why.",
        "Guardians control the data of minors; at age of majority, the former minor is given control and a notice.",
        "Data breaches are handled per policy with timely notifications to affected persons and the regulator."
      ],
      "minimalGuarantees": [
        "Sensitive data is never used for advertising or sold to third parties.",
        "Retention periods are minimal and documented; expired data is purged automatically.",
        "Cross-border transfers (e.g., diaspora sponsors, cloud hosting) comply with applicable law and safeguards.",
        "Requests are never ignored; refusal is explained with the legal basis and a route to complain."
      ],
      "trigger": "A user opens Privacy Settings, changes a consent, or requests export/correction/closure; or a breach/regulatory request occurs.",
      "actors": [
        {
          "actor": "Account Holder",
          "role": "Exercises data rights."
        },
        {
          "actor": "Guardian",
          "role": "Manages minors' data."
        },
        {
          "actor": "Privacy Service",
          "role": "Executes consent and rights workflows."
        },
        {
          "actor": "Data Protection Officer",
          "role": "Oversees compliance and breaches."
        },
        {
          "actor": "Compliance Team",
          "role": "Handles legal holds and retention exceptions."
        },
        {
          "actor": "Regulator",
          "role": "Receives notifications and complaints as required."
        }
      ],
      "mainFlow": [
        {
          "step": "1",
          "action": "The user opens the Privacy Centre and views data categories and consents."
        },
        {
          "step": "2",
          "action": "The user changes a consent or requests export/correction/closure."
        },
        {
          "step": "3",
          "action": "The system authenticates the request (extra verification for export/closure)."
        },
        {
          "step": "4",
          "action": "The Privacy Service compiles or modifies the data and checks retention duties and legal holds."
        },
        {
          "step": "5",
          "action": "The user receives the export, confirmation of correction, or closure schedule with explanation of retained data."
        },
        {
          "step": "6",
          "action": "Third parties (processors) are instructed to follow where applicable."
        },
        {
          "step": "7",
          "action": "The system logs the request, actions taken and timelines for audit."
        },
        {
          "step": "8",
          "action": "After the cooling-off period, deletion or anonymisation executes and the user is notified."
        }
      ],
      "altFlows": [
        {
          "label": "A: Closure Requested With Open Engagements or Disputes",
          "detail": "Closure is deferred until engagements settle; the user can still restrict marketing and visibility immediately."
        },
        {
          "label": "B: Provider Requests Erasure but Has an Active Safeguarding or Enforcement Case",
          "detail": "Data is retained under legal basis; the Provider is told what and why."
        },
        {
          "label": "C: Guardian and Child Disagree on Data Use",
          "detail": "The Safeguarding Lead and DPO assess the child's best interests under policy."
        },
        {
          "label": "D: Third-Party Data Request (police, court)",
          "detail": "Verified legal order only; Legal review; minimal disclosure; user notified unless prohibited."
        },
        {
          "label": "E: Breach Occurs",
          "detail": "Containment, assessment, notifications to affected users and the regulator, and remediation."
        }
      ],
      "edgeCases": [
        {
          "condition": "User forgets login and requests export",
          "response": "Alternative verification via ID and live selfie."
        },
        {
          "condition": "Request from someone impersonating the user",
          "response": "Strong verification; suspicious attempts are flagged."
        },
        {
          "condition": "Deceased user's family requests data",
          "response": "A documented process with legal proof; sensitive data restrictions apply."
        },
        {
          "condition": "Voice recordings or session recordings",
          "response": "Deleted per retention schedule or on consent withdrawal unless legally required."
        },
        {
          "condition": "User revokes location consent midengagement",
          "response": "The service continues with fallbacks; safety features explain limitations."
        },
        {
          "condition": "Guarantor requests removal after Provider closure",
          "response": "Retained for the legal period; contact details restricted."
        }
      ],
      "enhancers": [
        "A friendly privacy dashboard with clear toggles and plain-language explanations.",
        "\"Privacy checkups\" a few times a year with one-tap actions.",
        "Transparency into who accessed data and why (for sensitive records)."
      ],
      "postConditions": [
        "Consents, rights requests, closures and breach records are auditable."
      ],
      "relatedUcs": [
        "UC-001",
        "UC-003",
        "UC-014",
        "UC-027",
        "UC-034",
        "UC-038"
      ],
      "compliancePacks": [
        "COMP-DATA"
      ],
      "coreRules": [
        "R-06",
        "R-12"
      ],
      "regulatoryNotes": ""
    }
  ],
  "appendices": {
    "verificationTiers": [
      {
        "tier": "V1 — Standard (all Providers and Riders)",
        "guarantee": "Identity, location, Guarantor",
        "requires": "Ghana Card with live-selfie match (or passport plus residence/work permit for non-citizens); a location-identity proof; and a mandatory Guarantor (name, phone, Ghana Card number, relationship, address) confirmed by SMS/app link and call. The Guarantor is never waived, however strong the other evidence. Riders add phone reachability and vehicle/licence checks."
      },
      {
        "tier": "V2 — Credential (categoryspecific)",
        "guarantee": "Competence",
        "requires": "Degree/transcript for tutors and counsellors (psychology degree and supervision evidence for counsellors); trade certificate or verified portfolio plus references for artisans; professional registration and indemnity for medical Providers; bench or practical test for repairers and stylists; credential expiry tracked with reminders."
      },
      {
        "tier": "V3 — Safeguarding & Clearance",
        "guarantee": "Suitability for sensitive access",
        "requires": "Clearance check and safeguarding briefing for categories involving minors, homes, clinical care, counselling or vulnerable adults, plus code-of-conduct acceptance and, for some roles, periodic re-checks."
      },
      {
        "tier": "Seeker standard",
        "guarantee": "Phone verification",
        "requires": "OTP-verified phone and address; guardian verification when a minor is involved; sponsor/payer rules (UC-003)."
      }
    ],
    "glossary": [
      {
        "concept": "Seeker",
        "definition": "Any person or household who books a service on Dextro; may also be a Guardian, Sponsor or learner."
      },
      {
        "concept": "Provider",
        "definition": "A verified professional who delivers a service (tutor, counsellor, artisan, stylist, paramedic, repairer, etc.)."
      },
      {
        "concept": "Rider",
        "definition": "A verified courier who carries items between Seeker and Provider on separate, separately paid legs."
      },
      {
        "concept": "Guardian / Dependant / Sponsor",
        "definition": "A Guardian authorises services for a minor or vulnerable adult (the Dependant); a Sponsor pays for a service received by someone else."
      },
      {
        "concept": "Engagement",
        "definition": "Any booked unit of work on Dextro. Five archetypes: Session, Programme, Appointment, Custody Order, Quoted Job."
      },
      {
        "concept": "Session",
        "definition": "A single time-based engagement (a tutoring, ESL, adult-education or counselling session; a tele-consultation)."
      },
      {
        "concept": "Programme",
        "definition": "A multi-session plan with a schedule and instalments (a term of home schooling, a course, a lesson package)."
      },
      {
        "concept": "Appointment",
        "definition": "A fixed-time service with a defined scope (salon, beauty, paramedic visit, cleaning visit)."
      },
      {
        "concept": "Custody Order",
        "definition": "An engagement in which an item is handed over and returned (laundry, garments, devices, beauty products), usually with Rider legs."
      },
      {
        "concept": "Quoted Job",
        "definition": "Work priced after assessment and paid by milestone with variations and retention (artisans, landscape, repairs)."
      },
      {
        "concept": "Escrow",
        "definition": "A Seeker's payment held by the Escrow Service and released per component on its own verified trigger."
      },
      {
        "concept": "Release Trigger",
        "definition": "The verified event that moves a component out of escrow: session completed, appointment completed, intake confirmed, delivery confirmed, milestone certified, programme period completed."
      },
      {
        "concept": "Retention",
        "definition": "A small portion of a Quoted Job held until a snag period passes or the Seeker signs off."
      },
      {
        "concept": "Variation",
        "definition": "An in-app, Seeker-approved change in scope and price; nothing beyond the quote is done or paid without one (except documented safety stops)."
      },
      {
        "concept": "Price Band",
        "definition": "The configured minimum and maximum a Provider or Rider may set for a unit of work, by category and mode (Appendix E)."
      },
      {
        "concept": "Platform Commission",
        "definition": "Dextro's share (initially 15%) of a Provider's or Rider's own earnings, deducted at release time; never added on top of the Seeker's price and not charged on passthrough materials."
      },
      {
        "concept": "Three-Guarantee Gate (V1)",
        "definition": "Ghana Card, location-identity proof and a mandatory Guarantor."
      },
      {
        "concept": "Guarantor",
        "definition": "An independent, verified accountability contact whom Dextro, and where a crime is confirmed law enforcement, can seek out."
      },
      {
        "concept": "Trust Score",
        "definition": "A continuously recalculated rating built from genuine reviews, punctuality, completion, disputes and verification depth, driving Discovery ranking."
      },
      {
        "concept": "Dextro Assurance",
        "definition": "Platform-funded protection for lost, stolen or damaged items, accidental property damage and workmanship defects; excludes clinical outcomes."
      },
      {
        "concept": "Safety Desk",
        "definition": "The staffed team that responds to SOS alerts and safeguarding reports."
      },
      {
        "concept": "Care Pathway",
        "definition": "The defined routes in counselling and medical services for risk screening, crisis escalation, referral and sensitive-record handling."
      },
      {
        "concept": "Job Offer",
        "definition": "A published recruitment opportunity by category and city that leads through assessment and offer into Provider verification."
      }
    ],
    "crudMatrix": [
      {
        "entity": "Provider Identity Record (V1/V2/V3)",
        "create": "Provider (UC-001)",
        "read": "Provider; Compliance; Discovery (status only)",
        "update": "Identity Service only (re-verificationgated)",
        "delete": "Never hard-deleted; closure retains history"
      },
      {
        "entity": "Rider Identity Record (incl. rate)",
        "create": "Rider (UC-002)",
        "read": "Rider; Compliance; Dispatch (status, rate)",
        "update": "Identity Service; Rider (own rate, band-validated)",
        "delete": "Never hard-deleted"
      },
      {
        "entity": "Guarantor Record",
        "create": "Provider/Rider, always (UC-001/002)",
        "read": "Compliance; Law Enforcement on confirmed offence",
        "update": "Never edited; replacement is a new record",
        "delete": "Never deleted"
      },
      {
        "entity": "Job Offer",
        "create": "Talent Manager (UC004)",
        "read": "Public; Talent team",
        "update": "Talent Manager (versioned)",
        "delete": "Closed/archived; history retained"
      },
      {
        "entity": "Application & Assessment",
        "create": "Applicant (UC-005)",
        "read": "Applicant; Talent team; Assessor",
        "update": "Assessor/Talent Manager",
        "delete": "Retention-limited; purged per schedule"
      },
      {
        "entity": "Seeker Profile",
        "create": "Seeker (UC-003)",
        "read": "Seeker; Order Service (scoped)",
        "update": "Seeker (self-service)",
        "delete": "Soft closure (UC-040)"
      },
      {
        "entity": "Dependant Profile & Notes",
        "create": "Guardian (UC-003)",
        "read": "Guardian; assigned Provider (need-toknow)",
        "update": "Guardian",
        "delete": "Guardian removal; retained as law requires"
      },
      {
        "entity": "Provider Listing",
        "create": "Provider (UC-006)",
        "read": "Discovery; Seekers (public fields)",
        "update": "Provider (bandvalidated)",
        "delete": "Withdrawn softly; never hard-deleted once referenced"
      },
      {
        "entity": "Engagement (booking)",
        "create": "Seeker (UC-009/010)",
        "read": "Seeker; Provider; Rider; Dispute; Assurance (scoped)",
        "update": "Order Service (logged transitions)",
        "delete": "Never deleted"
      },
      {
        "entity": "Escrow Transaction (per component)",
        "create": "Order Service / system",
        "read": "Seeker; Provider/Rider (own component)",
        "update": "Never edited; reversals are new entries",
        "delete": "Never deleted"
      },
      {
        "entity": "Quote / Variation / Milestone",
        "create": "Provider (UC-010)",
        "read": "Seeker; Provider; Dispute",
        "update": "Provider (new version); Seeker (approval)",
        "delete": "Never deleted"
      },
      {
        "entity": "Session / Visit Record",
        "create": "Provider; system (UC013/014)",
        "read": "Seeker/Guardian; Provider",
        "update": "Provider (notes); system (timers)",
        "delete": "Retained per schedule"
      },
      {
        "entity": "Clinical / Counselling Record",
        "create": "Treating Provider (UC027/034)",
        "read": "Patient; treating Provider; Clinical Governance (audited)",
        "update": "Treating Provider (append/amend with audit)",
        "delete": "Retained per law; patient export rights"
      },
      {
        "entity": "Custody Log (handoffs, seals, serials)",
        "create": "Rider/Provider/Seeker (UC-016)",
        "read": "Parties; Dispute; Assurance; Law Enforcement",
        "update": "Append-only",
        "delete": "Never deleted"
      },
      {
        "entity": "Review / Rating",
        "create": "Seeker/Guardian (UC008)",
        "read": "Public (score and text); subject",
        "update": "Never edited by subject; Compliance for policy violations",
        "delete": "Compliance-only removal (logged)"
      },
      {
        "entity": "Dispute Case",
        "create": "Seeker/Provider (UC017)",
        "read": "Parties; Ombudsman",
        "update": "Dispute Service; Ombudsman",
        "delete": "Never deleted"
      },
      {
        "entity": "Assurance Claim",
        "create": "Seeker/Provider/Rider (UC-019)",
        "read": "Seeker; implicated parties (scoped); Compliance",
        "update": "Insurance Service; Compliance",
        "delete": "Never deleted"
      },
      {
        "entity": "Safety Incident / Safeguarding Case",
        "create": "User; system (UC-015)",
        "read": "Safety Desk; Safeguarding Lead; need-to-know",
        "update": "Safeguarding Lead",
        "delete": "Never deleted; restricted"
      },
      {
        "entity": "Enforcement Case",
        "create": "Analyst; system (UC038)",
        "read": "Analyst; Compliance; subject (summary)",
        "update": "Analyst; Appeals Panel",
        "delete": "Never deleted"
      },
      {
        "entity": "Payout Destination",
        "create": "Provider/Rider (UC018)",
        "read": "Account holder only",
        "update": "Account holder (reverified, cooling-off)",
        "delete": "Holder may remove; history retained"
      },
      {
        "entity": "Referral / Loyalty Ledger",
        "create": "System (UC-020/021)",
        "read": "Owner",
        "update": "System (logged events)",
        "delete": "Never deleted; closure forfeits per terms"
      },
      {
        "entity": "Configuration (bands, tiers, policies)",
        "create": "Administrator (UC037)",
        "read": "Admin; Providers (relevant parts)",
        "update": "Admin with second approver",
        "delete": "Versioned; never overwritten"
      },
      {
        "entity": "Consent & Rights Request",
        "create": "User (UC-040)",
        "read": "User; DPO",
        "update": "System",
        "delete": "Retained for audit"
      }
    ],
    "categories": [
      {
        "category": "A1 Smart private home tuition — virtual / real",
        "archetype": "Session, Programme",
        "delivery": "Virtual; Real (home or venue)",
        "priceUnit": "Per hour; package",
        "tiers": "V1 V2 V3",
        "useCases": "UC-009, 013, 014, 023",
        "jobOffer": "Teachers/instructors, all subjects"
      },
      {
        "category": "A2 Smart home schooling — virtual / real",
        "archetype": "Programme",
        "delivery": "Virtual; Real; hybrid",
        "priceUnit": "Per term/month; per hour",
        "tiers": "V1 V2 V3",
        "useCases": "UC-009, 013, 014, 024",
        "jobOffer": "Teachers/instructors, all subjects"
      },
      {
        "category": "A3 Smart ESL — virtual / real",
        "archetype": "Session, Programme",
        "delivery": "Virtual; Real",
        "priceUnit": "Per hour; group; package",
        "tiers": "V1 V2 (V3 if minors)",
        "useCases": "UC-014, 025",
        "jobOffer": "Teachers/instructors"
      },
      {
        "category": "A4 Smart adult education — virtual / real",
        "archetype": "Programme, Session",
        "delivery": "Virtual; Real",
        "priceUnit": "Per hour; per course",
        "tiers": "V1 V2",
        "useCases": "UC-014, 026",
        "jobOffer": "Teachers/instructors"
      },
      {
        "category": "A5 Smart counselling — virtual / real",
        "archetype": "Session",
        "delivery": "Virtual; Real (safe venue)",
        "priceUnit": "Per session",
        "tiers": "V1 V2 V3 + supervised practice",
        "useCases": "UC-014, 015, 027",
        "jobOffer": "Candidates with a psychology degree"
      },
      {
        "category": "B1 Smart landscape and horticulture",
        "archetype": "Quoted Job; recurring Appointment",
        "delivery": "Real (site)",
        "priceUnit": "Per day/unit + materials; per visit",
        "tiers": "V1 V2 V3",
        "useCases": "UC-010, 028",
        "jobOffer": "Gardeners"
      },
      {
        "category": "B2 Smart salon",
        "archetype": "Appointment",
        "delivery": "Real (salon, home, studio)",
        "priceUnit": "Per style/service",
        "tiers": "V1 V2 (V3 home)",
        "useCases": "UC-009, 029",
        "jobOffer": "Hair dressers and barbers"
      },
      {
        "category": "B3 Smart laundry and cleaning",
        "archetype": "Custody Order; Appointment",
        "delivery": "Pickup-andreturn; Real",
        "priceUnit": "Per kg; per scope",
        "tiers": "V1 (V3 cleaners)",
        "useCases": "UC-009, 016, 030",
        "jobOffer": "Laundry/cleaning workers"
      },
      {
        "category": "B4 Smart artisans (carpenters, masons, electricians, welders, plumbers, tilers, painters, fumigators)",
        "archetype": "Quoted Job",
        "delivery": "Real (site)",
        "priceUnit": "Per day/unit + materials",
        "tiers": "V1 V2 V3",
        "useCases": "UC-010, 013, 031",
        "jobOffer": "Carpenters, masons, electricians, welders, plumbers, tilers, painters"
      },
      {
        "category": "B5 Smart fashion designing / dressmaking",
        "archetype": "Custody Order; Quoted Job",
        "delivery": "Studio; home; pickup-andreturn",
        "priceUnit": "Per garment + materials",
        "tiers": "V1 V2",
        "useCases": "UC-009, 010, 016, 032",
        "jobOffer": "Fashion designers, dressmakers"
      },
      {
        "category": "B6 Smart beauticians / beauty products",
        "archetype": "Appointment; Custody Order",
        "delivery": "Real; delivery",
        "priceUnit": "Per service; per product",
        "tiers": "V1 V2",
        "useCases": "UC-009, 016, 033",
        "jobOffer": "Beauticians, beauty products"
      },
      {
        "category": "B7 Smart medical services",
        "archetype": "Appointment; Session",
        "delivery": "Real (home visit); Virtual",
        "priceUnit": "Per visit; per consult",
        "tiers": "V1 V2 V3 + licence",
        "useCases": "UC-013, 014, 034",
        "jobOffer": "Paramedics"
      },
      {
        "category": "C1 Smart device repairs — phone, laptop",
        "archetype": "Custody Order + Quoted Job",
        "delivery": "Pickup-andreturn; drop-off",
        "priceUnit": "Diagnosis fee + quote",
        "tiers": "V1 V2",
        "useCases": "UC-010, 016, 035",
        "jobOffer": "Trained repairers; IT professionals"
      },
      {
        "category": "C2 Smart automobile repairs",
        "archetype": "Quoted Job (+ custody)",
        "delivery": "Mobile; garage; tow",
        "priceUnit": "Call-out + quote",
        "tiers": "V1 V2",
        "useCases": "UC-010, 013, 036",
        "jobOffer": "Qualified automechanics (fitters)"
      }
    ],
    "priceBands": [
      {
        "category": "Laundry — per kg",
        "band": "15 – 100",
        "min": 15,
        "max": 100,
        "notes": "From Laundex",
        "status": "Carried over"
      },
      {
        "category": "Rider — per km",
        "band": "10 – 30",
        "min": 10,
        "max": 30,
        "notes": "From Laundex; per leg",
        "status": "Carried over"
      },
      {
        "category": "Tuition (virtual) — per hour",
        "band": "30 – 250",
        "min": 30,
        "max": 250,
        "notes": "By level; exam prep higher end",
        "status": "Illustrative"
      },
      {
        "category": "Tuition (real) — per hour",
        "band": "40 – 350",
        "min": 40,
        "max": 350,
        "notes": "Plus travel fee within band",
        "status": "Illustrative"
      },
      {
        "category": "Home schooling — per teaching hour",
        "band": "40 – 300",
        "min": 40,
        "max": 300,
        "notes": "Programme priced per term",
        "status": "Illustrative"
      },
      {
        "category": "ESL / adult education — per hour",
        "band": "30 – 300",
        "min": 30,
        "max": 300,
        "notes": "Group classes priced per learner",
        "status": "Illustrative"
      },
      {
        "category": "Counselling — per 50-minute session",
        "band": "100 – 500",
        "min": 100,
        "max": 500,
        "notes": "Virtual and real",
        "status": "Illustrative"
      },
      {
        "category": "Landscape — labour per day",
        "band": "100 – 500",
        "min": 100,
        "max": 500,
        "notes": "Plus materials at cost",
        "status": "Illustrative"
      },
      {
        "category": "Artisan trades — labour per day",
        "band": "120 – 700",
        "min": 120,
        "max": 700,
        "notes": "Specialist trades toward upper end",
        "status": "Illustrative"
      },
      {
        "category": "Salon / beauty — per service",
        "band": "30 – 800",
        "min": 30,
        "max": 800,
        "notes": "Wide range by style/treatment",
        "status": "Illustrative"
      },
      {
        "category": "Dressmaking — per garment (labour)",
        "band": "80 – 2,500",
        "min": 80,
        "max": 2500,
        "notes": "Fabric separate",
        "status": "Illustrative"
      },
      {
        "category": "Paramedic home visit — per visit",
        "band": "100 – 600",
        "min": 100,
        "max": 600,
        "notes": "Consumables at cost",
        "status": "Illustrative"
      },
      {
        "category": "Tele-consultation — per consult",
        "band": "50 – 400",
        "min": 50,
        "max": 400,
        "notes": "By Provider class",
        "status": "Illustrative"
      },
      {
        "category": "Phone / laptop repair — labour per job",
        "band": "30 – 800",
        "min": 30,
        "max": 800,
        "notes": "Diagnosis fee credited on repair",
        "status": "Illustrative"
      },
      {
        "category": "Auto repair — labour per hour",
        "band": "50 – 400",
        "min": 50,
        "max": 400,
        "notes": "Call-out and tow fees separate",
        "status": "Illustrative"
      }
    ],
    "policyDefaults": [
      {
        "policy": "Platform commission",
        "value": "15% of each earner's own share, at release time; configurable per category; none on pass-through materials; none on tips"
      },
      {
        "policy": "Provider response windows",
        "value": "Urgent 30 minutes; standard 4 hours"
      },
      {
        "policy": "Seeker review window after delivery",
        "value": "48 hours for Custody Orders; 24 hours after session/appointment; milestone review 48 hours"
      },
      {
        "policy": "Retention on Quoted Jobs",
        "value": "Up to 10% until the snag period ends or sign-off"
      }
    ],
    "architectureModules": [
      {
        "module": "identity-service",
        "responsibility": "V1/V2/V3 verification workflows, Guarantor, credentials, Seeker and Dependant profiles, consents (UC-001 to 003)"
      },
      {
        "module": "talent-service",
        "responsibility": "Job offers, applications, assessments, onboarding, growth (UC-004, 005, 039)"
      },
      {
        "module": "provider-service / discoveryservice",
        "responsibility": "Listings, bands, availability; geo and fit-based matching, smart intake (UC-006, 007)"
      },
      {
        "module": "reputation-service",
        "responsibility": "Reviews, trust scores (UC-008)"
      },
      {
        "module": "order-service / schedulingservice",
        "responsibility": "Engagement state machine for five archetypes, quotes, variations, calendars, reminders, cancellations (UC-009 to 012)"
      },
      {
        "module": "delivery-service / virtualservice",
        "responsibility": "GPS check-in, codes, proofs; WebRTC-based rooms with low-bandwidth modes, consent logging (UC-013, 014)"
      },
      {
        "module": "safety-service",
        "responsibility": "SOS, lone-worker, safeguarding cases, Safety Desk console (UC-015)"
      },
      {
        "module": "dispatch-service",
        "responsibility": "Rider matching, routing, custody logs, leg payouts (UC-016)"
      },
      {
        "module": "dispute-service / insuranceservice",
        "responsibility": "Disputes, Ombudsman, Assurance claims and reserve (UC-017, 019)"
      },
      {
        "module": "payment-service / escrowservice",
        "responsibility": "Append-only ledger, components, commissions, payouts (UC-018)"
      },
      {
        "module": "growth-service / experienceservice",
        "responsibility": "Referral, loyalty, packages, subscriptions, language, accessibility, USSD/SMS (UC-020 to 022)"
      },
      {
        "module": "care-service",
        "responsibility": "Triage, risk screening, clinical and counselling records with field-level encryption (UC027, 034)"
      },
      {
        "module": "admin-service / trust-service / privacy-service",
        "responsibility": "Configuration, enforcement, consent and data rights (UC-037, 038, 040)"
      }
    ],
    "architectureNotes": [
      "One engagement state machine, five archetypes. Session, Programme, Appointment, Custody Order and Quoted Job share states (Draft, Funding, Confirmed, Scheduled, In Progress, Completed, Disputed, Closed) with archetype-specific sub-states and release rules, so new categories are configuration plus templates, not new code paths.",
      "Escrow ledger. An append-only, idempotency-keyed ledger tracks components (Provider fee, Rider legs, materials deposit, milestones, retention, call-out). Commission is computed at release time. The Assurance reserve is a segregated balance funded from commission revenue.",
      "Event bus (NATS or Kafka) carries cross-cutting events (booking funded, check-in, session completed, milestone certified, SOS raised, payout released).",
      "Verification pipeline runs as asynchronous workers against the Ghana Card partner, credential registries and clearance providers; checks never block the rest of onboarding.",
      "Geo and matching. A geospatial index supports hard radius and road-distance filtering; ranking is a separate, explainable layer. AI-assisted intake (text, voice, photo) produces suggestions with uncertainty and never final diagnoses; human review remains authoritative for safety, clinical and enforcement decisions.",
      "Virtual rooms use WebRTC with adaptive bitrate, audio-only fallback and a telephony bridge; recording is off by default and consent-logged.",
      "Offline-first PWA for Providers and Riders: check-ins, proofs and handoff confirmations queue locally with original timestamps and GPS and sync idempotently.",
      "USSD/SMS gateway for feature-phone booking and payment (UC-022).",
      "Security and privacy. Role-based access with least privilege; field-level encryption for clinical, counselling, biometric and ID data; immutable access logs for sensitive records; data-retention jobs; regional hosting and transfer safeguards."
    ],
    "crossEdgeCases": [
      {
        "condition": "Mobile-money charge succeeds but callback is lost",
        "response": "Hold in \"Confirming payment\"; reconcile with the gateway; resolve automatically",
        "owner": "UC-009"
      },
      {
        "condition": "Duplicate payment or double submit",
        "response": "Idempotency keys; auto-refund or credit",
        "owner": "UC-009, 018"
      },
      {
        "condition": "Power cut or data loss during a session or visit",
        "response": "Pause timer, voice bridge, offline queue, make-up time; no unfair loss of paid time",
        "owner": "UC-014, 013"
      },
      {
        "condition": "Flood, heavy rain, strike, road closure",
        "response": "No-fault reschedule for both parties; no penalties",
        "owner": "UC-012"
      },
      {
        "condition": "Provider becomes unavailable after funding",
        "response": "Replacement offers or full refund; ranking not harmed for genuine emergencies",
        "owner": "UC-012"
      },
      {
        "condition": "Seeker cannot be reached or located",
        "response": "Call attempts, wait period, documented no-show rules",
        "owner": "UC-012, 013"
      },
      {
        "condition": "Provider arrives with an unverified person",
        "response": "Entry refused; incident logged; Provider reviewed",
        "owner": "UC-013, 015"
      },
      {
        "condition": "Request involves a minor without guardian consent",
        "response": "Blocked until consent recorded",
        "owner": "UC-003, 015"
      },
      {
        "condition": "Acute risk disclosed in counselling or a medical visit",
        "response": "Crisis protocol; emergency services; Safety Desk; documentation",
        "owner": "UC-027, 034"
      },
      {
        "condition": "Item lost, stolen or damaged",
        "response": "Refund first from Assurance; fault later; Guarantor and police where a crime is confirmed",
        "owner": "UC-019"
      },
      {
        "condition": "Device or vehicle suspected stolen",
        "response": "Hold safely; report; custody log protects honest Riders and Providers",
        "owner": "UC-035, 036, 038"
      },
      {
        "condition": "Off-platform payment demanded",
        "response": "In-app warning; report; graduated enforcement",
        "owner": "UC-038, 010"
      },
      {
        "condition": "Review threats or manipulation",
        "response": "Hold review; flag; moderate; enforce",
        "owner": "UC-008, 038"
      },
      {
        "condition": "Credential expires or licence suspended",
        "response": "Category suspended for new bookings; open bookings triaged",
        "owner": "UC-001"
      },
      {
        "condition": "Provider disputes commission or payout amount",
        "response": "Itemised statement; Finance response in 2 working days",
        "owner": "UC-018"
      },
      {
        "condition": "Platform or gateway outage",
        "response": "Graceful degradation; queued actions; no silent loss; status communication",
        "owner": "UC-022, App. F"
      },
      {
        "condition": "Legal or court request for data",
        "response": "Verified order; Legal review; minimal disclosure",
        "owner": "UC-040"
      },
      {
        "condition": "Death or incapacity of an account holder",
        "response": "Documented process; funds and data handled per law and proof",
        "owner": "UC-040, 018"
      },
      {
        "condition": "Language or literacy barrier",
        "response": "Voice-first flows; local languages; assisted booking by phone",
        "owner": "UC-022"
      },
      {
        "condition": "Conflict of interest (relative, neighbour, same person in two roles)",
        "response": "Declaration; automatic block where a Rider/assessor would serve their own case",
        "owner": "UC-002, 005"
      }
    ],
    "openQuestions": [
      "Regulation. All statutory and regulatory references are indicative. Counsel should confirm licensing and scope rules for counselling, medical services, electrical work, pesticides/fumigation, vehicle repair and device repair; data-protection registration and cross-border rules; the Assurance reserve structure (self-funded versus an insurance partner); and e-money and escrow arrangements with a licensed institution.",
      "Medical scope. Which paramedic and tele-consult services are permitted at home, under what supervision and with what indemnity cover, must be fixed by a Clinical Governance Lead and the relevant regulators before the service category is switched on.",
      "Counselling and minors. The age at which a minor may consent to counselling without a guardian, and the reporting duties that apply, require legal and clinical advice. The specification defaults to guardian consent.",
      "Verification coverage. Availability of credential registries, police or background clearance and noncitizen identity verification in Ghana should be confirmed with partners; where source verification is unavailable, manual issuer confirmation is the fallback.",
      "Pricing. Bands in Appendix E (other than Laundex's) are placeholders and must come from market research, ideally per city.",
      "Phasing. A sensible rollout is: Phase 1 laundry and cleaning, tuition (virtual), device repairs and artisans; Phase 2 salon, beauty, fashion, landscape, in-person tuition, ESL and adult education; Phase 3 home schooling, counselling and automobile repairs; Phase 4 medical services after regulatory clearance. Job Offers run from Phase 1 to build supply ahead of demand.",
      "Operations. The Safety Desk, Compliance, Clinical Governance, Safeguarding and Ombudsman functions are staffed teams, not just software, and need hiring and training plans.",
      "Metrics. Define success measures per category (booking completion, on-time rate, dispute rate, repeat rate, safety incidents per 1,000 engagements, Provider earnings and retention, learner outcomes) before launch."
    ]
  }
};
