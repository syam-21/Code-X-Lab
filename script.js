/* ============================================================
   Code-X Lab — script.js
   Theme Toggle | Language Toggle | Animations | Interactions
   ============================================================ */

/* ─────────────────────────────────────────────────────────
   1. TRANSLATION DATA
   All website text in English and Bangla
───────────────────────────────────────────────────────── */
const translations = {
  en: {
    // Navbar
    nav_home:      "Home",
    nav_services:  "Services",
    nav_portfolio: "Portfolio",
    nav_contact:   "Contact",
    nav_facebook:  "💬 Facebook",

    // Hero
    hero_badge:    "🚀 Student-Friendly • Professional • Reliable",
    hero_title_1:  "Professional",
    hero_title_2:  "Coding & Project",
    hero_title_3:  "Support",
    hero_desc:     "We help students and professionals complete coding projects, academic assignments, and custom web solutions — fast, clean, and affordable.",
    hero_cta:      "💬 Message on Facebook",
    hero_explore:  "Explore Services ↓",
    trust_1:       "10+ Projects Done",
    trust_2:       "Fast Delivery",
    trust_3:       "Satisfaction Guaranteed",

    // About
    about_badge:   "About Us",
    about_title:   "Turning Your Ideas Into Real, Working Projects",
    about_p1:      "Code-X Lab is a student-focused project support platform built to help learners, beginners, and busy students turn their ideas into fully functional projects.",
    about_p2:      "We understand that not every student starts with confidence. Many struggle at the beginning stage—some don't know how to start, some understand the concept but can't implement it, and others simply get stuck in the middle of their work due to lack of guidance, time pressure, or technical difficulty.",
    about_p3:      "That's where we come in.",
    about_p4:      "You share your idea, requirement, or problem with us, and our experienced team carefully analyzes it and turns it into a structured, working solution. We don't just complete tasks—we help you understand better approaches, improve your concept, and deliver results that are clean, practical, and presentation-ready.",
    about_p5:      "Whether it's a lab assignment, final project, web development task, or programming problem—we focus on providing a reliable and trusted solution that meets academic expectations.",
    about_p6:      "Our approach is simple: We listen → We understand → We build → We deliver.",
    about_p7:      "We also aim to support your learning journey by giving you better ideas, clearer direction, and the confidence to present your work effectively.",
    about_p8:      "At Code-X Lab, your ideas don't stay incomplete—they become real.",
    stat_projects:    "Projects Completed",
    stat_satisfaction: "Client Satisfaction",
    stat_support:     "Support Available",
    fc_students:      "Student Friendly",
    fc_students_desc: "Affordable pricing built for students on a budget.",
    fc_clean:         "Clean Code",
    fc_clean_desc:    "Well-structured, readable, and documented code.",
    fc_fast:          "Fast Delivery",
    fc_fast_desc:     "Deadlines are sacred. We always deliver on time.",

    // Services
    services_badge:    "What We Offer",
    services_title:    "Our Services",
    services_subtitle: "From simple assignments to full web applications — we handle it all.",
    svc1_title: "Programming Help",
    svc1_desc:  "We solve issues in C, C++, Java, Python, OS Bash, DSA, and Compiler Design — explained and ready to submit.",
    svc2_title: "Academic Projects",
    svc2_desc:  "CSE assignments, university projects, lab reports — delivered clean, on time, and ready to submit.",
    svc3_title: "Web Development",
    svc3_desc:  "Custom websites and web apps using modern technologies — responsive, fast, and professional.",
    svc4_title: "Portfolio Website",
    svc4_desc:  "Showcase your skills with a stunning personal portfolio that leaves a lasting impression on employers.",
    svc5_title: "Database Design",
    svc5_desc:  "ER diagrams, SQL queries, normalization, and full database schema design for your applications.",
    svc6_title: "Algorithm & DSA",
    svc6_desc:  "Data structures, sorting algorithms, graph problems, and competitive programming explained and solved.",

    // How it works
    how_badge:    "Simple Process",
    how_title:    "How It Works",
    how_subtitle: "Getting your project done is as easy as 1-2-3.",
    step1_title:  "Contact via Facebook",
    step1_desc:   "Send us a message on Facebook describing your project, deadline, and requirements.",
    step2_title:  "Discuss Your Project",
    step2_desc:   "We'll discuss the scope, budget, and timeline. No hidden fees, full transparency.",
    step3_title:  "Get Your Work Done",
    step3_desc:   "Receive clean, well-documented work on time — ready to submit or deploy.",

    // Portfolio
    portfolio_badge:    "Our Work",
    portfolio_title:    "Completed Projects",
    portfolio_subtitle: "A selection of real projects we've built for our clients.",
    status_completed:   "Completed",
    p1_title: "E-Commerce Website",
    p1_desc:  "A fully responsive online shop with product listings, cart, and checkout UI.",
    p2_title: "Student Result System",
    p2_desc:  "PHP & MySQL-based academic result management system for a university department.",
    p3_title: "Python Chatbot",
    p3_desc:  "Rule-based NLP chatbot for a university AI lab assignment with custom training data.",
    p4_title: "Personal Portfolio",
    p4_desc:  "Sleek, animated portfolio site for a CSE graduate with dark mode and smooth scroll.",
    p5_title: "Login & Auth System",
    p5_desc:  "Secure JWT-based authentication API with role-based access control for a web app.",
    p6_title: "Library Management System",
    p6_desc:  "Desktop app built with Java Swing and MySQL for managing books, members, and loans.",
    portfolio_full_btn: "View Ownership Portfolio Website →",

    // Payment
    payment_badge:      "Easy Payment",
    payment_title:      "Payment Methods",
    payment_subtitle:   "Pay conveniently using mobile banking. We'll confirm before you send.",
    payment_personal:   "Personal",
    payment_send_money: "Send Money",
    payment_disclaimer: "⚠️ Always confirm with us on Facebook before sending any payment.",

    // Contact
    contact_badge:         "Get In Touch",
    contact_title:         "Ready to Start?",
    contact_subtitle:      "Choose your preferred way to reach us. We respond fast!",
    contact_fb_msg:        "Message on Facebook",
    contact_fb_msg_desc:   "Send a direct message. Fastest response guaranteed.",
    contact_start:         "Start Chat →",
    contact_whatsapp:      "WhatsApp",
    contact_whatsapp_desc: "Chat with us directly on WhatsApp anytime.",
    contact_open:          "Open WhatsApp →",
    contact_fb_page:       "Facebook Page",
    contact_fb_page_desc:  "Follow our page for updates, tips, and project showcases.",
    contact_visit:         "Visit Page →",
    contact_linkedin:      "LinkedIn",
    contact_linkedin_desc: "Connect professionally and explore our work history.",
    contact_connect:       "Connect →",
    contact_github:        "GitHub",
    contact_github_desc:   "Explore our source code and open-source contributions.",
    contact_visit_gh:      "Visit GitHub →",

    // Footer
    footer_tagline:  "Turning ideas into code, one project at a time.",
    footer_quick:    "Quick Links",
    footer_services: "Services",
    footer_cta_title: "Ready to work together?",
    footer_cta_desc:  "Message us now and get started today.",
    footer_copy:     "© 2026 Code-X Lab. All rights reserved.",
    footer_made:     "Made with ❤️ for students & developers",
  },

  bn: {
    // Navbar
    nav_home:      "হোম",
    nav_services:  "সেবাসমূহ",
    nav_portfolio: "পোর্টফোলিও",
    nav_contact:   "যোগাযোগ",
    nav_facebook:  "💬 ফেসবুক",

    // Hero
    hero_badge:    "🚀 শিক্ষার্থী-বান্ধব • পেশাদার • বিশ্বস্ত",
    hero_title_1:  "পেশাদার",
    hero_title_2:  "কোডিং ও প্রজেক্ট",
    hero_title_3:  "সহায়তা",
    hero_desc:     "আমরা শিক্ষার্থী ও পেশাদারদের কোডিং প্রজেক্ট, একাডেমিক অ্যাসাইনমেন্ট এবং কাস্টম ওয়েব সমাধান দ্রুত, পরিষ্কার এবং সাশ্রয়ী মূল্যে সম্পন্ন করতে সাহায্য করি।",
    hero_cta:      "💬 ফেসবুকে মেসেজ করুন",
    hero_explore:  "সেবা দেখুন ↓",
    trust_1:       "১০+ প্রজেক্ট সম্পন্ন",
    trust_2:       "দ্রুত ডেলিভারি",
    trust_3:       "সন্তুষ্টি নিশ্চিত",

    // About
    about_badge:   "আমাদের সম্পর্কে",
    about_title:   "আপনার ধারণাকে বাস্তব ও কার্যকর প্রজেক্টে রূপান্তর করা",
    about_p1:      "Code-X Lab হল একটি শিক্ষার্থী-কেন্দ্রিক প্রজেক্ট সাপোর্ট প্ল্যাটফর্ম, যা শিক্ষার্থী, শিক্ষানবিস এবং ব্যস্ত শিক্ষার্থীদের তাদের ধারণাকে সম্পূর্ণ কার্যকর প্রজেক্টে রূপান্তর করতে সাহায্য করার জন্য তৈরি করা হয়েছে।",
    about_p2:      "আমরা বুঝি যে প্রতিটি শিক্ষার্থী আত্মবিশ্বাসের সাথে শুরু করে না। অনেকেই শুরুর পর্যায়ে লড়াই করেন—কেউ জানেন না কীভাবে শুরু করবেন, কেউ কনসেপ্ট বুঝলেও তা বাস্তবায়ন করতে পারেন না, আবার কেউ নির্দেশনার অভাব, সময়ের চাপ বা প্রযুক্তিগত সমস্যার কারণে কাজের মাঝপথে আটকে যান।",
    about_p3:      "সেখানেই আমরা আপনাকে সাহায্য করি।",
    about_p4:      "আপনি আমাদের সাথে আপনার ধারণা, প্রয়োজনীয়তা বা সমস্যা শেয়ার করেন এবং আমাদের অভিজ্ঞ টিম তা সাবধানে বিশ্লেষণ করে একটি সুসংগঠিত, কার্যকর সমাধানে রূপান্তর করে। আমরা শুধু কাজ সম্পন্ন করি না—আমরা আপনাকে আরও ভালো পদ্ধতি বুঝতে, আপনার কনসেপ্ট উন্নত করতে এবং পরিষ্কার, বাস্তবসম্মত এবং উপস্থাপনার জন্য প্রস্তুত ফলাফল সরবরাহ করতে সাহায্য করি।",
    about_p5:      "এটি ল্যাব অ্যাসাইনমেন্ট, ফাইনাল প্রজেক্ট, ওয়েব ডেভেলপমেন্ট টাস্ক বা প্রোগ্রামিং সমস্যা যাই হোক না কেন—আমরা একাডেমিক প্রত্যাশা পূরণ করে এমন একটি নির্ভরযোগ্য এবং বিশ্বস্ত সমাধান প্রদানের দিকে মনোনিবেশ করি।",
    about_p6:      "আমাদের পদ্ধতি সহজ: আমরা শুনি → আমরা বুঝি → আমরা তৈরি করি → আমরা সরবরাহ করি।",
    about_p7:      "আমরা আপনার শেখার যাত্রায় আপনাকে আরও ভালো ধারণা, স্পষ্ট দিকনির্দেশনা এবং আপনার কাজ কার্যকরভাবে উপস্থাপন করার আত্মবিশ্বাস দিয়ে সহায়তা করার লক্ষ্য রাখি।",
    about_p8:      "Code-X Lab-এ আপনার ধারণাগুলো অসম্পূর্ণ থাকে না—সেগুলো বাস্তবে রূপ নেয়।",
    stat_projects:    "প্রজেক্ট সম্পন্ন",
    stat_satisfaction: "ক্লায়েন্ট সন্তুষ্টি",
    stat_support:     "সাপোর্ট উপলব্ধ",
    fc_students:      "শিক্ষার্থী-বান্ধব",
    fc_students_desc: "শিক্ষার্থীদের বাজেটে সাশ্রয়ী মূল্য নির্ধারিত।",
    fc_clean:         "পরিষ্কার কোড",
    fc_clean_desc:    "সুসংগঠিত, পাঠযোগ্য এবং ডকুমেন্টেড কোড।",
    fc_fast:          "দ্রুত ডেলিভারি",
    fc_fast_desc:     "ডেডলাইন পবিত্র। আমরা সবসময় সময়মতো ডেলিভারি দিই।",

    // Services
    services_badge:    "আমরা কী দিই",
    services_title:    "আমাদের সেবা",
    services_subtitle: "সহজ অ্যাসাইনমেন্ট থেকে পূর্ণ ওয়েব অ্যাপ — সব কিছুই আমরা করি।",
    svc1_title: "প্রোগ্রামিং সহায়তা",
    svc1_desc:  "C, C++, Java, Python, OS Bash, DSA এবং Compiler Design-এর সব জটিল সমস্যার সহজ সমাধান।",
    svc2_title: "একাডেমিক প্রজেক্ট",
    svc2_desc:  "CSE অ্যাসাইনমেন্ট, ইউনিভার্সিটি প্রজেক্ট, ল্যাব রিপোর্ট — পরিষ্কার ও সময়মতো।",
    svc3_title: "ওয়েব ডেভেলপমেন্ট",
    svc3_desc:  "আধুনিক প্রযুক্তি ব্যবহার করে কাস্টম ওয়েবসাইট ও ওয়েব অ্যাপ তৈরি।",
    svc4_title: "পোর্টফোলিও ওয়েবসাইট",
    svc4_desc:  "আপনার দক্ষতা প্রদর্শনের জন্য চমৎকার পোর্টফোলিও সাইট তৈরি করি।",
    svc5_title: "ডেটাবেস ডিজাইন",
    svc5_desc:  "ER ডায়াগ্রাম, SQL কোয়েরি, নরমালাইজেশন এবং সম্পূর্ণ ডেটাবেস স্কিমা।",
    svc6_title: "অ্যালগরিদম ও DSA",
    svc6_desc:  "ডেটা স্ট্রাকচার, সর্টিং অ্যালগরিদম, গ্রাফ সমস্যা বিস্তারিত ব্যাখ্যাসহ সমাধান।",

    // How it works
    how_badge:    "সহজ প্রক্রিয়া",
    how_title:    "কীভাবে কাজ করে",
    how_subtitle: "আপনার প্রজেক্ট সম্পন্ন করা মাত্র ৩ ধাপে।",
    step1_title:  "ফেসবুকে যোগাযোগ করুন",
    step1_desc:   "ফেসবুকে মেসেজ করে আপনার প্রজেক্ট, ডেডলাইন ও প্রয়োজনীয়তা জানান।",
    step2_title:  "প্রজেক্ট নিয়ে আলোচনা করুন",
    step2_desc:   "আমরা স্কোপ, বাজেট ও সময়সীমা নিয়ে আলোচনা করব। কোনো লুকানো ফি নেই।",
    step3_title:  "কাজ গ্রহণ করুন",
    step3_desc:   "পরিষ্কার, সুডকুমেন্টেড কাজ নির্দিষ্ট সময়ে পান — সাবমিট বা ডেপ্লয়ের জন্য প্রস্তুত।",

    // Portfolio
    portfolio_badge:    "আমাদের কাজ",
    portfolio_title:    "সম্পন্ন প্রজেক্টসমূহ",
    portfolio_subtitle: "আমাদের ক্লায়েন্টদের জন্য তৈরি কিছু বাস্তব প্রজেক্ট।",
    status_completed:   "সম্পন্ন",
    p1_title: "ই-কমার্স ওয়েবসাইট",
    p1_desc:  "পণ্য তালিকা, কার্ট ও চেকআউট সহ সম্পূর্ণ রেসপন্সিভ অনলাইন শপ।",
    p2_title: "শিক্ষার্থী রেজাল্ট সিস্টেম",
    p2_desc:  "বিশ্ববিদ্যালয় বিভাগের জন্য PHP ও MySQL ভিত্তিক একাডেমিক ফলাফল ব্যবস্থাপনা সিস্টেম।",
    p3_title: "Python চ্যাটবট",
    p3_desc:  "কাস্টম ট্রেনিং ডেটা সহ বিশ্ববিদ্যালয়ের AI ল্যাব অ্যাসাইনমেন্টের জন্য NLP চ্যাটবট।",
    p4_title: "ব্যক্তিগত পোর্টফোলিও",
    p4_desc:  "CSE গ্র্যাজুয়েটের জন্য ডার্ক মোড ও স্মুথ স্ক্রল সহ অ্যানিমেটেড পোর্টফোলিও সাইট।",
    p5_title: "লগইন ও অথ সিস্টেম",
    p5_desc:  "ওয়েব অ্যাপের জন্য রোল-ভিত্তিক অ্যাক্সেস কন্ট্রোলসহ JWT-ভিত্তিক নিরাপদ API।",
    p6_title: "লাইব্রেরি ম্যানেজমেন্ট সিস্টেম",
    p6_desc:  "বই, সদস্য ও লোন পরিচালনার জন্য Java Swing ও MySQL দিয়ে তৈরি ডেস্কটপ অ্যাপ।",

    // Payment
    payment_badge:      "সহজ পেমেন্ট",
    payment_title:      "পেমেন্ট পদ্ধতি",
    payment_subtitle:   "মোবাইল ব্যাংকিং ব্যবহার করে সুবিধামতো পেমেন্ট করুন। পাঠানোর আগে আমরা নিশ্চিত করব।",
    payment_personal:   "ব্যক্তিগত",
    payment_send_money: "সেন্ড মানি",
    payment_disclaimer: "⚠️ কোনো পেমেন্ট পাঠানোর আগে ফেসবুকে আমাদের সাথে নিশ্চিত করুন।",

    // Contact
    contact_badge:         "যোগাযোগ করুন",
    contact_title:         "শুরু করতে প্রস্তুত?",
    contact_subtitle:      "আপনার পছন্দের মাধ্যমে আমাদের সাথে যোগাযোগ করুন। আমরা দ্রুত সাড়া দিই!",
    contact_fb_msg:        "ফেসবুকে মেসেজ করুন",
    contact_fb_msg_desc:   "সরাসরি মেসেজ পাঠান। সবচেয়ে দ্রুত সাড়া পাওয়া যায়।",
    contact_start:         "চ্যাট শুরু করুন →",
    contact_whatsapp:      "হোয়াটসঅ্যাপ",
    contact_whatsapp_desc: "যেকোনো সময় সরাসরি হোয়াটসঅ্যাপে চ্যাট করুন।",
    contact_open:          "হোয়াটসঅ্যাপ খুলুন →",
    contact_fb_page:       "ফেসবুক পেজ",
    contact_fb_page_desc:  "আপডেট, টিপস এবং প্রজেক্ট শোকেসের জন্য আমাদের পেজ ফলো করুন।",
    contact_visit:         "পেজ ভিজিট করুন →",
    contact_linkedin:      "লিংকডইন",
    contact_linkedin_desc: "পেশাদারভাবে সংযুক্ত হন এবং আমাদের কাজের ইতিহাস দেখুন।",
    contact_connect:       "সংযুক্ত হন →",
    contact_github:        "গিটহাব",
    contact_github_desc:   "আমাদের সোর্স কোড এবং ওপেন সোর্স কন্ট্রিবিউশন দেখুন।",
    contact_visit_gh:      "গিটহাব ভিজিট করুন →",

    // Footer
    footer_tagline:   "একটি একটি প্রজেক্ট হয়ে ধারণাকে কোডে রূপ দিচ্ছি।",
    footer_quick:     "দ্রুত লিংক",
    footer_services:  "সেবাসমূহ",
    footer_cta_title: "একসাথে কাজ করতে প্রস্তুত?",
    footer_cta_desc:  "এখনই মেসেজ করুন এবং শুরু করুন।",
    footer_copy:      "© ২০২৬ Code-X Lab. সর্বস্বত্ব সংরক্ষিত।",
    footer_made:      "শিক্ষার্থী ও ডেভেলপারদের জন্য ❤️ দিয়ে তৈরি",
  }
};

/* ─────────────────────────────────────────────────────────
   2. THEME TOGGLE
   Reads from / writes to localStorage
───────────────────────────────────────────────────────── */
const themeToggleBtn = document.getElementById('themeToggle');
const htmlEl = document.documentElement;

// Apply saved theme or system preference
function initTheme() {
  const saved = localStorage.getItem('cxl_theme');
  if (saved) {
    htmlEl.setAttribute('data-theme', saved);
  } else {
    // Detect system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    htmlEl.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }
}

function toggleTheme() {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('cxl_theme', next);
}

themeToggleBtn.addEventListener('click', toggleTheme);
initTheme();

/* ─────────────────────────────────────────────────────────
   3. LANGUAGE TOGGLE
   Reads from / writes to localStorage
───────────────────────────────────────────────────────── */
const langToggleBtn = document.getElementById('langToggle');
const langLabelEl   = document.getElementById('langLabel');
let currentLang = localStorage.getItem('cxl_lang') || 'en';

// Apply translations to all [data-key] elements
function applyTranslation(lang) {
  const t = translations[lang];
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });
  // Update label
  langLabelEl.textContent = lang === 'en' ? 'EN' : 'BN';
  // Update html lang attribute
  htmlEl.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'bn' : 'en';
  localStorage.setItem('cxl_lang', currentLang);
  applyTranslation(currentLang);
}

langToggleBtn.addEventListener('click', toggleLanguage);
// Apply on load
applyTranslation(currentLang);

/* ─────────────────────────────────────────────────────────
   4. NAVBAR SCROLL EFFECT
───────────────────────────────────────────────────────── */
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavbarScroll, { passive: true });

/* ─────────────────────────────────────────────────────────
   5. ACTIVE NAV LINK (Scroll Spy)
───────────────────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });

/* ─────────────────────────────────────────────────────────
   6. MOBILE HAMBURGER MENU
───────────────────────────────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');

hamburgerBtn.addEventListener('click', () => {
  hamburgerBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close menu on link click
mobileMenu.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburgerBtn.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ─────────────────────────────────────────────────────────
   7. SCROLL-TRIGGERED FADE-IN
   Uses IntersectionObserver for performance
───────────────────────────────────────────────────────── */
const fadeEls = document.querySelectorAll('.fade-in, .fade-in-right');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children within grids
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

// Add staggered delays to grid children
function addStaggerDelays(gridSelector, itemSelector, baseDelay = 80) {
  document.querySelectorAll(gridSelector).forEach(grid => {
    grid.querySelectorAll(itemSelector).forEach((item, i) => {
      item.dataset.delay = i * baseDelay;
    });
  });
}

addStaggerDelays('.services-grid',  '.service-card',   100);
addStaggerDelays('.portfolio-grid', '.portfolio-card', 100);
addStaggerDelays('.steps-grid',     '.step-card',       120);
addStaggerDelays('.contact-grid',   '.contact-card',    100);
addStaggerDelays('.about-visual',   '.floating-card',   120);

fadeEls.forEach(el => fadeObserver.observe(el));

/* ─────────────────────────────────────────────────────────
   8. 3D TILT EFFECT (Enhanced with Parallax Depth)
───────────────────────────────────────────────────────── */
const tiltCards = document.querySelectorAll('.tilt-card, .code-window, .service-card');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    
    // Tilt the card itself
    const tiltX  = ((y - cy) / cy) * -10; 
    const tiltY  = ((x - cx) / cx) *  10;
    card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;

    // Parallax internal elements if they exist
    const parallaxItems = card.querySelectorAll('.service-icon, .fc-icon, .pt-emoji');
    parallaxItems.forEach(item => {
      const px = ((x - cx) / cx) * 15; // Move up to 15px
      const py = ((y - cy) / cy) * 15;
      item.style.transform = `translateZ(40px) translateX(${px}px) translateY(${py}px)`;
    });
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    const parallaxItems = card.querySelectorAll('.service-icon, .fc-icon, .pt-emoji');
    parallaxItems.forEach(item => {
      item.style.transform = '';
    });
  });
});

/* ─────────────────────────────────────────────────────────
   13. TERMINAL TYPING EFFECT
───────────────────────────────────────────────────────── */
function typeText(element, text, speed = 100) {
  element.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
    }
  }, speed);
}

// Target the gradient text in hero
const heroGradientText = document.querySelector('.hero-title .gradient-text');
if (heroGradientText) {
  const originalText = heroGradientText.textContent;
  typeText(heroGradientText, originalText, 120);
}

// Add terminal cursor to the hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const blinker = document.createElement('span');
  blinker.className = 'terminal-cursor';
  blinker.textContent = '_';
  heroTitle.appendChild(blinker);
}

// CSS for blinker (will add to style.css later or here)
const style = document.createElement('style');
style.textContent = `
  .terminal-cursor {
    display: inline-block;
    width: 10px;
    animation: blink 1s step-end infinite;
    color: var(--accent);
    margin-left: 4px;
  }
  @keyframes blink {
    from, to { opacity: 1; }
    50% { opacity: 0; }
  }
`;
document.head.appendChild(style);

/* ─────────────────────────────────────────────────────────
   9. BACK TO TOP BUTTON
───────────────────────────────────────────────────────── */
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}, { passive: true });

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─────────────────────────────────────────────────────────
   10. SMOOTH SCROLL for anchor links
───────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─────────────────────────────────────────────────────────
   11. ANIMATED COUNTER (Stats in About section)
───────────────────────────────────────────────────────── */
function animateCounter(el, target, duration = 1500) {
  const isPercent = el.textContent.includes('%');
  const isH       = el.textContent.includes('h');
  const isPlus    = el.textContent.includes('+');
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    // Ease out
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = value + (isPercent ? '%' : isH ? 'h' : isPlus ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent;
      const num = parseInt(text.replace(/[^0-9]/g, ''));
      if (!isNaN(num)) animateCounter(el, num);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

/* ─────────────────────────────────────────────────────────
   12. INIT
───────────────────────────────────────────────────────── */
// Trigger checks on load
handleNavbarScroll();
updateActiveLink();

// Hero content visible immediately
document.querySelectorAll('.hero .fade-in, .hero .fade-in-right').forEach(el => {
  setTimeout(() => el.classList.add('visible'), 100);
});

console.log('%c⟨/⟩ Code-X Lab — Ready!', 'color:#4f8ef7;font-size:16px;font-weight:bold;');
