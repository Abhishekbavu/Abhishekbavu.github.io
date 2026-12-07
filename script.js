const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const canHover = matchMedia('(hover:hover)').matches;

/* Typing effect */
const words = ['machine learning models','data-driven solutions','clean, efficient code','tools people can use'];
const typed = $('#typed');
let w = 0, c = 0, del = false;
(function type(){
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if(!del && c++ === word.length){ del = true; return setTimeout(type, 1500); }
  if(del && c-- === 0){ del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 32 : 70);
})();

/* Scroll reveal (staggered per row) + counters */
const countUp = el => {
  const t = +el.dataset.count; let n = 0;
  const step = () => { n += .12; el.textContent = Math.min(t, Math.ceil(n)); if(n < t) setTimeout(step, 70); };
  step();
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-count]', e.target).forEach(countUp);
  io.unobserve(e.target);
}), { threshold: .14 });
$$('.reveal').forEach(el => {
  const sibs = $$('.reveal', el.parentElement).filter(s => s.parentElement === el.parentElement);
  el.style.transitionDelay = sibs.indexOf(el) * 90 + 'ms';
  io.observe(el);
  el.addEventListener('transitionend', () => el.style.transitionDelay = '', { once: true });
});

/* Nav: scrolled state, progress, active link, back-to-top */
const nav = $('#nav'), bar = $('#progress'), toTop = $('#totop');
const links = $$('#menu a[href^="#"]');
const secs = links.map(a => $(a.getAttribute('href')));
const onScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (y / h * 100) + '%';
  nav.classList.toggle('scrolled', y > 20);
  toTop.classList.toggle('show', y > 600);
  let cur = 0;
  secs.forEach((s, i) => { if(y + 180 >= s.offsetTop) cur = i; });
  if(innerHeight + y >= document.documentElement.scrollHeight - 4) cur = secs.length - 1;
  links.forEach((a, i) => a.classList.toggle('active', i === cur));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* Mobile menu */
const menu = $('#menu');
$('#burger').onclick = () => menu.classList.toggle('open');
links.forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

if(canHover){
  /* Portrait drifts gently with the mouse */
  const hero = $('#home'), portrait = $('.portrait');
  hero.addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    portrait.style.transform = `translate(${x * -12}px,${y * -12}px)`;
  });
  hero.addEventListener('mouseleave', () => portrait.style.transform = '');

  /* 3D tilt on cards */
  $$('.tilt').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });

  /* Magnetic buttons */
  $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
    });
    b.addEventListener('mouseleave', () => b.style.transform = '');
  });
}

/* Copy email */
const toast = $('#toast');
$('#copyMail').onclick = async e => {
  try { await navigator.clipboard.writeText(e.currentTarget.dataset.copy); } catch {}
  toast.textContent = 'Email copied to clipboard';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
};

$('#year').textContent = new Date().getFullYear();
