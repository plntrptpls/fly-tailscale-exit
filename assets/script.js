/* ============================================================
   Dmitry Saparov — Coaching & Consulting
   Interactions: i18n, theme, canvas network, reveals, counters
   ============================================================ */
(function () {
  "use strict";

  /* ---------- i18n dictionary ---------- */
  const I18N = {
    en: {
      "nav.expertise": "Expertise",
      "nav.approach": "Approach",
      "nav.formats": "Formats",
      "nav.credentials": "Credentials",
      "nav.contact": "Contact",
      "nav.book": "Book a session",

      "hero.badge": "Trilingual · RU / EN / 日本語",
      "hero.title": "Strategic advisor &amp; coach for <span class='grad'>AI, digital transformation</span> &amp; operational excellence",
      "hero.subtitle": "14+ years turning complex industrial and technology programs into measurable results. 1:1 coaching and consulting for leaders, project managers and teams.",
      "hero.cta1": "Book a session",
      "hero.cta2": "Explore formats",
      "hero.chip1": "AI strategy",
      "hero.chip2": "Digital twins",
      "hero.chip3": "Lean / TPS",
      "hero.chip4": "PMO &amp; portfolio",
      "hero.role": "Currently leading enterprise AI, Digital&nbsp;Twin and Data Governance strategy in the nuclear-energy sector.",
      "hero.nda": "🔒 Clients &amp; specific projects are confidential — discussed under NDA.",

      "stats.projects": "projects delivered",
      "stats.impact": "economic impact",
      "stats.years": "years of experience",
      "stats.langs": "working languages",

      "expertise.eyebrow": "What I help with",
      "expertise.title": "Where I create leverage",
      "expertise.lead": "From boardroom strategy to shop-floor execution — the same operating principle: clarity, measurable outcomes, no fluff.",
      "exp.ai.t": "AI &amp; Data Strategy",
      "exp.ai.d": "Define where AI and data governance actually move the needle — strategy, prioritization, and a roadmap your organization can execute.",
      "exp.dt.t": "Digital Twins &amp; Transformation",
      "exp.dt.d": "Turn digital-twin and Industry-4.0 ambitions into concrete solution concepts, architectures and full-lifecycle plans.",
      "exp.lean.t": "Lean &amp; Operational Excellence",
      "exp.lean.d": "Toyota Production System done right: eliminate waste, cut lead times and defects, build a culture of continuous improvement.",
      "exp.pmo.t": "PMO &amp; Portfolio Management",
      "exp.pmo.d": "Stand up a PMO, prioritize a portfolio with scoring models, and deliver more projects without growing headcount.",
      "exp.lead.t": "Leadership &amp; Career Coaching",
      "exp.lead.d": "For managers and PMs: navigate complex organizations, lead change, grow into senior and executive roles with confidence.",
      "exp.japan.t": "Japan &amp; Cross-cultural",
      "exp.japan.d": "Two years inside the Toyota Production System in Japan and native-level fluency — bridge Japanese and Western ways of working.",

      "approach.eyebrow": "How it works",
      "approach.title": "A simple, focused engagement",
      "approach.lead": "No long onboarding decks. We get to the real problem fast and work toward outcomes you can measure.",
      "step1.t": "Intro call",
      "step1.d": "A free 30-minute call to understand your goals, context and constraints.",
      "step2.t": "Tailored plan",
      "step2.d": "A clear scope, format and target outcomes — coaching, advisory or a workshop.",
      "step3.t": "Working sessions",
      "step3.d": "Practical, confidential sessions focused on real decisions and real progress.",
      "step4.t": "Measurable results",
      "step4.d": "We track outcomes, adjust, and make the improvements stick.",

      "formats.eyebrow": "Ways to work together",
      "formats.title": "Formats",
      "fmt.coach.t": "1:1 Coaching",
      "fmt.coach.d": "Personal sessions for leaders, PMs and specialists — career growth, leadership, and navigating complex organizations.",
      "fmt.coach.l1": "Career &amp; leadership growth",
      "fmt.coach.l2": "Decision-making support",
      "fmt.coach.l3": "Flexible online schedule",
      "fmt.consult.t": "Consulting &amp; Advisory",
      "fmt.consult.d": "Hands-on help with AI &amp; digital transformation strategy, PMO setup and operational-excellence diagnostics.",
      "fmt.consult.l1": "AI &amp; data-governance strategy",
      "fmt.consult.l2": "PMO &amp; portfolio design",
      "fmt.consult.l3": "Lean / efficiency diagnostics",
      "fmt.team.t": "Team Workshops",
      "fmt.team.d": "Practical workshops for teams on Lean/TPS, project portfolio management and digital-twin roadmapping.",
      "fmt.team.l1": "Lean / TPS fundamentals",
      "fmt.team.l2": "Portfolio &amp; PMO practices",
      "fmt.team.l3": "Digital-twin roadmapping",
      "fmt.popular": "Most requested",
      "fmt.cta": "Get in touch",

      "cred.eyebrow": "Track record",
      "cred.title": "Credentials",
      "cred.lead": "Public, verifiable highlights. Specific clients and projects stay confidential and are discussed under NDA.",
      "cred.toyota.t": "Toyota Production System",
      "cred.toyota.d": "2 years on-the-job training in Japan, mentored by a senior Toyota technical director.",
      "cred.ws.t": "WorldSkills Hi-Tech 2021",
      "cred.ws.d": "National Champion in Lean Production.",
      "cred.jlpt.t": "JLPT N1",
      "cred.jlpt.d": "Highest-level Japanese-Language Proficiency certification.",
      "cred.edu.t": "Digital Production Management",
      "cred.edu.d": "Innopolis University · plus an executive management talent-pool program.",

      "contact.eyebrow": "Let's talk",
      "contact.title": "Start with a free intro call",
      "contact.lead": "Tell me a bit about your goal. I usually reply within 1–2 business days.",
      "form.name": "Name",
      "form.email": "Email",
      "form.topic": "Topic",
      "form.t1": "1:1 Coaching",
      "form.t2": "Consulting / Advisory",
      "form.t3": "Team Workshop",
      "form.t4": "Other",
      "form.msg": "Message",
      "form.send": "Send message",
      "form.note": "This opens your email app with the message pre-filled.",
      "form.ok": "Opening your email app… thank you!",

      "footer.rights": "© 2026 Dmitry Saparov. All rights reserved."
    },
    ru: {
      "nav.expertise": "Экспертиза",
      "nav.approach": "Подход",
      "nav.formats": "Форматы",
      "nav.credentials": "Достижения",
      "nav.contact": "Контакты",
      "nav.book": "Записаться",

      "hero.badge": "Три языка · RU / EN / 日本語",
      "hero.title": "Стратегический советник и коуч: <span class='grad'>ИИ, цифровая трансформация</span> и операционная эффективность",
      "hero.subtitle": "14+ лет превращаю сложные промышленные и технологические программы в измеримый результат. Индивидуальный коучинг и консалтинг для руководителей, проджект-менеджеров и команд.",
      "hero.cta1": "Записаться на сессию",
      "hero.cta2": "Смотреть форматы",
      "hero.chip1": "ИИ-стратегия",
      "hero.chip2": "Цифровые двойники",
      "hero.chip3": "Бережливое / TPS",
      "hero.chip4": "PMO и портфель",
      "hero.role": "Сейчас руковожу стратегией корпоративного ИИ, цифровых двойников и data governance в атомной отрасли.",
      "hero.nda": "🔒 Клиенты и конкретные проекты конфиденциальны — обсуждаются под NDA.",

      "stats.projects": "реализованных проектов",
      "stats.impact": "экономический эффект",
      "stats.years": "лет опыта",
      "stats.langs": "рабочих языка",

      "expertise.eyebrow": "С чем помогаю",
      "expertise.title": "Где я создаю рычаг",
      "expertise.lead": "От стратегии на уровне совета директоров до исполнения в цеху — один принцип: ясность, измеримый результат, без воды.",
      "exp.ai.t": "ИИ и стратегия данных",
      "exp.ai.d": "Определяем, где ИИ и data governance реально дают эффект — стратегия, приоритизация и дорожная карта, которую можно выполнить.",
      "exp.dt.t": "Цифровые двойники и трансформация",
      "exp.dt.d": "Превращаем амбиции в области цифровых двойников и Индустрии 4.0 в конкретные концепции решений, архитектуры и планы полного жизненного цикла.",
      "exp.lean.t": "Бережливое производство и опер. эффективность",
      "exp.lean.d": "Производственная система Toyota без искажений: убираем потери, сокращаем сроки и дефекты, выстраиваем культуру улучшений.",
      "exp.pmo.t": "PMO и управление портфелем",
      "exp.pmo.d": "Запускаем PMO, приоритизируем портфель по скоринговым моделям и делаем больше проектов без роста штата.",
      "exp.lead.t": "Лидерство и карьерный коучинг",
      "exp.lead.d": "Для руководителей и PM: ориентироваться в сложных организациях, вести изменения, уверенно расти до senior- и топ-ролей.",
      "exp.japan.t": "Япония и кросс-культурность",
      "exp.japan.d": "Два года внутри производственной системы Toyota в Японии и владение языком на уровне носителя — мост между японским и западным подходами.",

      "approach.eyebrow": "Как это устроено",
      "approach.title": "Простой и сфокусированный формат работы",
      "approach.lead": "Без долгих онбордингов. Быстро доходим до настоящей задачи и работаем на результат, который можно измерить.",
      "step1.t": "Вводный звонок",
      "step1.d": "Бесплатные 30 минут, чтобы понять ваши цели, контекст и ограничения.",
      "step2.t": "Индивидуальный план",
      "step2.d": "Чёткий объём, формат и целевые результаты — коучинг, консалтинг или воркшоп.",
      "step3.t": "Рабочие сессии",
      "step3.d": "Практичные конфиденциальные сессии о реальных решениях и реальном прогрессе.",
      "step4.t": "Измеримый результат",
      "step4.d": "Отслеживаем результаты, корректируем и закрепляем улучшения.",

      "formats.eyebrow": "Как поработать вместе",
      "formats.title": "Форматы",
      "fmt.coach.t": "Индивидуальный коучинг",
      "fmt.coach.d": "Личные сессии для руководителей, PM и специалистов — карьерный рост, лидерство и навигация в сложных организациях.",
      "fmt.coach.l1": "Карьерный и лидерский рост",
      "fmt.coach.l2": "Поддержка в принятии решений",
      "fmt.coach.l3": "Гибкое расписание онлайн",
      "fmt.consult.t": "Консалтинг и эдвайзинг",
      "fmt.consult.d": "Практическая помощь со стратегией ИИ и цифровой трансформации, запуском PMO и диагностикой опер. эффективности.",
      "fmt.consult.l1": "Стратегия ИИ и data governance",
      "fmt.consult.l2": "Дизайн PMO и портфеля",
      "fmt.consult.l3": "Диагностика Lean / эффективности",
      "fmt.team.t": "Командные воркшопы",
      "fmt.team.d": "Практические воркшопы для команд: Lean/TPS, управление портфелем проектов и дорожные карты цифровых двойников.",
      "fmt.team.l1": "Основы Lean / TPS",
      "fmt.team.l2": "Практики портфеля и PMO",
      "fmt.team.l3": "Дорожные карты цифр. двойников",
      "fmt.popular": "Чаще всего выбирают",
      "fmt.cta": "Связаться",

      "cred.eyebrow": "Послужной список",
      "cred.title": "Достижения",
      "cred.lead": "Публичные, проверяемые факты. Конкретные клиенты и проекты остаются конфиденциальными и обсуждаются под NDA.",
      "cred.toyota.t": "Производственная система Toyota",
      "cred.toyota.d": "2 года стажировки в Японии под наставничеством старшего технического директора Toyota.",
      "cred.ws.t": "WorldSkills Hi-Tech 2021",
      "cred.ws.d": "Национальный чемпион в компетенции «Бережливое производство».",
      "cred.jlpt.t": "JLPT N1",
      "cred.jlpt.d": "Высший уровень сертификата на знание японского языка.",
      "cred.edu.t": "Управление цифровым производством",
      "cred.edu.d": "Университет Иннополис · плюс программа кадрового резерва топ-менеджмента.",

      "contact.eyebrow": "Давайте поговорим",
      "contact.title": "Начнём с бесплатного вводного звонка",
      "contact.lead": "Расскажите коротко о вашей задаче. Обычно отвечаю в течение 1–2 рабочих дней.",
      "form.name": "Имя",
      "form.email": "Email",
      "form.topic": "Тема",
      "form.t1": "Индивидуальный коучинг",
      "form.t2": "Консалтинг / эдвайзинг",
      "form.t3": "Командный воркшоп",
      "form.t4": "Другое",
      "form.msg": "Сообщение",
      "form.send": "Отправить",
      "form.note": "Откроется ваш почтовый клиент с заполненным письмом.",
      "form.ok": "Открываю почтовый клиент… спасибо!",

      "footer.rights": "© 2026 Dmitry Saparov. Все права защищены."
    }
  };

  const $ = (s, ctx) => (ctx || document).querySelector(s);
  const $$ = (s, ctx) => Array.from((ctx || document).querySelectorAll(s));

  /* ---------- Language ---------- */
  function detectLang() {
    const saved = localStorage.getItem("lang");
    if (saved && I18N[saved]) return saved;
    return (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    $$(".lang__btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    localStorage.setItem("lang", lang);
  }

  $$(".lang__btn").forEach((btn) =>
    btn.addEventListener("click", () => applyLang(btn.dataset.lang))
  );

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) applyTheme(savedTheme);
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
  });

  /* ---------- Mobile nav ---------- */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- Navbar scrolled state ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- Animated counters ---------- */
  const fmt = (n) => n.toLocaleString("en-US");
  const counters = $$(".stat__num");
  const cio = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const dur = 1400;
        let start = null;
        const tick = (t) => {
          if (start === null) start = t;
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + fmt(Math.round(target * eased)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => cio.observe(el));

  /* ---------- Card spotlight ---------- */
  $$(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  /* ---------- Magnetic buttons + cursor glow (pointer devices) ---------- */
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (finePointer && !reduceMotion) {
    const glow = $(".cursor-glow");
    window.addEventListener("pointermove", (e) => {
      glow.style.opacity = "1";
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
    window.addEventListener("pointerleave", () => (glow.style.opacity = "0"));

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  /* ---------- Contact form -> mailto ---------- */
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const lang = localStorage.getItem("lang") || "en";
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const topic = $("#topic").value;
    const message = $("#message").value.trim();
    const subject = `[Coaching] ${topic} — ${name}`;
    const body =
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    window.location.href =
      `mailto:saparovds@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    let ok = form.querySelector(".form__ok");
    if (!ok) {
      ok = document.createElement("p");
      ok.className = "form__ok";
      form.appendChild(ok);
    }
    ok.textContent = (I18N[lang] || I18N.en)["form.ok"];
  });

  /* ---------- Canvas: connected-node network ---------- */
  (function network() {
    if (reduceMotion) return;
    const canvas = $("#network");
    const ctx = canvas.getContext("2d");
    let w, h, dpr, nodes, raf;
    const mouse = { x: -9999, y: -9999 };

    function readAccent() {
      const c = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      return c || "#5b8cff";
    }
    let accent = readAccent();

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35 * dpr,
        vy: (Math.random() - 0.5) * 0.35 * dpr,
      }));
    }

    function hexToRgb(hex) {
      const m = hex.replace("#", "");
      const v = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
      const n = parseInt(v, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const [r, g, b] = hexToRgb(accent);
      const linkDist = 130 * dpr;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // mouse attraction
        const dxm = mouse.x - n.x;
        const dym = mouse.y - n.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 160 * dpr) {
          n.x += dxm * 0.008;
          n.y += dym * 0.008;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6 * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},0.8)`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${r},${g},${b},${0.16 * (1 - dist / linkDist)})`;
            ctx.lineWidth = dpr;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX * dpr;
      mouse.y = e.clientY * dpr;
    });
    window.addEventListener("pointerleave", () => {
      mouse.x = mouse.y = -9999;
    });
    window.addEventListener("resize", resize);
    // refresh accent color when theme switches
    new MutationObserver(() => (accent = readAccent())).observe(
      document.documentElement,
      { attributes: true, attributeFilter: ["data-theme"] }
    );

    resize();
    cancelAnimationFrame(raf);
    draw();
  })();

  /* ---------- Init ---------- */
  applyLang(detectLang());
})();
