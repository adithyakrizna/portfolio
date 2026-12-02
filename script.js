/* =========================================================
   Adithyakrishna S — Aurora Connect Interactive Controller
   Pure Vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initBootSequence();
  initScrollProgress();
  initMeshCanvas();
  initTypedRole();
  initHeroWaveform();
  initCareerPipeline();
  initAskShell();
  initIstClock();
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
  initScrollReveal();
  initNavHighlight();
});

/* ---------------------------------------------------------
   1. Live Kottayam IST Clock
--------------------------------------------------------- */
function initIstClock() {
  const el = document.getElementById('ist-time');
  if (!el) return;
  const update = () => {
    try {
      const time = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      el.textContent = `Kottayam · ${time} IST`;
    } catch {
      el.textContent = 'Kottayam, Kerala';
    }
  };
  update();
  setInterval(update, 15000);
}

/* ---------------------------------------------------------
   2. Multi-Color Theme Switcher (Aurora / Cyber / Volt / Pearl)
--------------------------------------------------------- */
const THEME_NAMES = ['aurora', 'cyber', 'volt', 'pearl'];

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
  const coordsOut = document.getElementById('indo-coords');
  const tourBtn = document.getElementById('auto-tour-btn');
  if (!puck || !trail) return;

  let prevX = 75;
  let prevY = 52;
  let timer = null;

  const moveTo = (name, x, y) => {
    trail.setAttribute('points', `${prevX},${prevY} ${prevX},105 ${x},105 ${x},${y}`);
    puck.setAttribute('transform', `translate(${x}, ${y})`);
    if (zoneOut) zoneOut.textContent = name;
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
        el?.classList.toggle('hidden', k !== key);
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
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const pos = window.scrollY + 150;
    let activeId = '';
    sections.forEach((sec) => {
      if (pos >= sec.offsetTop) activeId = sec.id;
    });
    links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${activeId}`));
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
  const mouse = { x: -9999, y: -9999 };

  const count = Math.min(38, Math.max(16, Math.floor((w * h) / 40000)));
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.6 + 1.1
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const render = () => {
    const theme = document.documentElement.getAttribute('data-theme') || 'aurora';
    const paletteMap = {
      aurora: ['rgba(56, 189, 248, 0.42)', 'rgba(99, 102, 241, 0.14)'],
      cyber: ['rgba(0, 229, 255, 0.45)', 'rgba(0, 229, 255, 0.12)'],
      volt: ['rgba(200, 255, 0, 0.42)', 'rgba(200, 255, 0, 0.10)'],
      pearl: ['rgba(79, 70, 229, 0.35)', 'rgba(79, 70, 229, 0.10)']
    };
    const [dotColor, lineColor] = paletteMap[theme] || paletteMap.aurora;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 120 && md > 0) {
        a.x += ((a.x - mouse.x) / md) * 0.6;
        a.y += ((a.y - mouse.y) / md) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 145) {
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
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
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
          showToast('CI/CD Pipeline passed all 5 stages!');
        }
      }, i * 740 + 600));
    });
  });

  resetBtn?.addEventListener('click', reset);
}

function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = document.querySelector('.hero-layers');
  if (!card) return;

  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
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
