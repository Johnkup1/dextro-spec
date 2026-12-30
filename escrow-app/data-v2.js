// Dextro v2.0 — Dual-Market (Ghana GHS & EU/Estonia EUR) Data Module
// Aligned with:
//   - Dextro_Use_Case_Specification_v2_0.docx (20 categories, Agent model, Mode of Transport, EUDR)
//   - Estonia_Ghana_App_and_Escrow_Launch_Blueprint.pdf (OÜ + Ltd, Stripe Connect / Paystack)
//   - Estonia_Ghana_Intercompany_Agreement_and_Escrow_API_Flow.docx (5-step API + Transfer Pricing)

window.DEXTRO_DATA = {
  modesOfTransport: [
    { id: 'foot', label: 'On Foot', radiusKm: 3, payload: 'Docs / ≤3 kg', ghsPerKm: [5, 15], eurPerKm: [0.80, 2.50], tiers: ['Courier'], permit: 'V1 ID' },
    { id: 'bicycle', label: 'Bicycle / E-Bike', radiusKm: 8, payload: '≤10 kg', ghsPerKm: [5, 15], eurPerKm: [0.80, 2.50], tiers: ['Courier'], permit: 'V1 ID' },
    { id: 'motorcycle', label: 'Motorcycle / Okada', radiusKm: 25, payload: '≤25 kg (1 pax GH)', ghsPerKm: [10, 30], eurPerKm: [1.20, 3.50], tiers: ['Courier', 'Okada (GH)'], permit: 'DVLA / EU Cat A' },
    { id: 'tricycle', label: 'Tricycle / Aboboyaa', radiusKm: 20, payload: '≤250 kg bulk', ghsPerKm: [10, 30], eurPerKm: [1.20, 3.50], tiers: ['Cargo Courier'], permit: 'DVLA Commercial' },
    { id: 'car', label: 'Saloon / Hatchback Car', radiusKm: 80, payload: '4 pax / Medium parcel', ghsPerKm: [6, 20], eurPerKm: [0.65, 1.80], tiers: ['Economy', 'Standard', 'Comfort'], permit: 'DVLA / EE Service+Driver+Vehicle Card' },
    { id: 'xl', label: 'SUV / MPV / XL', radiusKm: 100, payload: '6 pax / Bulky', ghsPerKm: [10, 35], eurPerKm: [0.90, 2.80], tiers: ['XL', 'Comfort'], permit: 'DVLA / EE Service+Driver+Vehicle Card' },
    { id: 'ev', label: 'Electric Vehicle (EV)', radiusKm: 80, payload: '4 pax / Low-emission', ghsPerKm: [10, 35], eurPerKm: [0.90, 2.80], tiers: ['EV / Green', 'Comfort'], permit: 'DVLA / EE Service+Driver+Vehicle Card' },
    { id: 'van', label: 'Cargo Van / Box Truck', radiusKm: 200, payload: '≤1,500 kg freight', ghsPerKm: [18, 55], eurPerKm: [1.80, 5.00], tiers: ['Freight', 'Moves'], permit: 'DVLA / EU Cat C/B' },
    { id: 'tow', label: 'Tow / Flatbed Truck', radiusKm: 150, payload: 'Vehicle recovery', ghsPerKm: [25, 65], eurPerKm: [2.20, 6.00], tiers: ['Towing'], permit: 'Commercial Tow Permit' },
    { id: 'transit', label: 'Public Transit', radiusKm: 30, payload: 'Travel-to-site only', ghsPerKm: [4, 12], eurPerKm: [0.50, 1.50], tiers: ['On-site visit'], permit: 'V1 ID' },
    { id: 'virtual', label: 'Virtual / Remote-Only', radiusKm: 0, payload: 'Online delivery', ghsPerKm: [0, 0], eurPerKm: [0, 0], tiers: ['Virtual'], permit: 'V1 + V2' }
  ],

  categories: [
    // GROUP A — Education & Counselling
    { code: 'A1', group: 'A', groupName: 'Education & Counselling', uc: 'UC-023', name: 'Smart Private Home Tuition', archetype: 'Session / Programme', tiers: 'V1 V2 V3', unit: 'hr', ghs: [30, 350], eur: [15, 65], sampleGhs: 120, sampleEur: 35, desc: '1-on-1 maths, sciences, WASSCE/exam prep & school support (virtual or home).' },
    { code: 'A2', group: 'A', groupName: 'Education & Counselling', uc: 'UC-024', name: 'Smart Home Schooling', archetype: 'Programme', tiers: 'V1 V2 V3', unit: 'hr', ghs: [40, 300], eur: [20, 60], sampleGhs: 150, sampleEur: 40, desc: 'Structured term-based curriculum tutoring (GES/NaCCA & EU/Estonian standards).' },
    { code: 'A3', group: 'A', groupName: 'Education & Counselling', uc: 'UC-025', name: 'Smart ESL (English Language)', archetype: 'Session / Programme', tiers: 'V1 V2 (V3 minors)', unit: 'hr', ghs: [30, 300], eur: [15, 55], sampleGhs: 100, sampleEur: 30, desc: 'CEFR-aligned English tutoring for adults, learners, and exam candidates.' },
    { code: 'A4', group: 'A', groupName: 'Education & Counselling', uc: 'UC-026', name: 'Smart Adult Education', archetype: 'Programme / Session', tiers: 'V1 V2', unit: 'hr', ghs: [30, 300], eur: [18, 65], sampleGhs: 140, sampleEur: 42, desc: 'Professional upskilling, digital literacy, languages, and vocational coaching.' },
    { code: 'A5', group: 'A', groupName: 'Education & Counselling', uc: 'UC-027', name: 'Smart Counselling', archetype: 'Session (50m)', tiers: 'V1 V2 V3 + Sup.', unit: 'session', ghs: [100, 500], eur: [45, 120], sampleGhs: 220, sampleEur: 75, desc: 'Confidential virtual/in-person counselling with risk screening & crisis escalation.' },

    // GROUP B — Services & Property Care
    { code: 'B1', group: 'B', groupName: 'Services & Property Care', uc: 'UC-028', name: 'Landscape & Seasonal Exterior', archetype: 'Quoted Job', tiers: 'V1 V2 V3', unit: 'day', ghs: [100, 500], eur: [35, 150], sampleGhs: 260, sampleEur: 85, desc: 'Gardens, lawns, pruning in Ghana; snow clearing, de-icing & gutters in Estonia.' },
    { code: 'B2', group: 'B', groupName: 'Services & Property Care', uc: 'UC-029', name: 'Smart Salon (Hair & Barber)', archetype: 'Appointment', tiers: 'V1 V2 (V3 home)', unit: 'service', ghs: [30, 800], eur: [20, 180], sampleGhs: 150, sampleEur: 45, desc: 'Hairdressing, braiding, barbering & grooming at salon, studio, or home.' },
    { code: 'B3', group: 'B', groupName: 'Services & Property Care', uc: 'UC-030', name: 'Smart Laundry & Cleaning', archetype: 'Custody / Appointment', tiers: 'V1 (V3 cleaners)', unit: 'kg / job', ghs: [15, 100], eur: [3, 12], sampleGhs: 180, sampleEur: 55, desc: 'Wash-and-fold by kg plus home/office cleaning; pickup by registered mode.' },
    { code: 'B4', group: 'B', groupName: 'Services & Property Care', uc: 'UC-031', name: 'Artisans, Chimney Sweep & HVAC', archetype: 'Quoted Job', tiers: 'V1 V2 V3', unit: 'job / day', ghs: [120, 700], eur: [55, 220], sampleGhs: 320, sampleEur: 110, desc: 'Electricians, plumbers, carpenters, masons, welders, painters, statutory EE chimney sweeps & heat pumps.' },
    { code: 'B5', group: 'B', groupName: 'Services & Property Care', uc: 'UC-032', name: 'Fashion Design & Dressmaking', archetype: 'Custody / Quoted Job', tiers: 'V1 V2', unit: 'garment', ghs: [80, 2500], eur: [45, 450], sampleGhs: 450, sampleEur: 140, desc: 'Custom tailoring, fittings, fabric custody logs & deadline protection.' },
    { code: 'B6', group: 'B', groupName: 'Services & Property Care', uc: 'UC-033', name: 'Beauticians & Beauty Products', archetype: 'Appointment / Custody', tiers: 'V1 V2', unit: 'service', ghs: [30, 800], eur: [20, 180], sampleGhs: 200, sampleEur: 60, desc: 'Skincare, makeup, nails & FDA/EU Cosmetics Regulation compliant products.' },
    { code: 'B7', group: 'B', groupName: 'Services & Property Care', uc: 'UC-034', name: 'Smart Medical Services', archetype: 'Appointment / Session', tiers: 'V1 V2 V3 + Licence', unit: 'visit', ghs: [100, 600], eur: [30, 120], sampleGhs: 280, sampleEur: 75, desc: 'Licensed paramedic home visits & tele-consultations with acute triage routing.' },
    { code: 'B8', group: 'B', groupName: 'Services & Property Care', uc: 'UC-043', name: 'House Mold Treatment & Remediation', archetype: 'Quoted Job', tiers: 'V1 V2 V3 (BPR/EPA)', unit: 'm² / insp.', ghs: [150, 600], eur: [60, 220], sampleGhs: 550, sampleEur: 320, desc: 'Moisture mapping, black mold removal, EPA/EU BPR biocides, SDS safety sheet & post-treatment clearance.' },
    { code: 'B9', group: 'B', groupName: 'Services & Property Care', uc: 'UC-044', name: 'Utilities, Energy, Security & Sauna', archetype: 'Quoted / Subscription', tiers: 'V1 V2 (V3 home)', unit: 'call-out', ghs: [100, 500], eur: [45, 160], sampleGhs: 380, sampleEur: 130, desc: 'Solar inverters, generators, boreholes/polytanks, CCTV, pest control (GH); heat pumps, sauna & snow (EE).' },
    { code: 'B10', group: 'B', groupName: 'Services & Property Care', uc: 'UC-047', name: 'Nanny, Babysitting & House Help', archetype: 'Appointment / Plan', tiers: 'V1 V2 V3 (no minors)', unit: 'day / shift', ghs: [120, 450], eur: [45, 140], sampleGhs: 220, sampleEur: 85, desc: 'Vetted nannies, babysitters & house helps. Written scope, anti-child-labour gate (Act 560 / Lastekaitseseadus) & V3 clearance.' },
    { code: 'B11', group: 'B', groupName: 'Services & Property Care', uc: 'UC-048', name: 'House Security & Guard Services', archetype: 'Appointment / Plan', tiers: 'V1 V2 V3 + Licence', unit: '12h shift', ghs: [100, 350], eur: [95, 260], sampleGhs: 180, sampleEur: 150, desc: 'Licensed unarmed guards, night watch & CCTV patrols. Ghana L.I. 1571 / Estonia Turvaseadus & GDPR CCTV limits.' },
    { code: 'B12', group: 'B', groupName: 'Services & Property Care', uc: 'UC-049', name: 'Caregivers (Elderly & Disability)', archetype: 'Appointment / Plan', tiers: 'V1 V2 V3 + First Aid', unit: 'shift', ghs: [150, 500], eur: [65, 210], sampleGhs: 280, sampleEur: 120, desc: 'Non-clinical elderly, disability & post-hospital home care (Act 715/857 / Sotsiaalhoolekande seadus). Encrypted care plans.' },

    // GROUP C — Repairs & Maintenance
    { code: 'C1', group: 'C', groupName: 'Repairs & Maintenance', uc: 'UC-035', name: 'Device Repairs (Phone & Laptop)', archetype: 'Custody + Quoted Job', tiers: 'V1 V2', unit: 'job', ghs: [30, 800], eur: [25, 220], sampleGhs: 480, sampleEur: 145, desc: 'Sealed tamper-bag custody, IMEI log, diagnosis fee credited on repair & warranty.' },
    { code: 'C2', group: 'C', groupName: 'Repairs & Maintenance', uc: 'UC-036', name: 'Automobile Repairs & Towing', archetype: 'Quoted Job + Tow', tiers: 'V1 V2', unit: 'hr', ghs: [50, 400], eur: [40, 120], sampleGhs: 350, sampleEur: 95, desc: 'Mobile mechanics, garage diagnostics, EV checks & flatbed tow dispatch.' },

    // GROUP D — Mobility, Dispatch & Ride-Hailing
    { code: 'D1', group: 'D', groupName: 'Mobility & Dispatch', uc: 'UC-041', name: 'Dispatch Riders & Courier Delivery', archetype: 'Transport Trip', tiers: 'V1 V2', unit: 'km (mode)', ghs: [10, 30], eur: [1.20, 3.50], sampleGhs: 85, sampleEur: 14, desc: 'On-demand parcel/doc/custody delivery matched to Agent\'s registered mode of transport. OTP handoff.' },
    { code: 'D2', group: 'D', groupName: 'Mobility & Dispatch', uc: 'UC-042', name: 'Taxi & Ride-Hailing (Bolt-Style)', archetype: 'Transport Trip', tiers: 'V1 V2 V3 + Licence', unit: 'km (tier)', ghs: [6, 35], eur: [0.65, 2.80], sampleGhs: 95, sampleEur: 18, desc: 'Upfront fares, Economy/Standard/Comfort/XL/EV tiers, PIN boarding, live GPS, share-my-trip & SOS.' },

    // GROUP E — Cross-Border Trade, Digital & Export Compliance
    { code: 'E1', group: 'E', groupName: 'Cross-Border Trade & Digital', uc: 'UC-045', name: 'EUDR Export Verification (Africa → EU)', archetype: 'Milestone Dossier', tiers: 'V1 V2 V3 + Audit', unit: 'lot / ha', ghs: [1200, 8000], eur: [150, 950], sampleGhs: 2800, sampleEur: 450, desc: 'Regulation (EU) 2023/1115 check: cocoa, coffee, palm oil, rubber, soy, cattle, wood. WGS 84 GPS, 31 Dec 2020 cut-off & TRACES DDS.' },
    { code: 'E2', group: 'E', groupName: 'Cross-Border Trade & Digital', uc: 'UC-046', name: 'Digital, e-Residency & Diaspora', archetype: 'Session / Quoted Job', tiers: 'V1 V2 (V3 docs)', unit: 'deliverable', ghs: [150, 2000], eur: [25, 250], sampleGhs: 600, sampleEur: 95, desc: 'Certified translation, GRA/EMTA tax prep, Estonian e-Residency admin & diaspora property inspections.' }
  ],

  eudrCommodities: [
    'Cocoa (incl. chocolate/butter)',
    'Wood / Timber (incl. furniture/paper)',
    'Rubber (incl. tyres)',
    'Palm Oil',
    'Coffee',
    'Soy',
    'Cattle (incl. leather/beef)'
  ],

  compliancePacks: [
    { id: 'COMP-DATA', title: 'Data Protection, e-ID & Cybersecurity', gh: 'Data Protection Act 2012 (Act 843), Electronic Transactions Act 2008 (Act 772), Cybersecurity Act 2020 (Act 1038), NIA Ghana Card terms.', eu: 'GDPR (EU) 2016/679, Estonian Personal Data Protection Act (IKS), eIDAS 2.0 / Smart-ID, NIS2 Directive (EU) 2022/2555, EU AI Act (EU) 2024/1689.' },
    { id: 'COMP-PAY', title: 'Payments, Escrow, Consumer Rights & Tax', gh: 'Payment Systems & Services Act 2019 (Act 987), Income Tax Act 2015 (Act 896 WHT), GRA e-VAT & withholding rules.', eu: 'PSD2 (EU) 2015/2366, DAC7 (EU) 2021/514 (EMTA reporting), Consumer Rights & Omnibus Directives, DSA (EU) 2022/2065, P2B Regulation (EU) 2019/1150.' },
    { id: 'COMP-EUDR', title: 'EUDR Export Verification & Origin Legality', gh: 'Ghana Forestry Commission (Act 547 / FLEGT-VPA), COCOBOD Ghana Cocoa Traceability System (GCTS), EPA permits, land tenure & FPIC.', eu: 'Regulation (EU) 2023/1115 (EUDR): 31 Dec 2020 cut-off, WGS 84 geolocation (point <4 ha, polygon ≥4 ha), TRACES DDS, 5-year vault, CSDDD alignment.' },
    { id: 'COMP-ROAD', title: 'Road Traffic, Taxi/Ride-Hailing & Dispatch', gh: 'Road Traffic Act 2004 (Act 683), DVLA commercial driver/rider licensing & roadworthiness, Insurance Act 2021 (Act 1061).', eu: 'Estonian Public Transport Act (Ühistranspordiseadus: service/driver/vehicle cards), Estonian Traffic Act (Liiklusseadus), EU Motor Insurance Directive.' },
    { id: 'COMP-TRADE', title: 'Building, Mold Remediation, Biocides & Energy', gh: 'Energy Commission wiring licences, EPA pesticide/hazardous waste rules, Public Health Act (Act 851), GSA standards, e-waste rules.', eu: 'Estonian Building Code (Ehitusseadustik), Fire Safety Act (Tuleohutuse seadus — chimney sweep), EU BPR (528/2012) & REACH, EPBD, WEEE Directive.' },
    { id: 'COMP-SAFE', title: 'Child Protection & Safeguarding', gh: "Children's Act 1998 (Act 560), Domestic Violence Act 2007 (Act 732), Criminal Offences Act 1960 (Act 29).", eu: 'Estonian Child Protection Act (Lastekaitseseadus), EU Directive 2011/93/EU, GDPR Art. 8 digital consent age.' },
    { id: 'COMP-LABOUR', title: 'Labour, Platform Work & Accessibility', gh: 'Labour Act 2003 (Act 651), Persons with Disability Act 2006 (Act 715).', eu: 'EU Platform Work Directive (EU) 2024/2831 (algorithmic transparency, human review), Estonian Employment Contracts Act, EU Accessibility Act (2019/882).' },
    { id: 'COMP-HEALTH', title: 'Health, Mental Health & Clinical Governance', gh: 'Health Professions Regulatory Bodies Act 2013 (Act 857), Mental Health Act 2012 (Act 846), Public Health Act (Act 851) / HeFRA.', eu: 'Estonian Health Care Services Organisation Act, Terviseamet licensing, EU MDR (2017/745), GDPR Art. 9 explicit consent.' },
    { id: 'COMP-COSM', title: 'Cosmetics, Sanitation & Product Safety', gh: 'FDA cosmetic regulations (Act 851), local assembly sanitation by-laws, GSA standards.', eu: 'EU Cosmetics Regulation (EC) 1223/2009, EU General Product Safety Regulation (GPSR 2023/988).' },
    { id: 'COMP-EDU', title: 'Education & Examination Standards', gh: 'GES & NaCCA curriculum frameworks, WAEC examination regulations.', eu: 'Estonian Basic/Upper Secondary & Adult Education Acts, CEFR language framework.' },
    { id: 'COMP-DOMESTIC', title: 'Domestic Work, Nannies, Childcare & House Help', gh: "Children's Act 1998 (Act 560 — zero child labour), Labour Act 2003 (Act 651 — contract/hours), Domestic Violence Act 2007 (Act 732), Public Health Act (Act 851 food hygiene).", eu: 'Estonian Child Protection Act (Lastekaitseseadus), Social Welfare Act (Sotsiaalhoolekande seadus — childcare), Employment Contracts Act, EU Working Time Directive 2003/88/EC.' },
    { id: 'COMP-SECURITY', title: 'Private Residential Security & Guarding', gh: 'Private Security Organisations Regulations 1992 (L.I. 1571 — Interior/Police vetting), Police Service Act 1970 (Act 350), Criminal Offences Act (Act 29 — unarmed scope).', eu: 'Estonian Security Act (Turvaseadus — licensed firm & guard qualification), Weapons Act (unarmed scope), GDPR & IKS (CCTV signage & visitor log retention).' }
  ]
};
