/* =========================================================
   Adithyakrishna S — Aurora Connect Interactive Controller
   Pure Vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initBootSequence();
  initScrollProgress();
  initMeshCanvas();
  initUniquePointer();
  initMagneticElements();
  initDockMagnification();
  initScrambleText();
  initTypedRole();
  initHeroWaveform();
  initCareerPipeline();
  initInfraSandbox();
  initSkillInspector();
  initAskShell();
  initThemeToggle();
  initSpotlightCards();
  initCardTilt();
  initButtonRipples();
  initProfileLayers();
  initRoleMatcher();
  initSkillsFilter();
  initIndoSim();
  initJourneyTabs();
  initVCardDownload();
  initCopyActions();
  initPingModal();
  initCommandPalette();
  initScrollReveal();
  initNavHighlight();
});

/* ---------------------------------------------------------
   1. Multi-Color Theme Switcher (7 Background Themes)
--------------------------------------------------------- */
const THEME_NAMES = ['aurora', 'cyber', 'volt', 'crimson', 'matrix', 'sunset', 'pearl'];

function setPortfolioTheme(theme) {
  const valid = THEME_NAMES.includes(theme) ? theme : 'aurora';
  document.documentElement.setAttribute('data-theme', valid);
  localStorage.setItem('ak-aurora-theme', valid);
  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.themePick === valid);
  });
}

function initThemeToggle() {
  const swatches = document.querySelectorAll('.swatch-btn');
  const saved = localStorage.getItem('ak-aurora-theme');
  if (saved && THEME_NAMES.includes(saved)) {
    setPortfolioTheme(saved);
  }

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pick = btn.dataset.themePick || 'aurora';
      setPortfolioTheme(pick);
      const labels = {
        aurora: 'Aurora Indigo',
        cyber: 'Cyber Cyan',
        volt: 'Volt Lime',
        crimson: 'Crimson Nebula',
        matrix: 'Emerald Matrix',
        sunset: 'Solar Sunset',
        pearl: 'Pearl Light'
      };
      showToast(`Theme: ${labels[pick] || pick}`);
    });
  });
}

/* ---------------------------------------------------------
   3. Mouse-Follow Spotlight Effect on Bento Cards
--------------------------------------------------------- */
function initSpotlightCards() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.spotlight').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

/* ---------------------------------------------------------
   4. Interactive 3-Layer Hero Profile Switcher
--------------------------------------------------------- */
function initProfileLayers() {
  const btns = document.querySelectorAll('.layer-btn');
  const display = document.getElementById('layer-display');
  if (!display) return;

  const layers = {
    devops: {
      kicker: 'Currently Training @ Zoople Technologies',
      title: 'Cloud & Delivery Foundations',
      desc: 'Hands-on cloud provisioning across <strong>AWS (EC2, IAM, S3, VPC)</strong> with foundational exposure to Azure &amp; GCP, covering IaaS, PaaS, SaaS, virtualization, and CI/CD basics.',
      chips: ['AWS EC2/IAM/S3/VPC', 'IaaS / PaaS / SaaS', 'Virtualization', 'CI/CD Basics']
    },
    linux: {
      kicker: 'System Ops & Collaborative SCM',
      title: 'Linux Administration & Git Workflows',
      desc: 'Administering <strong>Ubuntu &amp; CentOS</strong> (permissions, cron jobs, SSH, log troubleshooting, Bash scripting) alongside <strong>GitFlow</strong>, trunk-based branching, GitHub Actions, and GitLab CI.',
      chips: ['Ubuntu / CentOS', 'Bash & Cron', 'GitFlow & Trunk', 'GitHub Actions']
    },
    ece: {
      kicker: 'B.Tech ECE (CGPA 8.0) & Campus Roles',
      title: 'Engineering Rigor & Leadership',
      desc: 'Industrial training at <strong>L&amp;T Switchgear</strong>, <strong>KSEB 110 kV Substation</strong>, and <strong>Leela Electricals</strong>, plus leadership as Design Head, Vidhyuth Event Coordinator, and Class Rep.',
      chips: ['Python & MySQL', '110 kV Telemetry', 'Design Head', 'Vidhyuth Coordinator']
    }
  };

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.layer || 'devops';
      const data = layers[key];
      if (!data) return;

      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      display.innerHTML = `
        <span class="layer-kicker">${data.kicker}</span>
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <div class="chip-wrap">${data.chips.map((c) => `<span>${c}</span>`).join('')}</div>
      `;
      display.classList.remove('swap-in');
      void display.offsetWidth;
      display.classList.add('swap-in');
    });
  });
}

/* ---------------------------------------------------------
   5. Recruiter Role-Fit Matcher
--------------------------------------------------------- */
function initRoleMatcher() {
  const btns = document.querySelectorAll('.match-btn');
  const fitTag = document.getElementById('fit-tag');
  const fitTitle = document.getElementById('fit-title');
  const fitPoints = document.getElementById('fit-points');
  const emailLink = document.getElementById('fit-email-link');
  const copyPitchBtn = document.getElementById('copy-pitch-btn');

  const roles = {
    devops: {
      tag: 'Best Match · Current Training',
      title: 'DevOps Engineering Trainee Profile',
      subject: 'DevOps Trainee / Junior Role Opportunity',
      pitch: 'Adithyakrishna S — ECE Graduate (8.0 CGPA) & DevOps Trainee at Zoople Technologies with hands-on AWS (EC2/IAM/S3/VPC), Linux, Bash, GitFlow, and CI/CD basics.',
      points: [
        'Training at <strong>Zoople Technologies Pvt Ltd</strong> across DevOps lifecycle, delivery pipelines, and cloud provisioning.',
        'Working with <strong>AWS (EC2, IAM, S3, VPC)</strong>, Linux administration, Bash automation, and foundational GitHub Actions / GitLab CI.',
        'Strong communication, time management, and problem-solving skills ready for collaborative engineering teams.'
      ]
    },
    linux: {
      tag: 'System Administration & Cloud',
      title: 'Linux & Cloud Operations Fit',
      subject: 'Linux & Cloud Operations Role Inquiry',
      pitch: 'Adithyakrishna S — Skilled in Ubuntu/CentOS administration, user/group permissions, SSH, cron jobs, Bash scripting, log troubleshooting, and AWS (EC2, IAM, S3, VPC).',
      points: [
        'Daily Linux administration across <strong>Ubuntu &amp; CentOS</strong>: file systems, user/group permissions, SSH, and process/network monitoring.',
        'Automating routine operations with <strong>Bash shell scripting</strong> and scheduled <strong>cron jobs</strong>, plus structured log troubleshooting.',
        'Cloud infrastructure familiarity across <strong>AWS</strong> (EC2, IAM, S3, VPC) plus Azure &amp; GCP basics.'
      ]
    },
    git: {
      tag: 'Version Control & Delivery',
      title: 'Git Workflows & CI/CD Collaborator',
      subject: 'Git & CI/CD Engineering Opportunity',
      pitch: 'Adithyakrishna S — Experienced in Git branching, merging, rebasing, GitFlow, trunk-based development, GitHub, GitLab, Bitbucket, and foundational GitHub Actions/GitLab CI.',
      points: [
        'Hands-on Git branching, merging, and rebasing using <strong>GitFlow</strong> and <strong>trunk-based development</strong>.',
        'Collaborative source management across <strong>GitHub, GitLab, and Bitbucket</strong> (including the full-stack INDONAV project).',
        'Foundational pipeline authoring with <strong>GitHub Actions</strong> and <strong>GitLab CI</strong>.'
      ]
    },
    ece: {
      tag: 'B.Tech ECE 2026 · CGPA 8.0',
      title: 'Electrical & Computer Systems Foundation',
      subject: 'Engineering Graduate / Systems Role Inquiry',
      pitch: 'Adithyakrishna S — B.Tech ECE Graduate (Toc H, 8.0 CGPA) with L&T Switchgear, KSEB 110 kV Substation, and Leela Electricals training plus Python, MySQL, and INDONAV.',
      points: [
        'Built <strong>INDONAV</strong>: full-stack hospital indoor navigation using Android Studio, real-time DB, IMU, and Pedestrian Dead Reckoning.',
        'Completed industrial training at <strong>L&amp;T Switchgear</strong> (Coonoor), <strong>KSEB 110 kV Substation</strong>, and <strong>Leela Electricals</strong>.',
        'Certified in <strong>Database &amp; SQL</strong> (Infosys Springboard), <strong>Python Data Science</strong> (IIIT Kottayam), and <strong>Rooftop Solar</strong> (Tata Power).'
      ]
    }
  };

  let activePitch = roles.devops.pitch;

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = roles[btn.dataset.role || 'devops'];
      if (!role) return;

      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      if (fitTag) fitTag.textContent = role.tag;
      if (fitTitle) fitTitle.textContent = role.title;
      if (fitPoints) fitPoints.innerHTML = role.points.map((p) => `<li>${p}</li>`).join('');
      if (emailLink) emailLink.href = `mailto:adithyakrishnas2004@gmail.com?subject=${encodeURIComponent(role.subject)}`;
      activePitch = role.pitch;

      const body = document.querySelector('.matcher-body');
      if (body) {
        body.classList.remove('swap-in');
        void body.offsetWidth;
        body.classList.add('swap-in');
      }
    });
  });

  copyPitchBtn?.addEventListener('click', () => copyValue(activePitch, '1-line recruiter summary'));
}

/* ---------------------------------------------------------
   6. Skills Filter + Live Search
--------------------------------------------------------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.f-pill');
  const searchInput = document.getElementById('skill-search');
  const tiles = document.querySelectorAll('.skill-tile');

  let activeCat = 'all';

  const applyFilter = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    tiles.forEach((tile) => {
      const catMatch = activeCat === 'all' || tile.dataset.cat === activeCat;
      const textMatch = !query || tile.textContent.toLowerCase().includes(query);
      tile.classList.toggle('filtered-hide', !(catMatch && textMatch));
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener('input', applyFilter);
}

/* ---------------------------------------------------------
   7. INDONAV Interactive Location Simulator
--------------------------------------------------------- */
function initIndoSim() {
  const nodes = document.querySelectorAll('.indo-node');
  const puck = document.getElementById('indo-puck');
  const trail = document.getElementById('indo-trail');
  const zoneOut = document.getElementById('indo-zone');
  const headingOut = document.getElementById('indo-heading');
  const coordsOut = document.getElementById('indo-coords');
  const tourBtn = document.getElementById('auto-tour-btn');
  if (!puck || !trail) return;

  let prevX = 75;
  let prevY = 52;
  let timer = null;

  const calcHeading = (dx, dy) => {
    if (dx === 0 && dy === 0) return '000° N';
    const deg = Math.round((Math.atan2(dx, -dy) * 180) / Math.PI);
    const norm = (deg + 360) % 360;
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const card = dirs[Math.round(norm / 45) % 8];
    return `${String(norm).padStart(3, '0')}° ${card}`;
  };

  const moveTo = (name, x, y) => {
    trail.setAttribute('points', `${prevX},${prevY} ${prevX},105 ${x},105 ${x},${y}`);
    puck.setAttribute('transform', `translate(${x}, ${y})`);
    if (zoneOut) zoneOut.textContent = name;
    if (headingOut) headingOut.textContent = calcHeading(x - prevX, y - prevY);
    if (coordsOut) coordsOut.textContent = `(${x}, ${y})`;
    nodes.forEach((n) => n.classList.toggle('active', n.dataset.name === name));
    prevX = x;
    prevY = y;
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      clearInterval(timer);
      moveTo(node.dataset.name || 'Lobby', Number(node.dataset.x || 75), Number(node.dataset.y || 52));
    });
  });

  tourBtn?.addEventListener('click', () => {
    clearInterval(timer);
    const stops = [
      ['Lobby', 75, 52],
      ['Radiology', 220, 52],
      ['Pharmacy', 220, 157],
      ['ICU Wing', 365, 52],
      ['Cardiology', 365, 157]
    ];
    let i = 0;
    moveTo(...stops[0]);
    i = 1;
    timer = setInterval(() => {
      if (i >= stops.length) {
        clearInterval(timer);
        showToast('INDONAV location simulation completed');
        return;
      }
      moveTo(...stops[i]);
      i++;
    }, 850);
  });
}

/* ---------------------------------------------------------
   8. Journey Tabs (Experience / Education / Volunteer)
--------------------------------------------------------- */
function initJourneyTabs() {
  const tabs = document.querySelectorAll('.j-tab');
  const panels = {
    exp: document.getElementById('jpanel-exp'),
    edu: document.getElementById('jpanel-edu'),
    vol: document.getElementById('jpanel-vol')
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.jtab || 'exp';
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([k, el]) => {
        if (!el) return;
        const show = k === key;
        el.classList.toggle('hidden', !show);
        if (show) {
          el.classList.remove('swap-in');
          void el.offsetWidth;
          el.classList.add('swap-in');
        }
      });
    });
  });
}

/* ---------------------------------------------------------
   9. 1-Click vCard (.vcf) Generator & Download
--------------------------------------------------------- */
function initVCardDownload() {
  const triggerVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:S;Adithyakrishna;;;',
      'FN:Adithyakrishna S',
      'TITLE:Aspiring DevOps Engineer | ECE Graduate',
      'TEL;TYPE=CELL:+919188286027',
      'EMAIL;TYPE=INTERNET:adithyakrishnas2004@gmail.com',
      'ADR;TYPE=HOME:;;Kottayam;Kerala;;India',
      'URL:https://linkedin.com/in/adithyakrishna-s-',
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Adithyakrishna_S.vcf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const btn = document.getElementById('download-vcf-btn');
    if (btn) {
      const r = btn.getBoundingClientRect();
      window.emitPointerBurst?.(r.left + r.width / 2, r.top + r.height / 2, 16);
    }
    showToast('Saved Adithyakrishna_S.vcf contact card!');
  };

  document.getElementById('download-vcf-btn')?.addEventListener('click', triggerVCard);
  document.getElementById('download-vcf-btn-2')?.addEventListener('click', triggerVCard);
}

/* ---------------------------------------------------------
   10. Copy Helpers, Quick Ping Modal & Toast
--------------------------------------------------------- */
function initCopyActions() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyValue(btn.dataset.copy || '', btn.dataset.label || 'Contact');
    });
  });

  document.getElementById('dock-email-copy')?.addEventListener('click', () => {
    copyValue('adithyakrishnas2004@gmail.com', 'Email');
  });
}

function copyValue(text, label) {
  if (!text) return;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(`${label} copied!`))
      .catch(() => fallbackCopy(text, label));
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement('textarea');
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
  showToast(`${label} copied!`);
}

function initPingModal() {
  const modal = document.getElementById('ping-modal');
  const open1 = document.getElementById('open-ping-modal');
  const open2 = document.getElementById('dock-ping-btn');
  const closeBtn = document.getElementById('close-ping-modal');
  const form = document.getElementById('ping-form');
  const topics = document.querySelectorAll('.topic-chip');
  const copyEmailBtn = document.getElementById('modal-copy-email');
  if (!modal) return;

  let selectedTopic = 'DevOps Role Opportunity';

  const openModal = () => {
    modal.classList.remove('hidden');
    setTimeout(() => document.getElementById('p-name')?.focus(), 40);
  };
  const closeModal = () => modal.classList.add('hidden');

  open1?.addEventListener('click', openModal);
  open2?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target.dataset.close === 'true') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });

  topics.forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedTopic = chip.dataset.topic || 'Opportunity';
      topics.forEach((c) => c.classList.toggle('active', c === chip));
    });
  });

  copyEmailBtn?.addEventListener('click', () => {
    copyValue('adithyakrishnas2004@gmail.com', 'Email');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('p-name')?.value || 'Visitor';
    const msg = document.getElementById('p-msg')?.value || '';
    const subject = encodeURIComponent(`[${selectedTopic}] From ${name}`);
    const body = encodeURIComponent(msg);
    closeModal();
    showToast('Opening your email app...');
    window.location.href = `mailto:adithyakrishnas2004@gmail.com?subject=${subject}&body=${body}`;
  });
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

/* ---------------------------------------------------------
   11. Scroll Reveal & Nav Highlight
--------------------------------------------------------- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => obs.observe(el));
}

function initNavHighlight() {
  const links = document.querySelectorAll('.nav-link');
  const railDots = document.querySelectorAll('.rail-dot');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const pos = window.scrollY + 180;
    let activeId = 'top';
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop) activeId = sec.id;
    });
    if (window.scrollY < 160) activeId = 'top';
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${activeId}`));
    railDots.forEach((d) => d.classList.toggle('active', d.dataset.rail === activeId));
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------
   12. Animated Topology Mesh Canvas
--------------------------------------------------------- */
function initMeshCanvas() {
  const canvas = document.getElementById('mesh-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const mouse = { x: -9999, y: -9999, down: false, active: false };
  const ripples = [];

  window.pointerFX = window.pointerFX || { tether: true, trail: true, echo: true };

  const count = Math.min(44, Math.max(20, Math.floor((w * h) / 34000)));
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: Math.random() * 1.6 + 1.1
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      mouse.active = false;
      return;
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    mouse.down = true;
    ripples.push({ x: e.clientX, y: e.clientY, r: 4, speed: 4.2, alpha: 0.55 });
  });

  window.addEventListener('pointerup', () => {
    mouse.down = false;
  });

  window.triggerMeshScan = (x, y) => {
    ripples.push({ x, y, r: 8, speed: 7.5, alpha: 0.92, scan: true });
    ripples.push({ x, y, r: 2, speed: 5.2, alpha: 0.65, scan: true });
    nodes.forEach((n) => {
      const dx = n.x - x;
      const dy = n.y - y;
      const d = Math.hypot(dx, dy);
      if (d < 260 && d > 0) {
        n.vx += (dx / d) * 1.25;
        n.vy += (dy / d) * 1.25;
      }
    });
  };

  const render = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'aurora';
    const paletteMap = {
      aurora: ['rgba(56, 189, 248, 0.46)', 'rgba(99, 102, 241, 0.16)', 'rgba(16, 185, 129, 0.55)'],
      cyber: ['rgba(0, 229, 255, 0.48)', 'rgba(0, 229, 255, 0.14)', 'rgba(245, 158, 11, 0.55)'],
      volt: ['rgba(200, 255, 0, 0.45)', 'rgba(200, 255, 0, 0.12)', 'rgba(255, 107, 53, 0.55)'],
      crimson: ['rgba(251, 113, 133, 0.48)', 'rgba(244, 63, 94, 0.15)', 'rgba(168, 85, 247, 0.55)'],
      matrix: ['rgba(52, 211, 153, 0.48)', 'rgba(16, 185, 129, 0.15)', 'rgba(45, 212, 191, 0.55)'],
      sunset: ['rgba(251, 191, 36, 0.48)', 'rgba(249, 115, 22, 0.15)', 'rgba(232, 121, 249, 0.55)'],
      pearl: ['rgba(79, 70, 229, 0.36)', 'rgba(79, 70, 229, 0.12)', 'rgba(5, 150, 105, 0.45)']
    };
    const [dotColor, lineColor, pulseColor] = paletteMap[theme] || paletteMap.aurora;

    ctx.clearRect(0, 0, w, h);

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += rp.speed || 4.2;
      rp.alpha *= rp.scan ? 0.955 : 0.94;
      if (rp.alpha < 0.02) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = pulseColor.replace(/[\d.]+\)$/, `${rp.alpha.toFixed(2)})`);
      ctx.lineWidth = rp.scan ? 2.2 : 1.4;
      ctx.stroke();
    }

    const tetherOn = mouse.active && window.pointerFX?.tether !== false && (localStorage.getItem('ak-pointer-mode') || 'devops') !== 'system';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      a.vx *= 0.994;
      a.vy *= 0.994;
      if (Math.hypot(a.vx, a.vy) < 0.18) {
        a.vx += (Math.random() - 0.5) * 0.04;
        a.vy += (Math.random() - 0.5) * 0.04;
      }

      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mouse.active && md < 175 && md > 0) {
        if (mouse.down) {
          a.x -= ((a.x - mouse.x) / md) * 1.3;
          a.y -= ((a.y - mouse.y) / md) * 1.3;
        } else {
          a.x += ((a.x - mouse.x) / md) * 0.45;
          a.y += ((a.y - mouse.y) / md) * 0.45;
        }
      }

      if (tetherOn && md < 190) {
        const strength = (1 - md / 190) * (mouse.down ? 0.85 : 0.48);
        ctx.beginPath();
        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(a.x, a.y);
        ctx.strokeStyle = pulseColor.replace(/[\d.]+\)$/, `${strength.toFixed(2)})`);
        ctx.lineWidth = mouse.down ? 1.4 : 1;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  };

  render();
}

/* ---------------------------------------------------------
   13. Dynamic Role Typing & Rotator Under Name
--------------------------------------------------------- */
function initTypedRole() {
  const target = document.getElementById('typed-role');
  if (!target) return;

  const roles = [
    'Aspiring DevOps Engineer',
    'AWS Cloud & CI/CD',
    'Linux & Bash Automation Builder',
    'DevOps Engineer'
  ];

  let rIdx = 0;
  let cIdx = roles[0].length;
  let erasing = false;

  const step = () => {
    const word = roles[rIdx];
    if (!erasing) {
      cIdx++;
      target.textContent = word.slice(0, cIdx);
      if (cIdx >= word.length) {
        erasing = true;
        setTimeout(step, 1450);
        return;
      }
      setTimeout(step, 46);
    } else {
      cIdx--;
      target.textContent = word.slice(0, cIdx);
      if (cIdx <= 0) {
        erasing = false;
        rIdx = (rIdx + 1) % roles.length;
        setTimeout(step, 240);
        return;
      }
      setTimeout(step, 26);
    }
  };

  setTimeout(() => {
    erasing = true;
    step();
  }, 850);
}

/* ---------------------------------------------------------
   14. Interactive "Ask About Me" DevOps & Q&A Shell
--------------------------------------------------------- */
function initAskShell() {
  const form = document.getElementById('ask-shell-form');
  const input = document.getElementById('ask-shell-input');
  const output = document.getElementById('shell-output');
  const clearBtn = document.getElementById('shell-clear');
  const chips = document.querySelectorAll('.sh-chip');
  if (!form || !input || !output) return;

  const history = [];
  let histPos = -1;

  const escapeText = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const writeAnswer = (query, lines) => {
    const entry = document.createElement('div');
    entry.className = 'sh-entry';

    const cmdRow = document.createElement('div');
    cmdRow.className = 'sh-cmd';
    cmdRow.innerHTML = `<span class="sh-user">visitor@connect</span>:<span class="sh-path">~</span>$ ${escapeText(query)}`;
    entry.appendChild(cmdRow);

    lines.forEach((line, idx) => {
      const ans = document.createElement('div');
      ans.className = idx === 0 ? 'sh-ans accent' : 'sh-ans';
      ans.style.animationDelay = `${idx * 55}ms`;
      ans.textContent = line;
      entry.appendChild(ans);
    });

    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
  };

  const resolveQuery = (raw) => {
    const q = raw.trim().toLowerCase();

    if (q === 'clear' || q === 'cls') {
      output.innerHTML = '';
      return null;
    }

    if (q === 'help' || q === '?' || q === 'commands') {
      return [
        'Try commands or ask plain questions:',
        '  whoami / who is he?    -> Bio, current role & summary',
        '  skills / aws / linux   -> Cloud, Linux, Bash, Git, Python & MySQL',
        '  git / ci               -> Branching, GitFlow, GitHub Actions, GitLab CI',
        '  indonav / project      -> Hospital Indoor Navigation (Android + IMU/PDR)',
        '  experience / intern    -> Zoople Technologies, L&T, KSEB 110kV, Leela',
        '  education / cgpa       -> B.Tech (Toc H, 8.0), 12th (75%), 10th (92%)',
        '  certs                  -> Tata Power, IIIT Kottayam, Infosys Springboard',
        '  leadership / languages -> Design Head, Vidhyuth, Class Rep & 4 languages',
        '  contact / vcard        -> Email, Phone, LinkedIn & download .vcf',
        '  theme / clear          -> Switch theme or clear output'
      ];
    }

    if (q.includes('vcard') || q.includes('save contact')) {
      document.getElementById('download-vcf-btn')?.click();
      return ['Downloading Adithyakrishna_S.vcf contact card...'];
    }

    if (q === 'theme' || q.includes('switch theme') || q.includes('color')) {
      const curr = document.documentElement.getAttribute('data-theme') || 'aurora';
      const next = THEME_NAMES[(THEME_NAMES.indexOf(curr) + 1) % THEME_NAMES.length];
      setPortfolioTheme(next);
      return [`Switched color theme to "${next}"!`];
    }
    if (THEME_NAMES.some((t) => q === `theme ${t}` || q === t)) {
      const found = THEME_NAMES.find((t) => q.includes(t)) || 'aurora';
      setPortfolioTheme(found);
      return [`Applied "${found}" color theme!`];
    }

    if (q.includes('who') || q.includes('about') || q.includes('summary') || q.includes('bio') || q === 'ls') {
      return [
        'Adithyakrishna S — Aspiring DevOps Engineer | ECE Graduate (2026)',
        'Location: Kottayam, Kerala | Current: DevOps Engineering Trainee @ Zoople Technologies Pvt Ltd',
        'Focus: Bridging Electrical & Computer Engineering discipline with Linux, AWS, Bash, and collaborative Git/CI workflows.'
      ];
    }

    if (q.includes('indonav') || q.includes('project') || q.includes('hospital') || q.includes('imu') || q.includes('pdr')) {
      return [
        'INDONAV — Full-Stack Hospital Indoor Navigation',
        '• Built an indoor positioning & navigation app for complex hospital environments.',
        '• Integrated an Android Studio admin dashboard + real-time database for instantaneous coordinate tracking & location simulation.',
        '• Implemented IMU + Pedestrian Dead Reckoning (PDR) for GPS-denied localization, versioned via Git & GitHub.'
      ];
    }

    if (q.includes('aws') || q.includes('cloud') || q.includes('azure') || q.includes('gcp')) {
      return [
        'Cloud & DevOps Stack:',
        '• AWS: EC2, IAM, S3, VPC | Basics of Azure & GCP',
        '• Concepts: DevOps Lifecycle, CI/CD Basics, IaaS / PaaS / SaaS, Virtualization, Cloud Deployment Models'
      ];
    }

    if (q.includes('linux') || q.includes('bash') || q.includes('shell') || q.includes('cron') || q.includes('ssh')) {
      return [
        'Linux Administration & Automation:',
        '• OS: Ubuntu & CentOS — file system, user/group & permission management',
        '• Ops: Process & system monitoring, networking, SSH remote access, cron jobs, Bash shell scripting & log troubleshooting'
      ];
    }

    if (q.includes('git') || q.includes('ci') || q.includes('pipeline') || q.includes('github') || q.includes('gitlab')) {
      return [
        'Version Control & CI/CD Basics:',
        '• Git: Branching, merging, rebasing | GitFlow & Trunk-Based Development',
        '• Platforms & CI: GitHub, GitLab, Bitbucket | GitHub Actions & GitLab CI (Intro)'
      ];
    }

    if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('sql') || q.includes('mysql') || q.includes('autocad')) {
      return [
        'Technical & Core Skills:',
        '• DevOps & Cloud: AWS (EC2, IAM, S3, VPC), Azure/GCP basics, IaaS/PaaS/SaaS, Virtualization, CI/CD basics',
        '• Linux: Ubuntu/CentOS, permissions, monitoring, SSH, Bash scripting, cron jobs, log troubleshooting',
        '• SCM & CI: Git, GitFlow, Trunk-Based, GitHub, GitLab, Bitbucket, GitHub Actions, GitLab CI (Intro)',
        '• Code & Tools: Python, OOPS, MySQL, AutoCAD, Microsoft Office Suite'
      ];
    }

    if (q.includes('exp') || q.includes('intern') || q.includes('work') || q.includes('zoople') || q.includes('kseb') || q.includes('l&t') || q.includes('leela') || q.includes('train')) {
      return [
        'Experience & Industrial Training:',
        '1. DevOps Engineering Trainee — Zoople Technologies Pvt Ltd (2026–Present)',
        '2. Industrial Training — L&T Switchgear Training, Coonoor (Jan 2026)',
        '3. Internship — KSEB 110 kV Substation, Kadavanthra (Jun 2024)',
        '4. Internship — Leela Electricals, Pampakuda (May 2023)'
      ];
    }

    if (q.includes('edu') || q.includes('college') || q.includes('school') || q.includes('cgpa') || q.includes('btech') || q.includes('b.tech') || q.includes('10th') || q.includes('12th') || q.includes('study')) {
      return [
        'Education:',
        '• B.Tech (2026) — Toc H Institute of Science and Technology | CGPA: 8.0',
        '• 12th CBSE (2022) — SNPS, Poothotta, Ernakulam | 75%',
        '• 10th CBSE (2020) — SNPS, Poothotta, Ernakulam | 92%'
      ];
    }

    if (q.includes('cert') || q.includes('course') || q.includes('tata') || q.includes('iiit') || q.includes('infosys')) {
      return [
        'Certifications:',
        '• Rooftop Solar Supervisors — The Tata Power Company Ltd. (FEB-2026)',
        '• Data Science Essentials: Python Powered Learning — IIIT Kottayam (JUNE-2025)',
        '• Certificate Course in Database & SQL — Infosys Springboard (JULY-2024)'
      ];
    }

    if (q.includes('leader') || q.includes('vol') || q.includes('vidhyuth') || q.includes('design') || q.includes('soft') || q.includes('lang') || q.includes('speak')) {
      return [
        'Leadership, Soft Skills & Languages:',
        '• Volunteer: Design Head (dept. magazines), Event Coordinator (Vidhyuth techfest), Class Representative',
        '• Soft Skills: Strong Communication, Leadership, Creative Thinking, Problem Solving, Time Management, Team Collaboration',
        '• Languages: Malayalam, English, Tamil, Hindi'
      ];
    }

    if (q.includes('contact') || q.includes('catch') || q.includes('email') || q.includes('phone') || q.includes('call') || q.includes('linkedin') || q.includes('reach') || q.includes('hire') || q.includes('location') || q.includes('where')) {
      return [
        'Ways to Catch Adithyakrishna S:',
        '• Email   : adithyakrishnas2004@gmail.com',
        '• Phone   : +91 9188286027',
        '• LinkedIn: https://linkedin.com/in/adithyakrishna-s-',
        '• Location: Kottayam, Kerala (Tip: type "vcard" to download his .vcf contact card!)'
      ];
    }

    return [
      `No exact match for "${raw.trim()}".`,
      'Try asking about: skills, aws, linux, git, indonav, internships, education, certs, leadership, languages, or contact (or type "help").'
    ];
  };

  const handleRun = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    history.unshift(trimmed);
    histPos = -1;
    const ans = resolveQuery(trimmed);
    if (ans) writeAnswer(trimmed, ans);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    handleRun(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      histPos = Math.min(histPos + 1, history.length - 1);
      input.value = history[histPos];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      histPos = Math.max(histPos - 1, -1);
      input.value = histPos === -1 ? '' : history[histPos];
    }
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      handleRun(chip.dataset.q || 'help');
      input.focus();
    });
  });

  clearBtn?.addEventListener('click', () => {
    output.innerHTML = '';
    input.focus();
  });

  // Backtick shortcut jumps smoothly to Ask Shell and focuses input
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === '`' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      e.preventDefault();
      document.getElementById('ask-shell')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => input.focus(), 250);
    }
  });
}

/* ---------------------------------------------------------
   15. Boot Overlay, Scroll Progress, Waveform & CI/CD Pipeline
--------------------------------------------------------- */
function initBootSequence() {
  const overlay = document.getElementById('boot-overlay');
  const linesEl = document.getElementById('boot-lines');
  const skipBtn = document.getElementById('skip-boot');
  if (!overlay || !linesEl) return;

  const steps = [
    '[OK] Initializing adithya-connect control plane...',
    '[OK] Loading AWS, Linux, GitFlow & CI/CD modules...',
    '[OK] Mounting INDONAV & Kottayam quick-catch endpoints...',
    '[OK] Portfolio ready — launching interactive experience.'
  ];

  let closed = false;
  const finish = () => {
    if (closed) return;
    closed = true;
    overlay.classList.add('done');
  };

  skipBtn?.addEventListener('click', finish);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !closed) finish();
  });

  steps.forEach((line, i) => {
    setTimeout(() => {
      if (closed) return;
      const div = document.createElement('div');
      div.innerHTML = line.replace('[OK]', '<span class="boot-ok">[OK]</span>');
      linesEl.appendChild(div);
      if (i === steps.length - 1) setTimeout(finish, 340);
    }, i * 190);
  });
}

function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  const railFill = document.getElementById('rail-fill');
  const topbar = document.querySelector('.topbar');
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lastY = window.scrollY;
  let vel = 0;
  let rafRunning = false;

  const scrubTargets = [
    ...document.querySelectorAll('.hero-layers, .indo-sim, .pipe-board, .infra-sandbox, .shell-card, .matcher-card')
  ];
  scrubTargets.forEach((el) => el.setAttribute('data-scroll-scrub', 'true'));

  const updateScrollState = () => {
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;

    if (bar) bar.style.width = `${pct}%`;
    if (railFill) railFill.style.height = `${pct}%`;
    topbar?.classList.toggle('scrolled', y > 24);

    if (!reduced) {
      root.style.setProperty('--scroll-y', `${y.toFixed(1)}px`);
      const heroRatio = Math.min(1, Math.max(0, y / Math.max(360, window.innerHeight * 0.72)));
      root.style.setProperty('--hero-scroll', heroRatio.toFixed(3));

      const vh = window.innerHeight || 800;
      scrubTargets.forEach((el, idx) => {
        if (!el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1, Math.min(1, centerOffset));
        const amp = idx % 2 === 0 ? 14 : -10;
        el.style.setProperty('--scrub-y', `${(clamped * amp).toFixed(2)}px`);
      });
    }
  };

  const decayLoop = () => {
    vel *= 0.84;
    if (Math.abs(vel) < 0.02) {
      vel = 0;
      root.style.setProperty('--scroll-vel', '0');
      rafRunning = false;
      return;
    }
    root.style.setProperty('--scroll-vel', vel.toFixed(3));
    requestAnimationFrame(decayLoop);
  };

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (!reduced) {
        const delta = y - lastY;
        vel = Math.max(-4.5, Math.min(4.5, vel * 0.5 + delta * 0.09));
        if (!rafRunning) {
          rafRunning = true;
          requestAnimationFrame(decayLoop);
        }
      }
      lastY = y;
      requestAnimationFrame(updateScrollState);
    },
    { passive: true }
  );

  updateScrollState();
}

function initHeroWaveform() {
  const canvas = document.getElementById('hero-wave');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let phase = 0;
  const waveColors = {
    aurora: ['#10b981', 'rgba(99, 102, 241, 0.75)'],
    cyber: ['#00e5ff', 'rgba(245, 158, 11, 0.75)'],
    volt: ['#c8ff00', 'rgba(255, 107, 53, 0.8)'],
    crimson: ['#fb7185', 'rgba(168, 85, 247, 0.8)'],
    matrix: ['#34d399', 'rgba(45, 212, 191, 0.78)'],
    sunset: ['#fbbf24', 'rgba(232, 121, 249, 0.78)'],
    pearl: ['#059669', 'rgba(79, 70, 229, 0.7)']
  };

  const draw = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'aurora';
    const [c1, c2] = waveColors[theme] || waveColors.aurora;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x * 0.055 + phase) * 11 + Math.sin(x * 0.12 - phase * 1.4) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = c1;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.cos(x * 0.045 + phase * 0.8) * 9;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = c2;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    phase += 0.08;
    requestAnimationFrame(draw);
  };
  draw();
}

function initCareerPipeline() {
  const nodes = document.querySelectorAll('.p-node');
  const conns = document.querySelectorAll('.p-conn');
  const runBtn = document.getElementById('run-pipe-btn');
  const resetBtn = document.getElementById('reset-pipe-btn');
  const titleEl = document.getElementById('pipe-stage-title');
  const timerEl = document.getElementById('pipe-timer');
  const logEl = document.getElementById('pipe-log');
  if (!nodes.length || !runBtn || !logEl) return;

  const stages = [
    {
      title: 'Stage 01 · Source & Git Workflows',
      log: '[01:git] Checked out main (GitFlow & trunk-based strategies across GitHub/GitLab/Bitbucket) -> PASSED'
    },
    {
      title: 'Stage 02 · Linux Administration & Bash',
      log: '[02:linux] Verified Ubuntu/CentOS permissions, SSH, cron jobs & Bash automation script -> PASSED'
    },
    {
      title: 'Stage 03 · Python, MySQL & Diagnostics',
      log: '[03:code] Validated Python OOPS scripts, MySQL queries & system log checks -> PASSED'
    },
    {
      title: 'Stage 04 · AWS Cloud Provisioning',
      log: '[04:aws] Provisioned EC2, IAM, S3 & VPC topology (IaaS/PaaS/SaaS models) -> PASSED'
    },
    {
      title: 'Stage 05 · CI Basics & Deployment',
      log: '[05:ci] Executed foundational GitHub Actions / GitLab CI pipeline -> DEPLOYED!'
    }
  ];

  let running = false;
  let timers = [];

  const selectStage = (idx) => {
    nodes.forEach((n, i) => n.classList.toggle('active', i === idx));
    if (titleEl && stages[idx]) titleEl.textContent = stages[idx].title;
    if (!running && stages[idx]) {
      logEl.textContent = `${stages[idx].log}\n(Click "Run Pipeline" to animate the full 5-stage workflow.)`;
    }
  };

  nodes.forEach((n, idx) => n.addEventListener('click', () => selectStage(idx)));

  const reset = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    running = false;
    runBtn.disabled = false;
    if (timerEl) timerEl.textContent = '0.0s';
    logEl.textContent = '[pipeline] Ready. Click "Run Pipeline" to start animated build simulation.';
    nodes.forEach((n, i) => {
      n.classList.remove('running', 'passed');
      const st = document.getElementById(`pstate-${i}`);
      if (st) st.textContent = 'READY';
    });
    conns.forEach((c) => c.classList.remove('active', 'done'));
    selectStage(0);
  };

  runBtn.addEventListener('click', () => {
    if (running) return;
    reset();
    running = true;
    runBtn.disabled = true;
    logEl.textContent = '[pipeline] Starting animated CI/CD workflow...\n';
    const start = performance.now();

    const interval = setInterval(() => {
      if (!running) return clearInterval(interval);
      if (timerEl) timerEl.textContent = `${((performance.now() - start) / 1000).toFixed(1)}s`;
    }, 100);

    stages.forEach((st, i) => {
      timers.push(setTimeout(() => {
        selectStage(i);
        nodes[i].classList.add('running');
        const badge = document.getElementById(`pstate-${i}`);
        if (badge) badge.textContent = 'RUNNING';
        if (conns[i - 1]) {
          conns[i - 1].classList.remove('active');
          conns[i - 1].classList.add('done');
        }
        if (conns[i]) conns[i].classList.add('active');
      }, i * 740));

      timers.push(setTimeout(() => {
        nodes[i].classList.remove('running');
        nodes[i].classList.add('passed');
        const badge = document.getElementById(`pstate-${i}`);
        if (badge) badge.textContent = 'PASSED';
        logEl.textContent += `\n${st.log}`;
        logEl.scrollTop = logEl.scrollHeight;

        if (i === stages.length - 1) {
          running = false;
          clearInterval(interval);
          runBtn.disabled = false;
          if (timerEl) timerEl.textContent = `${((performance.now() - start) / 1000).toFixed(1)}s`;
          const nr = nodes[i].getBoundingClientRect();
          window.emitPointerBurst?.(nr.left + nr.width / 2, nr.top + nr.height / 2, 22);
          showToast('CI/CD Pipeline passed all 5 stages!');
        }
      }, i * 740 + 600));
    });
  });

  resetBtn?.addEventListener('click', reset);
}

function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = document.querySelectorAll('.hero-layers, .hero-main, .skill-tile, .j-card, .catch-item');
  cards.forEach((card) => {
    const strength = card.classList.contains('hero-layers') ? 7 : 4.5;
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${(x * strength).toFixed(2)}deg) rotateX(${(-y * strength).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initButtonRipples() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const span = document.createElement('span');
      span.className = 'btn-ripple';
      span.style.width = span.style.height = `${size}px`;
      span.style.left = `${e.clientX - r.left - size / 2}px`;
      span.style.top = `${e.clientY - r.top - size / 2}px`;
      btn.appendChild(span);
      setTimeout(() => span.remove(), 550);
    });
  });
}

/* ---------------------------------------------------------
   16. Unique DevOps Telemetry Pointer & Packet Trail
--------------------------------------------------------- */
const POINTER_MODES = ['devops', 'radar', 'container', 'system'];
const POINTER_LABELS = {
  devops: 'DevOps',
  radar: 'Radar',
  container: 'Container',
  system: 'System'
};

function setPointerMode(mode) {
  const valid = POINTER_MODES.includes(mode) ? mode : 'devops';
  const ptr = document.getElementById('custom-pointer');
  const coreEl = document.getElementById('custom-pointer-core');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  localStorage.setItem('ak-pointer-mode', valid);

  if (!ptr || reduced || valid === 'system') {
    document.body.classList.remove('has-custom-pointer');
    ptr?.classList.remove('visible');
    coreEl?.classList.remove('visible');
    return;
  }

  ptr.dataset.mode = valid;
  if (coreEl) coreEl.dataset.mode = valid;
  document.body.classList.add('has-custom-pointer');
}

function initUniquePointer() {
  const ptr = document.getElementById('custom-pointer');
  const coreEl = document.getElementById('custom-pointer-core');
  const hud = document.getElementById('cp-hud');
  const canvas = document.getElementById('pointer-trail-canvas');

  window.pointerFX = {
    tether: localStorage.getItem('ak-ptr-tether') !== 'false',
    trail: localStorage.getItem('ak-ptr-trail') !== 'false',
    echo: localStorage.getItem('ak-ptr-echo') !== 'false'
  };

  const rawSaved = localStorage.getItem('ak-pointer-mode');
  const saved = POINTER_MODES.includes(rawSaved) ? rawSaved : 'devops';
  setPointerMode(saved);

  window.cyclePointerMode = () => {
    const curr = localStorage.getItem('ak-pointer-mode') || 'devops';
    const next = POINTER_MODES[(POINTER_MODES.indexOf(curr) + 1) % POINTER_MODES.length];
    setPointerMode(next);
    showToast(`DevOps pointer: ${POINTER_LABELS[next] || next}`);
  };

  if (!ptr || !canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 2;
  let rx = tx;
  let ry = ty;
  let lastEmitX = -100;
  let lastEmitY = -100;
  let chargeTimer = null;
  let isTouchMode = false;
  const particles = [];
  const glyphs = ['0', '1', '>', '_', '#'];
  const echoTags = ['[200 OK]', '[ACK]', '[SYNC]', '[EXEC]', '[POD:OK]'];

  const getThemeColors = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'aurora';
    const map = {
      aurora: ['#10b981', '#38bdf8', '#6366f1'],
      cyber: ['#00e5ff', '#38bdf8', '#f59e0b'],
      volt: ['#c8ff00', '#84cc16', '#ff6b35'],
      crimson: ['#fb7185', '#ec4899', '#a855f7'],
      matrix: ['#34d399', '#14b8a6', '#2dd4bf'],
      sunset: ['#fbbf24', '#f97316', '#e879f9'],
      pearl: ['#059669', '#4f46e5', '#0284c7']
    };
    return map[theme] || map.aurora;
  };

  const spawnEcho = (x, y, text) => {
    if (!window.pointerFX.echo || isTouchMode) return;
    if ((localStorage.getItem('ak-pointer-mode') || 'devops') === 'system') return;
    const tag = document.createElement('span');
    tag.className = 'click-echo';
    tag.textContent = text || echoTags[Math.floor(Math.random() * echoTags.length)];
    tag.style.left = `${x}px`;
    tag.style.top = `${y - 10}px`;
    document.body.appendChild(tag);
    setTimeout(() => tag.remove(), 860);
  };

  const spawnBurst = (x, y, count = 12) => {
    if (!window.pointerFX.trail || isTouchMode) return;
    if ((localStorage.getItem('ak-pointer-mode') || 'devops') === 'system') return;
    const colors = getThemeColors();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.6 + Math.random() * 3.4;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: 0.03 + Math.random() * 0.02,
        r: 2.5 + Math.random() * 2,
        glyph: i % 3 === 0 ? glyphs[i % glyphs.length] : null,
        color: colors[i % colors.length]
      });
    }
  };

  window.emitPointerBurst = spawnBurst;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') {
      isTouchMode = true;
      document.body.classList.remove('has-custom-pointer');
      ptr.classList.remove('visible');
      coreEl?.classList.remove('visible');
      return;
    }
    if (isTouchMode) {
      isTouchMode = false;
      setPointerMode(localStorage.getItem('ak-pointer-mode') || 'devops');
    }

    tx = e.clientX;
    ty = e.clientY;
    const mode = localStorage.getItem('ak-pointer-mode') || 'devops';
    if (mode !== 'system') {
      ptr.classList.add('visible');
      if (coreEl) {
        coreEl.classList.add('visible');
        coreEl.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
    }

    const dist = Math.hypot(tx - lastEmitX, ty - lastEmitY);
    if (dist > 14 && mode !== 'system' && window.pointerFX.trail) {
      const colors = getThemeColors();
      particles.push({
        x: tx,
        y: ty,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        life: 0.82,
        decay: 0.04,
        r: 2.3,
        glyph: Math.random() < 0.3 ? glyphs[Math.floor(Math.random() * glyphs.length)] : null,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
      lastEmitX = tx;
      lastEmitY = ty;
    }

    const el = e.target instanceof Element ? e.target : null;
    const interactive = el?.closest('a, button, label, .indo-node, .p-node, .infra-node, .skills-bento .chip-wrap span, .cmd-item, .rail-dot');
    const textInput = el?.closest('input[type="text"], input[type="search"], textarea');
    const card = el?.closest('.glass-card');

    const isHover = Boolean(interactive);
    const isText = Boolean(textInput);
    const isCard = Boolean(card && !interactive);

    ptr.classList.toggle('is-hover', isHover);
    ptr.classList.toggle('is-text', isText);
    ptr.classList.toggle('is-card', isCard);
    coreEl?.classList.toggle('is-hover', isHover);
    coreEl?.classList.toggle('is-text', isText);

    if (hud) {
      if (isText) {
        hud.textContent = 'stdin';
      } else if (interactive) {
        hud.textContent = interactive.getAttribute('data-cursor') || 'run';
      } else {
        hud.textContent = '';
      }
    }
  });

  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    ptr.classList.add('is-down', 'is-charging');
    ptr.classList.remove('is-scanned');
    coreEl?.classList.add('is-down');
    spawnBurst(e.clientX, e.clientY, 12);
    const el = e.target instanceof Element ? e.target : null;
    const label = el?.closest('[data-cursor]')?.getAttribute('data-cursor');
    spawnEcho(e.clientX, e.clientY, label ? `[${label}]` : null);

    clearTimeout(chargeTimer);
    chargeTimer = setTimeout(() => {
      ptr.classList.add('is-scanned');
      window.triggerMeshScan?.(tx, ty);
      spawnBurst(tx, ty, 22);
      spawnEcho(tx, ty, '[SCAN:200 OK]');
      if (hud) hud.textContent = 'scan:ok';
    }, 460);
  });

  window.addEventListener('pointerup', () => {
    clearTimeout(chargeTimer);
    ptr.classList.remove('is-down', 'is-charging', 'is-scanned');
    coreEl?.classList.remove('is-down');
  });

  document.addEventListener('mouseleave', () => {
    clearTimeout(chargeTimer);
    ptr.classList.remove('visible', 'is-down', 'is-charging');
    coreEl?.classList.remove('visible', 'is-down');
  });

  const tick = () => {
    rx += (tx - rx) * 0.28;
    ry += (ty - ry) * 0.28;
    ptr.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;

    if (ctx) {
      ctx.clearRect(0, 0, w, h);
      ctx.font = '600 9px "JetBrains Mono", monospace';
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.glyph) {
          ctx.fillText(p.glyph, p.x, p.y);
        } else {
          ctx.fillRect(p.x - p.r * 0.5, p.y - p.r * 0.5, p.r, p.r);
        }
      }
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(tick);
  };

  tick();
}

/* ---------------------------------------------------------
   17. Magnetic Buttons, Dock Wave & Text Scramble
--------------------------------------------------------- */
function initMagneticElements() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

function initDockMagnification() {
  const dock = document.getElementById('quick-dock');
  if (!dock || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = dock.querySelectorAll('.dock-item');
  dock.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    items.forEach((item) => {
      const r = item.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const dist = Math.abs(e.clientX - center);
      const scale = Math.max(1, 1.16 - dist / 240);
      const lift = (scale - 1) * -28;
      item.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
    });
  });

  dock.addEventListener('pointerleave', () => {
    items.forEach((item) => {
      item.style.transform = '';
    });
  });
}

function initScrambleText() {
  const els = document.querySelectorAll('.scramble-text');
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#';

  els.forEach((el) => {
    const final = el.dataset.scramble || el.textContent || '';
    let frame = null;

    const run = () => {
      cancelAnimationFrame(frame);
      let iter = 0;
      const step = () => {
        el.textContent = final
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return final[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');
        iter += 0.55;
        if (iter <= final.length) {
          frame = requestAnimationFrame(step);
        } else {
          el.textContent = final;
        }
      };
      step();
    };

    el.addEventListener('pointerenter', run);
    el.addEventListener('click', run);
  });
}

/* ---------------------------------------------------------
   18. Interactive Infrastructure Health & Chaos Sandbox
--------------------------------------------------------- */
function initInfraSandbox() {
  const nodes = document.querySelectorAll('.infra-node');
  const pingBtn = document.getElementById('infra-ping-btn');
  const stressBtn = document.getElementById('infra-stress-btn');
  const labelEl = document.getElementById('infra-cmd-label');
  const codeEl = document.getElementById('infra-cmd-code');
  const noteEl = document.getElementById('infra-cmd-note');
  if (!nodes.length) return;

  const specs = {
    ec2: {
      label: 'NODE TELEMETRY // AWS EC2',
      cmd: '$ aws ec2 describe-instance-status --region ap-south-1 --output table',
      note: 'Healthy instance running Ubuntu 24.04 LTS behind VPC security groups & IAM role.',
      normalPct: 34,
      stressPct: 86,
      metric: 'CPU'
    },
    vpc: {
      label: 'NODE TELEMETRY // AWS VPC & S3',
      cmd: '$ aws s3 ls s3://adithya-artifacts-prod --human-readable --summarize',
      note: 'Private subnet routing & S3 artifact bucket verified with least-privilege IAM policy.',
      normalPct: 22,
      stressPct: 74,
      metric: 'I/O'
    },
    linux: {
      label: 'NODE TELEMETRY // UBUNTU & CRON',
      cmd: '$ crontab -l && tail -n 20 /var/log/syslog | grep -i "cron"',
      note: 'Automated Bash backup & health-check cron jobs active across Ubuntu & CentOS hosts.',
      normalPct: 41,
      stressPct: 91,
      metric: 'MEM'
    },
    ci: {
      label: 'NODE TELEMETRY // GITFLOW & CI RUNNER',
      cmd: '$ git log --oneline --graph -n 5 && gh run list --limit 3',
      note: 'GitFlow & trunk-based branches wired to foundational GitHub Actions & GitLab CI jobs.',
      normalPct: 19,
      stressPct: 82,
      metric: 'QUEUE'
    }
  };

  let stressed = false;

  const selectNode = (key) => {
    const info = specs[key] || specs.ec2;
    nodes.forEach((n) => n.classList.toggle('active', n.dataset.node === key));
    if (labelEl) labelEl.textContent = info.label;
    if (codeEl) codeEl.textContent = info.cmd;
    if (noteEl) noteEl.textContent = info.note;
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      selectNode(node.dataset.node || 'ec2');
    });
  });

  pingBtn?.addEventListener('click', () => {
    nodes.forEach((node, idx) => {
      const key = node.dataset.node || 'ec2';
      const info = specs[key];
      setTimeout(() => {
        node.classList.remove('pinging');
        void node.offsetWidth;
        node.classList.add('pinging');
        const ms = stressed ? 45 + Math.floor(Math.random() * 65) : 6 + Math.floor(Math.random() * 20);
        const pct = stressed ? info.stressPct : info.normalPct + Math.floor(Math.random() * 7);
        const bar = node.querySelector('.infra-bar');
        const stat = node.querySelector('.infra-stat');
        if (bar) bar.style.width = `${pct}%`;
        if (stat) stat.textContent = `${info.metric} ${pct}% · ${ms}ms`;
      }, idx * 120);
    });
    showToast(stressed ? 'Health ping completed (high load detected)' : 'All 4 infra nodes responded healthy!');
  });

  stressBtn?.addEventListener('click', () => {
    stressed = !stressed;
    nodes.forEach((node) => {
      const key = node.dataset.node || 'ec2';
      const info = specs[key];
      node.classList.toggle('stressed', stressed);
      const pct = stressed ? info.stressPct : info.normalPct;
      const ms = stressed ? 78 : 14;
      const bar = node.querySelector('.infra-bar');
      const stat = node.querySelector('.infra-stat');
      if (bar) bar.style.width = `${pct}%`;
      if (stat) stat.textContent = `${info.metric} ${pct}% · ${ms}ms`;
    });
    stressBtn.textContent = stressed ? 'Normalize Load' : 'Toggle Load Spike';
    showToast(stressed ? 'Simulated traffic spike across nodes!' : 'Infrastructure load normalized.');
  });
}

/* ---------------------------------------------------------
   19. Interactive Skill Chip Inspector
--------------------------------------------------------- */
function initSkillInspector() {
  const chips = document.querySelectorAll('#skills-bento .chip-wrap span');
  const kicker = document.getElementById('si-kicker');
  const title = document.getElementById('si-title');
  const cmd = document.getElementById('si-cmd');
  const copyBtn = document.getElementById('si-copy-btn');
  const shellBtn = document.getElementById('si-shell-btn');
  if (!chips.length || !cmd) return;

  const snippets = {
    'AWS EC2': { cmd: '$ aws ec2 run-instances --image-id ami-0c55b159 --instance-type t3.micro', q: 'aws' },
    'IAM': { cmd: '$ aws iam list-roles --query "Roles[].RoleName" --output table', q: 'aws' },
    'S3': { cmd: '$ aws s3 sync ./dist s3://portfolio-assets --acl private', q: 'aws' },
    'VPC': { cmd: '$ aws ec2 describe-vpcs --query "Vpcs[*].[VpcId,CidrBlock]"', q: 'aws' },
    'Azure & GCP (Basics)': { cmd: '$ az account show && gcloud config list --format="text"', q: 'aws' },
    'Ubuntu': { cmd: '$ lsb_release -a && sudo apt update && sudo apt upgrade -y', q: 'linux' },
    'CentOS': { cmd: '$ cat /etc/redhat-release && systemctl status sshd', q: 'linux' },
    'SSH': { cmd: '$ ssh -i ~/.ssh/id_ed25519 devops@10.0.1.42 "uptime"', q: 'linux' },
    'Permissions': { cmd: '$ chmod 750 deploy.sh && chown devops:ops deploy.sh', q: 'linux' },
    'Networking': { cmd: '$ ss -tulnp && ip addr show && traceroute 8.8.8.8', q: 'linux' },
    'Shell Scripting': { cmd: '#!/usr/bin/env bash — set -euo pipefail; echo "Automated check OK"', q: 'linux' },
    'Cron Jobs': { cmd: '0 2 * * * /usr/local/bin/backup-logs.sh >> /var/log/backup.log 2>&1', q: 'linux' },
    'Log Troubleshooting': { cmd: '$ journalctl -u nginx --since "1 hour ago" | grep -i error', q: 'linux' },
    'Monitoring': { cmd: '$ top -bn1 | head -n 12 && df -hT', q: 'linux' },
    'GitFlow': { cmd: '$ git flow feature start telemetry-ui && git push -u origin HEAD', q: 'git' },
    'Trunk-Based': { cmd: '$ git checkout -b short-lived-fix && git rebase origin/main', q: 'git' },
    'GitHub Actions': { cmd: 'on: [push] -> jobs: build-and-test -> runs-on: ubuntu-latest', q: 'git' },
    'GitLab CI (Intro)': { cmd: 'stages: [lint, test, deploy] -> image: alpine:latest', q: 'git' },
    'Python': { cmd: 'python3 -c "class Service: ...; print(\'OOPS health check ready\')"', q: 'skills' },
    'OOPS': { cmd: 'Encapsulation, inheritance & modular service classes in Python', q: 'skills' },
    'MySQL': { cmd: 'SELECT host, status FROM deployments ORDER BY created_at DESC LIMIT 5;', q: 'skills' },
    'AutoCAD': { cmd: 'CAD schematics & electrical layout drafting for industrial panels', q: 'skills' },
    'MS Office': { cmd: 'Technical reporting, documentation & engineering spreadsheets', q: 'skills' }
  };

  let activeQuery = 'skills';

  chips.forEach((chip) => {
    chip.setAttribute('data-cursor', 'INSPECT');
    chip.addEventListener('click', () => {
      const name = chip.textContent.trim();
      const data = snippets[name] || {
        cmd: `Strength: "${name}" — applied across Zoople DevOps training, INDONAV, & campus leadership.`,
        q: 'leadership'
      };
      chips.forEach((c) => c.classList.remove('active-chip'));
      chip.classList.add('active-chip');
      if (kicker) kicker.textContent = `INSPECTING // ${name.toUpperCase()}`;
      if (title) title.textContent = name;
      cmd.textContent = data.cmd;
      activeQuery = data.q;

      const box = document.getElementById('skill-inspector');
      if (box) {
        box.classList.remove('swap-in');
        void box.offsetWidth;
        box.classList.add('swap-in');
      }
    });
  });

  copyBtn?.addEventListener('click', () => {
    copyValue(cmd.textContent || '', 'Skill snippet');
  });

  shellBtn?.addEventListener('click', () => {
    const shellSection = document.getElementById('ask-shell');
    const input = document.getElementById('ask-shell-input');
    const form = document.getElementById('ask-shell-form');
    shellSection?.scrollIntoView({ behavior: 'smooth' });
    if (input && form) {
      setTimeout(() => {
        input.value = activeQuery;
        form.dispatchEvent(new Event('submit', { cancelable: true }));
        input.focus();
      }, 300);
    }
  });
}

/* ---------------------------------------------------------
   20. Interactive Command Palette (Ctrl+K / Cmd+K)
--------------------------------------------------------- */
function initCommandPalette() {
  const modal = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input');
  const list = document.getElementById('cmd-list');
  if (!modal || !input || !list) return;

  const actions = [
    { name: 'Jump to Interactive Shell', tag: 'SECTION', run: () => document.getElementById('ask-shell')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Jump to CI/CD Pipeline & Infra Sandbox', tag: 'SECTION', run: () => document.getElementById('pipeline-flow')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Jump to Skills & Stack Explorer', tag: 'SECTION', run: () => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Jump to INDONAV Simulator', tag: 'SECTION', run: () => document.getElementById('indonav')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Jump to Experience & Certifications', tag: 'SECTION', run: () => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' }) },
    { name: 'Run 5-Stage CI/CD Pipeline', tag: 'ACTION', run: () => { document.getElementById('pipeline-flow')?.scrollIntoView({ behavior: 'smooth' }); document.getElementById('run-pipe-btn')?.click(); } },
    { name: 'Start INDONAV Auto-Walk Simulation', tag: 'ACTION', run: () => { document.getElementById('indonav')?.scrollIntoView({ behavior: 'smooth' }); document.getElementById('auto-tour-btn')?.click(); } },
    { name: 'Cycle DevOps Pointer (DevOps / Radar / Container / System)', tag: 'POINTER', run: () => window.cyclePointerMode?.() },
    { name: 'Theme: Aurora Indigo', tag: 'THEME', run: () => setPortfolioTheme('aurora') },
    { name: 'Theme: Cyber Cyan', tag: 'THEME', run: () => setPortfolioTheme('cyber') },
    { name: 'Theme: Volt Lime', tag: 'THEME', run: () => setPortfolioTheme('volt') },
    { name: 'Theme: Crimson Nebula', tag: 'THEME', run: () => setPortfolioTheme('crimson') },
    { name: 'Theme: Emerald Matrix', tag: 'THEME', run: () => setPortfolioTheme('matrix') },
    { name: 'Theme: Solar Sunset', tag: 'THEME', run: () => setPortfolioTheme('sunset') },
    { name: 'Theme: Pearl Light', tag: 'THEME', run: () => setPortfolioTheme('pearl') },
    { name: 'Download Contact vCard (.vcf)', tag: 'CONTACT', run: () => document.getElementById('download-vcf-btn')?.click() },
    { name: 'Copy Email (adithyakrishnas2004@gmail.com)', tag: 'CONTACT', run: () => copyValue('adithyakrishnas2004@gmail.com', 'Email') },
    { name: 'Open Quick Ping Message Modal', tag: 'CONTACT', run: () => document.getElementById('open-ping-modal')?.click() }
  ];

  let filtered = actions;
  let selectedIdx = 0;

  const renderList = () => {
    list.innerHTML = '';
    if (!filtered.length) {
      list.innerHTML = '<div class="sh-muted" style="padding:0.6rem">No matching commands.</div>';
      return;
    }
    filtered.forEach((act, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === selectedIdx ? ' selected' : ''}`;
      btn.innerHTML = `<span>${act.name}</span><small>${act.tag}</small>`;
      btn.addEventListener('click', () => {
        close();
        act.run();
      });
      list.appendChild(btn);
    });
  };

  const open = () => {
    modal.classList.remove('hidden');
    input.value = '';
    filtered = actions;
    selectedIdx = 0;
    renderList();
    setTimeout(() => input.focus(), 30);
  };

  const close = () => modal.classList.add('hidden');

  ['open-palette-btn', 'hero-palette-btn', 'dock-palette-btn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', open);
  });

  modal.addEventListener('click', (e) => {
    if (e.target.dataset.closePalette === 'true') close();
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = actions.filter((a) => a.name.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q));
    selectedIdx = 0;
    renderList();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && filtered.length) {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % filtered.length;
      renderList();
    } else if (e.key === 'ArrowUp' && filtered.length) {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
      renderList();
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      const target = filtered[selectedIdx];
      close();
      target.run();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) open();
      else close();
    } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      close();
    }
  });
}
