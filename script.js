// --- 1. Lenis Smooth Scroll Engine ---
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

function initSmoothScroll(time) {
  lenis.raf(time);
  requestAnimationFrame(initSmoothScroll);
}
requestAnimationFrame(initSmoothScroll);

// --- 2. Dual Magnetic Cursor Engine ---
const cursorDot = document.getElementById('cursorDot');
const cursorFollower = document.getElementById('cursorFollower');

window.addEventListener('mousemove', (e) => {
  gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.1 });
  gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

document.querySelectorAll('a, button, input, select, textarea, .tilt-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursorFollower.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hovered'));
});

// --- 3. GSAP ScrollTrigger Animations ---
gsap.registerPlugin(ScrollTrigger);

// Hero Sequence Reveal
const heroTl = gsap.timeline();
heroTl.from('.gsap-hero', {
  y: 60,
  opacity: 0,
  duration: 1,
  stagger: 0.15,
  ease: 'power3.out'
});

// Scroll Reveal for All Sections
gsap.utils.toArray('.gsap-reveal').forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  });
});

// Counter Animation Trigger
ScrollTrigger.create({
  trigger: '.metrics-section',
  start: 'top 80%',
  onEnter: () => startCounters()
});

let countersStarted = false;
function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  document.querySelectorAll('.counter').forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: 'power1.out',
      onUpdate: () => {
        let prefix = counter.innerText.includes('+') ? '+' : (counter.innerText.includes('-') ? '-' : '');
        let suffix = counter.innerText.includes('%') ? '%' : (counter.innerText.includes('FPS') ? ' FPS' : '');
        counter.innerText = `${prefix}${Math.ceil(obj.val)}${suffix}`;
      }
    });
  });
}

// --- 4. Interactive Case Study Modal ---
const projectsData = {
  aura: {
    tag: '3D WEBGL / THREE.JS',
    title: 'AURA — Immersive Catalogue',
    challenge: 'Client needed a dynamic 3D showcase under 1.5s load time.',
    solution: 'Used Three.js custom shaders with compressed low-poly WebP geometry.',
    tech: 'Three.js, HTML5 Canvas, Modular JS (ES6+), CSS Grid'
  },
  kinetic: {
    tag: 'E-COMMERCE / FRONTEND',
    title: 'KINETIC — Luxury Fashion',
    challenge: 'High drop-off rate on mobile checkout experience.',
    solution: 'Implemented frictionless slide-out cart drawer and instant micro-interactions.',
    tech: 'HTML5, SCSS, JavaScript ES6+, Figma'
  },
  cypher: {
    tag: 'SAAS DASHBOARD / REACT',
    title: 'CYPHER — AI Dashboard',
    challenge: 'Real-time data visualization lagging on high screen densities.',
    solution: 'GPU accelerated graph rendering with theme toggle support.',
    tech: 'JavaScript ES6+, Chart Engine, WebGL'
  }
};

const modal = document.getElementById('caseStudyModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

document.querySelectorAll('.open-modal-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const projectId = btn.getAttribute('data-project');
    const data = projectsData[projectId];

    if (data) {
      modalBody.innerHTML = `
        <span class="section-tag">${data.tag}</span>
        <h2 style="font-size: 1.8rem; margin: 10px 0 20px;">${data.title}</h2>
        <div style="margin-bottom: 15px;">
          <h4 style="font-size: 12px; color: var(--muted); text-transform: uppercase;">The Challenge</h4>
          <p style="font-size: 14px;">${data.challenge}</p>
        </div>
        <div style="margin-bottom: 15px;">
          <h4 style="font-size: 12px; color: var(--muted); text-transform: uppercase;">Our Solution</h4>
          <p style="font-size: 14px;">${data.solution}</p>
        </div>
        <div style="margin-bottom: 20px;">
          <h4 style="font-size: 12px; color: var(--muted); text-transform: uppercase;">Tech Stack</h4>
          <p style="font-size: 14px;"><strong>${data.tech}</strong></p>
        </div>
        <a href="#contact" onclick="closeModal()" class="btn-primary" style="display:inline-block;">Discuss Similar Project →</a>
      `;
      modal.classList.add('active');
    }
  });
});

function closeModal() { modal.classList.remove('active'); }
closeModalBtn?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

// --- 5. Multi-Currency Switcher ---
const exchangeRates = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 }
};

let currentCurrency = 'USD';
document.getElementById('currencySelect')?.addEventListener('change', (e) => {
  currentCurrency = e.target.value;
  updatePricingDisplay();
});

function updatePricingDisplay() {
  const currency = exchangeRates[currentCurrency];
  document.querySelectorAll('.currency-symbol').forEach(el => el.innerText = currency.symbol);
  calculateEstimate();
}

// --- 6. Estimator Logic ---
const estType = document.getElementById('estType');
const estSpeed = document.getElementById('estSpeed');
const add3d = document.getElementById('add3d');
const addSeo = document.getElementById('addSeo');
const addCms = document.getElementById('addCms');
const totalPriceEl = document.getElementById('totalPrice');

function calculateEstimate() {
  let base = parseFloat(estType.value);
  let multiplier = parseFloat(estSpeed.value);
  let addOns = 0;

  if (add3d?.checked) addOns += parseFloat(add3d.value);
  if (addSeo?.checked) addOns += parseFloat(addSeo.value);
  if (addCms?.checked) addOns += parseFloat(addCms.value);

  let totalUSD = (base + addOns) * multiplier;
  let convertedTotal = Math.round(totalUSD * exchangeRates[currentCurrency].rate);
  totalPriceEl.innerText = `${exchangeRates[currentCurrency].symbol}${convertedTotal}`;
}

[estType, estSpeed, add3d, addSeo, addCms].forEach(item => {
  item?.addEventListener('change', calculateEstimate);
});

// --- 7. Drawer & Theme Controls ---
const openDrawerBtn = document.getElementById('openDrawerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const sideDrawer = document.getElementById('sideDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');

function toggleDrawer(open) {
  if (open) {
    sideDrawer.classList.add('active');
    drawerOverlay.classList.add('active');
  } else {
    sideDrawer.classList.remove('active');
    drawerOverlay.classList.remove('active');
  }
}

openDrawerBtn?.addEventListener('click', () => toggleDrawer(true));
closeDrawerBtn?.addEventListener('click', () => toggleDrawer(false));
drawerOverlay?.addEventListener('click', () => toggleDrawer(false));

document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', newTheme);
});

// --- 8. Background Three.js Mesh ---
const canvas = document.getElementById('heroCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 32;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const geo = new THREE.IcosahedronGeometry(9, 1);
const mat = new THREE.MeshBasicMaterial({ color: 0xd9ff3f, wireframe: true, transparent: true, opacity: 0.35 });
const shape = new THREE.Mesh(geo, mat);
scene.add(shape);

function animate() {
  requestAnimationFrame(animate);
  shape.rotation.x += 0.0015;
  shape.rotation.y += 0.002;
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});