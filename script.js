const translations = {
  zh: {
    brand: "林予澄",
    navAbout: "關於",
    navWorks: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "創意工程師 / 數位策展人 / 咖啡成癮者",
    heroTitle: "林予澄",
    heroSubtitle: "把複雜資料變成安靜、漂亮、會說話的互動體驗。",
    heroCta: "開始合作",
    heroSecond: "看看亮點",
    available: "可接案中",
    aboutEyebrow: "關於我",
    aboutTitle: "一個把工程、敘事與美感混在一起的人。",
    bioTitle: "背景",
    bioText: "林予澄是台北出身的虛擬互動設計師，擅長把抽象商業目標拆成清楚的介面、動畫與資料故事。平常研究生成式 AI、聲音視覺化與城市散步路線。",
    interestTitle: "興趣",
    interestText: "底片攝影、合成器、手沖咖啡、深夜重構 CSS、收集世界各地的地鐵票卡。",
    mottoTitle: "一句話",
    mottoText: "「科技不只要快，也要讓人願意靠近。」",
    statsEyebrow: "資料快照",
    statsTitle: "用數字看見節奏。",
    statOne: "完成原型",
    statTwo: "跨域工作坊",
    statThree: "設計獎入圍",
    statFour: "城市駐村計畫",
    worksEyebrow: "事蹟",
    worksTitle: "近期虛構亮點。",
    workOneTitle: "Nebula Desk 發表",
    workOneText: "設計一套把會議紀錄轉為視覺任務星圖的 AI 工作台，首月吸引 12,000 名創作者試用。",
    workTwoTitle: "城市聲景資料展",
    workTwoText: "以 48 小時的台北街區聲音資料生成沉浸式網頁展覽，獲選 Future Interface Showcase。",
    workThreeTitle: "Open Studio Mentor",
    workThreeText: "帶領 80 位學生完成從研究、原型到公開展示的完整互動作品流程。",
    showcaseEyebrow: "精選專案",
    showcaseTitle: "Aurora Atlas",
    showcaseText: "一個把旅行照片、天氣、音樂與心情同步成互動地圖的私人工具。使用者拖動時間軸時，整座城市會像記憶一樣重新亮起。",
    contactEyebrow: "聯絡我",
    contactTitle: "有想法，就讓它開始發光。",
    contactText: "歡迎聊網站、互動裝置、資料視覺化、品牌原型，或只是交換一份好喝咖啡清單。",
    footer: "© 2026 林予澄。虛構人物，真實靈感。"
  },
  en: {
    brand: "Alex Lin",
    navAbout: "About",
    navWorks: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Creative Engineer / Digital Curator / Coffee Devotee",
    heroTitle: "Alex Lin",
    heroSubtitle: "Turning complex data into calm, beautiful, expressive interactive experiences.",
    heroCta: "Start a Project",
    heroSecond: "View Highlights",
    available: "Available",
    aboutEyebrow: "About",
    aboutTitle: "A person mixing engineering, storytelling, and visual taste.",
    bioTitle: "Background",
    bioText: "Alex Lin is a fictional interaction designer from Taipei who transforms abstract business goals into clear interfaces, motion systems, and data stories. Off-screen, Alex studies generative AI, sound visualization, and urban walking routes.",
    interestTitle: "Interests",
    interestText: "Film photography, synthesizers, pour-over coffee, late-night CSS refactors, and collecting metro tickets from every city.",
    mottoTitle: "Mantra",
    mottoText: "\"Technology should be fast, but it should also feel approachable.\"",
    statsEyebrow: "Snapshot",
    statsTitle: "A rhythm told through numbers.",
    statOne: "Prototypes built",
    statTwo: "Cross-field workshops",
    statThree: "Design award shortlists",
    statFour: "Urban residencies",
    worksEyebrow: "Milestones",
    worksTitle: "Recent fictional highlights.",
    workOneTitle: "Nebula Desk Launch",
    workOneText: "Designed an AI workspace that turns meeting notes into visual mission maps, attracting 12,000 creators in its first month.",
    workTwoTitle: "Urban Soundscape Exhibit",
    workTwoText: "Generated an immersive web exhibition from 48 hours of Taipei street audio and was selected for Future Interface Showcase.",
    workThreeTitle: "Open Studio Mentor",
    workThreeText: "Guided 80 students through research, prototyping, and public presentation for complete interactive works.",
    showcaseEyebrow: "Featured Project",
    showcaseTitle: "Aurora Atlas",
    showcaseText: "A private tool that syncs travel photos, weather, music, and mood into an interactive map. As users drag the timeline, the city lights back up like a memory.",
    contactEyebrow: "Contact",
    contactTitle: "If an idea is waiting, let it glow.",
    contactText: "Open to websites, installations, data visualization, brand prototypes, or a good coffee list exchange.",
    footer: "© 2026 Alex Lin. Fictional person, genuine inspiration."
  }
};

const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const glow = document.querySelector(".cursor-glow");
let currentLang = localStorage.getItem("card-lang") || "zh";

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key] || node.textContent;
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("card-lang", lang);

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.72 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.008, ease: "power2.out" });
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("card-theme", theme);
}

setLanguage(currentLang);
setTheme(localStorage.getItem("card-theme") || "dark");

langToggle.addEventListener("click", () => {
  setLanguage(currentLang === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

window.addEventListener("pointermove", (event) => {
  if (!glow) return;
  glow.animate(
    { left: `${event.clientX}px`, top: `${event.clientY}px` },
    { duration: 600, fill: "forwards", easing: "ease-out" }
  );
});

function animateCounters() {
  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target);
    const state = { value: 0 };

    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 82%",
        once: true
      },
      onUpdate: () => {
        counter.textContent = Math.round(state.value);
      }
    });
  });
}

function startGsap() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.style.opacity = 1;
    });
    return;
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  gsap.set(".reveal", { y: 42, opacity: 0, filter: "blur(14px)" });
  gsap.to(".hero .reveal", {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    duration: 1.15,
    stagger: 0.12,
    ease: "power4.out"
  });

  gsap.utils.toArray(".section-panel .reveal").forEach((item) => {
    if (item.closest(".hero")) return;
    gsap.to(item, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.to(".portrait", {
    y: -18,
    rotate: 1.8,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".mini-map span", {
    scale: 1.7,
    opacity: 0.35,
    duration: 1,
    repeat: -1,
    yoyo: true,
    stagger: 0.18,
    ease: "sine.inOut"
  });

  gsap.to(".marquee-track", {
    xPercent: -8,
    scrollTrigger: {
      trigger: ".marquee",
      scrub: 1
    }
  });

  animateCounters();
}

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0)";
  });
});

window.addEventListener("load", startGsap);
