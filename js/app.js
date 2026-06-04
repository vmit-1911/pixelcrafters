import { schemesData } from './data/schemes.js';

// ----------------------------------------------------
// STATE STORE
// ----------------------------------------------------
const state = {
  currentView: "landing",
  language: "en",
  highContrast: false,
  largeFont: false,
  userMode: "citizen", // "citizen" | "operator"
  activeCitizen: null, // Operator session target citizen name
  citizenData: {
    state: "Bihar",
    district: "Patna",
    age: 28,
    gender: "Male",
    caste: "General",
    occupation: "Farmer",
    income: 12000,
    isStudent: false,
    isPregnant: false,
    isOrganizedSector: false,
    isBpl: false,
    landOwnership: true
  },
  savedSchemes: ["pm-kisan"], // Initial bookmarked scheme
  chatHistory: [
    { sender: "bot", text: "Namaste! I am your Government Benefits Assistant. I will help you discover central and state schemes you qualify for but may have never claimed. Let's start with a few simple questions. What is your primary occupation?" }
  ],
  chatStep: 0, // Track conversation wizard steps
  currentSchemeId: null, // Scheme ID for detail page
  comparisonIds: ["pm-kisan", "pm-sym"], // Initial comparison target schemes
  documentsVault: [
    { id: "aadhaar", name: "Aadhaar Card", status: "verified", file: "aadhaar_scan.pdf" },
    { id: "income_cert", name: "Income Certificate", status: "missing", file: null },
    { id: "land_records", name: "Land Ownership Records", status: "uploaded", file: "land_record_pata.png" },
    { id: "bank_passbook", name: "Bank Passbook", status: "missing", file: null }
  ],
  reminders: [
    { id: "r1", text: "Submit Income Certificate for SC Post-Matric Scholarship", date: "2026-06-30", urgency: "critical" },
    { id: "r2", text: "Submit PM-SYM Bank Auto-Debit consent form at nearest CSC", date: "2026-07-15", urgency: "warning" }
  ],
  adminRuleTargetScheme: "pm-kisan",
  offlineQueue: [], // Operator offline records
  adminKbDocs: [
    { name: "PM-Kisan_Guidelines_2026.pdf", size: "2.4 MB", status: "Indexed" },
    { name: "PM-SYM_Contributory_Guidelines.pdf", size: "1.1 MB", status: "Indexed" }
  ],
  chatAudits: [
    { id: "c1", user: "Ramesh Kumar", rating: "thumbs-down", comment: "Did not show state-specific top-up details", status: "Pending Audit" },
    { id: "c2", user: "Sita Devi", rating: "thumbs-up", comment: "Helped me verify documents for Widow pension", status: "Audited" }
  ]
};

// ----------------------------------------------------
// LOCALIZATION DICTIONARY
// ----------------------------------------------------
const i18n = {
  en: {
    welcome: "Discover Unclaimed Government Benefits",
    subtitle: "Quickly find schemes you are eligible for, understand document rules, and get assisted support near you.",
    startBtn: "Check Eligibility Now",
    voiceTitle: "Speech synthesis enabled. Press speaker icons to read content aloud.",
    langName: "English"
  },
  hi: {
    welcome: "लापता सरकारी लाभों की खोज करें",
    subtitle: "उन योजनाओं को तुरंत खोजें जिनके लिए आप पात्र हैं, दस्तावेज़ नियमों को समझें, और अपने पास सहायता प्राप्त करें।",
    startBtn: "अभी पात्रता की जाँच करें",
    voiceTitle: "आवाज वाचन सक्रिय है। सामग्री जोर से सुनने के लिए स्पीकर बटन दबाएं।",
    langName: "हिंदी - Hindi"
  },
  ta: {
    welcome: "விடுபட்ட அரசு நன்மைகளைக் கண்டறியவும்",
    subtitle: "நீங்கள் தகுதிபெறும் திட்டங்களை விரைவாகக் கண்டறியுங்கள், ஆவண விதிகளைப் புரிந்து கொள்ளுங்கள், மற்றும் உதவி பெறுங்கள்.",
    startBtn: "தகுதியை இப்போது சரிபார்க்கவும்",
    voiceTitle: "ஒலி வாசிப்பு செயல்படுத்தப்பட்டுள்ளது. உள்ளடக்கத்தைக் கேட்க ஸ்பீக்கரை அழுத்தவும்.",
    langName: "தமிழ் - Tamil"
  }
};

function t(key) {
  const lang = state.language;
  return i18n[lang]?.[key] || i18n["en"][key] || key;
}

// ----------------------------------------------------
// ELIGIBILITY RULES ENGINE
// ----------------------------------------------------
function calculateMatch(scheme, citizen) {
  const rules = scheme.eligibilityRules;
  let matches = 0;
  let totalRules = 0;
  const reasons = [];

  // Age checks
  if (rules.minAge !== undefined && rules.minAge !== null) {
    totalRules++;
    if (citizen.age >= rules.minAge) {
      matches++;
      reasons.push(`Your age (${citizen.age}) is above the minimum limit of ${rules.minAge} years.`);
    } else {
      reasons.push(`Minimum age required is ${rules.minAge} years, you are ${citizen.age}.`);
    }
  }
  if (rules.maxAge !== undefined && rules.maxAge !== null) {
    totalRules++;
    if (citizen.age <= rules.maxAge) {
      matches++;
      reasons.push(`Your age (${citizen.age}) is below the maximum limit of ${rules.maxAge} years.`);
    } else {
      reasons.push(`Maximum age limit is ${rules.maxAge} years, you are ${citizen.age}.`);
    }
  }

  // Income checks
  if (rules.maxIncome !== undefined && rules.maxIncome !== null) {
    totalRules++;
    if (citizen.income <= rules.maxIncome) {
      matches++;
      reasons.push(`Monthly income (₹${citizen.income}) is within the threshold limit of ₹${rules.maxIncome}.`);
    } else {
      reasons.push(`Maximum monthly income limit is ₹${rules.maxIncome}, yours is ₹${citizen.income}.`);
    }
  }

  // Occupation checks
  if (rules.occupation !== undefined && rules.occupation !== null) {
    totalRules++;
    if (citizen.occupation === rules.occupation) {
      matches++;
      reasons.push(`Your occupation matches the target category: ${rules.occupation}.`);
    } else {
      reasons.push(`Target occupation is ${rules.occupation}, yours is ${citizen.occupation}.`);
    }
  }

  // Land ownership check
  if (rules.landOwnership !== undefined && rules.landOwnership !== null) {
    totalRules++;
    if (citizen.landOwnership === rules.landOwnership) {
      matches++;
      reasons.push("You fulfill the agricultural land ownership criteria.");
    } else {
      reasons.push("This scheme requires registered agricultural land ownership.");
    }
  }

  // Gender check
  if (rules.gender !== undefined && rules.gender !== null) {
    totalRules++;
    if (citizen.gender === rules.gender) {
      matches++;
      reasons.push(`Your gender (${citizen.gender}) matches the target benefit segment.`);
    } else {
      reasons.push(`This scheme targets ${rules.gender} applicants.`);
    }
  }

  // Caste check
  if (rules.caste !== undefined && rules.caste !== null && rules.caste !== "All") {
    totalRules++;
    if (citizen.caste === rules.caste) {
      matches++;
      reasons.push(`Your caste category (${citizen.caste}) qualifies for this scholarship.`);
    } else {
      reasons.push(`Scheme targets ${rules.caste} category; you are registered as ${citizen.caste}.`);
    }
  }

  // Organized sector check
  if (rules.isOrganizedSector !== undefined && rules.isOrganizedSector !== null) {
    totalRules++;
    if (citizen.isOrganizedSector === rules.isOrganizedSector) {
      matches++;
      reasons.push("You are registered as an unorganized sector worker.");
    } else {
      reasons.push("Organized sector employees (EPF/ESIC members) are not eligible.");
    }
  }

  // BPL status check
  if (rules.isBpl !== undefined && rules.isBpl !== null) {
    totalRules++;
    if (citizen.isBpl === rules.isBpl) {
      matches++;
      reasons.push("You possess a valid BPL card registration.");
    } else {
      reasons.push("This pension scheme requires Below Poverty Line (BPL) registration.");
    }
  }

  // Pregnant status check
  if (rules.isPregnant !== undefined && rules.isPregnant !== null) {
    totalRules++;
    if (citizen.isPregnant === rules.isPregnant) {
      matches++;
      reasons.push("Maternal delivery care indicators confirmed.");
    } else {
      reasons.push("This support scheme requires active maternal registration status.");
    }
  }

  const score = totalRules > 0 ? Math.round((matches / totalRules) * 100) : 100;
  return { score, reasons };
}

// ----------------------------------------------------
// BROWSER SPEECH SYNTHESIS ENGINE
// ----------------------------------------------------
function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Try mapping languages
  if (state.language === "hi") {
    utterance.lang = "hi-IN";
  } else if (state.language === "ta") {
    utterance.lang = "ta-IN";
  } else {
    utterance.lang = "en-IN";
  }
  
  window.speechSynthesis.speak(utterance);
}

// ----------------------------------------------------
// DYNAMIC VIEW ROUTER & RENDER ENGINE
// ----------------------------------------------------
const mainContent = document.getElementById("app-main-content");

function navigateTo(hash) {
  window.location.hash = hash;
}

function router() {
  const rawHash = window.location.hash || "#landing";
  
  // Extract route path and query parameters
  const [path, queryStr] = rawHash.split("?");
  state.currentView = path.slice(1);

  const queryParams = {};
  if (queryStr) {
    queryStr.split("&").forEach(param => {
      const [k, v] = param.split("=");
      queryParams[decodeURIComponent(k)] = decodeURIComponent(v);
    });
  }

  updateHeaderUI();
  updateBottomNavUI();

  // Route matches (20 Pages mapping)
  switch (state.currentView) {
    case "landing":
      renderLanding();
      break;
    case "language":
      renderLanguage();
      break;
    case "auth":
      renderAuth();
      break;
    case "onboarding":
      renderOnboarding();
      break;
    case "chatbot-home":
      renderChatbotHome();
      break;
    case "active-chat":
      renderActiveChat();
      break;
    case "results":
      renderResults();
      break;
    case "detail":
      state.currentSchemeId = queryParams.id || "pm-kisan";
      renderDetail();
      break;
    case "comparison":
      renderComparison();
      break;
    case "docs":
      renderDocs();
      break;
    case "saved":
      renderSaved();
      break;
    case "reminders":
      renderReminders();
      break;
    case "profile":
      renderProfile();
      break;
    case "help":
      renderHelp();
      break;
    
    // Admin Subsystem
    case "admin-dash":
      renderAdminDash();
      break;
    case "admin-schemes":
      renderAdminSchemes();
      break;
    case "admin-rule-builder":
      renderAdminRuleBuilder();
      break;
    case "admin-transcripts":
      renderAdminTranscripts();
      break;
    case "admin-kb":
      renderAdminKb();
      break;
      
    // Operator Subsystem
    case "operator":
      renderOperator();
      break;
      
    default:
      renderLanding();
  }

  // Scroll to top
  window.scrollTo(0, 0);
  
  // Shift keyboard focus for screen readers
  mainContent.focus();
}

// Update active states on Top Header and Dynamic elements
function updateHeaderUI() {
  document.getElementById("header-lang-display").innerText = t("langName");
  
  const modeInd = document.getElementById("gov-mode-indicator");
  if (state.userMode === "operator") {
    modeInd.innerText = `Assisted Operator Mode (Helping: ${state.activeCitizen || "Guest Citizen"})`;
    modeInd.parentElement.style.backgroundColor = "var(--accent-saffron)";
  } else {
    modeInd.innerText = "Citizen Self Service Portal";
    modeInd.parentElement.style.backgroundColor = "var(--primary-blue)";
  }
}

// Update Active highlights in Bottom Nav
function updateBottomNavUI() {
  document.querySelectorAll(".bottom-nav-item").forEach(btn => {
    const view = btn.getAttribute("data-view");
    if (state.currentView.startsWith(view) || 
       (view === "landing" && state.currentView === "language") || 
       (view === "chatbot" && state.currentView === "active-chat") ||
       (view === "chatbot" && state.currentView === "chatbot-home") ||
       (view === "chatbot" && state.currentView === "results") ||
       (view === "chatbot" && state.currentView === "detail") ||
       (view === "chatbot" && state.currentView === "comparison")) {
      btn.classList.add("active");
      btn.setAttribute("aria-current", "page");
    } else {
      btn.classList.remove("active");
      btn.removeAttribute("aria-current");
    }
  });
}

// ----------------------------------------------------
// ACCESSBILITY CONTROLS INITIALIZATION
// ----------------------------------------------------
document.getElementById("btn-toggle-contrast").addEventListener("click", () => {
  state.highContrast = !state.highContrast;
  document.body.classList.toggle("high-contrast", state.highContrast);
  speakText(state.highContrast ? "High Contrast Mode enabled" : "Standard Contrast restored");
});

document.getElementById("btn-toggle-size").addEventListener("click", () => {
  state.largeFont = !state.largeFont;
  document.body.classList.toggle("large-font", state.largeFont);
  speakText(state.largeFont ? "Text size increased" : "Text size reset to default");
});

document.getElementById("header-lang-display").addEventListener("click", () => {
  navigateTo("#language");
});

// Setup click triggers on mobile bottom navigation buttons
document.querySelectorAll(".bottom-nav-item").forEach(item => {
  item.addEventListener("click", () => {
    const view = item.getAttribute("data-view");
    if (view === "landing") navigateTo("#landing");
    if (view === "chatbot") navigateTo("#chatbot-home");
    if (view === "docs") navigateTo("#docs");
    if (view === "operator") navigateTo("#operator");
    if (view === "admin-dash") navigateTo("#admin-dash");
  });
});

// ----------------------------------------------------
// PAGE RENDERERS (1-20)
// ----------------------------------------------------

// 1. Landing Page
function renderLanding() {
  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: var(--space-xl) auto; text-align: center; display: flex; flex-direction: column; gap: var(--space-lg);">
      
      <!-- Top SDG Badges -->
      <div style="display: flex; gap: var(--space-sm); justify-content: center;">
        <span class="scheme-badge" style="background-color: #E11D48; color: white;">SDG 1: No Poverty</span>
        <span class="scheme-badge" style="background-color: #5B21B6; color: white;">SDG 10: Reduced Inequalities</span>
      </div>

      <h2 style="font-size: var(--font-2xl); color: var(--primary-teal); font-weight: 800;">
        ${t("welcome")}
      </h2>
      
      <p style="font-size: var(--font-md); color: var(--text-muted); max-width: 600px; margin: 0 auto; line-height: 1.6;">
        ${t("subtitle")}
      </p>

      <div style="margin: var(--space-md) 0;">
        <button id="btn-speak-welcome" class="btn-speak" aria-label="Read introduction text">
          🔊 Click to listen introduction
        </button>
      </div>

      <div style="display: flex; gap: var(--space-md); justify-content: center; margin-top: var(--space-md);">
        <button id="btn-start-discovery" class="btn btn-primary">
          ${t("startBtn")} →
        </button>
        <button id="btn-assisted-mode" class="btn btn-secondary">
          Assisted mode (CSC/Volunteers)
        </button>
      </div>

      <!-- Quick Metrics Info Card -->
      <div class="scheme-card" style="margin-top: var(--space-xl); border-left-color: var(--accent-saffron); text-align: left;">
        <h3 style="font-weight: 700; color: var(--primary-blue); margin-bottom: var(--space-xs);">Live Scheme Audit Tracker</h3>
        <p style="font-size: var(--font-sm); color: var(--text-muted);">
          Helping over <strong>1.4 Lakh rural households</strong> verify benefits matching. Updated today with local state parameters.
        </p>
      </div>

    </div>
  `;

  document.getElementById("btn-speak-welcome").addEventListener("click", () => {
    speakText(`${t("welcome")}. ${t("subtitle")}`);
  });

  document.getElementById("btn-start-discovery").addEventListener("click", () => {
    navigateTo("#language");
  });

  document.getElementById("btn-assisted-mode").addEventListener("click", () => {
    state.userMode = "operator";
    navigateTo("#auth");
  });
}

// 2. Language Selection Page
function renderLanguage() {
  const languages = [
    { code: "en", native: "English", english: "English" },
    { code: "hi", native: "हिन्दी", english: "Hindi" },
    { code: "ta", native: "தமிழ்", english: "Tamil" },
    { code: "mr", native: "मराठी", english: "Marathi" },
    { code: "te", native: "తెలుగు", english: "Telugu" },
    { code: "bn", native: "বাংলা", english: "Bengali" }
  ];

  let gridHtml = "";
  languages.forEach(l => {
    const isSel = state.language === l.code ? "selected" : "";
    gridHtml += `
      <div class="lang-card ${isSel}" data-code="${l.code}" tabindex="0" role="radio" aria-checked="${state.language === l.code ? "true" : "false"}">
        <span class="lang-native">${l.native}</span>
        <span class="lang-english">${l.english}</span>
      </div>
    `;
  });

  mainContent.innerHTML = `
    <div style="max-width: 700px; margin: var(--space-xl) auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); text-align: center; margin-bottom: var(--space-md);">
        अपनी पसंदीदा भाषा चुनें | Choose your Language
      </h2>

      <div class="lang-grid">
        ${gridHtml}
      </div>

      <div style="margin-top: var(--space-2xl); text-align: center;">
        <button id="btn-confirm-lang" class="btn btn-primary" style="width: 200px;">Confirm & Proceed</button>
      </div>
    </div>
  `;

  document.querySelectorAll(".lang-card").forEach(card => {
    const selectCard = () => {
      document.querySelectorAll(".lang-card").forEach(c => {
        c.classList.remove("selected");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("selected");
      card.setAttribute("aria-checked", "true");
      state.language = card.getAttribute("data-code");
      speakText(t("voiceTitle"));
    };

    card.addEventListener("click", selectCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectCard();
      }
    });
  });

  document.getElementById("btn-confirm-lang").addEventListener("click", () => {
    navigateTo("#auth");
  });
}

// 3. Sign In / Assisted Entry Page
function renderAuth() {
  const isOp = state.userMode === "operator";

  mainContent.innerHTML = `
    <div style="max-width: 420px; margin: var(--space-2xl) auto; width: 100%;" class="scheme-card">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); margin-bottom: var(--space-sm); text-align: center;">
        ${isOp ? "Operator Assisted Login" : "Citizen Security Entry"}
      </h2>
      <p style="font-size: var(--font-sm); color: var(--text-muted); margin-bottom: var(--space-lg); text-align: center;">
        ${isOp ? "Verify your CSC credential pin code to start register sessions." : "Login securely using OTP to save your certificates and records."}
      </p>

      <form id="auth-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="auth-mobile-input">
            ${isOp ? "CSC ID / Operator Phone Number" : "Mobile Phone Number"}
          </label>
          <input type="tel" id="auth-mobile-input" class="form-control" placeholder="10-digit number" required pattern="^[0-9]{10}$" inputmode="numeric">
          <span class="form-helper">We will send a 4-digit code for identity confirmation.</span>
          <span class="form-error" id="phone-error"></span>
        </div>

        <div class="form-group" id="otp-group" style="display: none;">
          <label class="form-label" for="auth-otp-input">Enter 4-Digit OTP Code</label>
          <input type="password" id="auth-otp-input" class="form-control" placeholder="Enter OTP" maxlength="4" inputmode="numeric">
          <span class="form-error" id="otp-error"></span>
        </div>

        <button type="submit" id="btn-auth-submit" class="btn btn-primary" style="width: 100%;">
          Send OTP Verification Code
        </button>
      </form>

      <div style="margin-top: var(--space-lg); text-align: center; border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
        <button id="btn-auth-guest" class="btn btn-secondary" style="width: 100%; border: none;">
          Skip Security & Enter as Guest
        </button>
      </div>
    </div>
  `;

  const form = document.getElementById("auth-form");
  const phoneInput = document.getElementById("auth-mobile-input");
  const otpGroup = document.getElementById("otp-group");
  const otpInput = document.getElementById("auth-otp-input");
  const submitBtn = document.getElementById("btn-auth-submit");
  const phoneErr = document.getElementById("phone-error");
  const otpErr = document.getElementById("otp-error");

  let isOtpSent = false;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    phoneErr.innerText = "";
    otpErr.innerText = "";

    if (!isOtpSent) {
      // Validate phone
      const phoneVal = phoneInput.value.trim();
      if (!/^[0-9]{10}$/.test(phoneVal)) {
        phoneInput.classList.add("is-invalid");
        phoneErr.innerText = "Please enter a valid 10-digit phone number.";
        return;
      }
      phoneInput.classList.remove("is-invalid");
      
      // Simulate sending OTP
      submitBtn.innerText = "Verifying Code...";
      submitBtn.disabled = true;
      setTimeout(() => {
        isOtpSent = true;
        submitBtn.disabled = false;
        otpGroup.style.display = "flex";
        submitBtn.innerText = "Verify and Login";
        speakText("Code sent. Please type verification OTP.");
      }, 800);
    } else {
      // Validate OTP
      const otpVal = otpInput.value.trim();
      if (otpVal !== "1234") {
        otpInput.classList.add("is-invalid");
        otpErr.innerText = "Invalid OTP code. Type '1234' for demo.";
        return;
      }
      otpInput.classList.remove("is-invalid");

      if (isOp) {
        state.activeCitizen = "Devi Lal (Patna)";
      }
      speakText("Verification successful");
      navigateTo("#onboarding");
    }
  });

  document.getElementById("btn-auth-guest").addEventListener("click", () => {
    navigateTo("#onboarding");
  });
}

// 4. Onboarding Multi-step Wizard
function renderOnboarding() {
  let currentStep = 1;

  const renderStep = () => {
    let stepContent = "";
    if (currentStep === 1) {
      stepContent = `
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 1: Geographic Information</h3>
        <div class="form-group">
          <label class="form-label" for="onboard-state">Resident State</label>
          <select id="onboard-state" class="form-control">
            <option value="Bihar" ${state.citizenData.state === "Bihar" ? "selected" : ""}>Bihar</option>
            <option value="Tamil Nadu" ${state.citizenData.state === "Tamil Nadu" ? "selected" : ""}>Tamil Nadu</option>
            <option value="Maharashtra" ${state.citizenData.state === "Maharashtra" ? "selected" : ""}>Maharashtra</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="onboard-district">District</label>
          <input type="text" id="onboard-district" class="form-control" value="${state.citizenData.district}">
        </div>
      `;
    } else if (currentStep === 2) {
      stepContent = `
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 2: Basic Demographics</h3>
        <div class="form-group">
          <label class="form-label" for="onboard-age">Age (in years)</label>
          <input type="number" id="onboard-age" class="form-control" value="${state.citizenData.age || ""}" min="1" max="120" required>
        </div>
        <div class="form-group">
          <label class="form-label">Gender</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${state.citizenData.gender === "Male" ? "active" : ""}" data-val="Male">Male</button>
            <button type="button" class="filter-pill ${state.citizenData.gender === "Female" ? "active" : ""}" data-val="Female">Female</button>
            <button type="button" class="filter-pill ${state.citizenData.gender === "Other" ? "active" : ""}" data-val="Other">Other</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Caste Category</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${state.citizenData.caste === "General" ? "active" : ""}" data-val="General">General</button>
            <button type="button" class="filter-pill ${state.citizenData.caste === "OBC" ? "active" : ""}" data-val="OBC">OBC</button>
            <button type="button" class="filter-pill ${state.citizenData.caste === "SC" ? "active" : ""}" data-val="SC">SC</button>
            <button type="button" class="filter-pill ${state.citizenData.caste === "ST" ? "active" : ""}" data-val="ST">ST</button>
          </div>
        </div>
      `;
    } else if (currentStep === 3) {
      stepContent = `
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 3: Income & Occupation</h3>
        <div class="form-group">
          <label class="form-label">Primary Occupation</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${state.citizenData.occupation === "Farmer" ? "active" : ""}" data-val="Farmer">Farmer</button>
            <button type="button" class="filter-pill ${state.citizenData.occupation === "Student" ? "active" : ""}" data-val="Student">Student</button>
            <button type="button" class="filter-pill ${state.citizenData.occupation === "Unorganized Worker" ? "active" : ""}" data-val="Unorganized Worker">Unorganized Worker</button>
            <button type="button" class="filter-pill ${state.citizenData.occupation === "Other" ? "active" : ""}" data-val="Other">Other</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="onboard-income">Monthly Household Income (₹)</label>
          <input type="number" id="onboard-income" class="form-control" value="${state.citizenData.income || ""}">
        </div>
      `;
    } else {
      stepContent = `
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 4: Additional Criteria</h3>
        <div class="form-group">
          <label class="form-label">Check all tags that apply to you:</label>
          <div style="display: flex; flex-direction: column; gap: var(--space-sm); margin-top: var(--space-sm);">
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-land" style="width: 20px; height: 20px;" ${state.citizenData.landOwnership ? "checked" : ""}>
              I own agricultural land
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-pregnant" style="width: 20px; height: 20px;" ${state.citizenData.isPregnant ? "checked" : ""}>
              I am pregnant (Maternity support eligibility)
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-organized" style="width: 20px; height: 20px;" ${state.citizenData.isOrganizedSector ? "checked" : ""}>
              I am an organized sector employee (EPF / ESI contributor)
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-bpl" style="width: 20px; height: 20px;" ${state.citizenData.isBpl ? "checked" : ""}>
              I belong to BPL category (holds BPL ration card)
            </label>
          </div>
        </div>
      `;
    }

    mainContent.innerHTML = `
      <div style="max-width: 600px; margin: var(--space-xl) auto; width: 100%;" class="scheme-card">
        <!-- Wizard step tracker -->
        <div class="wizard-progress">
          <div class="wizard-step ${currentStep >= 1 ? "completed" : ""} ${currentStep === 1 ? "active" : ""}">1</div>
          <div class="wizard-step ${currentStep >= 2 ? "completed" : ""} ${currentStep === 2 ? "active" : ""}">2</div>
          <div class="wizard-step ${currentStep >= 3 ? "completed" : ""} ${currentStep === 3 ? "active" : ""}">3</div>
          <div class="wizard-step ${currentStep >= 4 ? "completed" : ""} ${currentStep === 4 ? "active" : ""}">4</div>
        </div>

        <form id="wizard-form">
          <div style="min-height: 240px;">
            ${stepContent}
          </div>

          <div style="display: flex; justify-content: space-between; margin-top: var(--space-xl); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
            <button type="button" id="btn-wizard-prev" class="btn btn-secondary" ${currentStep === 1 ? "disabled" : ""}>
              ← Back
            </button>
            <button type="submit" id="btn-wizard-next" class="btn btn-primary">
              ${currentStep === 4 ? "Analyze Matching Schemes ✓" : "Next Step →"}
            </button>
          </div>
        </form>
      </div>
    `;

    // Re-attach custom listeners for elements
    if (currentStep === 1) {
      document.getElementById("onboard-state").addEventListener("change", (e) => {
        state.citizenData.state = e.target.value;
      });
      document.getElementById("onboard-district").addEventListener("input", (e) => {
        state.citizenData.district = e.target.value;
      });
    }

    if (currentStep === 2) {
      document.getElementById("onboard-age").addEventListener("input", (e) => {
        state.citizenData.age = parseInt(e.target.value) || 0;
      });

      const pills = document.querySelectorAll(".form-group:nth-child(3) .filter-pill");
      pills.forEach(p => p.addEventListener("click", () => {
        pills.forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        state.citizenData.gender = p.getAttribute("data-val");
      }));

      const castePills = document.querySelectorAll(".form-group:nth-child(4) .filter-pill");
      castePills.forEach(p => p.addEventListener("click", () => {
        castePills.forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        state.citizenData.caste = p.getAttribute("data-val");
      }));
    }

    if (currentStep === 3) {
      const occPills = document.querySelectorAll(".form-group:nth-child(2) .filter-pill");
      occPills.forEach(p => p.addEventListener("click", () => {
        occPills.forEach(x => x.classList.remove("active"));
        p.classList.add("active");
        state.citizenData.occupation = p.getAttribute("data-val");
        if (state.citizenData.occupation === "Student") {
          state.citizenData.isStudent = true;
        } else {
          state.citizenData.isStudent = false;
        }
      }));

      document.getElementById("onboard-income").addEventListener("input", (e) => {
        state.citizenData.income = parseInt(e.target.value) || 0;
      });
    }

    if (currentStep === 4) {
      document.getElementById("tag-land").addEventListener("change", (e) => {
        state.citizenData.landOwnership = e.target.checked;
      });
      document.getElementById("tag-pregnant").addEventListener("change", (e) => {
        state.citizenData.isPregnant = e.target.checked;
      });
      document.getElementById("tag-organized").addEventListener("change", (e) => {
        state.citizenData.isOrganizedSector = e.target.checked;
      });
      document.getElementById("tag-bpl").addEventListener("change", (e) => {
        state.citizenData.isBpl = e.target.checked;
      });
    }

    // Navigation triggers
    document.getElementById("btn-wizard-prev").addEventListener("click", () => {
      currentStep--;
      renderStep();
    });

    document.getElementById("wizard-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (currentStep < 4) {
        currentStep++;
        renderStep();
        speakText(`Onboarding step ${currentStep}`);
      } else {
        speakText("Onboarding complete. Generating scheme recommendations.");
        navigateTo("#results");
      }
    });
  };

  renderStep();
}

// 5. Chatbot Home Page
function renderChatbotHome() {
  mainContent.innerHTML = `
    <div style="max-width: 700px; margin: var(--space-lg) auto; width: 100%; display: flex; flex-direction: column; gap: var(--space-lg);">
      <div style="text-align: center;">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700; margin-bottom: var(--space-xs);">
          AI Scheme Finder Chatbot
        </h2>
        <p style="font-size: var(--font-sm); color: var(--text-muted);">
          Ask questions naturally or choose popular topics to evaluate your family benefits.
        </p>
      </div>

      <div class="scheme-card" style="border-left-color: var(--primary-blue);">
        <h3 style="font-weight: 700; font-size: var(--font-md); color: var(--primary-teal); margin-bottom: var(--space-sm);">Quick Start Topics</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-sm);">
          <button class="btn btn-secondary btn-sm chat-topic-btn" data-topic="farming" style="justify-content: flex-start;">🧑‍🌾 Farmers Income & Seed Subsidies</button>
          <button class="btn btn-secondary btn-sm chat-topic-btn" data-topic="pension" style="justify-content: flex-start;">👵 Old Age & Widow Pension Details</button>
          <button class="btn btn-secondary btn-sm chat-topic-btn" data-topic="health" style="justify-content: flex-start;">🏥 Cashless Treatment & Medicines</button>
          <button class="btn btn-secondary btn-sm chat-topic-btn" data-topic="scholarship" style="justify-content: flex-start;">🎓 SC/ST Post Matric Scholarships</button>
        </div>
      </div>

      <div style="text-align: center; margin: var(--space-md) 0;">
        <button id="btn-start-fresh-chat" class="btn btn-primary" style="width: 250px;">
          💬 Start Conversation
        </button>
      </div>

      <!-- Historical records -->
      <div>
        <h3 style="font-weight: 700; margin-bottom: var(--space-xs); font-size: var(--font-base);">Your Recent Chats</h3>
        <div class="scheme-card" style="padding: var(--space-md); cursor: pointer;" id="chat-history-card">
          <div style="display: flex; justify-content: space-between; font-size: var(--font-sm);">
            <strong>Discussion on Pension Eligibility</strong>
            <span style="color: var(--text-muted);">2 hours ago</span>
          </div>
          <p style="font-size: var(--font-xs); color: var(--text-muted); margin-top: var(--space-xs);">
            System: "To see if you qualify, what is your household monthly income?"
          </p>
        </div>
      </div>
    </div>
  `;

  const topics = document.querySelectorAll(".chat-topic-btn");
  topics.forEach(t => t.addEventListener("click", () => {
    const topic = t.getAttribute("data-topic");
    state.activeChatTopic = topic;
    state.chatHistory = [
      { sender: "bot", text: `Namaste. You selected the ${topic.toUpperCase()} query pipeline. Let's inspect your details. What is your resident state?` }
    ];
    navigateTo("#active-chat");
  }));

  document.getElementById("btn-start-fresh-chat").addEventListener("click", () => {
    state.chatHistory = [
      { sender: "bot", text: "Namaste! What is your age and occupation so I can check matching schemes?" }
    ];
    navigateTo("#active-chat");
  });

  document.getElementById("chat-history-card").addEventListener("click", () => {
    navigateTo("#active-chat");
  });
}

// 6. Active Chat Page (with Speech Synthesis and interactive simulation)
function renderActiveChat() {
  mainContent.innerHTML = `
    <div style="max-width: 700px; margin: 0 auto; width: 100%; display: flex; flex-direction: column; flex: 1;">
      <div style="background-color: var(--bg-secondary); padding: var(--space-sm) var(--space-md); display: flex; justify-content: space-between; align-items: center; border-radius: var(--radius-md) var(--radius-md) 0 0; border-bottom: 2px solid var(--primary-teal);">
        <div style="display: flex; align-items: center; gap: var(--space-xs);">
          <span style="width: 10px; height: 10px; border-radius: 50%; background-color: var(--status-success);"></span>
          <strong style="font-size: var(--font-sm);">Assisted Scheme Finder AI</strong>
        </div>
        <button id="btn-toggle-voice" class="btn btn-secondary btn-sm" style="min-height:30px; padding: 2px 8px;">
          🔊 Mute Voice
        </button>
      </div>

      <div class="chat-container">
        <div class="chat-history" id="chat-history-body">
          <!-- Chat messages render dynamically -->
        </div>

        <!-- Suggestion response pills -->
        <div class="pill-grid" style="padding: var(--space-sm) 0;" id="chat-suggestion-chips">
          <button class="filter-pill chat-chip">Yes, I own land</button>
          <button class="filter-pill chat-chip">No land owned</button>
          <button class="filter-pill chat-chip">Not Sure</button>
        </div>

        <!-- Chat Input Form -->
        <form id="chat-input-form" class="chat-input-area">
          <div class="chat-input-wrapper">
            <input type="text" id="chat-message-input" class="form-control chat-input" placeholder="Type your answer in Hindi or English..." required autocomplete="off">
            <button type="button" id="chat-btn-mic" class="chat-mic-btn" aria-label="Use microphone for speech input">
              🎙️
            </button>
          </div>
          <button type="submit" class="btn btn-primary" style="min-height: 48px;">Send</button>
        </form>
      </div>
    </div>
  `;

  const historyBody = document.getElementById("chat-history-body");
  const form = document.getElementById("chat-input-form");
  const input = document.getElementById("chat-message-input");
  const micBtn = document.getElementById("chat-btn-mic");
  const toggleVoice = document.getElementById("btn-toggle-voice");

  // Read voice active status
  toggleVoice.addEventListener("click", () => {
    state.speechSynthEnabled = !state.speechSynthEnabled;
    toggleVoice.innerText = state.speechSynthEnabled ? "🔊 Mute Voice" : "🔇 Enable Voice";
  });

  const updateChatList = () => {
    historyBody.innerHTML = "";
    state.chatHistory.forEach((msg, idx) => {
      const bubble = document.createElement("div");
      bubble.className = `chat-bubble ${msg.sender}`;
      bubble.innerText = msg.text;

      if (msg.sender === "bot") {
        const speakBtn = document.createElement("button");
        speakBtn.className = "btn-speak";
        speakBtn.innerHTML = "🔊 Read";
        speakBtn.style.display = "block";
        speakBtn.style.marginTop = "4px";
        speakBtn.addEventListener("click", () => speakText(msg.text));
        bubble.appendChild(speakBtn);
      }
      historyBody.appendChild(bubble);
    });
    historyBody.scrollTop = historyBody.scrollHeight;
  };

  updateChatList();

  // Highlight speaker voice automatically for first loading bubble
  if (state.speechSynthEnabled && state.chatHistory.length > 0) {
    speakText(state.chatHistory[state.chatHistory.length - 1].text);
  }

  // Interactive chip triggers
  document.querySelectorAll(".chat-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      input.value = chip.innerText;
      form.dispatchEvent(new Event("submit"));
    });
  });

  // Mic Simulation trigger
  micBtn.addEventListener("click", () => {
    micBtn.classList.add("active");
    speakText("Listening now. Please talk.");
    setTimeout(() => {
      micBtn.classList.remove("active");
      input.value = "Yes, my monthly income is less than twelve thousand.";
    }, 2000);
  });

  // Handle form submission response tree
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    state.chatHistory.push({ sender: "user", text });
    input.value = "";
    updateChatList();

    // Trigger AI response calculation timeout
    setTimeout(() => {
      let botResponse = "";
      state.chatStep++;

      if (state.chatStep === 1) {
        botResponse = "Perfect. To check PM-Kisan matching eligibility, do you own agricultural land records mapped to your name?";
      } else if (state.chatStep === 2) {
        botResponse = "Understood. The rules engine identifies that you qualify for PM-Kisan and PM-SYM Schemes. Would you like to review the eligibility calculations details?";
        // Add dynamic quick buttons
        const chipContainer = document.getElementById("chat-suggestion-chips");
        chipContainer.innerHTML = `
          <button class="filter-pill" id="chip-show-results">Show matched schemes</button>
          <button class="filter-pill" id="chip-show-docs">Check required document vault</button>
        `;
        document.getElementById("chip-show-results").addEventListener("click", () => navigateTo("#results"));
        document.getElementById("chip-show-docs").addEventListener("click", () => navigateTo("#docs"));
      } else {
        botResponse = "Let's review the matches. Redirecting you to matching results list.";
        setTimeout(() => navigateTo("#results"), 1200);
      }

      state.chatHistory.push({ sender: "bot", text: botResponse });
      updateChatList();
      if (state.speechSynthEnabled) speakText(botResponse);
    }, 1000);
  });
}

// 7. Eligibility Results Page
function renderResults() {
  let cardHtml = "";
  
  schemesData.forEach(scheme => {
    const evaluation = calculateMatch(scheme, state.citizenData);
    const isSaved = state.savedSchemes.includes(scheme.id);
    
    cardHtml += `
      <div class="scheme-card" style="border-left-color: ${evaluation.score > 70 ? "var(--primary-teal)" : "var(--accent-saffron)"};">
        <div class="scheme-card-header">
          <div>
            <span class="scheme-badge">${scheme.category}</span>
            <h3 class="scheme-title" style="margin-top: var(--space-xs);">${scheme.name}</h3>
          </div>
          <div style="text-align: right;">
            <div style="font-weight: 700; color: var(--primary-teal); font-size: var(--font-lg);">${evaluation.score}% Match</div>
            <div class="scheme-benefit-badge">${scheme.benefit}</div>
          </div>
        </div>
        
        <p style="font-size: var(--font-sm); margin-top: var(--space-sm); color: var(--text-muted);">${scheme.overview}</p>

        <!-- Explainable reason block -->
        <div class="scheme-reason">
          <strong>Why you qualify:</strong>
          <ul style="margin-left: var(--space-md); font-size: var(--font-xs); margin-top: var(--space-xs); display: flex; flex-direction: column; gap: 2px;">
            ${evaluation.reasons.slice(0, 2).map(r => `<li>${r}</li>`).join("")}
          </ul>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: var(--space-md);">
          <button class="btn btn-secondary btn-sm btn-bookmark-toggle" data-id="${scheme.id}">
            ${isSaved ? "★ Saved" : "☆ Save Scheme"}
          </button>
          <div style="display: flex; gap: var(--space-sm);">
            <button class="btn btn-secondary btn-sm btn-detail-trigger" data-id="${scheme.id}">Details</button>
            <button class="btn btn-primary btn-sm btn-apply-trigger" data-id="${scheme.id}">Apply Now</button>
          </div>
        </div>
      </div>
    `;
  });

  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        <div>
          <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Matching Benefits Schemes</h2>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">
            Based on: Age ${state.citizenData.age}, ${state.citizenData.occupation}, Income ₹${state.citizenData.income}/month.
          </span>
        </div>
        <button id="btn-results-compare" class="btn btn-secondary btn-sm">
          ⚖️ Compare Schemes (${state.comparisonIds.length})
        </button>
      </div>

      <div class="scheme-list">
        ${cardHtml}
      </div>
    </div>
  `;

  // Attach event handlers
  document.querySelectorAll(".btn-bookmark-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      if (state.savedSchemes.includes(id)) {
        state.savedSchemes = state.savedSchemes.filter(x => x !== id);
        btn.innerText = "☆ Save Scheme";
      } else {
        state.savedSchemes.push(id);
        btn.innerText = "★ Saved";
      }
    });
  });

  document.querySelectorAll(".btn-detail-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      navigateTo(`#detail?id=${id}`);
    });
  });

  document.querySelectorAll(".btn-apply-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      navigateTo("#docs");
    });
  });

  document.getElementById("btn-results-compare").addEventListener("click", () => {
    navigateTo("#comparison");
  });
}

// 8. Scheme Detail Page (with tabs and collapsible content)
function renderDetail() {
  const scheme = schemesData.find(s => s.id === state.currentSchemeId) || schemesData[0];
  const evalResult = calculateMatch(scheme, state.citizenData);

  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="margin-bottom: var(--space-md);">
        <a href="#results" style="text-decoration: none; color: var(--primary-teal); font-weight: 600;">← Back to matching list</a>
      </div>

      <div class="scheme-card" style="border-left-color: var(--primary-blue);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <span class="scheme-badge">${scheme.category}</span>
            <h2 style="font-size: var(--font-xl); color: var(--primary-blue); font-weight: 700; margin-top: var(--space-xs);">${scheme.name}</h2>
            <div class="scheme-benefit-badge" style="font-size: var(--font-base);">${scheme.benefit}</div>
          </div>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">Verified date: ${scheme.lastVerified}</span>
        </div>

        <div style="margin-top: var(--space-lg); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
          <h3 style="font-size: var(--font-md); font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-sm);">Overview & Purpose</h3>
          <p style="font-size: var(--font-base); color: var(--text-dark); line-height: 1.6;">${scheme.overview}</p>
        </div>

        <!-- Document checklist required -->
        <div style="margin-top: var(--space-lg);">
          <h3 style="font-size: var(--font-md); font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-sm);">Mandatory Verification Documents</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-xs);">
            ${scheme.documents.map(d => `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-sm); background-color: var(--bg-secondary); border-radius: var(--radius-sm);">
                <span style="font-size: var(--font-sm); font-weight: 500;">📄 ${d.name}</span>
                <span style="font-size: var(--font-xs); color: var(--status-error); font-weight: 600;">Required</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Application workflow -->
        <div style="margin-top: var(--space-lg);">
          <h3 style="font-size: var(--font-md); font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-sm);">How to Claim & Apply</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
            <div style="padding: var(--space-md); border: 1px solid var(--bg-tertiary); border-radius: var(--radius-md);">
              <strong>💻 Digital Method (Online)</strong>
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 2px;">${scheme.applicationProcess.online}</p>
            </div>
            <div style="padding: var(--space-md); border: 1px solid var(--bg-tertiary); border-radius: var(--radius-md);">
              <strong>🏪 Assisted Method (Offline at CSC centres)</strong>
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 2px;">${scheme.applicationProcess.offline}</p>
            </div>
          </div>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: var(--space-sm); margin-top: var(--space-xl); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
          <button id="btn-detail-compare-toggle" class="btn btn-secondary">
            ${state.comparisonIds.includes(scheme.id) ? "Remove from Compare" : "Add to Compare"}
          </button>
          <button id="btn-detail-apply" class="btn btn-primary">Process Application Checklist →</button>
        </div>

      </div>
    </div>
  `;

  document.getElementById("btn-detail-compare-toggle").addEventListener("click", () => {
    if (state.comparisonIds.includes(scheme.id)) {
      state.comparisonIds = state.comparisonIds.filter(x => x !== scheme.id);
    } else {
      if (state.comparisonIds.length >= 3) {
        speakText("Max 3 schemes allowed in comparison");
        return;
      }
      state.comparisonIds.push(scheme.id);
    }
    renderDetail();
  });

  document.getElementById("btn-detail-apply").addEventListener("click", () => {
    navigateTo("#docs");
  });
}

// 9. Scheme Comparison Page
function renderComparison() {
  const selectedSchemes = schemesData.filter(s => state.comparisonIds.includes(s.id));

  let colsHtml = "";
  if (selectedSchemes.length === 0) {
    colsHtml = `<tr><td colspan="4" style="text-align: center; padding: var(--space-xl); color: var(--text-muted);">No schemes chosen to compare. View matching results list to select options.</td></tr>`;
  } else {
    // Generate comparison rows
    const categories = ["Benefit Payout", "Admin Sponsor", "Key Eligibility", "Documents List"];
    
    colsHtml += `
      <tr style="background-color: var(--primary-teal-light);">
        <th style="padding: var(--space-md); text-align: left; font-weight: 700;">Parameters</th>
        ${selectedSchemes.map(s => `<th style="padding: var(--space-md); text-align: left; font-weight: 700; color: var(--primary-teal);">${s.name}</th>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Benefit Payout</td>
        ${selectedSchemes.map(s => `<td style="padding: var(--space-md); color: var(--accent-saffron-hover); font-weight: 700;">${s.benefit}</td>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Sponsorship Level</td>
        ${selectedSchemes.map(s => `<td style="padding: var(--space-md);">${s.sponsor} Government</td>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Required Documents</td>
        ${selectedSchemes.map(s => `
          <td style="padding: var(--space-md); font-size: var(--font-sm);">
            ${s.documents.map(d => `• ${d.name}`).join("<br>")}
          </td>
        `).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">State Status Check</td>
        ${selectedSchemes.map(s => `
          <td style="padding: var(--space-md);">
            <span class="scheme-badge" style="background-color: var(--status-success-light); color: var(--status-success);">Active Integration</span>
          </td>
        `).join("")}
      </tr>
    `;
  }

  mainContent.innerHTML = `
    <div style="max-width: 900px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg);">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Scheme Comparison Matrix</h2>
        <a href="#results" class="btn btn-secondary btn-sm">Return to Schemes list</a>
      </div>

      <div style="overflow-x: auto; background-color: var(--bg-primary); border-radius: var(--radius-lg); border: 1px solid var(--bg-tertiary); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse;">
          ${colsHtml}
        </table>
      </div>
    </div>
  `;
}

// 10. Document Checklist / Vault Page
function renderDocs() {
  let docCardsHtml = "";
  
  state.documentsVault.forEach(doc => {
    let actBtn = "";
    if (doc.status === "missing") {
      actBtn = `
        <div style="display: flex; gap: var(--space-sm); align-items: center;">
          <input type="file" id="file-input-${doc.id}" style="display: none;" class="doc-file-uploader" data-id="${doc.id}">
          <button class="btn btn-primary btn-sm btn-doc-upload-trigger" data-id="${doc.id}">📸 Upload Scan</button>
          <button class="btn btn-secondary btn-sm btn-doc-digi" data-id="${doc.id}">🔒 DigiLocker Sync</button>
        </div>
      `;
    } else {
      actBtn = `
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: var(--font-xs); color: var(--text-muted);">
          <span>File: <strong>${doc.file}</strong></span>
          <button class="btn btn-secondary btn-sm btn-doc-remove" data-id="${doc.id}" style="min-height:30px; padding: 2px 8px; border:none; color:var(--status-error);">Remove</button>
        </div>
      `;
    }

    docCardsHtml += `
      <div class="doc-card">
        <div class="doc-status-row">
          <strong style="font-size: var(--font-base); color: var(--primary-blue);">${doc.name}</strong>
          <span class="doc-badge ${doc.status}">${doc.status.toUpperCase()}</span>
        </div>
        <p style="font-size: var(--font-xs); color: var(--text-muted);">Required for verifying age, income status or residency checks.</p>
        <div style="margin-top: var(--space-sm);">
          ${actBtn}
        </div>
      </div>
    `;
  });

  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm); margin-bottom: var(--space-lg);">
        <div>
          <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Citizen Documents Vault</h2>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">Verify your credentials securely via Aadhaar link or local snapshot upload.</span>
        </div>
        <span class="scheme-badge" style="background-color: var(--accent-saffron-light); color: var(--accent-saffron-hover); font-weight: 700;">
          Missing ${state.documentsVault.filter(d => d.status === "missing").length} Documents
        </span>
      </div>

      <div class="doc-grid">
        ${docCardsHtml}
      </div>

      <div style="margin-top: var(--space-xl); background-color: var(--primary-teal-light); padding: var(--space-md); border-radius: var(--radius-md); display: flex; align-items: center; gap: var(--space-md);">
        <span style="font-size: 24px;">🛡️</span>
        <p style="font-size: var(--font-xs); color: var(--primary-teal); line-height: 1.4;">
          <strong>Security Promise:</strong> All uploads are processed inside sandboxed containers locally before encrypting for department submission records.
        </p>
      </div>
    </div>
  `;

  // Attach event actions
  document.querySelectorAll(".btn-doc-upload-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      document.getElementById(`file-input-${id}`).click();
    });
  });

  document.querySelectorAll(".doc-file-uploader").forEach(input => {
    input.addEventListener("change", (e) => {
      const id = input.getAttribute("data-id");
      const file = e.target.files[0];
      if (file) {
        const target = state.documentsVault.find(d => d.id === id);
        if (target) {
          target.status = "uploaded";
          target.file = file.name;
          speakText(`${target.name} uploaded successfully`);
          renderDocs();
        }
      }
    });
  });

  document.querySelectorAll(".btn-doc-digi").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const target = state.documentsVault.find(d => d.id === id);
      if (target) {
        btn.innerText = "Syncing...";
        btn.disabled = true;
        setTimeout(() => {
          target.status = "verified";
          target.file = `DigiLocker_${id.toUpperCase()}_Verified.pdf`;
          speakText(`${target.name} fetched from DigiLocker`);
          renderDocs();
        }, 1200);
      }
    });
  });

  document.querySelectorAll(".btn-doc-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const target = state.documentsVault.find(d => d.id === id);
      if (target) {
        target.status = "missing";
        target.file = null;
        renderDocs();
      }
    });
  });
}

// 11. Saved Schemes Page
function renderSaved() {
  const savedList = schemesData.filter(s => state.savedSchemes.includes(s.id));

  let itemsHtml = "";
  if (savedList.length === 0) {
    itemsHtml = `<div class="form-helper" style="text-align: center; padding: var(--space-xl);">You haven't bookmarked any schemes yet. Go to recommendations page to save.</div>`;
  } else {
    savedList.forEach(s => {
      itemsHtml += `
        <div class="scheme-card" style="border-left-color: var(--primary-teal);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span class="scheme-badge">${s.category}</span>
              <h3 class="scheme-title" style="margin-top:4px;">${s.name}</h3>
            </div>
            <button class="btn btn-secondary btn-sm btn-unsave" data-id="${s.id}">★ Saved</button>
          </div>
          <p style="font-size: var(--font-xs); margin-top: 8px; color: var(--text-muted);">${s.overview}</p>
          <div style="margin-top: var(--space-md); display:flex; justify-content:flex-end; gap: var(--space-xs);">
             <a href="#detail?id=${s.id}" class="btn btn-secondary btn-sm">Overview Details</a>
             <a href="#docs" class="btn btn-primary btn-sm">Complete Checklist</a>
          </div>
        </div>
      `;
    });
  }

  mainContent.innerHTML = `
    <div style="max-width: 700px; margin: 0 auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        Your Saved Schemes (${state.savedSchemes.length})
      </h2>
      <div style="display:flex; flex-direction:column; gap: var(--space-md);">
        ${itemsHtml}
      </div>
    </div>
  `;

  document.querySelectorAll(".btn-unsave").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      state.savedSchemes = state.savedSchemes.filter(x => x !== id);
      renderSaved();
    });
  });
}

// 12. Reminders Center Page
function renderReminders() {
  let remindersHtml = "";

  state.reminders.forEach(r => {
    remindersHtml += `
      <div class="scheme-card" style="border-left-color: ${r.urgency === "critical" ? "var(--status-error)" : "var(--status-warning)"};">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong style="color: var(--primary-blue);">${r.text}</strong>
          <span class="scheme-badge" style="background-color: ${r.urgency === "critical" ? "var(--status-error-light)" : "var(--status-warning-light)"}; color: ${r.urgency === "critical" ? "var(--status-error)" : "var(--status-warning)"};">
            ${r.urgency.toUpperCase()}
          </span>
        </div>
        <p style="font-size: var(--font-xs); color: var(--text-muted); margin-top: 4px;">Deadline Target Date: <strong>${r.date}</strong></p>
        <div style="display: flex; justify-content: flex-end; gap: var(--space-sm); margin-top: var(--space-sm);">
          <button class="btn btn-secondary btn-sm btn-reminder-dismiss" data-id="${r.id}">Dismiss Notification</button>
          <a href="#docs" class="btn btn-primary btn-sm">Upload Now</a>
        </div>
      </div>
    `;
  });

  mainContent.innerHTML = `
    <div style="max-width: 750px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Reminders & Alerts</h2>
        <span class="scheme-badge" style="background-color: var(--status-error-light); color: var(--status-error); font-weight: 700;">Critical Deadline Active</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-md);">
        ${remindersHtml}
      </div>
    </div>
  `;

  document.querySelectorAll(".btn-reminder-dismiss").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      state.reminders = state.reminders.filter(x => x.id !== id);
      renderReminders();
    });
  });
}

// 13. Profile and Settings Page
function renderProfile() {
  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        Profile & Accessibility Preferences
      </h2>

      <div class="detail-grid">
        <!-- Personal info column -->
        <div class="scheme-card" style="border-left-color: var(--primary-blue);">
          <h3 style="font-weight: 700; color: var(--primary-blue); margin-bottom: var(--space-md);">Citizen Demographic Profile</h3>
          
          <div class="form-group">
            <label class="form-label" for="profile-state">State Territory</label>
            <input type="text" id="profile-state" class="form-control" value="${state.citizenData.state}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-district">District Area</label>
            <input type="text" id="profile-district" class="form-control" value="${state.citizenData.district}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-age">Citizen Age</label>
            <input type="number" id="profile-age" class="form-control" value="${state.citizenData.age}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-income">Monthly income boundary (₹)</label>
            <input type="number" id="profile-income" class="form-control" value="${state.citizenData.income}">
          </div>
          
          <button id="btn-save-profile" class="btn btn-primary" style="width: 100%; margin-top: var(--space-md);">Save & Recalculate Benefits</button>
        </div>

        <!-- Preferences panel -->
        <div class="scheme-card" style="border-left-color: var(--accent-saffron);">
          <h3 style="font-weight: 700; color: var(--primary-blue); margin-bottom: var(--space-md);">Accessibility Controls</h3>
          
          <div style="display:flex; flex-direction:column; gap: var(--space-md);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">High Contrast Colors</span>
              <button id="profile-btn-contrast" class="btn btn-secondary btn-sm">${state.highContrast ? "ON" : "OFF"}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">Enlarged Text Scale</span>
              <button id="profile-btn-font" class="btn btn-secondary btn-sm">${state.largeFont ? "ON" : "OFF"}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">Synthesized Speech Mode</span>
              <button id="profile-btn-speech" class="btn btn-secondary btn-sm">${state.speechSynthEnabled ? "ON" : "OFF"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Profile save action triggers
  document.getElementById("btn-save-profile").addEventListener("click", () => {
    state.citizenData.state = document.getElementById("profile-state").value.trim();
    state.citizenData.district = document.getElementById("profile-district").value.trim();
    state.citizenData.age = parseInt(document.getElementById("profile-age").value) || 0;
    state.citizenData.income = parseInt(document.getElementById("profile-income").value) || 0;
    speakText("Profile details updated successfully");
    navigateTo("#results");
  });

  // Attach toggles linking back to top buttons
  document.getElementById("profile-btn-contrast").addEventListener("click", () => {
    document.getElementById("btn-toggle-contrast").click();
    renderProfile();
  });
  document.getElementById("profile-btn-font").addEventListener("click", () => {
    document.getElementById("btn-toggle-size").click();
    renderProfile();
  });
  document.getElementById("profile-btn-speech").addEventListener("click", () => {
    state.speechSynthEnabled = !state.speechSynthEnabled;
    speakText(state.speechSynthEnabled ? "Speech synthesiser activated" : "");
    renderProfile();
  });
}

// 14. Help Center (with offline/CSC locator triggers)
function renderHelp() {
  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        Citizen Support & Offline Service Centres
      </h2>

      <div class="detail-grid">
        <!-- Interactive FAQ section -->
        <div>
          <h3 style="font-weight: 700; margin-bottom: var(--space-sm); font-size: var(--font-md);">Frequently Asked Questions</h3>
          
          <div style="display:flex; flex-direction:column; gap: var(--space-xs);">
            <details style="background-color: var(--bg-primary); padding: var(--space-sm); border: 1px solid var(--bg-tertiary); border-radius: var(--radius-md); cursor: pointer;">
              <summary style="font-weight: 600; color: var(--primary-blue);">How long does it take for pension money to reach my bank?</summary>
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 4px; padding-left: 8px;">
                It typically takes 30-45 working days after the Block Officer verifies the uploaded Income and BPL Certificates.
              </p>
            </details>

            <details style="background-color: var(--bg-primary); padding: var(--space-sm); border: 1px solid var(--bg-tertiary); border-radius: var(--radius-md); cursor: pointer;">
              <summary style="font-weight: 600; color: var(--primary-blue);">Can a farmer with 3 hectares apply for PM-Kisan?</summary>
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 4px; padding-left: 8px;">
                No, PM-Kisan focuses on small and marginal landholders holding cultivable land up to 2 hectares only.
              </p>
            </details>
          </div>
        </div>

        <!-- Phone contact and CSC coordinates -->
        <div class="scheme-card" style="border-left-color: var(--accent-saffron);">
          <h3 style="font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-md);">Find Near CSC Desk</h3>
          <p style="font-size: var(--font-xs); color: var(--text-muted); margin-bottom: var(--space-sm);">
            Common Service Centres provide free scan uploads and print receipts.
          </p>

          <div style="padding: var(--space-sm); background-color: var(--bg-secondary); border-radius: var(--radius-sm); font-size: var(--font-xs); margin-bottom: var(--space-md);">
            📍 <strong>Patna Sadar CSC Centre</strong><br>
            Opposite Block Development Office, Patna, Bihar 800001<br>
            Phone: +91 94723-XXXXX
          </div>

          <a href="tel:1800111555" class="btn btn-primary" style="width: 100%; min-height: 48px;">
            📞 Call National Helpdesk
          </a>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// ADMIN CONTROLS INTERFACES (15-19)
// ----------------------------------------------------
function renderAdminLayout(activeTab, contentHtml) {
  mainContent.innerHTML = `
    <div style="width: 100%;">
      <div style="border-bottom: 2px solid var(--primary-teal); padding-bottom: var(--space-sm); margin-bottom: var(--space-md); display:flex; justify-content:space-between; align-items:center;">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">National Benefits Platform - Central Admin Control panel</h2>
        <span class="scheme-badge" style="background-color: var(--primary-blue); color: white;">Super Admin Mode</span>
      </div>

      <div class="admin-container">
        <!-- Sidebar Links -->
        <aside class="admin-sidebar" role="navigation" aria-label="Admin Navigation">
          <button class="admin-sidebar-link ${activeTab === 'dash' ? 'active' : ''}" id="admin-tab-dash">📈 System Dashboard</button>
          <button class="admin-sidebar-link ${activeTab === 'schemes' ? 'active' : ''}" id="admin-tab-schemes">📋 Scheme Management</button>
          <button class="admin-sidebar-link ${activeTab === 'rules' ? 'active' : ''}" id="admin-tab-rules">⚙️ Eligibility Rule Builder</button>
          <button class="admin-sidebar-link ${activeTab === 'audits' ? 'active' : ''}" id="admin-tab-audits">💬 Chat Transcript Review</button>
          <button class="admin-sidebar-link ${activeTab === 'kb' ? 'active' : ''}" id="admin-tab-kb">📂 Knowledge Base Manager</button>
        </aside>

        <!-- Admin Content Injection Target -->
        <div class="admin-content">
          ${contentHtml}
        </div>
      </div>
    </div>
  `;

  // Attach sidebar link listeners
  document.getElementById("admin-tab-dash").addEventListener("click", () => navigateTo("#admin-dash"));
  document.getElementById("admin-tab-schemes").addEventListener("click", () => navigateTo("#admin-schemes"));
  document.getElementById("admin-tab-rules").addEventListener("click", () => navigateTo("#admin-rule-builder"));
  document.getElementById("admin-tab-audits").addEventListener("click", () => navigateTo("#admin-transcripts"));
  document.getElementById("admin-tab-kb").addEventListener("click", () => navigateTo("#admin-kb"));
}

// 15. Admin Dashboard
function renderAdminDash() {
  const dashHtml = `
    <h3 style="font-weight:700; margin-bottom: var(--space-md); color: var(--primary-blue);">Platform Metrics Overview</h3>
    
    <div class="metrics-grid">
      <div class="metric-card">
        <span>Total Registered Citizens</span>
        <div class="metric-value">1,48,220</div>
        <span style="font-size:var(--font-xs); color:var(--status-success);">📈 +12% this week</span>
      </div>
      <div class="metric-card saffron">
        <span>Verified Schemes Matched</span>
        <div class="metric-value">₹24.8 Cr</div>
        <span style="font-size:var(--font-xs); color:var(--text-muted);">Estimated potential payouts</span>
      </div>
      <div class="metric-card">
        <span>AI Success Resolution</span>
        <div class="metric-value">98.2%</div>
        <span style="font-size:var(--font-xs); color:var(--status-success);">Lighthouse: 100/100 A11y</span>
      </div>
    </div>

    <!-- Active warnings / audits list -->
    <div style="margin-top: var(--space-lg);">
      <h4 style="font-weight: 700; margin-bottom: var(--space-sm);">Operator System Alerts</h4>
      <div style="display:flex; flex-direction:column; gap: var(--space-xs);">
        <div style="padding: var(--space-sm); background-color: var(--status-warning-light); border-left:4px solid var(--status-warning); border-radius: var(--radius-sm); font-size:var(--font-sm);">
          ⚠️ <strong>CSC Sync Alert:</strong> 12 registrations from district "Rohtas" are queued offline awaiting verification signatures.
        </div>
      </div>
    </div>
  `;

  renderAdminLayout("dash", dashHtml);
}

// 16. Scheme Management
function renderAdminSchemes() {
  let listHtml = "";
  schemesData.forEach(s => {
    listHtml += `
      <tr style="border-bottom: 1px solid var(--bg-tertiary);">
        <td style="padding:var(--space-sm); font-weight:600; font-size:var(--font-sm);">${s.name}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm);">${s.category}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm); color:var(--primary-teal); font-weight:700;">${s.benefit}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm);">
          <button class="btn btn-secondary btn-sm admin-btn-edit-scheme" data-id="${s.id}" style="min-height:30px; padding: 2px 8px;">Modify</button>
        </td>
      </tr>
    `;
  });

  const schemesHtml = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-md);">
      <h3 style="font-weight:700; color:var(--primary-blue);">Welfare Scheme Registry</h3>
      <button class="btn btn-primary btn-sm" id="btn-admin-add-scheme">+ Add New Scheme</button>
    </div>

    <table style="width:100%; border-collapse:collapse; text-align:left;">
      <thead>
        <tr style="background-color: var(--bg-secondary);">
          <th style="padding:var(--space-sm); font-weight:700;">Scheme Title</th>
          <th style="padding:var(--space-sm); font-weight:700;">Category</th>
          <th style="padding:var(--space-sm); font-weight:700;">Payout Benefit</th>
          <th style="padding:var(--space-sm); font-weight:700;">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${listHtml}
      </tbody>
    </table>
  `;

  renderAdminLayout("schemes", schemesHtml);

  document.getElementById("btn-admin-add-scheme").addEventListener("click", () => {
    speakText("Form triggered to define new welfare scheme metadata");
    alert("SIH Prototype Feature: Scheme Creation Wizard opened");
  });
}

// 17. Visual Eligibility Rule Builder (logical statement engine preview)
function renderAdminRuleBuilder() {
  const target = schemesData.find(s => s.id === state.adminRuleTargetScheme) || schemesData[0];
  const rules = target.eligibilityRules;

  const rulesHtml = `
    <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">Visual Eligibility Rules Manager</h3>
    
    <div class="form-group">
      <label class="form-label" for="rule-scheme-select">Target Scheme Ruleset</label>
      <select id="rule-scheme-select" class="form-control">
        ${schemesData.map(s => `<option value="${s.id}" ${state.adminRuleTargetScheme === s.id ? "selected" : ""}>${s.name}</option>`).join("")}
      </select>
    </div>

    <div class="scheme-card" style="border-left-color: var(--accent-saffron); margin-top: var(--space-md);">
      <strong style="color:var(--primary-teal); font-size:var(--font-sm); display:block; margin-bottom:var(--space-sm);">Visual AST Rule Editor (AND gate constraint)</strong>
      
      <div style="display:flex; flex-direction:column; gap: var(--space-sm);">
        <div class="rule-node">
          👨‍💻 <strong>Age Limit check:</strong> Min Age &ge; <span>${rules.minAge || "None"}</span> AND Max Age &le; <span>${rules.maxAge || "None"}</span>
        </div>
        <div class="rule-node">
          💰 <strong>Income limitation:</strong> Max income constraint &le; <span>₹${rules.maxIncome || "Unbounded"}</span>
        </div>
        <div class="rule-node">
          🌾 <strong>Occupation tag match:</strong> Target occupation strict-equal to <span>"${rules.occupation || "Any"}"</span>
        </div>
      </div>

      <div style="margin-top:var(--space-md); display:flex; gap: var(--space-sm);">
        <button class="btn btn-primary btn-sm" id="btn-rule-add-node">+ Add Logic Node</button>
        <button class="btn btn-secondary btn-sm" id="btn-rule-save">Compile Rules JSON</button>
      </div>
    </div>
  `;

  renderAdminLayout("rules", rulesHtml);

  document.getElementById("rule-scheme-select").addEventListener("change", (e) => {
    state.adminRuleTargetScheme = e.target.value;
    renderAdminRuleBuilder();
  });

  document.getElementById("btn-rule-save").addEventListener("click", () => {
    speakText("JSON rules compiled successfully");
    alert("Visual Rule tree converted to logical constraints code.");
  });
}

// 18. Chat Transcript Review
function renderAdminTranscripts() {
  let trHtml = "";
  state.chatAudits.forEach(audit => {
    trHtml += `
      <div class="scheme-card" style="padding:var(--space-md); border-left-color: ${audit.rating === "thumbs-up" ? "var(--status-success)" : "var(--status-error)"};">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>User: ${audit.user}</strong>
          <span class="scheme-badge" style="background-color:var(--bg-secondary); color:var(--text-dark);">${audit.status}</span>
        </div>
        <p style="font-size:var(--font-xs); color:var(--text-muted); margin-top:4px;">Feedback Comment: "${audit.comment}"</p>
        <div style="display:flex; justify-content:flex-end; gap: var(--space-xs); margin-top:var(--space-xs);">
          <button class="btn btn-secondary btn-sm btn-audit-review" data-id="${audit.id}" style="min-height:30px; padding: 2px 8px;">Replay Transcript</button>
          <button class="btn btn-primary btn-sm btn-audit-resolve" data-id="${audit.id}" style="min-height:30px; padding: 2px 8px; background-color: var(--status-success); border:none;">Mark Audited</button>
        </div>
      </div>
    `;
  });

  const transcriptsHtml = `
    <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">Conversational Transcript Audit</h3>
    <div style="display:flex; flex-direction:column; gap:var(--space-sm);">
      ${trHtml}
    </div>
  `;

  renderAdminLayout("audits", transcriptsHtml);

  document.querySelectorAll(".btn-audit-resolve").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const item = state.chatAudits.find(a => a.id === id);
      if (item) {
        item.status = "Audited";
        speakText("Transcript resolution marked");
        renderAdminTranscripts();
      }
    });
  });
}

// 19. Knowledge Base Manager (Vector chunk indexer status preview)
function renderAdminKb() {
  let docList = "";
  state.adminKbDocs.forEach(doc => {
    docList += `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:var(--space-sm); background-color:var(--bg-secondary); border-radius:var(--radius-sm); border:1px solid var(--bg-tertiary);">
        <span style="font-size:var(--font-sm); font-weight:500;">📄 ${doc.name} (${doc.size})</span>
        <span class="scheme-badge" style="background-color: var(--status-success-light); color: var(--status-success);">${doc.status}</span>
      </div>
    `;
  });

  const kbHtml = `
    <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">RAG Vector Knowledge Base Ingestion</h3>
    <p style="font-size:var(--font-sm); color:var(--text-muted); margin-bottom:var(--space-md);">
      Upload new official ministry notification PDFs to update chatbot semantic context index.
    </p>

    <div style="border: 2px dashed var(--primary-teal); border-radius:var(--radius-md); padding:var(--space-xl); text-align:center; cursor:pointer; background-color: var(--bg-primary); margin-bottom:var(--space-md);" id="kb-dropzone">
      <span style="font-size:36px; display:block; margin-bottom:var(--space-xs);">📤</span>
      <strong>Drag and drop official guidelines PDF files</strong>
      <span style="display:block; font-size:var(--font-xs); color:var(--text-muted); margin-top:4px;">Supported: PDF, DOCX (Max 15MB)</span>
      <input type="file" id="kb-file-input" style="display:none;">
    </div>

    <h4 style="font-weight:700; margin-bottom:var(--space-sm); font-size:var(--font-base);">Ingested Vector Libraries</h4>
    <div style="display:flex; flex-direction:column; gap: var(--space-xs);">
      ${docList}
    </div>
  `;

  renderAdminLayout("kb", kbHtml);

  const dz = document.getElementById("kb-dropzone");
  dz.addEventListener("click", () => {
    document.getElementById("kb-file-input").click();
  });

  document.getElementById("kb-file-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      dz.innerHTML = `<strong>Processing ${file.name}... Ingesting Vector chunks.</strong>`;
      setTimeout(() => {
        state.adminKbDocs.push({
          name: file.name,
          size: `${Math.round(file.size / (1024 * 1024) * 10) / 10} MB`,
          status: "Indexed"
        });
        speakText("Vector index updated successfully");
        renderAdminKb();
      }, 1500);
    }
  });
}

// 20. Operator / Field Worker Panel
function renderOperator() {
  let offlineSyncHtml = "";
  if (state.offlineQueue.length === 0) {
    offlineSyncHtml = `<span style="font-size:var(--font-sm); color:var(--text-muted);">No offline queued records found.</span>`;
  } else {
    offlineSyncHtml = `
      <div style="display:flex; flex-direction:column; gap:var(--space-xs);">
        ${state.offlineQueue.map(q => `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:var(--space-sm); border:1px solid var(--bg-tertiary); border-radius:var(--radius-sm);">
            <span>👨‍🌾 ${q.name} (${q.district})</span>
            <span class="scheme-badge" style="background-color: var(--status-warning-light); color:var(--status-warning);">Offline Queued</span>
          </div>
        `).join("")}
        <button class="btn btn-primary btn-sm" id="btn-operator-sync-now" style="margin-top:var(--space-sm);">Sync All Records Online</button>
      </div>
    `;
  }

  mainContent.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="border-bottom: 2px solid var(--accent-saffron); padding-bottom: var(--space-sm); margin-bottom: var(--space-md); display:flex; justify-content:space-between; align-items:center;">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">CSC Operator Dashboard</h2>
        <span class="scheme-badge" style="background-color: var(--accent-saffron); color: white;">ID: CSC_PAT_08</span>
      </div>

      <div class="detail-grid">
        <!-- Active session actions -->
        <div class="scheme-card" style="border-left-color: var(--primary-teal);">
          <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">Citizen Helper Module</h3>
          
          <div class="form-group">
            <label class="form-label" for="operator-switch-citizen">Active Citizen Name</label>
            <input type="text" id="operator-switch-citizen" class="form-control" value="${state.activeCitizen || "Unregistered Guest"}">
            <span class="form-helper">Switch citizen profiles to perform eligibility scans on their behalf.</span>
          </div>

          <div style="display:flex; gap:var(--space-sm); margin-top:var(--space-md);">
            <button id="btn-operator-new-session" class="btn btn-primary btn-sm" style="flex:1;">New Registration Session</button>
            <button id="btn-operator-save-offline" class="btn btn-secondary btn-sm" style="flex:1;">Queue Offline Scan</button>
          </div>
        </div>

        <!-- Offline sync module -->
        <div class="scheme-card" style="border-left-color: var(--accent-saffron);">
          <h3 style="font-weight:700; color:var(--primary-teal); margin-bottom:var(--space-md);">Offline Records Buffer</h3>
          <p style="font-size:var(--font-xs); color:var(--text-muted); margin-bottom:var(--space-sm);">
            Registrations stored inside IndexedDB local storage due to remote network latency.
          </p>

          ${offlineSyncHtml}
        </div>
      </div>
    </div>
  `;

  // Attach session controls
  document.getElementById("btn-operator-new-session").addEventListener("click", () => {
    state.activeCitizen = "Devi Lal (Patna)";
    state.citizenData = {
      state: "Bihar",
      district: "Patna",
      age: 62,
      gender: "Male",
      caste: "General",
      occupation: "Farmer",
      income: 14000,
      isStudent: false,
      isPregnant: false,
      isOrganizedSector: false,
      isBpl: true,
      landOwnership: true
    };
    speakText("New citizen operator session initiated");
    navigateTo("#onboarding");
  });

  document.getElementById("btn-operator-save-offline").addEventListener("click", () => {
    const name = document.getElementById("operator-switch-citizen").value.trim();
    state.offlineQueue.push({
      name: name || "Anonymous Farmer",
      district: state.citizenData.district
    });
    speakText("Record saved to offline buffer queue");
    renderOperator();
  });

  const syncBtn = document.getElementById("btn-operator-sync-now");
  if (syncBtn) {
    syncBtn.addEventListener("click", () => {
      syncBtn.innerText = "Syncing with Ministry Servers...";
      syncBtn.disabled = true;
      setTimeout(() => {
        state.offlineQueue = [];
        speakText("All records synchronized successfully");
        renderOperator();
      }, 1500);
    });
  }
}

// ----------------------------------------------------
// BOOTSTRAP INITIALIZATION
// ----------------------------------------------------
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", router);
// Force initial render on module load
router();
