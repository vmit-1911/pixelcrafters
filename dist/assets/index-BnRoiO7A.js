(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const u=[{id:"pm-kisan",name:"Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",sponsor:"Central",category:"Agriculture",benefit:"₹6,000 per year (in 3 installments of ₹2,000)",overview:"An initiative by the Government of India that provides minimum income support to small and marginal farmers across the country.",lastVerified:"2026-04-15",eligibilityRules:{occupation:"Farmer",landOwnership:!0,maxIncome:null,caste:"All",minAge:18},documents:[{id:"aadhaar",name:"Aadhaar Card",mandatory:!0},{id:"land_records",name:"Land Ownership Documents (Khata/Khesra)",mandatory:!0},{id:"bank_passbook",name:"Bank Account Passbook (Aadhaar linked)",mandatory:!0}],applicationProcess:{online:"Apply via PM-Kisan Portal (pmkisan.gov.in) using self-registration option.",offline:"Visit the nearest Common Service Centre (CSC) or contact the local Revenue Officer (Lekhpal)."}},{id:"pm-sym",name:"Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM)",sponsor:"Central",category:"Pension",benefit:"₹3,000 per month pension after age 60",overview:"A voluntary and contributory pension scheme for unorganized workers like street vendors, rickshaw pullers, construction workers, etc.",lastVerified:"2026-05-10",eligibilityRules:{minAge:18,maxAge:40,maxIncome:15e3,isOrganizedSector:!1},documents:[{id:"aadhaar",name:"Aadhaar Card",mandatory:!0},{id:"bank_passbook",name:"Savings Bank Account / Jan Dhan Account with IFSC",mandatory:!0},{id:"consent_form",name:"Auto-debit Consent Form",mandatory:!0}],applicationProcess:{online:"Self-enrollment portal (maandhan.in).",offline:"Enrollment through Common Service Centres (CSCs) across the country."}},{id:"pm-jay",name:"Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)",sponsor:"Central",category:"Health",benefit:"Free health cover up to ₹5,00,000 per family per year",overview:"The largest health assurance scheme in the world, providing cashless secondary and tertiary care hospitalization.",lastVerified:"2026-05-01",eligibilityRules:{incomeCategory:"Low Income / SECC Database list",minAge:null},documents:[{id:"aadhaar",name:"Aadhaar Card or Ration Card",mandatory:!0},{id:"income_cert",name:"Income Certificate or BPL Card",mandatory:!0}],applicationProcess:{online:"Check name in SECC list online on mera.pmjay.gov.in.",offline:"Visit Ayushman Mitra helpdesk at any empaneled government/private hospital or CSC."}},{id:"pm-post-matric",name:"Post Matric Scholarship for SC Students",sponsor:"Central & State Joint",category:"Education",benefit:"100% tuition fees reimbursement + maintenance allowance",overview:"Financial assistance to Scheduled Caste students studying at post-matriculation or post-secondary stages.",lastVerified:"2026-03-20",eligibilityRules:{caste:"SC",maxIncome:25e4,isStudent:!0},documents:[{id:"aadhaar",name:"Aadhaar Card",mandatory:!0},{id:"caste_cert",name:"Caste Certificate",mandatory:!0},{id:"income_cert",name:"Income Certificate issued by competent authority",mandatory:!0},{id:"marksheet",name:"Last Exam Marksheet",mandatory:!0},{id:"fee_receipt",name:"Current Year Fee Receipt",mandatory:!0}],applicationProcess:{online:"Apply through National Scholarship Portal (scholarships.gov.in) or State Scholarship Portal.",offline:"Submit printout of online application with documents to the Head of Institution."}},{id:"ignaoaps",name:"Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",sponsor:"Central & State",category:"Pension",benefit:"₹200 - ₹500 per month depending on age (often topped up by states up to ₹1,000)",overview:"Financial assistance to elderly citizens belonging to households below the poverty line.",lastVerified:"2026-04-02",eligibilityRules:{minAge:60,isBpl:!0},documents:[{id:"aadhaar",name:"Aadhaar Card",mandatory:!0},{id:"bpl_card",name:"BPL Card / Ration Card",mandatory:!0},{id:"age_proof",name:"Age Certificate / Birth Certificate",mandatory:!0},{id:"bank_passbook",name:"Bank Passbook",mandatory:!0}],applicationProcess:{online:"Apply on State Social Security portal or UMANG App.",offline:"Apply to Block Development Officer (BDO) or Gram Panchayat office."}},{id:"jsy",name:"Janani Suraksha Yojana (JSY)",sponsor:"Central",category:"Women",benefit:"Cash assistance of ₹1,000 to ₹1,400 for institutional delivery",overview:"A safe motherhood intervention under the National Health Mission promoting institutional delivery among poor pregnant women.",lastVerified:"2026-02-18",eligibilityRules:{gender:"Female",isPregnant:!0,minAge:19},documents:[{id:"aadhaar",name:"Aadhaar Card",mandatory:!0},{id:"mch_card",name:"Mother and Child Protection (MCP) Card",mandatory:!0},{id:"bank_passbook",name:"Bank Passbook",mandatory:!0}],applicationProcess:{online:"None (usually processed offline via field health workers).",offline:"Register with the local Accredited Social Health Activist (ASHA) worker or ANM at the nearest sub-centre/PHC."}}],a={currentView:"landing",language:"en",highContrast:!1,largeFont:!1,userMode:"citizen",activeCitizen:null,citizenData:{state:"Bihar",district:"Patna",age:28,gender:"Male",caste:"General",occupation:"Farmer",income:12e3,isStudent:!1,isPregnant:!1,isOrganizedSector:!1,isBpl:!1,landOwnership:!0},savedSchemes:["pm-kisan"],chatHistory:[{sender:"bot",text:"Namaste! I am your Government Benefits Assistant. I will help you discover central and state schemes you qualify for but may have never claimed. Let's start with a few simple questions. What is your primary occupation?"}],chatStep:0,currentSchemeId:null,comparisonIds:["pm-kisan","pm-sym"],documentsVault:[{id:"aadhaar",name:"Aadhaar Card",status:"verified",file:"aadhaar_scan.pdf"},{id:"income_cert",name:"Income Certificate",status:"missing",file:null},{id:"land_records",name:"Land Ownership Records",status:"uploaded",file:"land_record_pata.png"},{id:"bank_passbook",name:"Bank Passbook",status:"missing",file:null}],reminders:[{id:"r1",text:"Submit Income Certificate for SC Post-Matric Scholarship",date:"2026-06-30",urgency:"critical"},{id:"r2",text:"Submit PM-SYM Bank Auto-Debit consent form at nearest CSC",date:"2026-07-15",urgency:"warning"}],adminRuleTargetScheme:"pm-kisan",offlineQueue:[],adminKbDocs:[{name:"PM-Kisan_Guidelines_2026.pdf",size:"2.4 MB",status:"Indexed"},{name:"PM-SYM_Contributory_Guidelines.pdf",size:"1.1 MB",status:"Indexed"}],chatAudits:[{id:"c1",user:"Ramesh Kumar",rating:"thumbs-down",comment:"Did not show state-specific top-up details",status:"Pending Audit"},{id:"c2",user:"Sita Devi",rating:"thumbs-up",comment:"Helped me verify documents for Widow pension",status:"Audited"}]},k={en:{welcome:"Discover Unclaimed Government Benefits",subtitle:"Quickly find schemes you are eligible for, understand document rules, and get assisted support near you.",startBtn:"Check Eligibility Now",voiceTitle:"Speech synthesis enabled. Press speaker icons to read content aloud.",langName:"English"},hi:{welcome:"लापता सरकारी लाभों की खोज करें",subtitle:"उन योजनाओं को तुरंत खोजें जिनके लिए आप पात्र हैं, दस्तावेज़ नियमों को समझें, और अपने पास सहायता प्राप्त करें।",startBtn:"अभी पात्रता की जाँच करें",voiceTitle:"आवाज वाचन सक्रिय है। सामग्री जोर से सुनने के लिए स्पीकर बटन दबाएं।",langName:"हिंदी - Hindi"},ta:{welcome:"விடுபட்ட அரசு நன்மைகளைக் கண்டறியவும்",subtitle:"நீங்கள் தகுதிபெறும் திட்டங்களை விரைவாகக் கண்டறியுங்கள், ஆவண விதிகளைப் புரிந்து கொள்ளுங்கள், மற்றும் உதவி பெறுங்கள்.",startBtn:"தகுதியை இப்போது சரிபார்க்கவும்",voiceTitle:"ஒலி வாசிப்பு செயல்படுத்தப்பட்டுள்ளது. உள்ளடக்கத்தைக் கேட்க ஸ்பீக்கரை அழுத்தவும்.",langName:"தமிழ் - Tamil"}};function g(i){var t;const e=a.language;return((t=k[e])==null?void 0:t[i])||k.en[i]||i}function E(i,e){const t=i.eligibilityRules;let n=0,s=0;const r=[];return t.minAge!==void 0&&t.minAge!==null&&(s++,e.age>=t.minAge?(n++,r.push(`Your age (${e.age}) is above the minimum limit of ${t.minAge} years.`)):r.push(`Minimum age required is ${t.minAge} years, you are ${e.age}.`)),t.maxAge!==void 0&&t.maxAge!==null&&(s++,e.age<=t.maxAge?(n++,r.push(`Your age (${e.age}) is below the maximum limit of ${t.maxAge} years.`)):r.push(`Maximum age limit is ${t.maxAge} years, you are ${e.age}.`)),t.maxIncome!==void 0&&t.maxIncome!==null&&(s++,e.income<=t.maxIncome?(n++,r.push(`Monthly income (₹${e.income}) is within the threshold limit of ₹${t.maxIncome}.`)):r.push(`Maximum monthly income limit is ₹${t.maxIncome}, yours is ₹${e.income}.`)),t.occupation!==void 0&&t.occupation!==null&&(s++,e.occupation===t.occupation?(n++,r.push(`Your occupation matches the target category: ${t.occupation}.`)):r.push(`Target occupation is ${t.occupation}, yours is ${e.occupation}.`)),t.landOwnership!==void 0&&t.landOwnership!==null&&(s++,e.landOwnership===t.landOwnership?(n++,r.push("You fulfill the agricultural land ownership criteria.")):r.push("This scheme requires registered agricultural land ownership.")),t.gender!==void 0&&t.gender!==null&&(s++,e.gender===t.gender?(n++,r.push(`Your gender (${e.gender}) matches the target benefit segment.`)):r.push(`This scheme targets ${t.gender} applicants.`)),t.caste!==void 0&&t.caste!==null&&t.caste!=="All"&&(s++,e.caste===t.caste?(n++,r.push(`Your caste category (${e.caste}) qualifies for this scholarship.`)):r.push(`Scheme targets ${t.caste} category; you are registered as ${e.caste}.`)),t.isOrganizedSector!==void 0&&t.isOrganizedSector!==null&&(s++,e.isOrganizedSector===t.isOrganizedSector?(n++,r.push("You are registered as an unorganized sector worker.")):r.push("Organized sector employees (EPF/ESIC members) are not eligible.")),t.isBpl!==void 0&&t.isBpl!==null&&(s++,e.isBpl===t.isBpl?(n++,r.push("You possess a valid BPL card registration.")):r.push("This pension scheme requires Below Poverty Line (BPL) registration.")),t.isPregnant!==void 0&&t.isPregnant!==null&&(s++,e.isPregnant===t.isPregnant?(n++,r.push("Maternal delivery care indicators confirmed.")):r.push("This support scheme requires active maternal registration status.")),{score:s>0?Math.round(n/s*100):100,reasons:r}}function d(i){if(!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(i);a.language==="hi"?e.lang="hi-IN":a.language==="ta"?e.lang="ta-IN":e.lang="en-IN",window.speechSynthesis.speak(e)}const c=document.getElementById("app-main-content");function o(i){window.location.hash=i}function x(){const i=window.location.hash||"#landing",[e,t]=i.split("?");a.currentView=e.slice(1);const n={};switch(t&&t.split("&").forEach(s=>{const[r,l]=s.split("=");n[decodeURIComponent(r)]=decodeURIComponent(l)}),B(),P(),a.currentView){case"landing":S();break;case"language":D();break;case"auth":M();break;case"onboarding":T();break;case"chatbot-home":O();break;case"active-chat":H();break;case"results":N();break;case"detail":a.currentSchemeId=n.id||"pm-kisan",$();break;case"comparison":R();break;case"docs":f();break;case"saved":C();break;case"reminders":A();break;case"profile":b();break;case"help":V();break;case"admin-dash":j();break;case"admin-schemes":q();break;case"admin-rule-builder":z();break;case"admin-transcripts":I();break;case"admin-kb":L();break;case"operator":y();break;default:S()}window.scrollTo(0,0),c.focus()}function B(){document.getElementById("header-lang-display").innerText=g("langName");const i=document.getElementById("gov-mode-indicator");a.userMode==="operator"?(i.innerText=`Assisted Operator Mode (Helping: ${a.activeCitizen||"Guest Citizen"})`,i.parentElement.style.backgroundColor="var(--accent-saffron)"):(i.innerText="Citizen Self Service Portal",i.parentElement.style.backgroundColor="var(--primary-blue)")}function P(){document.querySelectorAll(".bottom-nav-item").forEach(i=>{const e=i.getAttribute("data-view");a.currentView.startsWith(e)||e==="landing"&&a.currentView==="language"||e==="chatbot"&&a.currentView==="active-chat"||e==="chatbot"&&a.currentView==="chatbot-home"||e==="chatbot"&&a.currentView==="results"||e==="chatbot"&&a.currentView==="detail"||e==="chatbot"&&a.currentView==="comparison"?(i.classList.add("active"),i.setAttribute("aria-current","page")):(i.classList.remove("active"),i.removeAttribute("aria-current"))})}document.getElementById("btn-toggle-contrast").addEventListener("click",()=>{a.highContrast=!a.highContrast,document.body.classList.toggle("high-contrast",a.highContrast),d(a.highContrast?"High Contrast Mode enabled":"Standard Contrast restored")});document.getElementById("btn-toggle-size").addEventListener("click",()=>{a.largeFont=!a.largeFont,document.body.classList.toggle("large-font",a.largeFont),d(a.largeFont?"Text size increased":"Text size reset to default")});document.getElementById("header-lang-display").addEventListener("click",()=>{o("#language")});document.querySelectorAll(".bottom-nav-item").forEach(i=>{i.addEventListener("click",()=>{const e=i.getAttribute("data-view");e==="landing"&&o("#landing"),e==="chatbot"&&o("#chatbot-home"),e==="docs"&&o("#docs"),e==="operator"&&o("#operator"),e==="admin-dash"&&o("#admin-dash")})});function S(){c.innerHTML=`
    <div style="max-width: 800px; margin: var(--space-xl) auto; text-align: center; display: flex; flex-direction: column; gap: var(--space-lg);">
      
      <!-- Top SDG Badges -->
      <div style="display: flex; gap: var(--space-sm); justify-content: center;">
        <span class="scheme-badge" style="background-color: #E11D48; color: white;">SDG 1: No Poverty</span>
        <span class="scheme-badge" style="background-color: #5B21B6; color: white;">SDG 10: Reduced Inequalities</span>
      </div>

      <h2 style="font-size: var(--font-2xl); color: var(--primary-teal); font-weight: 800;">
        ${g("welcome")}
      </h2>
      
      <p style="font-size: var(--font-md); color: var(--text-muted); max-width: 600px; margin: 0 auto; line-height: 1.6;">
        ${g("subtitle")}
      </p>

      <div style="margin: var(--space-md) 0;">
        <button id="btn-speak-welcome" class="btn-speak" aria-label="Read introduction text">
          🔊 Click to listen introduction
        </button>
      </div>

      <div style="display: flex; gap: var(--space-md); justify-content: center; margin-top: var(--space-md);">
        <button id="btn-start-discovery" class="btn btn-primary">
          ${g("startBtn")} →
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
  `,document.getElementById("btn-speak-welcome").addEventListener("click",()=>{d(`${g("welcome")}. ${g("subtitle")}`)}),document.getElementById("btn-start-discovery").addEventListener("click",()=>{o("#language")}),document.getElementById("btn-assisted-mode").addEventListener("click",()=>{a.userMode="operator",o("#auth")})}function D(){const i=[{code:"en",native:"English",english:"English"},{code:"hi",native:"हिन्दी",english:"Hindi"},{code:"ta",native:"தமிழ்",english:"Tamil"},{code:"mr",native:"मराठी",english:"Marathi"},{code:"te",native:"తెలుగు",english:"Telugu"},{code:"bn",native:"বাংলা",english:"Bengali"}];let e="";i.forEach(t=>{const n=a.language===t.code?"selected":"";e+=`
      <div class="lang-card ${n}" data-code="${t.code}" tabindex="0" role="radio" aria-checked="${a.language===t.code?"true":"false"}">
        <span class="lang-native">${t.native}</span>
        <span class="lang-english">${t.english}</span>
      </div>
    `}),c.innerHTML=`
    <div style="max-width: 700px; margin: var(--space-xl) auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); text-align: center; margin-bottom: var(--space-md);">
        अपनी पसंदीदा भाषा चुनें | Choose your Language
      </h2>

      <div class="lang-grid">
        ${e}
      </div>

      <div style="margin-top: var(--space-2xl); text-align: center;">
        <button id="btn-confirm-lang" class="btn btn-primary" style="width: 200px;">Confirm & Proceed</button>
      </div>
    </div>
  `,document.querySelectorAll(".lang-card").forEach(t=>{const n=()=>{document.querySelectorAll(".lang-card").forEach(s=>{s.classList.remove("selected"),s.setAttribute("aria-checked","false")}),t.classList.add("selected"),t.setAttribute("aria-checked","true"),a.language=t.getAttribute("data-code"),d(g("voiceTitle"))};t.addEventListener("click",n),t.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),n())})}),document.getElementById("btn-confirm-lang").addEventListener("click",()=>{o("#auth")})}function M(){const i=a.userMode==="operator";c.innerHTML=`
    <div style="max-width: 420px; margin: var(--space-2xl) auto; width: 100%;" class="scheme-card">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); margin-bottom: var(--space-sm); text-align: center;">
        ${i?"Operator Assisted Login":"Citizen Security Entry"}
      </h2>
      <p style="font-size: var(--font-sm); color: var(--text-muted); margin-bottom: var(--space-lg); text-align: center;">
        ${i?"Verify your CSC credential pin code to start register sessions.":"Login securely using OTP to save your certificates and records."}
      </p>

      <form id="auth-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="auth-mobile-input">
            ${i?"CSC ID / Operator Phone Number":"Mobile Phone Number"}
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
  `;const e=document.getElementById("auth-form"),t=document.getElementById("auth-mobile-input"),n=document.getElementById("otp-group"),s=document.getElementById("auth-otp-input"),r=document.getElementById("btn-auth-submit"),l=document.getElementById("phone-error"),v=document.getElementById("otp-error");let m=!1;e.addEventListener("submit",p=>{if(p.preventDefault(),l.innerText="",v.innerText="",m){if(s.value.trim()!=="1234"){s.classList.add("is-invalid"),v.innerText="Invalid OTP code. Type '1234' for demo.";return}s.classList.remove("is-invalid"),i&&(a.activeCitizen="Devi Lal (Patna)"),d("Verification successful"),o("#onboarding")}else{const w=t.value.trim();if(!/^[0-9]{10}$/.test(w)){t.classList.add("is-invalid"),l.innerText="Please enter a valid 10-digit phone number.";return}t.classList.remove("is-invalid"),r.innerText="Verifying Code...",r.disabled=!0,setTimeout(()=>{m=!0,r.disabled=!1,n.style.display="flex",r.innerText="Verify and Login",d("Code sent. Please type verification OTP.")},800)}}),document.getElementById("btn-auth-guest").addEventListener("click",()=>{o("#onboarding")})}function T(){let i=1;const e=()=>{let t="";if(i===1?t=`
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 1: Geographic Information</h3>
        <div class="form-group">
          <label class="form-label" for="onboard-state">Resident State</label>
          <select id="onboard-state" class="form-control">
            <option value="Bihar" ${a.citizenData.state==="Bihar"?"selected":""}>Bihar</option>
            <option value="Tamil Nadu" ${a.citizenData.state==="Tamil Nadu"?"selected":""}>Tamil Nadu</option>
            <option value="Maharashtra" ${a.citizenData.state==="Maharashtra"?"selected":""}>Maharashtra</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="onboard-district">District</label>
          <input type="text" id="onboard-district" class="form-control" value="${a.citizenData.district}">
        </div>
      `:i===2?t=`
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 2: Basic Demographics</h3>
        <div class="form-group">
          <label class="form-label" for="onboard-age">Age (in years)</label>
          <input type="number" id="onboard-age" class="form-control" value="${a.citizenData.age||""}" min="1" max="120" required>
        </div>
        <div class="form-group">
          <label class="form-label">Gender</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${a.citizenData.gender==="Male"?"active":""}" data-val="Male">Male</button>
            <button type="button" class="filter-pill ${a.citizenData.gender==="Female"?"active":""}" data-val="Female">Female</button>
            <button type="button" class="filter-pill ${a.citizenData.gender==="Other"?"active":""}" data-val="Other">Other</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Caste Category</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${a.citizenData.caste==="General"?"active":""}" data-val="General">General</button>
            <button type="button" class="filter-pill ${a.citizenData.caste==="OBC"?"active":""}" data-val="OBC">OBC</button>
            <button type="button" class="filter-pill ${a.citizenData.caste==="SC"?"active":""}" data-val="SC">SC</button>
            <button type="button" class="filter-pill ${a.citizenData.caste==="ST"?"active":""}" data-val="ST">ST</button>
          </div>
        </div>
      `:i===3?t=`
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 3: Income & Occupation</h3>
        <div class="form-group">
          <label class="form-label">Primary Occupation</label>
          <div class="pill-grid">
            <button type="button" class="filter-pill ${a.citizenData.occupation==="Farmer"?"active":""}" data-val="Farmer">Farmer</button>
            <button type="button" class="filter-pill ${a.citizenData.occupation==="Student"?"active":""}" data-val="Student">Student</button>
            <button type="button" class="filter-pill ${a.citizenData.occupation==="Unorganized Worker"?"active":""}" data-val="Unorganized Worker">Unorganized Worker</button>
            <button type="button" class="filter-pill ${a.citizenData.occupation==="Other"?"active":""}" data-val="Other">Other</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="onboard-income">Monthly Household Income (₹)</label>
          <input type="number" id="onboard-income" class="form-control" value="${a.citizenData.income||""}">
        </div>
      `:t=`
        <h3 style="font-weight: 700; margin-bottom: var(--space-md);">Step 4: Additional Criteria</h3>
        <div class="form-group">
          <label class="form-label">Check all tags that apply to you:</label>
          <div style="display: flex; flex-direction: column; gap: var(--space-sm); margin-top: var(--space-sm);">
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-land" style="width: 20px; height: 20px;" ${a.citizenData.landOwnership?"checked":""}>
              I own agricultural land
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-pregnant" style="width: 20px; height: 20px;" ${a.citizenData.isPregnant?"checked":""}>
              I am pregnant (Maternity support eligibility)
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-organized" style="width: 20px; height: 20px;" ${a.citizenData.isOrganizedSector?"checked":""}>
              I am an organized sector employee (EPF / ESI contributor)
            </label>
            <label style="display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; min-height: 44px;">
              <input type="checkbox" id="tag-bpl" style="width: 20px; height: 20px;" ${a.citizenData.isBpl?"checked":""}>
              I belong to BPL category (holds BPL ration card)
            </label>
          </div>
        </div>
      `,c.innerHTML=`
      <div style="max-width: 600px; margin: var(--space-xl) auto; width: 100%;" class="scheme-card">
        <!-- Wizard step tracker -->
        <div class="wizard-progress">
          <div class="wizard-step ${i>=1?"completed":""} ${i===1?"active":""}">1</div>
          <div class="wizard-step ${i>=2?"completed":""} ${i===2?"active":""}">2</div>
          <div class="wizard-step ${i>=3?"completed":""} ${i===3?"active":""}">3</div>
          <div class="wizard-step ${i>=4?"completed":""} ${i===4?"active":""}">4</div>
        </div>

        <form id="wizard-form">
          <div style="min-height: 240px;">
            ${t}
          </div>

          <div style="display: flex; justify-content: space-between; margin-top: var(--space-xl); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
            <button type="button" id="btn-wizard-prev" class="btn btn-secondary" ${i===1?"disabled":""}>
              ← Back
            </button>
            <button type="submit" id="btn-wizard-next" class="btn btn-primary">
              ${i===4?"Analyze Matching Schemes ✓":"Next Step →"}
            </button>
          </div>
        </form>
      </div>
    `,i===1&&(document.getElementById("onboard-state").addEventListener("change",n=>{a.citizenData.state=n.target.value}),document.getElementById("onboard-district").addEventListener("input",n=>{a.citizenData.district=n.target.value})),i===2){document.getElementById("onboard-age").addEventListener("input",r=>{a.citizenData.age=parseInt(r.target.value)||0});const n=document.querySelectorAll(".form-group:nth-child(3) .filter-pill");n.forEach(r=>r.addEventListener("click",()=>{n.forEach(l=>l.classList.remove("active")),r.classList.add("active"),a.citizenData.gender=r.getAttribute("data-val")}));const s=document.querySelectorAll(".form-group:nth-child(4) .filter-pill");s.forEach(r=>r.addEventListener("click",()=>{s.forEach(l=>l.classList.remove("active")),r.classList.add("active"),a.citizenData.caste=r.getAttribute("data-val")}))}if(i===3){const n=document.querySelectorAll(".form-group:nth-child(2) .filter-pill");n.forEach(s=>s.addEventListener("click",()=>{n.forEach(r=>r.classList.remove("active")),s.classList.add("active"),a.citizenData.occupation=s.getAttribute("data-val"),a.citizenData.occupation==="Student"?a.citizenData.isStudent=!0:a.citizenData.isStudent=!1})),document.getElementById("onboard-income").addEventListener("input",s=>{a.citizenData.income=parseInt(s.target.value)||0})}i===4&&(document.getElementById("tag-land").addEventListener("change",n=>{a.citizenData.landOwnership=n.target.checked}),document.getElementById("tag-pregnant").addEventListener("change",n=>{a.citizenData.isPregnant=n.target.checked}),document.getElementById("tag-organized").addEventListener("change",n=>{a.citizenData.isOrganizedSector=n.target.checked}),document.getElementById("tag-bpl").addEventListener("change",n=>{a.citizenData.isBpl=n.target.checked})),document.getElementById("btn-wizard-prev").addEventListener("click",()=>{i--,e()}),document.getElementById("wizard-form").addEventListener("submit",n=>{n.preventDefault(),i<4?(i++,e(),d(`Onboarding step ${i}`)):(d("Onboarding complete. Generating scheme recommendations."),o("#results"))})};e()}function O(){c.innerHTML=`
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
  `,document.querySelectorAll(".chat-topic-btn").forEach(e=>e.addEventListener("click",()=>{const t=e.getAttribute("data-topic");a.activeChatTopic=t,a.chatHistory=[{sender:"bot",text:`Namaste. You selected the ${t.toUpperCase()} query pipeline. Let's inspect your details. What is your resident state?`}],o("#active-chat")})),document.getElementById("btn-start-fresh-chat").addEventListener("click",()=>{a.chatHistory=[{sender:"bot",text:"Namaste! What is your age and occupation so I can check matching schemes?"}],o("#active-chat")}),document.getElementById("chat-history-card").addEventListener("click",()=>{o("#active-chat")})}function H(){c.innerHTML=`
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
  `;const i=document.getElementById("chat-history-body"),e=document.getElementById("chat-input-form"),t=document.getElementById("chat-message-input"),n=document.getElementById("chat-btn-mic"),s=document.getElementById("btn-toggle-voice");s.addEventListener("click",()=>{a.speechSynthEnabled=!a.speechSynthEnabled,s.innerText=a.speechSynthEnabled?"🔊 Mute Voice":"🔇 Enable Voice"});const r=()=>{i.innerHTML="",a.chatHistory.forEach((l,v)=>{const m=document.createElement("div");if(m.className=`chat-bubble ${l.sender}`,m.innerText=l.text,l.sender==="bot"){const p=document.createElement("button");p.className="btn-speak",p.innerHTML="🔊 Read",p.style.display="block",p.style.marginTop="4px",p.addEventListener("click",()=>d(l.text)),m.appendChild(p)}i.appendChild(m)}),i.scrollTop=i.scrollHeight};r(),a.speechSynthEnabled&&a.chatHistory.length>0&&d(a.chatHistory[a.chatHistory.length-1].text),document.querySelectorAll(".chat-chip").forEach(l=>{l.addEventListener("click",()=>{t.value=l.innerText,e.dispatchEvent(new Event("submit"))})}),n.addEventListener("click",()=>{n.classList.add("active"),d("Listening now. Please talk."),setTimeout(()=>{n.classList.remove("active"),t.value="Yes, my monthly income is less than twelve thousand."},2e3)}),e.addEventListener("submit",l=>{l.preventDefault();const v=t.value.trim();v&&(a.chatHistory.push({sender:"user",text:v}),t.value="",r(),setTimeout(()=>{let m="";if(a.chatStep++,a.chatStep===1)m="Perfect. To check PM-Kisan matching eligibility, do you own agricultural land records mapped to your name?";else if(a.chatStep===2){m="Understood. The rules engine identifies that you qualify for PM-Kisan and PM-SYM Schemes. Would you like to review the eligibility calculations details?";const p=document.getElementById("chat-suggestion-chips");p.innerHTML=`
          <button class="filter-pill" id="chip-show-results">Show matched schemes</button>
          <button class="filter-pill" id="chip-show-docs">Check required document vault</button>
        `,document.getElementById("chip-show-results").addEventListener("click",()=>o("#results")),document.getElementById("chip-show-docs").addEventListener("click",()=>o("#docs"))}else m="Let's review the matches. Redirecting you to matching results list.",setTimeout(()=>o("#results"),1200);a.chatHistory.push({sender:"bot",text:m}),r(),a.speechSynthEnabled&&d(m)},1e3))})}function N(){let i="";u.forEach(e=>{const t=E(e,a.citizenData),n=a.savedSchemes.includes(e.id);i+=`
      <div class="scheme-card" style="border-left-color: ${t.score>70?"var(--primary-teal)":"var(--accent-saffron)"};">
        <div class="scheme-card-header">
          <div>
            <span class="scheme-badge">${e.category}</span>
            <h3 class="scheme-title" style="margin-top: var(--space-xs);">${e.name}</h3>
          </div>
          <div style="text-align: right;">
            <div style="font-weight: 700; color: var(--primary-teal); font-size: var(--font-lg);">${t.score}% Match</div>
            <div class="scheme-benefit-badge">${e.benefit}</div>
          </div>
        </div>
        
        <p style="font-size: var(--font-sm); margin-top: var(--space-sm); color: var(--text-muted);">${e.overview}</p>

        <!-- Explainable reason block -->
        <div class="scheme-reason">
          <strong>Why you qualify:</strong>
          <ul style="margin-left: var(--space-md); font-size: var(--font-xs); margin-top: var(--space-xs); display: flex; flex-direction: column; gap: 2px;">
            ${t.reasons.slice(0,2).map(s=>`<li>${s}</li>`).join("")}
          </ul>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: var(--space-md);">
          <button class="btn btn-secondary btn-sm btn-bookmark-toggle" data-id="${e.id}">
            ${n?"★ Saved":"☆ Save Scheme"}
          </button>
          <div style="display: flex; gap: var(--space-sm);">
            <button class="btn btn-secondary btn-sm btn-detail-trigger" data-id="${e.id}">Details</button>
            <button class="btn btn-primary btn-sm btn-apply-trigger" data-id="${e.id}">Apply Now</button>
          </div>
        </div>
      </div>
    `}),c.innerHTML=`
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        <div>
          <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Matching Benefits Schemes</h2>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">
            Based on: Age ${a.citizenData.age}, ${a.citizenData.occupation}, Income ₹${a.citizenData.income}/month.
          </span>
        </div>
        <button id="btn-results-compare" class="btn btn-secondary btn-sm">
          ⚖️ Compare Schemes (${a.comparisonIds.length})
        </button>
      </div>

      <div class="scheme-list">
        ${i}
      </div>
    </div>
  `,document.querySelectorAll(".btn-bookmark-toggle").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id");a.savedSchemes.includes(t)?(a.savedSchemes=a.savedSchemes.filter(n=>n!==t),e.innerText="☆ Save Scheme"):(a.savedSchemes.push(t),e.innerText="★ Saved")})}),document.querySelectorAll(".btn-detail-trigger").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id");o(`#detail?id=${t}`)})}),document.querySelectorAll(".btn-apply-trigger").forEach(e=>{e.addEventListener("click",()=>{o("#docs")})}),document.getElementById("btn-results-compare").addEventListener("click",()=>{o("#comparison")})}function $(){const i=u.find(e=>e.id===a.currentSchemeId)||u[0];E(i,a.citizenData),c.innerHTML=`
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="margin-bottom: var(--space-md);">
        <a href="#results" style="text-decoration: none; color: var(--primary-teal); font-weight: 600;">← Back to matching list</a>
      </div>

      <div class="scheme-card" style="border-left-color: var(--primary-blue);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <span class="scheme-badge">${i.category}</span>
            <h2 style="font-size: var(--font-xl); color: var(--primary-blue); font-weight: 700; margin-top: var(--space-xs);">${i.name}</h2>
            <div class="scheme-benefit-badge" style="font-size: var(--font-base);">${i.benefit}</div>
          </div>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">Verified date: ${i.lastVerified}</span>
        </div>

        <div style="margin-top: var(--space-lg); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
          <h3 style="font-size: var(--font-md); font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-sm);">Overview & Purpose</h3>
          <p style="font-size: var(--font-base); color: var(--text-dark); line-height: 1.6;">${i.overview}</p>
        </div>

        <!-- Document checklist required -->
        <div style="margin-top: var(--space-lg);">
          <h3 style="font-size: var(--font-md); font-weight: 700; color: var(--primary-teal); margin-bottom: var(--space-sm);">Mandatory Verification Documents</h3>
          <div style="display: flex; flex-direction: column; gap: var(--space-xs);">
            ${i.documents.map(e=>`
              <div style="display: flex; align-items: center; justify-content: space-between; padding: var(--space-sm); background-color: var(--bg-secondary); border-radius: var(--radius-sm);">
                <span style="font-size: var(--font-sm); font-weight: 500;">📄 ${e.name}</span>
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
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 2px;">${i.applicationProcess.online}</p>
            </div>
            <div style="padding: var(--space-md); border: 1px solid var(--bg-tertiary); border-radius: var(--radius-md);">
              <strong>🏪 Assisted Method (Offline at CSC centres)</strong>
              <p style="font-size: var(--font-sm); color: var(--text-muted); margin-top: 2px;">${i.applicationProcess.offline}</p>
            </div>
          </div>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: var(--space-sm); margin-top: var(--space-xl); border-top: 1px solid var(--bg-tertiary); padding-top: var(--space-md);">
          <button id="btn-detail-compare-toggle" class="btn btn-secondary">
            ${a.comparisonIds.includes(i.id)?"Remove from Compare":"Add to Compare"}
          </button>
          <button id="btn-detail-apply" class="btn btn-primary">Process Application Checklist →</button>
        </div>

      </div>
    </div>
  `,document.getElementById("btn-detail-compare-toggle").addEventListener("click",()=>{if(a.comparisonIds.includes(i.id))a.comparisonIds=a.comparisonIds.filter(e=>e!==i.id);else{if(a.comparisonIds.length>=3){d("Max 3 schemes allowed in comparison");return}a.comparisonIds.push(i.id)}$()}),document.getElementById("btn-detail-apply").addEventListener("click",()=>{o("#docs")})}function R(){const i=u.filter(t=>a.comparisonIds.includes(t.id));let e="";i.length===0?e='<tr><td colspan="4" style="text-align: center; padding: var(--space-xl); color: var(--text-muted);">No schemes chosen to compare. View matching results list to select options.</td></tr>':e+=`
      <tr style="background-color: var(--primary-teal-light);">
        <th style="padding: var(--space-md); text-align: left; font-weight: 700;">Parameters</th>
        ${i.map(t=>`<th style="padding: var(--space-md); text-align: left; font-weight: 700; color: var(--primary-teal);">${t.name}</th>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Benefit Payout</td>
        ${i.map(t=>`<td style="padding: var(--space-md); color: var(--accent-saffron-hover); font-weight: 700;">${t.benefit}</td>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Sponsorship Level</td>
        ${i.map(t=>`<td style="padding: var(--space-md);">${t.sponsor} Government</td>`).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">Required Documents</td>
        ${i.map(t=>`
          <td style="padding: var(--space-md); font-size: var(--font-sm);">
            ${t.documents.map(n=>`• ${n.name}`).join("<br>")}
          </td>
        `).join("")}
      </tr>
      <tr>
        <td style="padding: var(--space-md); font-weight: 600;">State Status Check</td>
        ${i.map(t=>`
          <td style="padding: var(--space-md);">
            <span class="scheme-badge" style="background-color: var(--status-success-light); color: var(--status-success);">Active Integration</span>
          </td>
        `).join("")}
      </tr>
    `,c.innerHTML=`
    <div style="max-width: 900px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg);">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Scheme Comparison Matrix</h2>
        <a href="#results" class="btn btn-secondary btn-sm">Return to Schemes list</a>
      </div>

      <div style="overflow-x: auto; background-color: var(--bg-primary); border-radius: var(--radius-lg); border: 1px solid var(--bg-tertiary); box-shadow: var(--shadow-sm);">
        <table style="width: 100%; border-collapse: collapse;">
          ${e}
        </table>
      </div>
    </div>
  `}function f(){let i="";a.documentsVault.forEach(e=>{let t="";e.status==="missing"?t=`
        <div style="display: flex; gap: var(--space-sm); align-items: center;">
          <input type="file" id="file-input-${e.id}" style="display: none;" class="doc-file-uploader" data-id="${e.id}">
          <button class="btn btn-primary btn-sm btn-doc-upload-trigger" data-id="${e.id}">📸 Upload Scan</button>
          <button class="btn btn-secondary btn-sm btn-doc-digi" data-id="${e.id}">🔒 DigiLocker Sync</button>
        </div>
      `:t=`
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: var(--font-xs); color: var(--text-muted);">
          <span>File: <strong>${e.file}</strong></span>
          <button class="btn btn-secondary btn-sm btn-doc-remove" data-id="${e.id}" style="min-height:30px; padding: 2px 8px; border:none; color:var(--status-error);">Remove</button>
        </div>
      `,i+=`
      <div class="doc-card">
        <div class="doc-status-row">
          <strong style="font-size: var(--font-base); color: var(--primary-blue);">${e.name}</strong>
          <span class="doc-badge ${e.status}">${e.status.toUpperCase()}</span>
        </div>
        <p style="font-size: var(--font-xs); color: var(--text-muted);">Required for verifying age, income status or residency checks.</p>
        <div style="margin-top: var(--space-sm);">
          ${t}
        </div>
      </div>
    `}),c.innerHTML=`
    <div style="max-width: 800px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm); margin-bottom: var(--space-lg);">
        <div>
          <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Citizen Documents Vault</h2>
          <span style="font-size: var(--font-xs); color: var(--text-muted);">Verify your credentials securely via Aadhaar link or local snapshot upload.</span>
        </div>
        <span class="scheme-badge" style="background-color: var(--accent-saffron-light); color: var(--accent-saffron-hover); font-weight: 700;">
          Missing ${a.documentsVault.filter(e=>e.status==="missing").length} Documents
        </span>
      </div>

      <div class="doc-grid">
        ${i}
      </div>

      <div style="margin-top: var(--space-xl); background-color: var(--primary-teal-light); padding: var(--space-md); border-radius: var(--radius-md); display: flex; align-items: center; gap: var(--space-md);">
        <span style="font-size: 24px;">🛡️</span>
        <p style="font-size: var(--font-xs); color: var(--primary-teal); line-height: 1.4;">
          <strong>Security Promise:</strong> All uploads are processed inside sandboxed containers locally before encrypting for department submission records.
        </p>
      </div>
    </div>
  `,document.querySelectorAll(".btn-doc-upload-trigger").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id");document.getElementById(`file-input-${t}`).click()})}),document.querySelectorAll(".doc-file-uploader").forEach(e=>{e.addEventListener("change",t=>{const n=e.getAttribute("data-id"),s=t.target.files[0];if(s){const r=a.documentsVault.find(l=>l.id===n);r&&(r.status="uploaded",r.file=s.name,d(`${r.name} uploaded successfully`),f())}})}),document.querySelectorAll(".btn-doc-digi").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id"),n=a.documentsVault.find(s=>s.id===t);n&&(e.innerText="Syncing...",e.disabled=!0,setTimeout(()=>{n.status="verified",n.file=`DigiLocker_${t.toUpperCase()}_Verified.pdf`,d(`${n.name} fetched from DigiLocker`),f()},1200))})}),document.querySelectorAll(".btn-doc-remove").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id"),n=a.documentsVault.find(s=>s.id===t);n&&(n.status="missing",n.file=null,f())})})}function C(){const i=u.filter(t=>a.savedSchemes.includes(t.id));let e="";i.length===0?e=`<div class="form-helper" style="text-align: center; padding: var(--space-xl);">You haven't bookmarked any schemes yet. Go to recommendations page to save.</div>`:i.forEach(t=>{e+=`
        <div class="scheme-card" style="border-left-color: var(--primary-teal);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <span class="scheme-badge">${t.category}</span>
              <h3 class="scheme-title" style="margin-top:4px;">${t.name}</h3>
            </div>
            <button class="btn btn-secondary btn-sm btn-unsave" data-id="${t.id}">★ Saved</button>
          </div>
          <p style="font-size: var(--font-xs); margin-top: 8px; color: var(--text-muted);">${t.overview}</p>
          <div style="margin-top: var(--space-md); display:flex; justify-content:flex-end; gap: var(--space-xs);">
             <a href="#detail?id=${t.id}" class="btn btn-secondary btn-sm">Overview Details</a>
             <a href="#docs" class="btn btn-primary btn-sm">Complete Checklist</a>
          </div>
        </div>
      `}),c.innerHTML=`
    <div style="max-width: 700px; margin: 0 auto; width: 100%;">
      <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        Your Saved Schemes (${a.savedSchemes.length})
      </h2>
      <div style="display:flex; flex-direction:column; gap: var(--space-md);">
        ${e}
      </div>
    </div>
  `,document.querySelectorAll(".btn-unsave").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-id");a.savedSchemes=a.savedSchemes.filter(s=>s!==n),C()})})}function A(){let i="";a.reminders.forEach(e=>{i+=`
      <div class="scheme-card" style="border-left-color: ${e.urgency==="critical"?"var(--status-error)":"var(--status-warning)"};">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong style="color: var(--primary-blue);">${e.text}</strong>
          <span class="scheme-badge" style="background-color: ${e.urgency==="critical"?"var(--status-error-light)":"var(--status-warning-light)"}; color: ${e.urgency==="critical"?"var(--status-error)":"var(--status-warning)"};">
            ${e.urgency.toUpperCase()}
          </span>
        </div>
        <p style="font-size: var(--font-xs); color: var(--text-muted); margin-top: 4px;">Deadline Target Date: <strong>${e.date}</strong></p>
        <div style="display: flex; justify-content: flex-end; gap: var(--space-sm); margin-top: var(--space-sm);">
          <button class="btn btn-secondary btn-sm btn-reminder-dismiss" data-id="${e.id}">Dismiss Notification</button>
          <a href="#docs" class="btn btn-primary btn-sm">Upload Now</a>
        </div>
      </div>
    `}),c.innerHTML=`
    <div style="max-width: 750px; margin: 0 auto; width: 100%;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-lg); border-bottom: 1px solid var(--bg-tertiary); padding-bottom: var(--space-sm);">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">Reminders & Alerts</h2>
        <span class="scheme-badge" style="background-color: var(--status-error-light); color: var(--status-error); font-weight: 700;">Critical Deadline Active</span>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--space-md);">
        ${i}
      </div>
    </div>
  `,document.querySelectorAll(".btn-reminder-dismiss").forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-id");a.reminders=a.reminders.filter(n=>n.id!==t),A()})})}function b(){c.innerHTML=`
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
            <input type="text" id="profile-state" class="form-control" value="${a.citizenData.state}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-district">District Area</label>
            <input type="text" id="profile-district" class="form-control" value="${a.citizenData.district}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-age">Citizen Age</label>
            <input type="number" id="profile-age" class="form-control" value="${a.citizenData.age}">
          </div>
          <div class="form-group">
            <label class="form-label" for="profile-income">Monthly income boundary (₹)</label>
            <input type="number" id="profile-income" class="form-control" value="${a.citizenData.income}">
          </div>
          
          <button id="btn-save-profile" class="btn btn-primary" style="width: 100%; margin-top: var(--space-md);">Save & Recalculate Benefits</button>
        </div>

        <!-- Preferences panel -->
        <div class="scheme-card" style="border-left-color: var(--accent-saffron);">
          <h3 style="font-weight: 700; color: var(--primary-blue); margin-bottom: var(--space-md);">Accessibility Controls</h3>
          
          <div style="display:flex; flex-direction:column; gap: var(--space-md);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">High Contrast Colors</span>
              <button id="profile-btn-contrast" class="btn btn-secondary btn-sm">${a.highContrast?"ON":"OFF"}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">Enlarged Text Scale</span>
              <button id="profile-btn-font" class="btn btn-secondary btn-sm">${a.largeFont?"ON":"OFF"}</button>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-weight: 500;">Synthesized Speech Mode</span>
              <button id="profile-btn-speech" class="btn btn-secondary btn-sm">${a.speechSynthEnabled?"ON":"OFF"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,document.getElementById("btn-save-profile").addEventListener("click",()=>{a.citizenData.state=document.getElementById("profile-state").value.trim(),a.citizenData.district=document.getElementById("profile-district").value.trim(),a.citizenData.age=parseInt(document.getElementById("profile-age").value)||0,a.citizenData.income=parseInt(document.getElementById("profile-income").value)||0,d("Profile details updated successfully"),o("#results")}),document.getElementById("profile-btn-contrast").addEventListener("click",()=>{document.getElementById("btn-toggle-contrast").click(),b()}),document.getElementById("profile-btn-font").addEventListener("click",()=>{document.getElementById("btn-toggle-size").click(),b()}),document.getElementById("profile-btn-speech").addEventListener("click",()=>{a.speechSynthEnabled=!a.speechSynthEnabled,d(a.speechSynthEnabled?"Speech synthesiser activated":""),b()})}function V(){c.innerHTML=`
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
  `}function h(i,e){c.innerHTML=`
    <div style="width: 100%;">
      <div style="border-bottom: 2px solid var(--primary-teal); padding-bottom: var(--space-sm); margin-bottom: var(--space-md); display:flex; justify-content:space-between; align-items:center;">
        <h2 style="font-size: var(--font-xl); color: var(--primary-teal); font-weight: 700;">National Benefits Platform - Central Admin Control panel</h2>
        <span class="scheme-badge" style="background-color: var(--primary-blue); color: white;">Super Admin Mode</span>
      </div>

      <div class="admin-container">
        <!-- Sidebar Links -->
        <aside class="admin-sidebar" role="navigation" aria-label="Admin Navigation">
          <button class="admin-sidebar-link ${i==="dash"?"active":""}" id="admin-tab-dash">📈 System Dashboard</button>
          <button class="admin-sidebar-link ${i==="schemes"?"active":""}" id="admin-tab-schemes">📋 Scheme Management</button>
          <button class="admin-sidebar-link ${i==="rules"?"active":""}" id="admin-tab-rules">⚙️ Eligibility Rule Builder</button>
          <button class="admin-sidebar-link ${i==="audits"?"active":""}" id="admin-tab-audits">💬 Chat Transcript Review</button>
          <button class="admin-sidebar-link ${i==="kb"?"active":""}" id="admin-tab-kb">📂 Knowledge Base Manager</button>
        </aside>

        <!-- Admin Content Injection Target -->
        <div class="admin-content">
          ${e}
        </div>
      </div>
    </div>
  `,document.getElementById("admin-tab-dash").addEventListener("click",()=>o("#admin-dash")),document.getElementById("admin-tab-schemes").addEventListener("click",()=>o("#admin-schemes")),document.getElementById("admin-tab-rules").addEventListener("click",()=>o("#admin-rule-builder")),document.getElementById("admin-tab-audits").addEventListener("click",()=>o("#admin-transcripts")),document.getElementById("admin-tab-kb").addEventListener("click",()=>o("#admin-kb"))}function j(){h("dash",`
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
  `)}function q(){let i="";u.forEach(t=>{i+=`
      <tr style="border-bottom: 1px solid var(--bg-tertiary);">
        <td style="padding:var(--space-sm); font-weight:600; font-size:var(--font-sm);">${t.name}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm);">${t.category}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm); color:var(--primary-teal); font-weight:700;">${t.benefit}</td>
        <td style="padding:var(--space-sm); font-size:var(--font-sm);">
          <button class="btn btn-secondary btn-sm admin-btn-edit-scheme" data-id="${t.id}" style="min-height:30px; padding: 2px 8px;">Modify</button>
        </td>
      </tr>
    `});const e=`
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
        ${i}
      </tbody>
    </table>
  `;h("schemes",e),document.getElementById("btn-admin-add-scheme").addEventListener("click",()=>{d("Form triggered to define new welfare scheme metadata"),alert("SIH Prototype Feature: Scheme Creation Wizard opened")})}function z(){const e=(u.find(n=>n.id===a.adminRuleTargetScheme)||u[0]).eligibilityRules,t=`
    <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">Visual Eligibility Rules Manager</h3>
    
    <div class="form-group">
      <label class="form-label" for="rule-scheme-select">Target Scheme Ruleset</label>
      <select id="rule-scheme-select" class="form-control">
        ${u.map(n=>`<option value="${n.id}" ${a.adminRuleTargetScheme===n.id?"selected":""}>${n.name}</option>`).join("")}
      </select>
    </div>

    <div class="scheme-card" style="border-left-color: var(--accent-saffron); margin-top: var(--space-md);">
      <strong style="color:var(--primary-teal); font-size:var(--font-sm); display:block; margin-bottom:var(--space-sm);">Visual AST Rule Editor (AND gate constraint)</strong>
      
      <div style="display:flex; flex-direction:column; gap: var(--space-sm);">
        <div class="rule-node">
          👨‍💻 <strong>Age Limit check:</strong> Min Age &ge; <span>${e.minAge||"None"}</span> AND Max Age &le; <span>${e.maxAge||"None"}</span>
        </div>
        <div class="rule-node">
          💰 <strong>Income limitation:</strong> Max income constraint &le; <span>₹${e.maxIncome||"Unbounded"}</span>
        </div>
        <div class="rule-node">
          🌾 <strong>Occupation tag match:</strong> Target occupation strict-equal to <span>"${e.occupation||"Any"}"</span>
        </div>
      </div>

      <div style="margin-top:var(--space-md); display:flex; gap: var(--space-sm);">
        <button class="btn btn-primary btn-sm" id="btn-rule-add-node">+ Add Logic Node</button>
        <button class="btn btn-secondary btn-sm" id="btn-rule-save">Compile Rules JSON</button>
      </div>
    </div>
  `;h("rules",t),document.getElementById("rule-scheme-select").addEventListener("change",n=>{a.adminRuleTargetScheme=n.target.value,z()}),document.getElementById("btn-rule-save").addEventListener("click",()=>{d("JSON rules compiled successfully"),alert("Visual Rule tree converted to logical constraints code.")})}function I(){let i="";a.chatAudits.forEach(t=>{i+=`
      <div class="scheme-card" style="padding:var(--space-md); border-left-color: ${t.rating==="thumbs-up"?"var(--status-success)":"var(--status-error)"};">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>User: ${t.user}</strong>
          <span class="scheme-badge" style="background-color:var(--bg-secondary); color:var(--text-dark);">${t.status}</span>
        </div>
        <p style="font-size:var(--font-xs); color:var(--text-muted); margin-top:4px;">Feedback Comment: "${t.comment}"</p>
        <div style="display:flex; justify-content:flex-end; gap: var(--space-xs); margin-top:var(--space-xs);">
          <button class="btn btn-secondary btn-sm btn-audit-review" data-id="${t.id}" style="min-height:30px; padding: 2px 8px;">Replay Transcript</button>
          <button class="btn btn-primary btn-sm btn-audit-resolve" data-id="${t.id}" style="min-height:30px; padding: 2px 8px; background-color: var(--status-success); border:none;">Mark Audited</button>
        </div>
      </div>
    `});const e=`
    <h3 style="font-weight:700; color:var(--primary-blue); margin-bottom:var(--space-md);">Conversational Transcript Audit</h3>
    <div style="display:flex; flex-direction:column; gap:var(--space-sm);">
      ${i}
    </div>
  `;h("audits",e),document.querySelectorAll(".btn-audit-resolve").forEach(t=>{t.addEventListener("click",()=>{const n=t.getAttribute("data-id"),s=a.chatAudits.find(r=>r.id===n);s&&(s.status="Audited",d("Transcript resolution marked"),I())})})}function L(){let i="";a.adminKbDocs.forEach(n=>{i+=`
      <div style="display:flex; justify-content:space-between; align-items:center; padding:var(--space-sm); background-color:var(--bg-secondary); border-radius:var(--radius-sm); border:1px solid var(--bg-tertiary);">
        <span style="font-size:var(--font-sm); font-weight:500;">📄 ${n.name} (${n.size})</span>
        <span class="scheme-badge" style="background-color: var(--status-success-light); color: var(--status-success);">${n.status}</span>
      </div>
    `});const e=`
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
      ${i}
    </div>
  `;h("kb",e);const t=document.getElementById("kb-dropzone");t.addEventListener("click",()=>{document.getElementById("kb-file-input").click()}),document.getElementById("kb-file-input").addEventListener("change",n=>{const s=n.target.files[0];s&&(t.innerHTML=`<strong>Processing ${s.name}... Ingesting Vector chunks.</strong>`,setTimeout(()=>{a.adminKbDocs.push({name:s.name,size:`${Math.round(s.size/(1024*1024)*10)/10} MB`,status:"Indexed"}),d("Vector index updated successfully"),L()},1500))})}function y(){let i="";a.offlineQueue.length===0?i='<span style="font-size:var(--font-sm); color:var(--text-muted);">No offline queued records found.</span>':i=`
      <div style="display:flex; flex-direction:column; gap:var(--space-xs);">
        ${a.offlineQueue.map(t=>`
          <div style="display:flex; justify-content:space-between; align-items:center; padding:var(--space-sm); border:1px solid var(--bg-tertiary); border-radius:var(--radius-sm);">
            <span>👨‍🌾 ${t.name} (${t.district})</span>
            <span class="scheme-badge" style="background-color: var(--status-warning-light); color:var(--status-warning);">Offline Queued</span>
          </div>
        `).join("")}
        <button class="btn btn-primary btn-sm" id="btn-operator-sync-now" style="margin-top:var(--space-sm);">Sync All Records Online</button>
      </div>
    `,c.innerHTML=`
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
            <input type="text" id="operator-switch-citizen" class="form-control" value="${a.activeCitizen||"Unregistered Guest"}">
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

          ${i}
        </div>
      </div>
    </div>
  `,document.getElementById("btn-operator-new-session").addEventListener("click",()=>{a.activeCitizen="Devi Lal (Patna)",a.citizenData={state:"Bihar",district:"Patna",age:62,gender:"Male",caste:"General",occupation:"Farmer",income:14e3,isStudent:!1,isPregnant:!1,isOrganizedSector:!1,isBpl:!0,landOwnership:!0},d("New citizen operator session initiated"),o("#onboarding")}),document.getElementById("btn-operator-save-offline").addEventListener("click",()=>{const t=document.getElementById("operator-switch-citizen").value.trim();a.offlineQueue.push({name:t||"Anonymous Farmer",district:a.citizenData.district}),d("Record saved to offline buffer queue"),y()});const e=document.getElementById("btn-operator-sync-now");e&&e.addEventListener("click",()=>{e.innerText="Syncing with Ministry Servers...",e.disabled=!0,setTimeout(()=>{a.offlineQueue=[],d("All records synchronized successfully"),y()},1500)})}window.addEventListener("hashchange",x);window.addEventListener("DOMContentLoaded",x);x();
