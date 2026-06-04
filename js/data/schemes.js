export const schemesData = [
  {
    id: "pm-kisan",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    sponsor: "Central",
    category: "Agriculture",
    benefit: "₹6,000 per year (in 3 installments of ₹2,000)",
    overview: "An initiative by the Government of India that provides minimum income support to small and marginal farmers across the country.",
    lastVerified: "2026-04-15",
    eligibilityRules: {
      occupation: "Farmer",
      landOwnership: true,
      maxIncome: null,
      caste: "All",
      minAge: 18
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", mandatory: true },
      { id: "land_records", name: "Land Ownership Documents (Khata/Khesra)", mandatory: true },
      { id: "bank_passbook", name: "Bank Account Passbook (Aadhaar linked)", mandatory: true }
    ],
    applicationProcess: {
      online: "Apply via PM-Kisan Portal (pmkisan.gov.in) using self-registration option.",
      offline: "Visit the nearest Common Service Centre (CSC) or contact the local Revenue Officer (Lekhpal)."
    }
  },
  {
    id: "pm-sym",
    name: "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",
    sponsor: "Central",
    category: "Pension",
    benefit: "₹3,000 per month pension after age 60",
    overview: "A voluntary and contributory pension scheme for unorganized workers like street vendors, rickshaw pullers, construction workers, etc.",
    lastVerified: "2026-05-10",
    eligibilityRules: {
      minAge: 18,
      maxAge: 40,
      maxIncome: 15000,
      isOrganizedSector: false
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", mandatory: true },
      { id: "bank_passbook", name: "Savings Bank Account / Jan Dhan Account with IFSC", mandatory: true },
      { id: "consent_form", name: "Auto-debit Consent Form", mandatory: true }
    ],
    applicationProcess: {
      online: "Self-enrollment portal (maandhan.in).",
      offline: "Enrollment through Common Service Centres (CSCs) across the country."
    }
  },
  {
    id: "pm-jay",
    name: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)",
    sponsor: "Central",
    category: "Health",
    benefit: "Free health cover up to ₹5,00,000 per family per year",
    overview: "The largest health assurance scheme in the world, providing cashless secondary and tertiary care hospitalization.",
    lastVerified: "2026-05-01",
    eligibilityRules: {
      incomeCategory: "Low Income / SECC Database list",
      minAge: null
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card or Ration Card", mandatory: true },
      { id: "income_cert", name: "Income Certificate or BPL Card", mandatory: true }
    ],
    applicationProcess: {
      online: "Check name in SECC list online on mera.pmjay.gov.in.",
      offline: "Visit Ayushman Mitra helpdesk at any empaneled government/private hospital or CSC."
    }
  },
  {
    id: "pm-post-matric",
    name: "Post Matric Scholarship for SC Students",
    sponsor: "Central & State Joint",
    category: "Education",
    benefit: "100% tuition fees reimbursement + maintenance allowance",
    overview: "Financial assistance to Scheduled Caste students studying at post-matriculation or post-secondary stages.",
    lastVerified: "2026-03-20",
    eligibilityRules: {
      caste: "SC",
      maxIncome: 250000,
      isStudent: true
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", mandatory: true },
      { id: "caste_cert", name: "Caste Certificate", mandatory: true },
      { id: "income_cert", name: "Income Certificate issued by competent authority", mandatory: true },
      { id: "marksheet", name: "Last Exam Marksheet", mandatory: true },
      { id: "fee_receipt", name: "Current Year Fee Receipt", mandatory: true }
    ],
    applicationProcess: {
      online: "Apply through National Scholarship Portal (scholarships.gov.in) or State Scholarship Portal.",
      offline: "Submit printout of online application with documents to the Head of Institution."
    }
  },
  {
    id: "ignaoaps",
    name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
    sponsor: "Central & State",
    category: "Pension",
    benefit: "₹200 - ₹500 per month depending on age (often topped up by states up to ₹1,000)",
    overview: "Financial assistance to elderly citizens belonging to households below the poverty line.",
    lastVerified: "2026-04-02",
    eligibilityRules: {
      minAge: 60,
      isBpl: true
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", mandatory: true },
      { id: "bpl_card", name: "BPL Card / Ration Card", mandatory: true },
      { id: "age_proof", name: "Age Certificate / Birth Certificate", mandatory: true },
      { id: "bank_passbook", name: "Bank Passbook", mandatory: true }
    ],
    applicationProcess: {
      online: "Apply on State Social Security portal or UMANG App.",
      offline: "Apply to Block Development Officer (BDO) or Gram Panchayat office."
    }
  },
  {
    id: "jsy",
    name: "Janani Suraksha Yojana (JSY)",
    sponsor: "Central",
    category: "Women",
    benefit: "Cash assistance of ₹1,000 to ₹1,400 for institutional delivery",
    overview: "A safe motherhood intervention under the National Health Mission promoting institutional delivery among poor pregnant women.",
    lastVerified: "2026-02-18",
    eligibilityRules: {
      gender: "Female",
      isPregnant: true,
      minAge: 19
    },
    documents: [
      { id: "aadhaar", name: "Aadhaar Card", mandatory: true },
      { id: "mch_card", name: "Mother and Child Protection (MCP) Card", mandatory: true },
      { id: "bank_passbook", name: "Bank Passbook", mandatory: true }
    ],
    applicationProcess: {
      online: "None (usually processed offline via field health workers).",
      offline: "Register with the local Accredited Social Health Activist (ASHA) worker or ANM at the nearest sub-centre/PHC."
    }
  }
];
