/* Preventive Dentistry Guide - JavaScript Application Logic */

// Translation Dictionary
const translations = {
  en: {
    // Navbar
    "nav-title": "Preventive Dentistry",
    "nav-subtitle": "GUIDE",
    "nav-lang-btn": "العربية",
    "nav-theme-btn": "Dark Mode",
    "nav-theme-icon": "🌙",

    // Hero Section
    "hero-badge": "PREVENTIVE HEALTH EDUCATION",
    "hero-title-1": "Your Shield for a",
    "hero-title-2": "Healthy Smile",
    "hero-desc": "Welcome to the ultimate guide for preventive dental care. Learn how to protect your teeth, prevent decay, and maintain optimal oral hygiene for life through simple, clinical, and evidence-based habits.",
    "hero-cta-primary": "Assess Your Oral Health",
    "hero-cta-secondary": "Explore Guides",

    // Section 1: Tips
    "tips-title": "Daily Preventive Habits",
    "tips-subtitle": "The cornerstone of clinical dental health starts at home. Simple daily actions build strong defensive shields.",
    "tip1-title": "Correct Brushing",
    "tip1-desc": "Brush twice daily using soft bristles and fluoride toothpaste for at least 2 minutes. Focus on the gumline.",
    "tip2-title": "Daily Flossing",
    "tip2-desc": "Floss once a day to clean the hidden 35% of tooth surfaces that standard toothbrush bristles cannot reach.",
    "tip3-title": "Sugar Management",
    "tip3-desc": "Limit sugar frequency. Teeth acid attacks last for 20 minutes after every meal or sugary beverage.",
    "tip4-title": "Regular Checkups",
    "tip4-desc": "Visit your dentist every six months for clinical cleaning, early screening, and professional prevention advice.",

    // Section: Daily Habits Tracker
    "tracker-title": "Bilingual Habits Logger",
    "tracker-subtitle": "Click bubbles to record your routines. Morning brush (🌅), Night brush (🌃), Floss (🧵). Tracker persists in your browser.",
    "tracker-strength": "Shield Strength",
    "tracker-reset": "Reset Week",
    "tracker-stat-desc": "Weekly goals: 14 brushes, 7 flosses.",

    // Section: Fluoride Dose Calculator
    "fluoride-title": "Pediatric Fluoride Guide",
    "fluoride-subtitle": "Select your child's age group to display recommended toothpaste guidelines and dose illustrations.",
    "age-under3": "Under 3 Years",
    "age-3to6": "3 - 6 Years",
    "age-over6": "Over 6 Years",
    "dose-label": "Recommended Dose",
    "ppm-label": "Fluoride Concentration",
    "freq-label": "Recommended Frequency",
    "dose-smear": "A thin rice-sized smear of toothpaste.",
    "dose-pea": "A small pea-sized drop of toothpaste.",
    "dose-adult": "Standard adult size (full brush ribbon).",
    "ppm-under3": "1000 ppm (parts per million) fluoride.",
    "ppm-3to6": "1000 ppm to 1350 ppm fluoride.",
    "ppm-over6": "1350 ppm to 1500 ppm fluoride.",
    "freq-all": "Twice daily (spit out, do not rinse with water).",

    // Section 2: Quiz
    "quiz-sec-title": "Interactive Oral Health Assessment",
    "quiz-sec-subtitle": "Answer 5 clinical questions to gauge your daily oral hygiene habit score and evaluate risk levels.",
    "quiz-question": "Question",
    "quiz-of": "of",
    "quiz-next-btn": "Next Question",
    "quiz-prev-btn": "Previous",
    "quiz-restart-btn": "Restart Quiz",
    "quiz-result-title": "Your Dental Health Report",

    // Section 3: Library Accordion
    "lib-title": "Educational Prevention Library",
    "lib-subtitle": "Deep-dive into common clinical concepts, understand the etiology of dental disease, and prevent them.",
    "search-placeholder": "Search clinical guide files...",
    "lib1-header": "How Dental Cavities Form (Tooth Decay)",
    "lib1-body": "Cavities occur when acid-producing bacteria in plaque metabolize dietary sugars. This acid attacks the hard enamel surface, leading to demineralization. Preventing cavities requires interrupting this cycle by brushing away plaque, reducing sugar exposure frequency, and strengthening enamel using fluoride.",
    "lib2-header": "Etiology of Gum Disease (Gingivitis vs Periodontitis)",
    "lib2-body": "Gum disease starts as gingivitis—inflammation of the gums caused by bacterial plaque buildup along the gumline. If untreated, it can advance to periodontitis, which destroys the bone supporting the teeth. Clinical prevention includes daily flossing, target brushing, and routine scale-and-polish procedures.",
    "lib3-header": "The Critical Role of Fluoride & Sealants",
    "lib3-body": "Fluoride is a natural mineral that rebuilds weak enamel and prevents tooth decay. Dental sealants are thin protective coatings applied to the chewing surfaces of permanent back teeth, sealing out decay-causing food and plaque. Ask your dentist about clinical fluoride varnish treatments.",

    // Section 4: Contact / Simulation
    "contact-title": "Ask A Preventive Educator",
    "contact-subtitle": "Have questions about brushing techniques, products, or child oral hygiene? Drop a message for expert advice.",
    "label-name": "Your Name",
    "label-email": "Email Address",
    "label-message": "Your Inquiry",
    "btn-submit": "Send Inquiry",
    "success-msg": "Thank you! Your educational inquiry has been simulated successfully.",

    // Disclaimers & Footer
    "disclaimer-title": "Clinical Disclaimer:",
    "disclaimer-body": "The information provided on this website is strictly for general educational purposes and does not constitute professional dental diagnosis, advice, or treatment. Always consult with a qualified dentist or primary healthcare provider regarding dental symptoms or conditions.",
    "footer-instagram": "Follow us on Instagram: @srhsyn8102",
    "footer-text": "© 2026 Preventive Dentistry Guide. Designed with premium medical standards."
  },
  ar: {
    // Navbar
    "nav-title": "دليل طب الأسنان",
    "nav-subtitle": "الوقائي",
    "nav-lang-btn": "English",
    "nav-theme-btn": "الوضع الداكن",
    "nav-theme-icon": "🌙",

    // Hero Section
    "hero-badge": "التعليم الصحي الوقائي",
    "hero-title-1": "درعك لابتسامة",
    "hero-title-2": "صحيّة ونظيفة",
    "hero-desc": "مرحباً بك في الدليل الشامل لطب الأسنان الوقائي. تعلّم كيفية حماية أسنانك، ومنع التسوس، والحفاظ على نظافة فم ممتازة مدى الحياة من خلال عادات وقائية بسيطة ومثبتة علمياً.",
    "hero-cta-primary": "قيّم صحة فمك الآن",
    "hero-cta-secondary": "تصفّح الأدلة",

    // Section 1: Tips
    "tips-title": "العادات الوقائية اليومية",
    "tips-subtitle": "حجر الأساس لصحة الفم يبدأ من المنزل. خطوات بسيطة يومياً تبني درعاً واقياً قوياً لأسنانك.",
    "tip1-title": "التنظيف الصحيح بالفرشاة",
    "tip1-desc": "نظّف أسنانك مرتين يومياً باستخدام فرشاة ناعمة ومعجون أسنان بالفلورايد لمدة دقيقتين على الأقل. ركّز على خط اللثة.",
    "tip2-title": "استخدام خيط الأسنان",
    "tip2-desc": "استخدم خيط الأسنان مرة يومياً لتنظيف 35% من أسطح الأسنان المخفية التي لا تصل إليها شعيرات الفرشاة العادية.",
    "tip3-title": "التحكم في السكريات",
    "tip3-desc": "قلل من وتيرة تناول السكريات. تستمر الهجمات الحمضية على الأسنان لمدة 20 دقيقة بعد كل وجبة أو مشروب سكري.",
    "tip4-title": "الفحص الدوري المنتظم",
    "tip4-desc": "زر طبيب أسنانك كل ستة أشهر لإجراء التنظيف الإكلينيكي، الكشف المبكر، والحصول على نصائح وقائية متخصصة.",

    // Section: Daily Habits Tracker
    "tracker-title": "مُسجّل العادات اليومية",
    "tracker-subtitle": "انقر لتسجيل روتينك. تنظيف صباحي (🌅)، تنظيف مسائي (🌃)، خيط الأسنان (🧵). البيانات تحفظ تلقائياً.",
    "tracker-strength": "درجة قوة الدرع",
    "tracker-reset": "إعادة تهيئة الأسبوع",
    "tracker-stat-desc": "الهدف الأسبوعي: 14 فرشاة، 7 خيوط.",

    // Section: Fluoride Dose Calculator
    "fluoride-title": "دليل الفلورايد للأطفال",
    "fluoride-subtitle": "اختر الفئة العمرية لطفلك لعرض توصيات معجون الأسنان وتوضيح الجرعة بالرسم.",
    "age-under3": "تحت سن 3 سنوات",
    "age-3to6": "من 3 إلى 6 سنوات",
    "age-over6": "فوق سن 6 سنوات",
    "dose-label": "الجرعة الموصى بها",
    "ppm-label": "تركيز الفلورايد",
    "freq-label": "تكرار الاستخدام",
    "dose-smear": "مسحة رقيقة جداً بحجم حبة الأرز من معجون الأسنان.",
    "dose-pea": "قطرة صغيرة بحجم حبة البازلاء من معجون الأسنان.",
    "dose-adult": "شريط كامل على طول الفرشاة (جرعة البالغين).",
    "ppm-under3": "1000 جزء في المليون (ppm) فلورايد.",
    "ppm-3to6": "1000 جزء في المليون إلى 1350 جزء في المليون.",
    "ppm-over6": "1350 جزء في المليون إلى 1500 جزء في المليون.",
    "freq-all": "مرتين يومياً (يبصق المعجون ولا يتم المضمضة بالماء للحفاظ على الفلورايد).",

    // Section 2: Quiz
    "quiz-sec-title": "التقييم التفاعلي لصحة الفم",
    "quiz-sec-subtitle": "أجب عن 5 أسئلة سريرية لتقدير درجة التزامك بعادات نظافة الفم وتقييم مستوى المخاطر لديك.",
    "quiz-question": "السؤال",
    "quiz-of": "من",
    "quiz-next-btn": "السؤال التالي",
    "quiz-prev-btn": "السابق",
    "quiz-restart-btn": "إعادة التقييم",
    "quiz-result-title": "تقرير صحة فمك الوقائي",

    // Section 3: Library Accordion
    "lib-title": "المكتبة الوقائية التعليمية",
    "lib-subtitle": "تعمق في المفاهيم الإكلينيكية الشائعة، وافهم مسببات أمراض الأسنان وكيفية تجنبها.",
    "search-placeholder": "ابحث في الأدلة الوقائية الإكلينيكية...",
    "lib1-header": "كيف تتكون تجاويف الأسنان (تسوس الأسنان)",
    "lib1-body": "يحدث التسوس عندما تقوم البكتيريا المنتجة للأحماض في اللويحة السنية (البلاك) بتمثيل السكريات الغذائية. يهاجم هذا الحمض سطح المينا الصلب، مما يؤدي إلى فقدان المعادن. يتطلب منع التسوس كسر هذه الدورة عن طريق تنظيف البلاك بالفرشاة، وتقليل وتيرة السكر، وتقوية المينا بالفلورايد.",
    "lib2-header": "مسببات أمراض اللثة (التهاب اللثة البسيط مقابل التهاب اللثة المتقدم)",
    "lib2-body": "تبدأ أمراض اللثة كالتهاب لثوي بسيط—وهو التهاب في اللثة ناتج عن تراكم البكتيريا واللويحات السنية على طول خط اللثة. إذا لم يتم علاجه، فقد يتطور إلى التهاب اللثة المتقدم الذي يدمر العظام الداعمة للأسنان. تشمل الوقاية تنظيف اللثة بالفرشاة والخيط وزيارة الطبيب لإزالة الجير.",
    "lib3-header": "الدور الحاسم للفلورايد والمواد السادة للشقوق (Sealants)",
    "lib3-body": "الفلورايد هو معدن طبيعي يعيد بناء المينا الضعيفة ويمنع تسوس الأسنان. المواد السادة للشقوق هي أغطية واقية رقيقة توضع على أسطح الطواحن الخلفية الدائمة لمنع تراكم الطعام والبلاك المسبب للتسوس. استشر طبيبك حول علاجات ورنيش الفلورايد.",

    // Section 4: Contact / Simulation
    "contact-title": "اسأل مثقفاً وقائياً",
    "contact-subtitle": "هل لديك أسئلة حول تقنيات تنظيف الأسنان بالفرشاة، أو المنتجات، أو صحة فم الأطفال؟ أرسل استفسارك للحصول على توجيه متخصص.",
    "label-name": "اسمك الكامل",
    "label-email": "عنوان البريد الإلكتروني",
    "label-message": "استفسارك",
    "btn-submit": "إرسال الاستفسار",
    "success-msg": "شكراً لك! تم محاكاة إرسال استفسارك التعليمي بنجاح وسيتواصل معك مثقفنا الوقائي قريباً.",

    // Disclaimers & Footer
    "disclaimer-title": "إخلاء مسؤولية طبي:",
    "disclaimer-body": "المعلومات المقدمة في هذا الموقع هي لأغراض تعليمية عامة فقط ولا تشكل تشخيصاً أو استشارة أو علاجاً طبياً متخصصاً. استشر دائماً طبيب أسنان مؤهل أو مقدم الرعاية الصحية الأولية في حال وجود أي أعراض أو مشاكل صحية في أسنانك.",
    "footer-instagram": "تابعنا على إنستغرام: @srhsyn8102",
    "footer-text": "© 2026 دليل طب الأسنان الوقائي. صمم وفقاً لأعلى معايير الرعاية الصحية الإكلينيكية."
  }
};

// Quiz Questions Setup
const quizQuestions = [
  {
    en: {
      question: "How many times do you brush your teeth daily?",
      options: [
        { text: "Twice or more daily", score: 2 },
        { text: "Once daily", score: 1 },
        { text: "Occasionally or not at all", score: 0 }
      ]
    },
    ar: {
      question: "كم مرة تنظف أسنانك بالفرشاة يومياً؟",
      options: [
        { text: "مرتين أو أكثر يومياً", score: 2 },
        { text: "مرة واحدة يومياً", score: 1 },
        { text: "أحياناً أو لا أنظفها على الإطلاق", score: 0 }
      ]
    }
  },
  {
    en: {
      question: "Do you clean between your teeth using dental floss?",
      options: [
        { text: "Yes, once every single day", score: 2 },
        { text: "A few times a week", score: 1 },
        { text: "Rarely or never", score: 0 }
      ]
    },
    ar: {
      question: "هل تنظف الفراغات بين أسنانك باستخدام خيط الأسنان؟",
      options: [
        { text: "نعم، مرة واحدة يومياً", score: 2 },
        { text: "بضع مرات في الأسبوع", score: 1 },
        { text: "نادراً أو لا أستخدمه أبداً", score: 0 }
      ]
    }
  },
  {
    en: {
      question: "How frequently do you consume sugary foods or sweet beverages?",
      options: [
        { text: "Only with major meals once or twice a day", score: 2 },
        { text: "Snacking on sweets 3-4 times a day", score: 1 },
        { text: "Frequently throughout the day", score: 0 }
      ]
    },
    ar: {
      question: "ما مدى تكرار تناولك للأطعمة السكرية أو المشروبات الحلوة؟",
      options: [
        { text: "مع الوجبات الرئيسية فقط (مرة أو مرتين يومياً)", score: 2 },
        { text: "بين الوجبات 3-4 مرات يومياً", score: 1 },
        { text: "بشكل متكرر ومستمر طوال اليوم", score: 0 }
      ]
    }
  },
  {
    en: {
      question: "When did you last visit a dentist for a clinical screening or cleaning?",
      options: [
        { text: "Within the past 6 months", score: 2 },
        { text: "Between 6 to 12 months ago", score: 1 },
        { text: "More than a year ago / Only when in pain", score: 0 }
      ]
    },
    ar: {
      question: "متى كانت آخر زيارة لك لطبيب الأسنان للكشف الدوري أو التنظيف؟",
      options: [
        { text: "خلال الستة أشهر الماضية", score: 2 },
        { text: "قبل 6 إلى 12 شهراً", score: 1 },
        { text: "قبل أكثر من عام / فقط عندما أشعر بالألم", score: 0 }
      ]
    }
  },
  {
    en: {
      question: "Do you use a toothpaste containing fluoride?",
      options: [
        { text: "Yes, always", score: 2 },
        { text: "Unsure / I use non-fluoride paste", score: 1 },
        { text: "No, never", score: 0 }
      ]
    },
    ar: {
      question: "هل تستخدم معجون أسنان يحتوي على مادة الفلورايد؟",
      options: [
        { text: "نعم، دائماً", score: 2 },
        { text: "لست متأكداً / أستخدم معجوناً خالياً من الفلورايد", score: 1 },
        { text: "لا، أبداً", score: 0 }
      ]
    }
  }
];

// Day Names translation mapping
const dayNamesMap = {
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  ar: ["الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"]
};

// State Variables
let currentLanguage = localStorage.getItem("pd-guide-lang") || "en";
let currentTheme = localStorage.getItem("pd-guide-theme") || "light";
let currentQuestionIndex = 0;
let userAnswers = [];

// Tracker State: 7 days, each having 3 routine slots: [morning, night, floss]
let habitsTrackerState = JSON.parse(localStorage.getItem("pd-guide-habits")) || Array(7).fill(null).map(() => [false, false, false]);

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  applyLanguage(currentLanguage);

  initQuiz();
  renderHabitsTracker();
  initFluorideCalculator();
  initSearchFilter();

  // Accordion Logic
  const accordionHeaders = document.querySelectorAll(".accordion-header");
  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = item.querySelector(".accordion-content");
      
      document.querySelectorAll(".accordion-item").forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains("active")) {
          otherItem.classList.remove("active");
          otherItem.querySelector(".accordion-content").style.maxHeight = null;
        }
      });

      if (item.classList.contains("active")) {
        item.classList.remove("active");
        content.style.maxHeight = null;
      } else {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });

  // Contact Form Simulator
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const successMsg = translations[currentLanguage]["success-msg"];
      contactForm.innerHTML = `
        <div style="text-align: center; padding: 2rem 0; animation: fadeIn 0.4s ease;">
          <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">🎉</span>
          <p style="font-weight: 600; color: var(--primary); font-size: 1.1rem;">${successMsg}</p>
          <button onclick="resetContactForm()" class="btn btn-secondary" style="margin-top: 1.5rem; width: auto;" data-translate="quiz-restart-btn">Restart</button>
        </div>
      `;
    });
  }
});

// Reset Contact Form Helper
window.resetContactForm = () => {
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.innerHTML = `
      <div class="form-group">
        <label class="form-label" data-translate="label-name">Your Name</label>
        <input type="text" class="form-input" required data-translate-placeholder="label-name">
      </div>
      <div class="form-group">
        <label class="form-label" data-translate="label-email">Email Address</label>
        <input type="email" class="form-input" required data-translate-placeholder="label-email">
      </div>
      <div class="form-group">
        <label class="form-label" data-translate="label-message">Your Inquiry</label>
        <textarea class="form-input" rows="4" required data-translate-placeholder="label-message"></textarea>
      </div>
      <button type="submit" class="btn btn-primary" style="width: 100%;" data-translate="btn-submit">Send Inquiry</button>
    `;
    applyLanguage(currentLanguage);
  }
};

// Theme Management
window.toggleTheme = () => {
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(nextTheme);
};

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("pd-guide-theme", theme);
  
  const themeText = document.querySelector('[data-translate="nav-theme-btn"]');
  const themeIcon = document.getElementById("theme-icon");
  
  if (themeText && themeIcon) {
    if (theme === "dark") {
      themeText.textContent = currentLanguage === "ar" ? "الوضع المضيء" : "Light Mode";
      themeIcon.textContent = "☀️";
    } else {
      themeText.textContent = currentLanguage === "ar" ? "الوضع الداكن" : "Dark Mode";
      themeIcon.textContent = "🌙";
    }
  }
}

// Language Core Translation
window.toggleLanguage = () => {
  const nextLang = currentLanguage === "en" ? "ar" : "en";
  applyLanguage(nextLang);
};

function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("pd-guide-lang", lang);
  
  document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-translate-placeholder]").forEach(el => {
    const key = el.getAttribute("data-translate-placeholder");
    if (translations[lang][key]) {
      el.setAttribute("placeholder", translations[lang][key]);
    }
  });

  applyTheme(currentTheme);
  renderQuizQuestion();
  renderHabitsTracker();
  updateFluorideUI();
}

// Habits Tracker Rendering & Logic
function renderHabitsTracker() {
  const trackerGrid = document.getElementById("tracker-grid-box");
  if (!trackerGrid) return;

  trackerGrid.innerHTML = "";
  const days = dayNamesMap[currentLanguage];

  habitsTrackerState.forEach((dayState, dayIdx) => {
    const col = document.createElement("div");
    col.className = "day-column";
    
    col.innerHTML = `
      <div class="day-name">${days[dayIdx]}</div>
      <div class="tracker-options">
        <div class="tracker-bubble ${dayState[0] ? 'active' : ''}" onclick="toggleHabitBubble(${dayIdx}, 0)" title="Morning Brush">🌅</div>
        <div class="tracker-bubble night ${dayState[1] ? 'active' : ''}" onclick="toggleHabitBubble(${dayIdx}, 1)" title="Night Brush">🌃</div>
        <div class="tracker-bubble active-floss ${dayState[2] ? 'active' : ''}" onclick="toggleHabitBubble(${dayIdx}, 2)" title="Floss">🧵</div>
      </div>
    `;
    
    trackerGrid.appendChild(col);
  });

  calculateShieldStrength();
}

window.toggleHabitBubble = (dayIdx, habitIdx) => {
  habitsTrackerState[dayIdx][habitIdx] = !habitsTrackerState[dayIdx][habitIdx];
  localStorage.setItem("pd-guide-habits", JSON.stringify(habitsTrackerState));
  renderHabitsTracker();
};

window.resetHabitsTracker = () => {
  habitsTrackerState = Array(7).fill(null).map(() => [false, false, false]);
  localStorage.setItem("pd-guide-habits", JSON.stringify(habitsTrackerState));
  renderHabitsTracker();
};

function calculateShieldStrength() {
  let totalHabits = 7 * 3; // 21 routines
  let checkedHabits = 0;
  
  habitsTrackerState.forEach(day => {
    day.forEach(habit => {
      if (habit) checkedHabits++;
    });
  });

  const percent = totalHabits > 0 ? Math.round((checkedHabits / totalHabits) * 100) : 0;
  
  // Progress Wheel updates
  const progressText = document.getElementById("tracker-percentage");
  const progressWheel = document.getElementById("circular-progress-wheel");

  if (progressText) progressText.textContent = `${percent}%`;
  if (progressWheel) {
    progressWheel.style.background = `conic-gradient(var(--primary) ${percent}%, var(--border) ${percent}%)`;
  }
}

// Pediatric Fluoride Dose Calculator Logic
let selectedAgeTab = "under3"; // Default

function initFluorideCalculator() {
  const tabs = document.querySelectorAll(".age-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      selectedAgeTab = tab.getAttribute("data-age");
      updateFluorideUI();
    });
  });
}

function updateFluorideUI() {
  const infoDose = document.getElementById("fluoride-dose-info");
  const infoPpm = document.getElementById("fluoride-ppm-info");
  const infoFreq = document.getElementById("fluoride-freq-info");
  const visualDoseContainer = document.getElementById("fluoride-visual-dose");

  if (!infoDose || !infoPpm || !infoFreq || !visualDoseContainer) return;

  let doseKey = "";
  let ppmKey = "";
  let freqKey = "freq-all";
  let doseVisualSVG = "";

  // Dynamic SVG rendering of Toothbrush head with custom paste sizes
  const baseToothbrush = `
    <!-- Handle -->
    <path d="M 30 140 C 30 170, 70 170, 70 140 L 70 110 L 30 110 Z" fill="#E2E8F0" />
    <rect x="42" y="120" width="16" height="100" fill="#E2E8F0" rx="6" />
    <!-- Bristles base -->
    <rect x="25" y="65" width="50" height="45" fill="#0EA5E9" rx="8" />
    <rect x="25" y="75" width="50" height="15" fill="#FFFFFF" />
  `;

  if (selectedAgeTab === "under3") {
    doseKey = "dose-smear";
    ppmKey = "ppm-under3";
    // Tiny smear of toothpaste (thin flat rectangle)
    doseVisualSVG = `
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <g transform="translate(50, 20)">
          ${baseToothbrush}
          <!-- Toothpaste Smear -->
          <path d="M 28 67 C 32 63, 68 63, 72 67 L 72 73 C 68 70, 32 70, 28 73 Z" fill="#0D9488" opacity="0.9" />
        </g>
      </svg>
    `;
  } else if (selectedAgeTab === "3to6") {
    doseKey = "dose-pea";
    ppmKey = "ppm-3to6";
    // Small pea-sized droplet
    doseVisualSVG = `
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <g transform="translate(50, 20)">
          ${baseToothbrush}
          <!-- Toothpaste Pea drop -->
          <circle cx="50" cy="55" r="14" fill="#0D9488" />
          <path d="M 36 55 Q 50 20 64 55 Z" fill="#0D9488" />
          <circle cx="45" cy="50" r="3" fill="#FFFFFF" opacity="0.6" />
        </g>
      </svg>
    `;
  } else {
    doseKey = "dose-adult";
    ppmKey = "ppm-over6";
    // Large ribbon covering bristles
    doseVisualSVG = `
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <g transform="translate(50, 20)">
          ${baseToothbrush}
          <!-- Full Toothpaste Ribbon -->
          <path d="M 25 65 C 25 50, 40 45, 50 52 C 60 45, 75 50, 75 65 C 75 70, 25 70, 25 65 Z" fill="#0D9488" />
          <path d="M 26 62 Q 50 56 74 62" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.6" />
        </g>
      </svg>
    `;
  }

  // Update DOM
  infoDose.textContent = translations[currentLanguage][doseKey];
  infoPpm.textContent = translations[currentLanguage][ppmKey];
  infoFreq.textContent = translations[currentLanguage][freqKey];
  visualDoseContainer.innerHTML = doseVisualSVG;
}

// Educational Library Search logic
function initSearchFilter() {
  const searchInput = document.getElementById("lib-search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const items = document.querySelectorAll(".accordion-item");

    items.forEach(item => {
      const headerText = item.querySelector(".accordion-header span").textContent.toLowerCase();
      const bodyText = item.querySelector(".accordion-inner").textContent.toLowerCase();

      if (headerText.includes(query) || bodyText.includes(query)) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
        // Also collapse it if search hides it
        if (item.classList.contains("active")) {
          item.classList.remove("active");
          item.querySelector(".accordion-content").style.maxHeight = null;
        }
      }
    });
  });
}

// Interactive Quiz Logic
function initQuiz() {
  currentQuestionIndex = 0;
  userAnswers = [];
  
  const quizBox = document.getElementById("quiz-card-box");
  const resultBox = document.getElementById("quiz-result-box");
  const canvas = document.getElementById("confetti-canvas");
  
  if (quizBox && resultBox) {
    quizBox.style.display = "block";
    resultBox.style.display = "none";
  }
  if (canvas) {
    canvas.style.display = "none";
  }
  
  renderQuizQuestion();
}

window.restartQuiz = () => {
  initQuiz();
};

function renderQuizQuestion() {
  const quizBox = document.getElementById("quiz-card-box");
  if (!quizBox || quizBox.style.display === "none") return;

  const currentQuestionData = quizQuestions[currentQuestionIndex][currentLanguage];
  const qNum = document.getElementById("quiz-q-num");
  const qTotal = document.getElementById("quiz-q-total");
  const qTitle = document.getElementById("quiz-q-title");
  const qOptions = document.getElementById("quiz-options-box");
  const fill = document.getElementById("quiz-progress-fill");

  const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
  if (fill) fill.style.width = `${progressPercent}%`;

  if (qNum) qNum.textContent = currentQuestionIndex + 1;
  if (qTotal) qTotal.textContent = quizQuestions.length;
  if (qTitle) qTitle.textContent = currentQuestionData.question;

  if (qOptions) {
    qOptions.innerHTML = "";
    currentQuestionData.options.forEach((opt, idx) => {
      const button = document.createElement("div");
      button.className = "quiz-option";
      if (userAnswers[currentQuestionIndex] !== undefined && userAnswers[currentQuestionIndex].optionIdx === idx) {
        button.classList.add("selected");
      }
      
      button.innerHTML = `<span>${opt.text}</span>`;
      button.addEventListener("click", () => handleSelectAnswer(idx, opt.score));
      qOptions.appendChild(button);
    });
  }

  const prevBtn = document.getElementById("quiz-prev-btn");
  if (prevBtn) {
    prevBtn.style.visibility = currentQuestionIndex === 0 ? "hidden" : "visible";
  }
}

function handleSelectAnswer(optionIdx, score) {
  userAnswers[currentQuestionIndex] = { optionIdx, score };
  
  const options = document.querySelectorAll(".quiz-option");
  options.forEach((opt, idx) => {
    if (idx === optionIdx) opt.classList.add("selected");
    else opt.classList.remove("selected");
  });

  setTimeout(() => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuizQuestion();
    } else {
      showQuizResult();
    }
  }, 250);
}

window.prevQuizQuestion = () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuizQuestion();
  }
};

function showQuizResult() {
  const quizBox = document.getElementById("quiz-card-box");
  const resultBox = document.getElementById("quiz-result-box");
  
  if (!quizBox || !resultBox) return;

  const totalScore = userAnswers.reduce((sum, ans) => sum + ans.score, 0);
  const maxScore = quizQuestions.length * 2; 

  const fill = document.getElementById("quiz-progress-fill");
  if (fill) fill.style.width = "100%";

  quizBox.style.display = "none";
  resultBox.style.display = "block";

  const scoreLabel = document.getElementById("result-score-label");
  if (scoreLabel) scoreLabel.textContent = `${totalScore}/${maxScore}`;

  const statusLabel = document.getElementById("result-status-label");
  const descLabel = document.getElementById("result-desc-label");

  let statusText = "";
  let descText = "";

  if (totalScore >= 8) {
    statusText = currentLanguage === "ar" ? "درع وقائي ممتاز 🛡️" : "Excellent Defensive Shield 🛡️";
    descText = currentLanguage === "ar" 
      ? "تهانينا! عاداتك اليومية تعكس التزاماً استثنائياً بوقاية الأسنان. استمر على هذا المنوال، وحافظ على تنظيف أسنانك بالفرشاة مرتين يومياً بالفلورايد، وزيارة الطبيب بشكل دوري."
      : "Congratulations! Your daily habits reflect exceptional commitment to oral hygiene and prevention. Maintain this shield by continuing twice-daily fluoride brushing and regular routine checkups.";
    
    // Trigger Confetti Celebration for high score!
    triggerConfetti();
  } else if (totalScore >= 4) {
    statusText = currentLanguage === "ar" ? "مخاطر معتدلة ⚠️" : "Moderate Risk Level ⚠️";
    descText = currentLanguage === "ar"
      ? "عاداتك جيدة ولكنها تحتاج إلى تعزيز. نوصي بإدخال خيط الأسنان يومياً، وتقليل تكرار تناول الأطعمة السكرية لتجنب تسوس الأسنان المبكر."
      : "Your routines are good but require enhancement. We recommend introducing daily flossing and reducing sweet snacking frequency to block early cavity demineralization.";
  } else {
    statusText = currentLanguage === "ar" ? "مستوى مخاطر مرتفع 🚨" : "High Risk Exposure 🚨";
    descText = currentLanguage === "ar"
      ? "انتبه! أسنانك معرضة للتسوس وأمراض اللثة بشكل كبير. ننصحك بالبدء بتنظيف أسنانك بالفلورايد بانتظام، واستخدم خيط الأسنان، وحجز فحص طبي عاجل لدى طبيب الأسنان لإزالة الجير."
      : "Attention! Your current routines expose you to high risk of tooth decay and gum disease. Start clinical fluoride brushing immediately, introduce dental flossing, and book a dental checkup soon.";
  }

  if (statusLabel) statusLabel.textContent = statusText;
  if (descLabel) descLabel.textContent = descText;
}

// High Performance Canvas Confetti Particle Engine
function triggerConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;

  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  
  // Resize canvas to parent bounding box
  const box = canvas.parentElement.getBoundingClientRect();
  canvas.width = box.width;
  canvas.height = box.height;

  const colors = ["#0d9488", "#0ea5e9", "#14b8a6", "#38bdf8", "#f43f5e", "#fbbf24"];
  const particles = [];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -100 - 10,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0,
      velocity: {
        x: Math.random() * 3 - 1.5,
        y: Math.random() * 3 + 2
      }
    });
  }

  let animationFrameId;
  let opacity = 1;
  let startTime = Date.now();

  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Reduce opacity slowly after 3 seconds
    const elapsed = Date.now() - startTime;
    if (elapsed > 3000) {
      opacity = 1 - (elapsed - 3000) / 1500;
      if (opacity <= 0) {
        cancelAnimationFrame(animationFrameId);
        canvas.style.display = "none";
        return;
      }
    }

    ctx.globalAlpha = opacity;

    particles.forEach((p, idx) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += p.velocity.y;
      p.x += p.velocity.x;
      p.tilt = Math.sin(p.tiltAngle) * 12;

      ctx.beginPath();
      ctx.lineWidth = p.r / 2;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });

    animationFrameId = requestAnimationFrame(drawConfetti);
  }

  drawConfetti();
}
