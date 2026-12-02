// =========================================================================
// 1. SMOOTH SCROLL
// =========================================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href');
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// =========================================================================
// 2. THEME SWITCHER (LATTE LIGHT / ESPRESSO DARK)
// =========================================================================
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeUI() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (themeLabel) {
    themeLabel.textContent = isDark ? 'Latte' : 'Espresso';
  }
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#120C09' : '#FAF7F2');
  }
}

syncThemeUI();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('hazem-theme', next);
    } catch (e) {}
    syncThemeUI();
  });
}

// =========================================================================
// 3. SCROLL PROGRESS BAR, STICKY HEADER & ACTIVE SECTION SPY
// =========================================================================
const progressBar = document.getElementById('scroll-progress');
const headerWrap = document.getElementById('site-header');
const navLinks = document.querySelectorAll('[data-nav]');
const trackedSections = ['work', 'about', 'stack', 'contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);

function onScroll() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }

  if (headerWrap) {
    headerWrap.classList.toggle('scrolled', scrollTop > 24);
  }

  // Determine active section
  let currentId = '';
  const offset = scrollTop + window.innerHeight * 0.32;
  for (const sec of trackedSections) {
    if (sec.offsetTop <= offset) {
      currentId = sec.id;
    }
  }
  if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40) {
    currentId = 'contact';
  }

  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('data-nav') === currentId);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// =========================================================================
// 4. INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
// =========================================================================
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}

// =========================================================================
// 5. MAGNETIC SPOTLIGHT EFFECT (PROJECT & BENTO CARDS)
// =========================================================================
document.querySelectorAll('.spotlight-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--y', `${e.clientY - rect.top}px`);
  });
});

// =========================================================================
// 6. INTERACTIVE JAVA IDE (MULTI-TAB + LINE NUMBERS + LIVE RUN CONSOLE)
// =========================================================================
const ideFiles = {
  java: [
    { text: '@SpringBootApplication\n', cls: 'cl' },
    { text: 'public class ', cls: 'kw' },
    { text: 'Hazem ', cls: 'cl' },
    { text: 'implements ', cls: 'kw' },
    { text: 'BackendEngineer', cls: 'in' },
    { text: ' {\n    ', cls: '' },
    { text: 'private final ', cls: 'kw' },
    { text: 'String ', cls: 'cl' },
    { text: 'focus ', cls: 'vr' },
    { text: '= ', cls: '' },
    { text: '"Spring Boot & Microservices"', cls: 'st' },
    { text: ';\n\n    ', cls: '' },
    { text: 'public ', cls: 'kw' },
    { text: 'SystemHealth ', cls: 'cl' },
    { text: 'buildSystems', cls: 'fn' },
    { text: '() {\n        ', cls: '' },
    { text: 'return ', cls: 'kw' },
    { text: 'SystemHealth', cls: 'cl' },
    { text: '.', cls: '' },
    { text: 'builder', cls: 'fn' },
    { text: '()\n            .', cls: '' },
    { text: 'architecture', cls: 'fn' },
    { text: '(', cls: '' },
    { text: '"Clean & Event-Driven"', cls: 'st' },
    { text: ')\n            .', cls: '' },
    { text: 'security', cls: 'fn' },
    { text: '(', cls: '' },
    { text: '"Keycloak · OAuth2 · JWT"', cls: 'st' },
    { text: ')\n            .', cls: '' },
    { text: 'status', cls: 'fn' },
    { text: '(', cls: '' },
    { text: '"READY_FOR_SCALE"', cls: 'st' },
    { text: ')\n            .', cls: '' },
    { text: 'build', cls: 'fn' },
    { text: '();\n    }\n}', cls: '' }
  ],
  yaml: [
    { text: '# Production Backend Profile\n', cls: 'cm' },
    { text: 'engineer', cls: 'kw' },
    { text: ':\n  ', cls: '' },
    { text: 'name', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Hazem Saed"', cls: 'st' },
    { text: '\n  ', cls: '' },
    { text: 'location', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Cairo, Egypt"', cls: 'st' },
    { text: '\n  ', cls: '' },
    { text: 'runtime', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Java 21 LTS / Spring Boot 3"', cls: 'st' },
    { text: '\n\n', cls: '' },
    { text: 'infrastructure', cls: 'kw' },
    { text: ':\n  ', cls: '' },
    { text: 'broker', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Apache Kafka (Outbox Pattern)"', cls: 'st' },
    { text: '\n  ', cls: '' },
    { text: 'cache', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Redis Atomic Locks"', cls: 'st' },
    { text: '\n  ', cls: '' },
    { text: 'databases', cls: 'vr' },
    { text: ': [', cls: '' },
    { text: '"PostgreSQL"', cls: 'st' },
    { text: ', ', cls: '' },
    { text: '"MySQL"', cls: 'st' },
    { text: ', ', cls: '' },
    { text: '"MongoDB"', cls: 'st' },
    { text: ']\n  ', cls: '' },
    { text: 'observability', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Prometheus + Grafana + OTel"', cls: 'st' }
  ],
  json: [
    { text: '{\n  ', cls: '' },
    { text: '"developer"', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"Hazem Saed"', cls: 'st' },
    { text: ',\n  ', cls: '' },
    { text: '"degree"', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '"B.Sc. Computer Science (2026)"', cls: 'st' },
    { text: ',\n  ', cls: '' },
    { text: '"flagshipProjects"', cls: 'vr' },
    { text: ': [\n    ', cls: '' },
    { text: '"EventHub (5 Microservices)"', cls: 'st' },
    { text: ',\n    ', cls: '' },
    { text: '"EduNest (Real-Time WebSockets)"', cls: 'st' },
    { text: ',\n    ', cls: '' },
    { text: '"FitLink (OAuth2 + S3 + CI/CD)"', cls: 'st' },
    { text: ',\n    ', cls: '' },
    { text: '"Bank API (ACID Transactions)"', cls: 'st' },
    { text: '\n  ],\n  ', cls: '' },
    { text: '"openToWork"', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: 'true', cls: 'kw' },
    { text: ',\n  ', cls: '' },
    { text: '"coffeeLevel"', cls: 'vr' },
    { text: ': ', cls: '' },
    { text: '100', cls: 'num' },
    { text: '\n}', cls: '' }
  ]
};

const codeElement = document.getElementById('typewriter-code');
const gutterElement = document.getElementById('ide-gutter');
const cursorElement = document.getElementById('ide-cursor');
const ideTabs = document.querySelectorAll('.ide-tab');
const runBtn = document.getElementById('ide-run-btn');
const ideConsole = document.getElementById('ide-console');
const ideConsoleOutput = document.getElementById('ide-console-output');
const ideConsoleClose = document.getElementById('ide-console-close');

let typingTimer = null;
let hasFinishedInitialType = false;
let currentFileKey = 'java';

function renderGutter(lineCount) {
  if (!gutterElement) return;
  const count = Math.max(1, lineCount);
  let html = '';
  for (let i = 1; i <= count; i++) {
    html += `<span>${String(i).padStart(2, '0')}</span>`;
  }
  gutterElement.innerHTML = html;
}

function renderTokensInstant(fileKey) {
  if (!codeElement) return;
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
  const tokens = ideFiles[fileKey] || ideFiles.java;
  codeElement.innerHTML = '';
  let lines = 1;

  tokens.forEach(token => {
    const matches = token.text.match(/\n/g);
    if (matches) lines += matches.length;
    if (token.cls) {
      const span = document.createElement('span');
      span.className = token.cls;
      span.textContent = token.text;
      codeElement.appendChild(span);
    } else {
      codeElement.appendChild(document.createTextNode(token.text));
    }
  });

  renderGutter(lines);
  if (cursorElement) cursorElement.classList.remove('hidden');
}

function startInitialTypewriter() {
  if (!codeElement) return;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    hasFinishedInitialType = true;
    renderTokensInstant('java');
    return;
  }

  const tokens = ideFiles.java;
  codeElement.innerHTML = '';
  let tokenIndex = 0;
  let charIndex = 0;
  let currentSpan = null;
  let lineCount = 1;
  renderGutter(lineCount);

  function typeNext() {
    if (currentFileKey !== 'java') return;
    if (tokenIndex >= tokens.length) {
      hasFinishedInitialType = true;
      return;
    }

    const token = tokens[tokenIndex];
    if (charIndex === 0) {
      if (token.cls) {
        currentSpan = document.createElement('span');
        currentSpan.className = token.cls;
        codeElement.appendChild(currentSpan);
      } else {
        currentSpan = null;
      }
    }

    const char = token.text[charIndex];
    if (char === '\n') {
      lineCount++;
      renderGutter(lineCount);
    }

    if (currentSpan) {
      currentSpan.textContent += char;
    } else {
      codeElement.appendChild(document.createTextNode(char));
    }

    charIndex++;
    if (charIndex >= token.text.length) {
      charIndex = 0;
      tokenIndex++;
    }

    let delay = Math.random() * 14 + 10;
    if (char === '\n') delay += 55;
    typingTimer = setTimeout(typeNext, delay);
  }

  typingTimer = setTimeout(typeNext, 280);
}

startInitialTypewriter();

ideTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const fileKey = tab.getAttribute('data-file');
    if (!fileKey || !ideFiles[fileKey]) return;

    currentFileKey = fileKey;
    hasFinishedInitialType = true;

    ideTabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    renderTokensInstant(fileKey);
  });
});

// Interactive Run Console
let isConsoleRunning = false;
let consoleTimers = [];

function clearConsoleTimers() {
  consoleTimers.forEach(t => clearTimeout(t));
  consoleTimers = [];
}

if (runBtn && ideConsole && ideConsoleOutput) {
  runBtn.addEventListener('click', () => {
    if (isConsoleRunning) return;
    isConsoleRunning = true;
    clearConsoleTimers();

    runBtn.classList.add('running');
    const runLabel = runBtn.querySelector('span');
    if (runLabel) runLabel.textContent = 'Running...';

    ideConsole.hidden = false;
    ideConsoleOutput.innerHTML = '';

    const logLines = [
      { html: '<span class="log-accent">  .   ____          _            __ _ _</span>', delay: 40 },
      { html: '<span class="log-accent"> :: Spring Boot ::               (v3.4.0)</span>', delay: 160 },
      { html: '<span class="log-dim">INFO</span> Starting HazemBackendApplication using Java 21.0.4', delay: 320 },
      { html: '<span class="log-dim">INFO</span> Active profile: <span class="log-accent">microservices, cairo-eg</span>', delay: 500 },
      { html: '<span class="log-dim">INFO</span> Connected: PostgreSQL · Redis Atomic Locks · Kafka Outbox · Keycloak', delay: 720 },
      { html: '<span class="log-ok">✓ 200 OK</span> Started in 0.842s — Ready to engineer scalable backend systems.', delay: 980 }
    ];

    logLines.forEach((entry, idx) => {
      const timer = setTimeout(() => {
        const lineDiv = document.createElement('div');
        lineDiv.innerHTML = entry.html;
        ideConsoleOutput.appendChild(lineDiv);
        ideConsoleOutput.scrollTop = ideConsoleOutput.scrollHeight;

        if (idx === logLines.length - 1) {
          isConsoleRunning = false;
          runBtn.classList.remove('running');
          if (runLabel) runLabel.textContent = 'Run';
        }
      }, entry.delay);
      consoleTimers.push(timer);
    });
  });
}

if (ideConsoleClose && ideConsole) {
  ideConsoleClose.addEventListener('click', () => {
    clearConsoleTimers();
    isConsoleRunning = false;
    ideConsole.hidden = true;
    if (runBtn) {
      runBtn.classList.remove('running');
      const runLabel = runBtn.querySelector('span');
      if (runLabel) runLabel.textContent = 'Run';
    }
  });
}

// =========================================================================
// 7. HIDPI FIXED MICROSERVICES NODES CANVAS BACKGROUND
// =========================================================================
const canvas = document.getElementById('canvas-bg');
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;
  let rafId = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.42;
      this.vy = (Math.random() - 0.5) * 0.42;
      this.radius = Math.random() * 1.8 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }

    draw(isDark) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? 'rgba(255, 118, 66, 0.36)' : 'rgba(241, 90, 36, 0.32)';
      ctx.fill();
    }
  }

  function initParticles() {
    resizeCanvas();
    const count = width < 768 ? 22 : 38;
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    if (document.hidden) {
      rafId = null;
      return;
    }

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw(isDark);

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * (isDark ? 0.16 : 0.12);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(241, 90, 36, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(animate);
  }

  initParticles();
  animate();

  window.addEventListener('resize', () => {
    resizeCanvas();
    particles.forEach(p => {
      if (p.x > width) p.x = Math.random() * width;
      if (p.y > height) p.y = Math.random() * height;
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rafId) {
      animate();
    }
  });
}

// =========================================================================
// 8. COPY EMAIL TO CLIPBOARD WITH GLOBAL FLOATING TOAST
// =========================================================================
const copyBtn = document.getElementById('copy-email-btn');
const copyToast = document.getElementById('copy-toast');
let toastTimer = null;

function showCopyToast() {
  if (!copyToast) return;
  copyToast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    copyToast.classList.remove('show');
  }, 2600);
}

if (copyBtn) {
  copyBtn.addEventListener('click', () => {
    const email = 'hazemsaed512@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopyToast).catch(() => {
        fallbackCopy(email);
      });
    } else {
      fallbackCopy(email);
    }
  });
}

function fallbackCopy(text) {
  const temp = document.createElement('textarea');
  temp.value = text;
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand('copy');
    showCopyToast();
  } catch (e) {}
  document.body.removeChild(temp);
}
