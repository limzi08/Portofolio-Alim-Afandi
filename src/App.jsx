import React, { useEffect, useRef, useState } from 'react';
import HalftoneReveal from './components/HalftoneReveal';
import IntroOpening, { A_PATH, A_W, A_H } from './components/IntroOpening';
import GooeyNav from './components/GooeyNav';
import SpecularButton from './components/SpecularButton';
import GlowCursor from './components/GlowCursor';
import FlexCarousel from './components/FlexCarousel';
import LanguageToggle from './components/LanguageToggle';
import { TRANSLATIONS } from './translations';

const NAME = 'ALIM'.split('');
const ACCENT = { backgroundImage: 'linear-gradient(90deg,#1d4ed8,#38bdf8)' };
const ACCENT_DARK = { backgroundImage: 'linear-gradient(90deg,#7ab8ff,#d3ecff)' };


// ── SKILL: logo SVG inline (tidak butuh internet) + persentase (ganti sesuai kemampuanmu)
// Ganti blok `const ICON = {...}` dan `const SKILLS = [...]` di App.jsx dengan seluruh isi file ini.

const ICON = {
  html: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path fill="#E34F26" d="M3.5 2h17l-1.55 17.3L12 22l-6.95-2.7z" />
      <path fill="#EF652A" d="M12 3.9v16.4l5.6-1.8 1.3-14.6z" />
      <text x="12" y="15.4" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">5</text>
    </svg>
  ),
  css: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path fill="#1572B6" d="M3.5 2h17l-1.55 17.3L12 22l-6.95-2.7z" />
      <path fill="#33A9DC" d="M12 3.9v16.4l5.6-1.8 1.3-14.6z" />
      <text x="12" y="15.4" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">3</text>
    </svg>
  ),
  tailwind: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <path fill="#06B6D4" d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6C13.7 10.6 15 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C16.3 6.2 15 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C10.3 13.4 9 12 6 12z" />
    </svg>
  ),
  js: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
      <text x="20" y="19.5" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#111" fontFamily="Arial,sans-serif">JS</text>
    </svg>
  ),
  react: (
    <svg viewBox="-12 -12 24 24" className="w-full h-full">
      <g fill="none" stroke="#61DAFB" strokeWidth="1.1">
        <ellipse rx="10.5" ry="4" />
        <ellipse rx="10.5" ry="4" transform="rotate(60)" />
        <ellipse rx="10.5" ry="4" transform="rotate(120)" />
      </g>
      <circle r="1.9" fill="#61DAFB" />
    </svg>
  ),
  vue: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <polygon fill="#41B883" points="1.5,3 6.4,3 12,12.6 17.6,3 22.5,3 12,21" />
      <polygon fill="#35495E" points="6.4,3 10,3 12,6.6 14,3 17.6,3 12,12.6" />
    </svg>
  ),
  laravel: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#FF2D20" />
      <text x="12" y="17.5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">L</text>
    </svg>
  ),
  php: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <ellipse cx="12" cy="12" rx="11" ry="6.3" fill="#777BB4" />
      <text x="12" y="14.7" textAnchor="middle" fontSize="7.6" fontWeight="800" fontStyle="italic" fill="#fff" fontFamily="Arial,sans-serif">php</text>
    </svg>
  ),
  mysql: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <ellipse cx="12" cy="8" rx="10" ry="4" fill="#4479A1" />
      <path d="M2 8v8c0 2.2 4.5 4 10 4s10-1.8 10-4V8" fill="none" stroke="#4479A1" strokeWidth="2" />
    </svg>
  ),
  flutter: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <polygon fill="#02569B" points="14,2 2,14 8,20 20,8" />
      <polygon fill="#13B9FD" points="8,20 14,26 26,14 20,8" />
    </svg>
  ),
  capacitor: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#53B9F1" />
      <text x="12" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">C</text>
    </svg>
  ),
  lan: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="14" width="20" height="6" rx="2" fill="#64748B" />
      <circle cx="6" cy="17" r="1" fill="#fff" />
      <circle cx="10" cy="17" r="1" fill="#fff" />
      <path d="M12 14V6m0 0l-4 4m4-4l4 4" stroke="#64748B" strokeWidth="2" fill="none" />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <circle cx="6" cy="6" r="3" fill="#F05032" />
      <circle cx="6" cy="18" r="3" fill="#F05032" />
      <circle cx="18" cy="12" r="3" fill="#F05032" />
      <path d="M6 9v6M9 12h6" stroke="#F05032" strokeWidth="2" />
    </svg>
  ),
  vscode: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <polygon points="2,6 14,2 22,8 22,16 14,22 2,18 10,12" fill="#007ACC" />
      <polygon points="14,2 22,8 22,16 14,22" fill="#0065A9" />
    </svg>
  ),
  microsoft: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="9" height="9" fill="#F25022" />
      <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
      <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
      <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
    </svg>
  ),

  // ── Baru (dari GitHub) ──
  python: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="3" y="2.5" width="12.5" height="10" rx="4" fill="#3776AB" />
      <rect x="8.5" y="11.5" width="12.5" height="10" rx="4" fill="#FFD43B" />
      <circle cx="7.2" cy="5.8" r="1.1" fill="#fff" />
      <circle cx="16.8" cy="18.2" r="1.1" fill="#3776AB" />
    </svg>
  ),
  django: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#0C4B33" />
      <text x="12" y="16.4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">dj</text>
    </svg>
  ),
  pandas: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="4" y="3" width="4" height="3" fill="#FFCA00" />
      <rect x="4" y="7.5" width="4" height="12.5" fill="#150458" />
      <rect x="10" y="3" width="4" height="17" fill="#150458" />
      <rect x="16" y="4" width="4" height="12.5" fill="#150458" />
      <rect x="16" y="18" width="4" height="3" fill="#E70488" />
    </svg>
  ),
  sqlite: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <ellipse cx="12" cy="6" rx="8" ry="3" fill="#0F80CC" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" fill="none" stroke="#0F80CC" strokeWidth="2" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" fill="none" stroke="#0F80CC" strokeWidth="2" />
    </svg>
  ),
  inertia: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#9553E9" />
      <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">I</text>
    </svg>
  ),
  alpine: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <polygon fill="#77C1D2" points="2,19 9,7 16,19" />
      <polygon fill="#2D3441" points="10,19 16,10 22,19" />
    </svg>
  ),
  vite: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <polygon fill="#646CFF" points="2,4 22,4 12,22" />
      <polygon fill="#FFD62E" points="13.5,2 7,13.2 11.2,13.2 10,21 17,9.4 12.6,9.4" />
    </svg>
  ),
  chartjs: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="3.5" y="11" width="4.5" height="9" rx="1" fill="#FF6384" />
      <rect x="9.75" y="5" width="4.5" height="15" rx="1" fill="#36A2EB" />
      <rect x="16" y="8.5" width="4.5" height="11.5" rx="1" fill="#FFCE56" />
    </svg>
  ),
  docker: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <g fill="#2496ED">
        <rect x="5" y="9" width="3" height="3" />
        <rect x="9" y="9" width="3" height="3" />
        <rect x="13" y="9" width="3" height="3" />
        <rect x="9" y="5.5" width="3" height="3" />
        <rect x="13" y="5.5" width="3" height="3" />
        <path d="M2 13h17.2c1-.2 2-.9 2.5-2 1 .2 1.8.8 2.1 1.7-.5 4.6-4.9 8.3-11.2 8.3C6 21 3 18 2 13z" />
      </g>
    </svg>
  ),
  actions: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <circle cx="12" cy="12" r="10" fill="#2088FF" />
      <polygon fill="#fff" points="9.5,7.5 17,12 9.5,16.5" />
    </svg>
  ),
  midtrans: (
    <svg viewBox="0 0 24 24" className="w-full h-full">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#003E9C" />
      <text x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Arial,sans-serif">M</text>
    </svg>
  ),
};

const SKILLS = [
  // Frontend
  { name: 'HTML', icon: 'html', pct: 95, color: '#E34F26', note: 'Semantic structure' },
  { name: 'CSS', icon: 'css', pct: 90, color: '#1572B6', note: 'Layouts & styling' },
  { name: 'Tailwind CSS', icon: 'tailwind', pct: 72, color: '#06B6D4', note: 'Rapid utility CSS' },
  { name: 'JS Vanilla', icon: 'js', pct: 80, color: '#E5C100', note: 'Core logic & DOM' },
  { name: 'React', icon: 'react', pct: 75, color: '#38B6D8', note: 'Component-driven UI' },
  { name: 'Vue', icon: 'vue', pct: 75, color: '#41B883', note: 'Progressive frontend' },
  { name: 'Inertia.js', icon: 'inertia', pct: 78, color: '#9553E9', note: 'Laravel + Vue bridge' },
  { name: 'Alpine.js', icon: 'alpine', pct: 75, color: '#4FA3B8', note: 'Lightweight interactivity' },
  { name: 'Vite', icon: 'vite', pct: 72, color: '#646CFF', note: 'Fast build tooling' },
  { name: 'Chart.js', icon: 'chartjs', pct: 78, color: '#FF6384', note: 'Data visualization' },

  // Backend & data
  { name: 'Laravel', icon: 'laravel', pct: 80, color: '#FF2D20', note: 'Backend & APIs' },
  { name: 'PHP', icon: 'php', pct: 82, color: '#777BB4', note: 'Server-side engine' },
  { name: 'Python', icon: 'python', pct: 70, color: '#3776AB', note: 'Scripting & data' },
  { name: 'Django', icon: 'django', pct: 70, color: '#0C4B33', note: 'Python web framework' },
  { name: 'Pandas', icon: 'pandas', pct: 70, color: '#150458', note: 'Data analysis' },
  { name: 'MySQL', icon: 'mysql', pct: 85, color: '#4479A1', note: 'Database management' },
  { name: 'SQLite', icon: 'sqlite', pct: 75, color: '#0F80CC', note: 'Lightweight database' },
  { name: 'Midtrans', icon: 'midtrans', pct: 78, color: '#003E9C', note: 'Payment gateway' },

  // Mobile
  // { name: 'Flutter', icon: 'flutter', pct: 75, color: '#02569B', note: 'Cross-platform app' },
  { name: 'Capacitor.js', icon: 'capacitor', pct: 70, color: '#53B9F1', note: 'Web to mobile' },

  // Network
  { name: 'LAN', icon: 'lan', pct: 70, color: '#64748B', note: 'Networking' },
  { name: 'IP Address', icon: 'lan', pct: 75, color: '#0EA5E9', note: 'Network config' }, // pakai ikon lan
  { name: 'Troubleshoot', icon: 'lan', pct: 70, color: '#F59E0B', note: 'Problem solving' }, // pakai ikon lan

  // Tools & DevOps
  { name: 'Git', icon: 'git', pct: 78, color: '#F05032', note: 'Version control' },
  { name: 'GitHub', icon: 'git', pct: 75, color: '#181717', note: 'Collaboration' }, // pakai ikon git
  { name: 'GitHub Actions', icon: 'actions', pct: 68, color: '#2088FF', note: 'CI/CD automation' },
  { name: 'Docker', icon: 'docker', pct: 65, color: '#2496ED', note: 'Containerized apps' },
  { name: 'VS Code', icon: 'vscode', pct: 92, color: '#007ACC', note: 'Code editor' },
  // { name: 'Android Studio', icon: 'vscode', pct: 70, color: '#3DDC84', note: 'Android dev' }, // pakai ikon vscode

  // Office
  { name: 'Excel', icon: 'microsoft', pct: 80, color: '#217346', note: 'Data processing' },
  { name: 'Word', icon: 'microsoft', pct: 85, color: '#2B579A', note: 'Documentation' },
  { name: 'PowerPoint', icon: 'microsoft', pct: 80, color: '#D24726', note: 'Presentations' },
];

const TONES = [['#e6eefb', '#1e3a8a'], ['#e9ecf2', '#1f2937'], ['#e1f1fb', '#075985'], ['#ececf6', '#312e81']];
function Mock({ tone }) {
  const [bg, ac] = TONES[tone % TONES.length];
  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute left-[9%] right-[9%] top-[14%] bottom-0 rounded-t-2xl bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,.12)] transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex gap-1.5 mb-4">
          {[0, 1, 2].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: ac, opacity: 0.35 }} />)}
        </div>
        <div className="h-3.5 w-2/3 rounded" style={{ background: ac }} />
        <div className="h-2 w-1/2 rounded mt-2.5" style={{ background: ac, opacity: 0.25 }} />
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          {[0, 1, 2].map((i) => <div key={i} className="h-16 rounded-xl" style={{ background: bg }} />)}
        </div>
      </div>
    </div>
  );
}

// Muncul halus saat masuk layar
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity .9s ease ${delay}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// Header section yang seragam (dipakai About, Skill, Project, Experience)
function SectionHead({ dark = false, accent, sub, right, className = '', children }) {
  return (
    <Reveal className={className}>
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div className="max-w-3xl">
          <h2
            className={`text-4xl md:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] ${dark ? 'text-white' : 'text-zinc-900'}`}
            style={{ fontFamily: "'Manrope','Plus Jakarta Sans',sans-serif" }}
          >
            {children}{' '}
            <span className="italic font-semibold text-transparent bg-clip-text pr-1" style={dark ? ACCENT_DARK : ACCENT}>{accent}</span>
          </h2>
          {sub && <p className={`mt-5 text-base md:text-lg max-w-xl ${dark ? 'text-white/55' : 'text-zinc-500'}`}>{sub}</p>}
        </div>
        {right}
      </div>
    </Reveal>
  );
}

// Timeline Experience: garis lurus atas→bawah yang terisi mengikuti scroll
function ExperienceTimeline({ items = [] }) {
  const wrap = useRef(null);
  const fill = useRef(null);
  const head = useRef(null);
  const itemRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let last = -1;
    const onScroll = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = Math.min(r.height, Math.max(0, window.innerHeight * 0.62 - r.top));
      if (fill.current) fill.current.style.height = y + 'px';
      if (head.current) {
        head.current.style.transform = `translate(-50%, ${y}px)`;
        head.current.style.opacity = y > 0 && y < r.height ? 1 : 0;
      }
      let n = 0;
      itemRefs.current.forEach((it) => { if (it && it.offsetTop + 14 <= y) n++; });
      if (n !== last) { last = n; setActive(n); }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [items]);

  return (
    <div ref={wrap} className="relative">
      {/* garis */}
      <div aria-hidden="true" className="absolute top-0 bottom-0 left-2 md:left-[13.25rem] w-px bg-white/10">
        <div ref={fill} className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] rounded-full" style={{ height: 0, background: 'linear-gradient(to bottom, #3b82f6, #bfe3ff)' }} />
        <div ref={head} className="absolute top-0 left-1/2 -mt-1.5 w-3 h-3 rounded-full bg-sky-200" style={{ opacity: 0, boxShadow: '0 0 18px 4px rgba(120,190,255,.7)' }} />
      </div>

      {items.map((e, i) => {
        const on = i < active;
        return (
          <div
            key={e.role + i}
            ref={(el) => (itemRefs.current[i] = el)}
            className="relative pl-10 md:pl-0 md:grid md:grid-cols-[12rem_1fr] md:gap-x-10 pb-14 md:pb-20 last:pb-0"
            style={{ opacity: on ? 1 : 0.3, transform: on ? 'translateY(0)' : 'translateY(14px)', transition: 'opacity .7s ease, transform .7s cubic-bezier(.2,.8,.2,1)' }}
          >
            {/* titik */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 left-0 md:left-[12.75rem] w-4 h-4 rounded-full border-2 transition-all duration-500"
              style={{ background: on ? '#bfe3ff' : '#050507', borderColor: on ? '#bfe3ff' : 'rgba(255,255,255,.25)', boxShadow: on ? '0 0 16px rgba(120,190,255,.8)' : 'none' }}
            />
            <span className="block text-xs font-mono tracking-[0.2em] uppercase text-white/45 md:text-right pt-2 mb-3 md:mb-0">{e.year}</span>
            <div>
              <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white">{e.role}</h3>
              <div className="mt-1 text-sm md:text-base text-sky-200/70">{e.org}</div>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-white/55 max-w-2xl">{e.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {e.tags.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full border border-white/15 text-[0.7rem] font-mono text-white/60">{t}</span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Teks raksasa yang otomatis pas selebar layar
function FitText({ text }) {
  const box = useRef(null);
  const span = useRef(null);
  useEffect(() => {
    const fit = () => {
      const b = box.current, sp = span.current;
      if (!b || !sp) return;
      b.style.fontSize = '100px';
      const w = sp.getBoundingClientRect().width || 1;
      b.style.fontSize = (100 * b.clientWidth) / w + 'px';
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div
      ref={box}
      aria-hidden="true"
      className="w-full flex justify-center font-extrabold whitespace-nowrap select-none"
      style={{
        fontFamily: "'Manrope','Plus Jakarta Sans',sans-serif",
        letterSpacing: '-0.045em',
        lineHeight: 0.9,
        background: 'linear-gradient(to bottom, rgba(255,255,255,.95) 0%, rgba(255,255,255,.5) 50%, rgba(255,255,255,0) 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }}
    >
      <span ref={span} className="inline-block">{text}</span>
    </div>
  );
}

const RING_C = 2 * Math.PI * 44;
function SkillCard({ sk, i }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [num, setNum] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!shown) return;
    const delay = i * 90, dur = 1400;
    let raf, start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, Math.max(0, (t - start - delay) / dur));
      setNum(Math.round(sk.pct * (1 - Math.pow(1 - p, 3))));
      if (t - start < dur + delay) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [shown, i, sk.pct]);

  return (
    <div
      ref={ref}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity .8s ease ${i * 90}ms, transform .8s cubic-bezier(.2,.8,.2,1) ${i * 90}ms`,
      }}
    >
      <div className="group relative overflow-hidden rounded-[1.75rem] bg-white border border-black/[0.06] px-4 pt-8 pb-7 flex flex-col items-center text-center shadow-[0_10px_30px_rgba(0,0,0,.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(0,0,0,.12)]">
        {/* glow warna brand saat hover */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 50% 0%, ${sk.color}26, transparent 70%)` }} />

        {/* cincin progress + logo */}
        <div className="relative w-[6.5rem] h-[6.5rem] md:w-28 md:h-28">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="44" fill="none" stroke="#eeeeec" strokeWidth="5" />
            <circle
              cx="50" cy="50" r="44" fill="none" stroke={sk.color} strokeWidth="5" strokeLinecap="round"
              strokeDasharray={RING_C}
              strokeDashoffset={shown ? RING_C * (1 - sk.pct / 100) : RING_C}
              style={{ transition: `stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1) ${i * 90}ms` }}
            />
          </svg>
          <div className="absolute inset-[18%] transition-transform duration-500 group-hover:scale-110">{ICON[sk.icon]}</div>
        </div>

        <h3 className="relative mt-6 text-lg md:text-xl font-bold tracking-tight text-zinc-900">{sk.name}</h3>
        <p className="relative mt-1 text-xs md:text-sm text-zinc-400">{sk.note}</p>
        <div className="relative mt-4 font-mono text-sm font-semibold px-3 py-1 rounded-full" style={{ color: sk.color, background: `${sk.color}18` }}>{num}%</div>
      </div>
    </div>
  );
}

function LogoA({ className = '' }) {
  return (
    <svg viewBox={`0 0 ${A_W} ${A_H}`} className={className} fill="currentColor" aria-hidden="true">
      <path d={A_PATH} />
    </svg>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [introFinished, setIntroFinished] = useState(false);
  const [active, setActive] = useState('hero');
  const [menu, setMenu] = useState(false);
  const nameRef = useRef(null);
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const [photoLocked, setPhotoLocked] = useState(false);

  // ── STATE & REF UNTUK MUSIK ──
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'));

  // Highlight link navbar sesuai section yang sedang terlihat
  useEffect(() => {
    const ids = [...t.nav.map((n) => n.id), 'contact'];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, [t.nav]);

  // Pas-kan ukuran ANGGA supaya selalu muat ~94% lebar layar (tidak terpotong di font/ukuran layar apa pun)
  useEffect(() => {
    const fit = () => {
      const h1 = nameRef.current;
      if (!h1) return;
      h1.style.fontSize = '100px';
      const w = h1.firstElementChild.getBoundingClientRect().width || 1;
      const size = Math.min((100 * window.innerWidth * 0.94) / w, window.innerHeight * 0.42);
      h1.style.fontSize = `${size}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // Scroll-focus ala ScrollExpand: bg jadi hitam, foto jadi kartu bulat lalu melebar penuh (zoom ke wajah).
  useEffect(() => {
    const wrap = heroRef.current;
    if (!wrap) return;
    let cur = 0, target = 0, raf = 0, locked = false;
    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const smooth = (t) => t * t * (3 - 2 * t);
    const calc = () => {
      const max = Math.max(1, wrap.offsetHeight - window.innerHeight);
      target = clamp(-wrap.getBoundingClientRect().top / max);
    };
    const apply = () => {
      const card = cardRef.current;
      if (!card) return;
      const vw = window.innerWidth, vh = window.innerHeight;
      const cw = card.offsetWidth, ch = card.offsetHeight;      
      const S = Math.min(1.2, (0.96 * vw) / cw);                 
      const topY = 0.107 * vh;                                    
      const tyF = topY - (vh - ch / 2) + (S * ch) / 2;           
      const q = clamp((cur - 0.05) / 0.75), e = ease(q);
      const sc = 1 + (S - 1) * e;
      wrap.style.setProperty('--sx', cur.toFixed(4));
      wrap.style.setProperty('--cs', sc.toFixed(4));
      wrap.style.setProperty('--cty', (tyF * e).toFixed(1) + 'px');
      wrap.style.setProperty('--bgo', clamp(cur / 0.3).toFixed(3));
    };
    const loop = () => {
      raf = 0;
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0008) cur = target;
      apply();
      const l = cur > 0.03;
      if (l !== locked) { locked = l; setPhotoLocked(l); }
      if (cur !== target) raf = requestAnimationFrame(loop);
    };
    const onScroll = () => { calc(); if (!raf) raf = requestAnimationFrame(loop); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const [cursorTheme, setCursorTheme] = useState('light');
  const [coarsePointer] = useState(() => window.matchMedia?.('(pointer: coarse)').matches ?? false);
  useEffect(() => {
    const DARK = new Set(['about', 'experience', 'contact']);
    let x = window.innerWidth / 2, y = window.innerHeight / 2, raf = 0, current = 'light';
    const pick = () => {
      raf = 0;
      const section = document.elementFromPoint(x, y)?.closest?.('section, footer');
      let t = 'light';
      if (section) {
        if (section.id === 'hero') t = parseFloat(section.style.getPropertyValue('--bgo') || '0') > 0.5 ? 'dark' : 'light';
        else if (DARK.has(section.id)) t = 'dark';
      }
      if (t !== current) { current = t; setCursorTheme(t); }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(pick); };
    const onMove = (e) => { x = e.clientX; y = e.clientY; schedule(); };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', schedule); cancelAnimationFrame(raf); };
  }, []);

  const rise = (delay = 0) => ({
    opacity: introFinished ? 1 : 0,
    transform: introFinished ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity .9s ease ${introFinished ? delay : 0}ms, transform .9s cubic-bezier(.2,.8,.2,1) ${introFinished ? delay : 0}ms`,
  });

  return (
    <div className="relative min-h-screen bg-[#fafaf8] text-[#111] font-body overflow-x-clip selection:bg-black selection:text-white">
      
      {/* AUDIO ELEMENT (Tersembunyi) */}
      <audio ref={audioRef} src="/reminder.mp3" loop />

      <GlowCursor
        color={cursorTheme === 'dark' ? '#5f8bff' : '#2f55ff'}
        theme={cursorTheme}
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        quality={coarsePointer || window.innerWidth < 768 ? 'low' : 'high'}
        enabled={introFinished && !coarsePointer}
        style={{ position: 'fixed', inset: 0, zIndex: 9990, pointerEvents: 'none' }}
      />
      
      {/* ── UBAH DI SINI: AUTOPLAY MUSIK SETELAH INTRO ── */}
      {!introFinished && (
        <IntroOpening 
          onFinish={() => {
            setIntroFinished(true);
            // Nyalakan musik otomatis setelah klik intro
            if (audioRef.current) {
              audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          }} 
          oncePerSession={false} 
        />
      )}

      {/* ── NAVBAR BUBBLE ── */}
      <header
        className="fixed top-4 md:top-6 inset-x-0 z-40 px-4 md:px-10 flex items-center justify-between pointer-events-none"
        style={{
          transform: introFinished ? 'translateY(0)' : 'translateY(-140%)',
          opacity: introFinished ? 1 : 0,
          transition: 'transform 1s cubic-bezier(.2,.8,.2,1) .1s, opacity .6s ease .1s',
        }}
      >
        <a href="#hero" aria-label="Home" className="pointer-events-auto w-12 h-12 rounded-full bg-black text-white ring-1 ring-white/25 grid place-items-center shadow-lg hover:scale-105 transition-transform">
          <LogoA className="h-6 w-auto" />
        </a>

        <div className="pointer-events-auto hidden lg:block absolute left-1/2 -translate-x-1/2">
          <GooeyNav items={t.nav} activeId={active} />
        </div>

        <div className="pointer-events-auto flex items-center gap-2 md:gap-3">
          <LanguageToggle lang={lang} onToggle={toggleLang} />
          <SpecularButton href="#contact" className="hidden sm:inline-flex">
            {t.contactBtn} <span aria-hidden>↗</span>
          </SpecularButton>
          <button
            onClick={() => setMenu((m) => !m)}
            aria-label="Menu"
            className="lg:hidden w-12 h-12 rounded-full bg-white/80 backdrop-blur-xl border border-black/10 shadow-lg grid place-items-center text-lg hover:scale-105 active:scale-95 transition-all"
          >
            {menu ? '✕' : '☰'}
          </button>
        </div>

        {menu && (
          <div className="pointer-events-auto lg:hidden absolute top-16 right-4 left-4 p-2 rounded-3xl bg-white/90 backdrop-blur-xl border border-black/10 shadow-xl flex flex-col">
            {[...t.nav, { id: 'contact', label: t.contactBtn }].map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMenu(false)} className={`px-5 py-3 rounded-2xl text-sm font-semibold ${active === n.id ? 'bg-black text-white' : 'text-zinc-700'}`}>
                {n.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section id="hero" ref={heroRef} className="relative h-[200vh]">
      <div
        className="sticky top-0 isolate h-screen overflow-hidden bg-[#fafaf8]"
        style={{
          transform: 'scale(calc(1 + 0.16 * (1 - var(--intro-p, 0))))',
          willChange: 'transform',
        }}
      >
        <div className="absolute inset-0 bg-[#0e0d12] pointer-events-none" style={{ opacity: 'var(--bgo, 0)' }} />

        <div
          className="absolute inset-0 flex justify-center items-end"
          style={{
            clipPath: 'inset(calc(100% * (1 - var(--intro-p, 0))) 0 0 0)',
            filter: 'blur(calc(10px * (1 - var(--intro-p, 0))))',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 calc(100% - var(--bgo, 0) * 34%), transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 calc(100% - var(--bgo, 0) * 34%), transparent 100%)',
          }}
        >
          <div
            ref={cardRef}
            style={{
              transformOrigin: '50% 50%',
              transform: 'translate3d(0, var(--cty, 0px), 0) scale(var(--cs, 1))',
              willChange: 'transform',
            }}
          >
            <HalftoneReveal
              srcA="/kkkk.png"
              srcB="/kkkk.png"
              aspect="1024 / 1178"
              ready={introFinished}
              disabled={photoLocked}
              className="h-[64vh] md:h-[86vh]"
            />
          </div>
        </div>

        <div
          className="absolute z-10 left-5 md:left-12 top-24 md:top-[20%] max-w-[17rem] md:max-w-[24rem]"
          style={{
            opacity: 'clamp(0, calc(1 - var(--sx, 0) * 5), 1)',
            transform: 'translate3d(calc(var(--sx, 0) * -110px), 0, 0)',
          }}
        >
          <div
            className="h-[3px] rounded-full bg-black mb-4 md:mb-6 origin-left"
            style={{
              width: '3.2rem',
              transform: introFinished ? 'scaleX(1)' : 'scaleX(0)',
              transition: `transform .9s cubic-bezier(.2,.8,.2,1) ${introFinished ? 700 : 0}ms`,
            }}
          />
          <p className="text-[1.65rem] md:text-[2.35rem] leading-[1.14] font-bold tracking-[-0.03em]">
            {t.heroWords.map(([w, key], i) => (
              <span key={`${lang}-${i}`} className="inline-block mr-[0.26em]" style={{ overflow: 'visible clip', paddingBottom: '0.08em' }}>
                <span
                  className={`inline-block ${key ? 'text-black' : 'text-zinc-400'}`}
                  style={{
                    transform: introFinished ? 'translateY(0)' : 'translateY(115%)',
                    transition: `transform .9s cubic-bezier(.2,.8,.2,1) ${introFinished ? 800 + i * 60 : 0}ms`,
                  }}
                >
                  {w}
                </span>
              </span>
            ))}
          </p>
        </div>

        <div
          aria-label="Ryōiki Tenkai, Muryōkūsho"
          className="absolute z-10 right-4 md:right-14 top-24 md:top-[12%] flex gap-3 md:gap-5 select-none text-black"
          style={{
            clipPath: introFinished ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
            transition: `clip-path 2.2s cubic-bezier(.65,0,.2,1) ${introFinished ? 700 : 0}ms`,
            opacity: 'clamp(0, calc(1 - var(--sx, 0) * 5), 1)',
            transform: 'translate3d(calc(var(--sx, 0) * 110px), 0, 0)',
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              fontFamily: "'Shippori Mincho B1','Noto Serif JP','Yu Mincho','Hiragino Mincho ProN',serif",
              fontWeight: 800,
              fontSize: 'clamp(1.9rem, min(4.4vw, 5.6vh), 4.8rem)',
              letterSpacing: '0.08em',
              lineHeight: 1,
            }}
          >
            領域展開　無量空処
          </span>
          <span className="w-[2px] bg-black/80 rounded-full" aria-hidden="true" />
        </div>

        <h1
          ref={nameRef}
          aria-label="ALIM"
          className="absolute inset-x-0 bottom-[-0.07em] z-20 flex justify-center text-white mix-blend-difference select-none pointer-events-none"
          style={{
            fontFamily: "'Manrope','Plus Jakarta Sans',sans-serif",
            fontWeight: 800,
            letterSpacing: '-0.035em',
            lineHeight: 1,
            opacity: 'clamp(0, calc(1 - var(--sx, 0) * 6), 1)',
            transform: 'translate3d(0, calc(var(--sx, 0) * 22vh), 0)',
          }}
        >
          <span className="inline-flex" aria-hidden="true">
            {NAME.map((ch, i) => (
              <span key={i} className="inline-block" style={{ overflow: 'visible clip' }}>
                <span
                  className="inline-block"
                  style={{
                    transform: introFinished ? 'translateY(0)' : 'translateY(115%)',
                    transition: `transform 1.1s cubic-bezier(.2,.8,.2,1) ${introFinished ? 250 + i * 130 : 0}ms`,
                  }}
                >
                  {ch}
                </span>
              </span>
            ))}
          </span>
        </h1>
      </div>
      </section>

      {/* ── ABOUT ── */}
      <section
        id="about"
        className="relative scroll-mt-0 overflow-hidden text-white px-6 md:px-16 pt-32 md:pt-44 pb-24 md:pb-36"
        style={{ background: 'linear-gradient(to bottom, #0e0d12 0, #050507 14rem, #050507 100%)' }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.09) 1px, transparent 1px)', backgroundSize: '24px 24px', maskImage: 'radial-gradient(ellipse at 30% 45%, #000 15%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at 30% 45%, #000 15%, transparent 70%)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(closest-side, rgba(70,150,255,.25), transparent)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(closest-side, rgba(120,190,255,.22), transparent)' }} />

        <div className="relative max-w-6xl mx-auto">
          <SectionHead dark accent={t.about.headAccent} className="mb-14 md:mb-20">
            {t.about.headPrefix}
          </SectionHead>

          <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 md:gap-16 items-start">
            <Reveal delay={120}>
              <div className="space-y-6 text-lg md:text-xl leading-relaxed text-white/60 max-w-xl">
                <p>{t.about.p1}</p>
                <p>{t.about.p2}</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#work" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-black text-sm font-semibold hover:bg-sky-200 transition-colors">
                  {t.about.viewProjects} <span aria-hidden>→</span>
                </a>
                <a href="#contact" className="inline-flex items-center h-12 px-6 rounded-full border border-white/20 text-white/80 text-sm font-semibold hover:bg-white/10 hover:text-white transition-colors">
                  {t.contactBtn}
                </a>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <dl className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                {t.about.info.map((i, idx) => (
                  <div key={i.k} className={`flex items-center justify-between gap-6 px-6 py-5 ${idx ? 'border-t border-white/10' : ''}`}>
                    <dt className="text-[0.7rem] font-mono tracking-[0.2em] uppercase text-white/40">{i.k}</dt>
                    <dd className="text-sm md:text-base font-semibold text-white/90 text-right">{i.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SKILL ── */}
      <section
        id="skill"
        className="relative scroll-mt-0 overflow-hidden py-24 md:py-36 px-6 md:px-16"
        style={{ background: 'linear-gradient(to bottom, #ffffff, #f6f6f4)' }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.5]" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.07) 1px, transparent 1px)', backgroundSize: '22px 22px', maskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at center, #000 30%, transparent 75%)' }} />

        <div className="relative max-w-6xl mx-auto">
          <SectionHead accent={t.skills.accent} sub={t.skills.sub} className="mb-14 md:mb-20">
            {t.skills.head}
          </SectionHead>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {SKILLS.map((sk, i) => (
              <SkillCard
                key={sk.name}
                sk={{
                  ...sk,
                  note: t.skills.notes[sk.icon] || sk.note,
                }}
                i={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECT ── */}
      <section id="work" className="scroll-mt-0 py-24 md:py-32 px-6 md:px-16" style={{ background: 'linear-gradient(to bottom, #f6f6f4, #e7e7e4)' }}>
        <div className="max-w-6xl mx-auto">
          <SectionHead
            accent={t.projects.accent}
            className="mb-10 md:mb-14"
            right={
              <a href="#work" className="inline-flex items-center gap-3 pl-6 pr-1.5 h-12 rounded-full bg-zinc-900 text-white text-sm font-semibold hover:bg-sky-600 transition-colors">
                {t.projects.viewAll}
                <span className="w-9 h-9 rounded-full bg-white text-zinc-900 grid place-items-center text-base">→</span>
              </a>
            }
          >
            {t.projects.head}
          </SectionHead>

          <div className="grid md:grid-cols-2 gap-5 md:gap-6">
            {t.projects.items.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 120}>
                <article className="group cursor-pointer flex flex-col justify-between rounded-[1.75rem] bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,.06)] hover:shadow-[0_18px_40px_rgba(0,0,0,.1)] transition-shadow h-full">
                  <div>
                    <div className="h-56 md:h-64 rounded-2xl overflow-hidden">
                      {p.img ? <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <Mock tone={i} />}
                    </div>
                    <div className="px-2 pt-5 pb-2">
                      <h3 className="text-lg md:text-xl font-bold leading-snug text-zinc-900 mb-2">{p.title}</h3>
                      
                      {p.desc && (
                        <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3 mb-4">
                          {p.desc}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.tags.map((tag) => (
                          <span key={tag} className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[0.65rem] font-semibold text-sky-700">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-2 pt-2 pb-3 flex items-center gap-3">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-semibold hover:bg-sky-600 transition-colors">
                        Live Demo
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 rounded-xl border border-zinc-200 text-zinc-700 text-sm font-semibold hover:bg-zinc-50 transition-colors">
                        GitHub
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="scroll-mt-0 bg-white py-24 md:py-36 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-16 mb-8 md:mb-12">
          <SectionHead
            accent={t.gallery.accent}
            sub={t.gallery.sub}
          >
            {t.gallery.head}
          </SectionHead>
        </div>

        <div className="w-full h-[560px] md:h-[640px] relative">
          <FlexCarousel
            items={t.gallery.items}
            preset="liquid"
            intro="rise"
            cardHeight={0.55}
            gap={16}
            radius={18}
            squeeze={0.2}
            focusOnClick
            captions
            autoplay
            interval={4}
          />
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="scroll-mt-0 relative overflow-hidden text-white bg-[#050507] px-6 md:px-16 py-24 md:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/3 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(closest-side, rgba(70,150,255,.22), transparent)' }} />
        <div className="relative max-w-6xl mx-auto">
          <SectionHead dark accent={t.experience.accent} sub={t.experience.sub} className="mb-12 md:mb-16">
            {t.experience.head}
          </SectionHead>

          <ExperienceTimeline items={t.experience.items} />
        </div>
      </section>

      {/* ── CONTACT / FOOTER ── */}
      <footer id="contact" className="relative overflow-hidden bg-[#050507] text-white border-t border-white/10 px-6 md:px-16 pt-24 md:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[46rem] h-[26rem] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(closest-side, rgba(70,150,255,.28), transparent)' }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)', backgroundSize: '24px 24px', maskImage: 'radial-gradient(ellipse at 50% 0%, #000 10%, transparent 65%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, #000 10%, transparent 65%)' }} />

        <div className="relative max-w-6xl mx-auto">
          <Reveal>
            <h2 className="text-5xl sm:text-6xl md:text-[5.5rem] font-extrabold tracking-[-0.04em] leading-[1.02]" style={{ fontFamily: "'Manrope','Plus Jakarta Sans',sans-serif" }}>
              {t.footer.ctaHead1}<br />
              <span className="italic font-semibold text-transparent bg-clip-text pr-1" style={ACCENT_DARK}>{t.footer.ctaAccent}</span>
            </h2>
            <p className="mt-6 text-base md:text-lg text-white/55 max-w-xl">
              {t.footer.ctaSub}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="mailto:alimafandi08@gmail.com" className="inline-flex items-center gap-3 h-14 pl-8 pr-2 rounded-full bg-white text-black font-semibold hover:bg-sky-200 transition-colors">
                alimafandi08@gmail.com
                <span className="w-10 h-10 rounded-full bg-black text-white grid place-items-center">↗</span>
              </a>
              <a href="#hero" className="inline-flex items-center h-14 px-8 rounded-full border border-white/20 text-white/80 font-semibold hover:bg-white/10 hover:text-white transition-colors">
                {t.footer.backToTop}
              </a>
            </div>
          </Reveal>

          <div className="mt-20 md:mt-28 grid sm:grid-cols-3 gap-10 border-t border-white/10 pt-12">
            <div>
              <h4 className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-white/35 mb-5">{t.footer.menuTitle}</h4>
              <ul className="space-y-3">
                {t.nav.map((n) => (
                  <li key={n.id}><a href={`#${n.id}`} className="text-white/70 hover:text-white transition-colors">{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-white/35 mb-5">{t.footer.socialTitle}</h4>
              <ul className="space-y-3">
                {[['GitHub', '#'], ['LinkedIn', 'www.linkedin.com/in/alim-afandi-2a54ab371'], ['Instagram', '']].map(([l, u]) => (
                  <li key={l}><a href={u} className="group inline-flex items-center gap-1.5 text-white/70 hover:text-white transition-colors">{l} <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all">↗</span></a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[0.7rem] font-mono tracking-[0.25em] uppercase text-white/35 mb-5">{t.footer.contactTitle}</h4>
              <ul className="space-y-3 text-white/70">
                <li>alimafandi08@gmail.com</li>
                <li>Indonesia</li>
                <li className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,.8)]" /> {t.footer.status}</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/35">
            <span>{t.footer.rights}</span>
            <span>{t.footer.madeWith}</span>
          </div>
        </div>

        <div className="relative mt-10 md:mt-14 -mb-[0.04em] pointer-events-none">
          <FitText text="ALIM DEV" />
        </div>
      </footer>

      {/* ── TOMBOL MUSIK MELAYANG ── */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[99999] w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white grid place-items-center hover:scale-110 transition-transform shadow-lg"
        aria-label="Toggle Music"
        title={isPlaying ? "Matikan Musik" : "Nyalakan Musik"}
      >
        {isPlaying ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M6 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h2l5-5v14l-5-5z" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        )}
      </button>

    </div>
  );
}