gsap.registerPlugin(ScrollTrigger);

/* ── CANVAS PARTICLE BG ── */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [], mouse = {x: -999, y: -999};

function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize(); window.addEventListener('resize', resize);

function Particle() {
  this.reset = function() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.size = Math.random() * 1.5 + 0.3;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '0,245,255' : '155,48,255';
  };
  this.reset();
  this.update = function() {
    this.x += this.speedX; this.y += this.speedY;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    const dx = mouse.x - this.x, dy = mouse.y - this.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 120) { this.x -= dx * 0.01; this.y -= dy * 0.01; }
  };
  this.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  };
}

for (let i = 0; i < 120; i++) { const p = new Particle(); particles.push(p); }

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i+1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d = Math.sqrt(dx*dx + dy*dy);
      if (d < 90) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${0.06 * (1 - d/90)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateBG() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateBG);
}
animateBG();

window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

/* ── CUSTOM CURSOR ── */
const outer = document.getElementById('cursor-outer');
const inner = document.getElementById('cursor-inner');
let mx = 0, my = 0, ox = 0, oy = 0;

window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
window.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
window.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));

function tickCursor() {
  ox += (mx - ox) * 0.12;
  oy += (my - oy) * 0.12;
  inner.style.left = mx + 'px'; inner.style.top = my + 'px';
  outer.style.left = ox + 'px'; outer.style.top = oy + 'px';
  requestAnimationFrame(tickCursor);
}
tickCursor();

document.querySelectorAll('a,button,.glass-card,.lb-row,.nav-btn').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ── HERO ENTRANCE ── */
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('#main-nav', { y: -80, opacity: 0, duration: 1 })
  .from('.hero-eyebrow', { y: 30, opacity: 0, duration: 0.8 }, '-=0.4')
  .from('#hw1', { y: 80, opacity: 0, duration: 0.9 }, '-=0.5')
  .from('#hw2', { y: 80, opacity: 0, duration: 0.9 }, '-=0.6')
  .from('#hw3', { y: 80, opacity: 0, duration: 0.9 }, '-=0.6')
  .from('.hero-sub', { y: 30, opacity: 0, duration: 0.7 }, '-=0.4')
  .from('.hero-btns', { y: 30, opacity: 0, duration: 0.7 }, '-=0.4')
  .from('.hero-stats .stat', { y: 30, opacity: 0, duration: 0.6, stagger: 0.15 }, '-=0.3');

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, suffix) {
  gsap.to({ val: 0 }, {
    val: target, duration: 2.5, ease: 'power2.out',
    onUpdate: function() { el.textContent = Math.round(this.targets()[0].val) + (suffix || ''); }
  });
}
ScrollTrigger.create({
  trigger: '.hero-stats',
  start: 'top 85%',
  once: true,
  onEnter: () => {
    document.querySelectorAll('.stat-num').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target), el.dataset.target >= 100 ? '+' : 'M');
    });
  }
});

/* ── SCROLL REVEAL ── */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.to(el, {
    y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  });
});
gsap.utils.toArray('.reveal-left').forEach(el => {
  gsap.to(el, {
    x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  });
});
gsap.utils.toArray('.reveal-right').forEach(el => {
  gsap.to(el, {
    x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  });
});
gsap.utils.toArray('.reveal-scale').forEach(el => {
  gsap.to(el, {
    scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.7)',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  });
});

/* ── NAV SHRINK ON SCROLL ── */
ScrollTrigger.create({
  start: 'top -80',
  onUpdate: self => {
    document.getElementById('main-nav').style.padding = self.isActive ? '12px 60px' : '20px 60px';
  }
});

/* ── PIN SECTION ── */
const steps = [
  { stepEl: 'pstep-0', cards: [{ id: 'pcard-1', r: '-4deg', tx: '-30px', ty: '0px', z: 3 }, { id: 'pcard-2', r: '2deg', tx: '10px', ty: '-10px', z: 2 }, { id: 'pcard-3', r: '7deg', tx: '40px', ty: '-20px', z: 1 }] },
  { stepEl: 'pstep-1', cards: [{ id: 'pcard-2', r: '-2deg', tx: '-20px', ty: '0px', z: 3 }, { id: 'pcard-1', r: '4deg', tx: '20px', ty: '-10px', z: 2 }, { id: 'pcard-3', r: '8deg', tx: '50px', ty: '-20px', z: 1 }] },
  { stepEl: 'pstep-2', cards: [{ id: 'pcard-3', r: '-3deg', tx: '-10px', ty: '0px', z: 3 }, { id: 'pcard-2', r: '3deg', tx: '20px', ty: '-10px', z: 2 }, { id: 'pcard-1', r: '9deg', tx: '50px', ty: '-20px', z: 1 }] }
];

let currentStep = 0;

function goToStep(i) {
  if (i === currentStep) return;
  const prev = document.getElementById(steps[currentStep].stepEl);
  const next = document.getElementById(steps[i].stepEl);
  gsap.to(prev, { opacity: 0, y: i > currentStep ? -40 : 40, duration: 0.4, ease: 'power2.in', onComplete: () => { prev.classList.remove('active'); } });
  gsap.fromTo(next, { opacity: 0, y: i > currentStep ? 40 : -40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.2, onStart: () => next.classList.add('active') });

  steps[i].cards.forEach(c => {
    gsap.to(document.getElementById(c.id), { rotation: c.r, x: c.tx, y: c.ty, zIndex: c.z, duration: 0.8, ease: 'power3.out' });
  });

  document.querySelectorAll('.pin-dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
  currentStep = i;
}

ScrollTrigger.create({
  trigger: '#pin-section',
  start: 'top top',
  end: 'bottom bottom',
  onUpdate: self => {
    const p = self.progress;
    if (p < 0.33) goToStep(0);
    else if (p < 0.66) goToStep(1);
    else goToStep(2);
  }
});

/* ── MARQUEE ── */
const items = ['Void Dominion','Shadow Realm','Chrome Circuit','Iron Protocol','Nexus Arena','Battle Royale X','Drift Masters','Cyber Siege','Star Forge','Dark Protocol'];
const track = document.getElementById('marquee-track');
const html = items.map(t => `<span class="marquee-item"><span class="marquee-dot"></span>${t}</span>`).join('');
track.innerHTML = html + html;

/* ── TOURNAMENT COUNTDOWN ── */
let end = new Date(); end.setDate(end.getDate() + 14); end.setHours(end.getHours() + 8, 22, 0);
function tick() {
  const now = new Date(); const diff = end - now;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('t-days').textContent = String(d).padStart(2,'0');
  document.getElementById('t-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('t-mins').textContent = String(m).padStart(2,'0');
  document.getElementById('t-secs').textContent = String(s).padStart(2,'0');
}
tick(); setInterval(tick, 1000);

/* ── GLASS CARD TILT ── */
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    const rx = (e.clientY - cy) / rect.height * 10;
    const ry = (e.clientX - cx) / rect.width * -10;
    card.style.transform = `translateY(-8px) scale(1.01) perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── FEATURE CARDS STAGGER ── */
gsap.utils.toArray('.feature-card').forEach((card, i) => {
  ScrollTrigger.create({
    trigger: card,
    start: 'top 90%',
    once: true,
    onEnter: () => gsap.fromTo(card, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: i * 0.1, ease: 'power3.out' })
  });
});

/* ── LB ROW STAGGER ── */
gsap.utils.toArray('.lb-row').forEach((row, i) => {
  ScrollTrigger.create({
    trigger: row, start: 'top 90%', once: true,
    onEnter: () => gsap.fromTo(row, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, delay: i * 0.08, ease: 'power3.out' })
  });
});