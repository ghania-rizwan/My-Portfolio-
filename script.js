/* =========================================
   CONFIGURATION — EDIT THESE VALUES
   =========================================
   
   GOOGLE SHEETS SETUP:
   1. Create a Google Sheet with columns: title, description, image, tech, link
   2. Go to: File → Share → Publish to web → Sheet1 → CSV → Publish
   3. Copy your Sheet ID from the URL:
      https://docs.google.com/spreadsheets/d/SHEET_ID/edit
   4. Replace SHEET_ID below with your actual Sheet ID
   5. Choose SYNC_METHOD: 'sheetdb', 'published_csv', or 'sheets_api'

   SHEETDB (Recommended - No API key needed):
   - Go to sheetdb.io, connect your sheet, get your API URL
   - Set SHEETDB_URL to your SheetDB endpoint

   PUBLISHED CSV (Free, no API key):
   - Publish your sheet to web as CSV
   - Uses format: https://docs.google.com/spreadsheets/d/SHEET_ID/gviz/tq?tqx=out:json

   ========================================= */

const CONFIG = {
  // ── YOUR GOOGLE SHEET ID (from the URL of your sheet)
  SHEET_ID: '1QxJaP_xIv22NObvuaPrWotKKnY4ezU-J2GnsUAv182I',

  // ── SYNC METHOD: 'published_csv' | 'sheetdb' | 'mock'
  // Use 'mock' to see demo data while setting up
  SYNC_METHOD: 'published_csv',

  // ─ SheetDB API URL (if using sheetdb method)
  // SHEETDB_URL: 'https://sheetdb.io/api/v1/6au0cdhri107y',

  // ── Auto-refresh interval in milliseconds (60000 = 1 minute)
  REFRESH_INTERVAL: 300000,

  // ── Max cards shown before "View More" button
  INITIAL_VISIBLE: 4,

  // ── Sheet name (tab name), default: Sheet1
  SHEET_NAME: 'Sheet1',
};

/* =========================================
   MOCK / DEMO DATA
   (shown when SYNC_METHOD = 'mock')
   ========================================= */
// const MOCK_PROJECTS = [
//   {
//     title: 'LuxeStay — Hotel Platform',
//     description: 'A full-stack hotel booking platform with custom WordPress theme, real-time availability, and Stripe payments.',
//     image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=360&fit=crop',
//     tech: 'WordPress,WooCommerce,PHP,Stripe',
//     link: '#',
//   },
//   {
//     title: 'Archform Studio',
//     description: 'Webflow-powered portfolio for an award-winning architecture firm with immersive scroll animations.',
//     image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=360&fit=crop',
//     tech: 'Webflow,GSAP,Figma',
//     link: '#',
//   },
//   {
//     title: 'Nova — SaaS Landing',
//     description: 'High-converting SaaS landing page built in Framer with 3D elements and micro-interaction design system.',
//     image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=360&fit=crop',
//     tech: 'Framer,Motion,Figma',
//     link: '#',
//   },
//   {
//     title: 'Botanica Shopify Store',
//     description: 'Premium e-commerce experience for a luxury plant brand — custom Liquid theme with AR product preview.',
//     image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600&h=360&fit=crop',
//     tech: 'Shopify,Liquid,JavaScript',
//     link: '#',
//   },
//   {
//     title: 'Volta — EV Dashboard',
//     description: 'Headless WordPress CMS driving a React dashboard for an EV charging network operator.',
//     image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=360&fit=crop',
//     tech: 'WordPress,React,REST API,Tailwind',
//     link: '#',
//   },
//   {
//     title: 'Pulse Magazine',
//     description: 'Digital-first magazine with Contentful CMS, Next.js frontend, and automated social publishing.',
//     image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&h=360&fit=crop',
//     tech: 'Contentful,Next.js,Vercel',
//     link: '#',
//   },
// ];

/* =========================================
   SKILLS & EXPERIENCE DATA
   ========================================= */
const SKILLS = [
  { name: 'WordPress / WooCommerce', pct: 96 },
   { name: 'Elementor / Wp Bakery', pct: 98},
  { name: 'Webflow',                 pct: 80 },
  { name: 'Framer',                  pct: 80 },
  { name: 'Shopify / Liquid',        pct: 60 },
  { name: 'JavaScript / React',      pct: 40 },
  { name: 'Headless CMS', pct: 80 },
];

const EXPERIENCE = [
  {
    role: 'Junior CMS Developer',
    company: 'Black Buck Designs',
    duration: '2025 — Present',
    desc: 'As a Junior CMS Developer, I was responsible for building, customizing, and maintaining dynamic websites using modern CMS platforms. My role involved translating design concepts into fully functional, responsive websites while ensuring performance, usability, and scalability.',
  },
  {
    role: 'Web Developer Intern',
    company: 'Digital Auxilius',
    duration: '2024 - 2025',
    desc: 'During my internship as a CMS Developer, I gained hands-on experience with WordPress, Webflow, and WPBakery, converting Figma designs into responsive, pixel-perfect websites. I worked on projects for major international clients, which strengthened my skills in CMS workflows, content management, debugging, and delivering high-quality websites on time.',
  },
  {
    role: 'Web Developer',
    company: 'Freelance',
    duration: '2024',
    desc: 'As a Freelance Developer, I have designed and developed responsive websites for clients using WordPress.',
  },
];

/* =========================================
   MARQUEE LOGOS
   ========================================= */
const LOGOS = [
  {
    name: 'WordPress',
    color: '#21759b',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM1.44 12c0-1.454.292-2.839.818-4.103l4.51 12.358A10.561 10.561 0 0 1 1.44 12zm10.56 10.56a10.507 10.507 0 0 1-2.998-.435l3.183-9.249 3.26 8.936a.921.921 0 0 0 .071.136 10.518 10.518 0 0 1-3.516.612zM14.16 7.16c.574-.03 1.092-.09 1.092-.09a.374.374 0 0 0-.058-.746s-1.544.122-2.54.122c-.937 0-2.51-.122-2.51-.122a.374.374 0 0 0-.059.746s.48.06 1.001.09l1.487 4.073-2.09 6.265-3.476-10.338c.574-.03 1.091-.09 1.091-.09a.374.374 0 0 0-.059-.746s-1.543.122-2.539.122c-.179 0-.389-.005-.611-.012C6.981 3.849 9.341 2.44 12 2.44a9.544 9.544 0 0 1 7.23 3.329c-.049-.002-.095-.007-.146-.007-.937 0-1.602.816-1.602 1.692 0 .786.454 1.45.936 2.237.362.635.786 1.45.786 2.627 0 .816-.313 1.762-.726 3.08l-.953 3.183L14.16 7.16zm5.63 10.11a10.561 10.561 0 0 1-4.17-3.877c.34-1.068.56-1.876.56-2.63 0-.27-.018-.52-.051-.75l2.89 7.9a10.53 10.53 0 0 1-.229-.643z"/></svg>`,
  },
  {
    name: 'Webflow',
    color: '#4353ff',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 0H24l-7.2 14.4H24L9.6 24l2.4-9.6H6l11.8-14.4z"/></svg>`,
  },
  {
    name: 'Framer',
    color: '#0055ff',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z"/></svg>`,
  },
  {
    name: 'Shopify',
    color: '#96bf48',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.337.956s-.3-.019-.555.076c-.017.006-.1.029-.219.074C14.265.44 13.8.059 13.065.003c-.022-.001-.044-.003-.066-.003-.645 0-1.28.48-1.8 1.293-.368.575-.648 1.295-.727 1.852-.748.232-1.274.394-1.274.394l-.63 18.027L17.5 23 24 21.476 21.026 1.088s-5.689-.132-5.689-.132zM13.05 2.39c-.455.139-.96.297-.96.297s.014-.058.034-.148c.028-.125.069-.296.127-.49.105-.341.26-.668.457-.893.093-.109.198-.201.312-.263.108.568.174 1.176.03 1.497zM12.35.946c.258-.012.49.076.68.268-.195.098-.37.265-.524.493-.268.381-.494.979-.607 1.558-.437.135-.866.267-1.284.397.205-.968.98-2.664 1.735-2.716zm-.735 10.598l.96-2.996s.431.21.978.366c.103.029.204.054.302.077l-.57 3.036-1.67-.483zm2.236 1.56l-.572 3.04-1.67-.482.958-2.996c.105.028.207.052.304.075.545.128 1.24.266 1.5.178l-.52.185zm-.68-3.12a3.3 3.3 0 0 1-.72-.147L14 6.877s.027.013.068.03c.216.1.677.258 1.177.258.207 0 .42-.03.625-.1.118-.04.229-.09.33-.15l-.48 2.64c-.06.03-.13.063-.205.094-.252.101-.558.186-.893.186-.143 0-.29-.014-.44-.04l-.011-.821zM15.21 1.98c.132-.049.249-.076.343-.074.43.014.688.397.85.857-.28.076-.59.153-.903.23-.052-.516-.18-1.013-.29-1.013z"/></svg>`,
  },
  {
    name: 'Figma',
    color: '#f24e1e',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.026-4.49 4.515-4.49c2.489 0 4.515 2.014 4.515 4.49S10.661 24 8.172 24zm0-7.509c-1.665 0-3.044 1.355-3.044 3.019s1.379 3.019 3.044 3.019c1.665 0 3.044-1.355 3.044-3.019s-1.379-3.019-3.044-3.019zm7.704 7.509c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.49 4.49zm0-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.354-3.019-3.019-3.019z"/></svg>`,
  },
  {
    name: 'React',
    color: '#61dafb',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.387zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.73 2.852 2.476-.005.744-1.125 1.744-2.857 2.476-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.laterals.73-2.476.004-.744 1.124-1.744 2.856-2.476.42-.18.88-.342 1.357-.492zM12 12.868c.42 0 .84.014 1.25.04l-1.25 2.164-1.25-2.164c.41-.026.83-.04 1.25-.04zm1.56.22l1.98.432-.948 1.64-1.033-2.072zm-3.12 0l-.998 2.072-.948-1.64 1.946-.432zm4.34.886c.48.908.9 1.82 1.25 2.724-.64.15-1.315.283-2.014.387.24-.378.48-.764.704-1.16.223-.39.434-.783.06-1.95zm-5.56 0c.225.392.465.774.705 1.146.228.394.476.777.72 1.152-.704-.104-1.374-.23-2.014-.387.345-.91.766-1.826 1.29-2.91zm2.43 2.163l1.25 2.164c-.41.026-.83.04-1.25.04-.42 0-.84-.014-1.25-.04l1.25-2.164zm-2.48.506c.635.103 1.288.18 1.96.228l.512.81-.768-.81a19.6 19.6 0 0 1-1.704-.228zm5.19-.04c-.557.073-1.13.137-1.72.187l.482.804-.755-.804c.664-.044 1.317-.12 1.993-.188zm-7.57-2.13a22.77 22.77 0 0 1-.602-1.887c.19.64.424 1.29.675 1.942l-.073-.055zm10.76.055a23.56 23.56 0 0 1 .672-1.942 22.77 22.77 0 0 1-.6 1.887l-.072.055z"/></svg>`,
  },
  {
    name: 'Next.js',
    color: '#ffffff',
    svg: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.049-.106.005-4.703.007-4.705.073-.091a.637.637 0 0 1 .174-.143c.096-.047.134-.052.54-.052.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z"/></svg>`,
  },
];

/* =========================================
   PARTICLES SYSTEM
   ========================================= */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + .3,
      vx: (Math.random() - .5) * .3,
      vy: (Math.random() - .5) * .3,
      alpha: Math.random() * .5 + .1,
      colorIdx: Math.floor(Math.random() * 3),
      pulse: Math.random() * Math.PI * 2,
    };
  }

  const COLORS = ['rgba(167,139,250,', 'rgba(96,165,250,', 'rgba(192,132,252,'];

  function init() {
    resize();
    particles = Array.from({ length: 110 }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.pulse += .012;
      const a = p.alpha * (.7 + .3 * Math.sin(p.pulse));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = COLORS[p.colorIdx] + a + ')';
      ctx.fill();

      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
    });
    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init(); draw();
})();

/* =========================================
   CURSOR
   ========================================= */
(function() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function animCursor() {
    rx += (mx - rx) * .12; ry += (my - ry) * .12;
    cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
    ring.style.left   = rx + 'px'; ring.style.top  = ry + 'px';
    requestAnimationFrame(animCursor);
  })();

  document.querySelectorAll('a, button, [role=button], .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('active'); ring.classList.add('active'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); ring.classList.remove('active'); });
  });
})();

/* =========================================
   NAVBAR SCROLL
   ========================================= */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
});

/* =========================================
   HAMBURGER / MOBILE MENU
   ========================================= */
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* =========================================
   GOOGLE SHEETS / PROJECT LOADING
   ========================================= */
let allProjects = [];
let expanded    = false;

// async function fetchProjects() {
//   if (CONFIG.SYNC_METHOD === 'mock') {
//     return MOCK_PROJECTS;
//   }

//   if (CONFIG.SYNC_METHOD === 'sheetdb') {
//     const res = await fetch(CONFIG.SHEETDB_URL);
//     if (!res.ok) throw new Error(`SheetDB error: ${res.status}`);
//     return await res.json();
//   }

//   if (CONFIG.SYNC_METHOD === 'published_csv') {
//     // Published Google Sheet → JSON endpoint
//     const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(CONFIG.SHEET_NAME)}`;
//     const res  = await fetch(url);
//     if (!res.ok) throw new Error(`Sheets error: ${res.status}`);
//     const text = await res.text();
//     const json = JSON.parse(text.substring(47).slice(0, -2));
//     const cols  = json.table.cols.map(c => c.label.toLowerCase().trim());
//     return json.table.rows.map(row => {
//       const obj = {};
//       cols.forEach((col, i) => { obj[col] = row.c[i]?.v ?? ''; });
//       return obj;
//     }).filter(p => p.title);
//   }

//   throw new Error('Unknown SYNC_METHOD in CONFIG');
// }

async function fetchProjects() {
  if (CONFIG.SYNC_METHOD === 'mock') {
    return MOCK_PROJECTS;
  }

  if (CONFIG.SYNC_METHOD === 'sheetdb') {
    const res = await fetch(CONFIG.SHEETDB_URL);
    if (!res.ok) throw new Error(`SheetDB error: ${res.status}`);
    return await res.json();
  }

  if (CONFIG.SYNC_METHOD === 'published_csv') {

    const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(CONFIG.SHEET_NAME)}`;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sheets error: ${res.status}`);

    const text = await res.text();

    // clean Google wrapper
    const json = JSON.parse(text.substring(47).slice(0, -2));

    return json.table.rows.map(row => {
      return {
        title: row.c[0]?.v || '',
        description: row.c[1]?.v || '',
        image: row.c[2]?.v || '',
        tech: row.c[3]?.v || '',
        link: row.c[4]?.v || ''
      };
    }).filter(p => p.title);
  }

  throw new Error('Unknown SYNC_METHOD in CONFIG');
}

function buildProjectCard(p, idx) {
  const tags = (p.tech || '')
    .split(',')
    .map(t => t.trim())
    .filter(Boolean)
    .map(t => `<span class="card-tag">${t}</span>`)
    .join('');

  const thumb = p.image
    ? `<div class="card-thumb"><img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=card-thumb-placeholder>🖥️</div>'"><div class="card-thumb-overlay"></div></div>`
    : `<div class="card-thumb-placeholder">🖥️</div>`;

  const card = document.createElement('div');
  card.className = 'project-card reveal';
  card.style.animationDelay = `${(idx % 4) * 0.08}s`;
  if (idx >= CONFIG.INITIAL_VISIBLE) card.classList.add('hidden');

  card.innerHTML = `
    ${thumb}
    <div class="card-body">
      <div class="card-tags">${tags}</div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-desc">${p.description || ''}</p>
      ${p.link && p.link !== '#' && p.link
        ? `<a href="${p.link}" target="_blank" rel="noopener" class="card-link">
            View Project
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"/></svg>
          </a>`
        : ''
      }
    </div>
  `;
  return card;
}

async function loadProjects() {
  const grid   = document.getElementById('projectsGrid');
  const notice = document.getElementById('sheetNotice');
  const wrap   = document.getElementById('toggleWrap');

  try {
    const projects = await fetchProjects();
    allProjects = projects;

    grid.innerHTML = '';

    if (!projects.length) {
      grid.innerHTML = '<div class="projects-status"><p>No projects found. Add rows to your Google Sheet.</p></div>';
      return;
    }

    projects.forEach((p, i) => {
      grid.appendChild(buildProjectCard(p, i));
    });

    // Show toggle if more than initial
    if (projects.length > CONFIG.INITIAL_VISIBLE) {
      wrap.style.display = 'block';
    }

    // Show config notice only in mock mode
    if (CONFIG.SYNC_METHOD === 'mock') {
      notice.style.display = 'block';
    }

    // Trigger reveal observer on new cards
    document.querySelectorAll('.project-card.reveal').forEach(el => observer.observe(el));

  } catch (err) {
    console.error('Project load error:', err);
    grid.innerHTML = `
      <div class="projects-status">
        <p style="color:#f87171">⚠ Failed to load projects.<br><small style="color:var(--text-dim)">${err.message}</small></p>
        <p style="margin-top:12px">Check your CONFIG settings or use SYNC_METHOD: 'mock'</p>
      </div>`;
  }
}

function toggleProjects() {
  const btn    = document.getElementById('toggleProjects');
  const label  = document.getElementById('toggleLabel');
  const hidden = document.querySelectorAll('.project-card.hidden');
  const all    = document.querySelectorAll('.project-card');

  if (!expanded) {
    hidden.forEach(c => { c.classList.remove('hidden'); observer.observe(c); });
    label.textContent = 'Collapse Projects';
    btn.classList.add('expanded');
    expanded = true;
  } else {
    all.forEach((c, i) => {
      if (i >= CONFIG.INITIAL_VISIBLE) c.classList.add('hidden');
    });
    label.textContent = 'View More Projects';
    btn.classList.remove('expanded');
    expanded = false;
    document.getElementById('work').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* =========================================
   SKILLS BUILD
   ========================================= */
function buildSkills() {
  const list = document.getElementById('skillsList');
  list.innerHTML = SKILLS.map(s => `
    <div class="skill-item">
      <div class="skill-meta">
        <span class="skill-name">${s.name}</span>
        <span class="skill-pct">${s.pct}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" data-pct="${s.pct}" style="width:0%"></div>
      </div>
    </div>
  `).join('');
}

function animateSkills() {
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const pct = bar.getAttribute('data-pct');
    bar.style.width = pct + '%';
  });
}

/* =========================================
   TIMELINE BUILD
   ========================================= */
function buildTimeline() {
  const el = document.getElementById('timelineEl');
  el.innerHTML = EXPERIENCE.map(e => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-duration">${e.duration}</div>
      <div class="timeline-role">${e.role}</div>
      <div class="timeline-company">${e.company}</div>
      <p class="timeline-desc">${e.desc}</p>
    </div>
  `).join('');
}

/* =========================================
   SCROLL OBSERVER (Reveal + Skills)
   ========================================= */
let skillsAnimated = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // Animate skills bars when skills section visible
      if (entry.target.closest('#skills') && !skillsAnimated) {
        skillsAnimated = true;
        setTimeout(animateSkills, 200);
      }
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* =========================================
   AUTO REFRESH
   ========================================= */
setInterval(async () => {
  if (CONFIG.SYNC_METHOD !== 'mock') {
    const prevCount = allProjects.length;
    try {
      const fresh = await fetchProjects();
      if (fresh.length !== prevCount) {
        expanded = false;
        await loadProjects();
      }
    } catch (_) { /* silent */ }
  }
}, CONFIG.REFRESH_INTERVAL);

/* =========================================
   INIT
   ========================================= */
buildSkills();
buildTimeline();
loadProjects();

// Re-observe after dynamic builds
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ============
// ABOUT
// ============
  const counters = document.querySelectorAll(".count");
  let started = false;

  function runCounter() {
    const section = document.getElementById("aboutMini");
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight && !started) {
      counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;

        const duration = 2000; // ⏳ slower (2 sec)
        const steps = 100;
        const increment = target / steps;
        const stepTime = duration / steps;

        const updateCount = () => {
          count += increment;

          if (count < target) {
            counter.innerText = Math.ceil(count);
            setTimeout(updateCount, stepTime);
          } else {
            counter.innerText = target + "+";
          }
        };

        updateCount();
      });

      started = true;
    }
  }

  window.addEventListener("scroll", runCounter);