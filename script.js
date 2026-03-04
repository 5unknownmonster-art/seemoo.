// Portfolio JS - Optimized for Samir Emad
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  if ($("#themeToggle")) $("#themeToggle").textContent = icon;
  if ($("#themeToggleMobile")) $("#themeToggleMobile").textContent = icon;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio: "Portfolio",
    Download_cv: "Download CV",
    // Hero Section
    hero_pill: "Student Specializing in Industrial and Energy Systems",
    hero_hi: "Hi, I'm",
    hero_name: "Samir Emad Samir",
    hero_subtitle: "I work on engineering designs for ships.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_location: "Cairo, Egypt",
    hero_degree: "East Port Said University of Technology",
    profile_role: "Ship Operation Technology",
    stat_projects: "Projects",
    stat_certificates: "Certificates",
    stat_internships: "Internships",
    // About Section
    about_title: "About Me",
    about_text: "I am a student at East Port Said Technological University, and I am interested in engineering design software and technical drawing.",
    about_highlights: "Highlights",
    hl1: "Training at Alexandria Shipyard",
    hl2: "Practical training on ship simulation software",
    hl3: "Creating engineering designs using AutoCAD",
    about_education: "Education",
    edu1: "East Port Said University of Technology",
    edu1b: "Ship Operation and Maintenance Program",
    edu2: "Expected Graduation: 2026",
    // Skills Section
    skills_title: "Skills",
    skills_tech: "Technical",
    skills_tools: "Tools",
    skills_soft: "Soft Skills",
    soft1: "Communication",
    soft2: "Effective Team Collaboration",
    soft3: "Time management",
    // Projects Section
    projects_title: "Projects",
    p1_desc: "This project illustrates a comprehensive Anaerobic Digestion System designed to convert organic waste into renewable energy.",
    p2_desc: "An innovative, eco-friendly system designed to provide clean, potable water by integrating Solar PV technology with advanced filtration.",
    // Contact Section
    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",
    back_to_top: "Back to top ↑",
  },
  ar: {
    portfolio: "ملف الأعمال",
    Download_cv: "تحميل السيرة الذاتية",
    // Hero Section
    hero_pill: "طالب متخصص في أنظمة الصناعة والطاقة",
    hero_hi: "مرحباً، أنا",
    hero_name: "سمير عماد سمير",
    hero_subtitle: "أعمل في مجال التصميمات الهندسية للسفن.",
    hero_btn_projects: "عرض المشاريع",
    hero_btn_contact: "تواصل معي",
    hero_location: "القاهرة، مصر",
    hero_degree: "جامعة شرق بورسعيد التكنولوجية",
    profile_role: "تكنولوجيا تشغيل السفن",
    stat_projects: "المشاريع",
    stat_certificates: "الشهادات",
    stat_internships: "التدريبات",
    // About Section
    about_title: "نبذة عني",
    about_text: "أنا طالب في جامعة شرق بورسعيد التكنولوجية، مهتم ببرامج التصميم الهندسي والرسم الفني.",
    about_highlights: "أبرز النقاط",
    hl1: "التدريب في حوض بناء السفن بالإسكندرية",
    hl2: "التدريب العملي على برامج محاكاة السفن",
    hl3: "إنشاء تصاميم هندسية باستخدام برنامج AutoCAD",
    about_education: "التعليم",
    edu1: "جامعة شرق بورسعيد التكنولوجية",
    edu1b: "برنامج تكنولوجيا تشغيل وصيانة السفن",
    edu2: "تاريخ التخرج المتوقع: 2026",
    // Skills Section
    skills_title: "المهارات",
    skills_tech: "المهارات التقنية",
    skills_tools: "الأدوات",
    skills_soft: "المهارات الشخصية",
    soft1: "مهارات التواصل",
    soft2: "العمل الجماعي الفعال",
    soft3: "إدارة الوقت",
    // Projects Section
    projects_title: "المشاريع",
    p1_desc: "يوضح هذا المشروع نظاماً شاملاً للهضم اللاهوائي المصمم لتحويل النفايات العضوية إلى طاقة متجددة (بيوجاز).",
    p2_desc: "نظام مبتكر وصديق للبيئة لتوفير مياه نظيفة وصالحة للشرب عن طريق دمج تقنية الطاقة الشمسية مع مراحل تنقية متطورة.",
    // Contact Section
    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",
    back_to_top: "العودة للأعلى ↑",
  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  // ترجمة النصوص التي تحتوي على data-i18n
  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // تحديث نصوص الـ Placeholders في الفورم
  const nameInput = $("input[name='name']");
  const emailInput = $("input[name='email']");
  const msgInput = $("textarea[name='message']");

  if (nameInput) nameInput.placeholder = dict.form_name;
  if (emailInput) emailInput.placeholder = dict.form_email;
  if (msgInput) msgInput.placeholder = dict.form_message;

  const label = lang === "ar" ? "EN" : "AR";
  if ($("#langToggle")) $("#langToggle").textContent = label;
  if ($("#langToggleMobile")) $("#langToggleMobile").textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  burger.addEventListener("click", () => {
    const isHidden = menu.hidden;
    menu.hidden = !isHidden;
    burger.setAttribute("aria-expanded", String(isHidden));
  });

  $$(".mobileLink").forEach((link) => {
    link.addEventListener("click", () => {
      menu.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:samir.emad.wahba@gmail.com?subject=${subject}&body=${body}`;
  });
}

function init() {
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);