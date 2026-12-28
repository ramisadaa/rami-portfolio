const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'فتح القائمة');
  };

  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
  });

  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// The typing and shooting-star details are adapted from Rami's original page.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const typewriter = document.querySelector('[data-typewriter]');
const phrases = ['مطور ويب متكامل', 'مطور تطبيقات سطح مكتب', 'أبني حلولًا رقمية عملية'];
if (typewriter && !reduceMotion) {
  typewriter.textContent = '';
  let phrase = 0, character = 0, deleting = false;
  function typeNext() {
    const current = phrases[phrase];
    character += deleting ? -1 : 1;
    typewriter.textContent = current.slice(0, character);
    let delay = deleting ? 42 : 86;
    if (!deleting && character === current.length) { deleting = true; delay = 1900; }
    else if (deleting && character === 0) { deleting = false; phrase = (phrase + 1) % phrases.length; delay = 350; }
    window.setTimeout(typeNext, delay);
  }
  typeNext();
}

const progress = document.querySelector('.scroll-progress span');
function updateProgress() {
  if (!progress) return;
  const available = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

const spaceBackground = document.querySelector('.space-background');
function createShootingStar() {
  if (!spaceBackground || reduceMotion || document.hidden) return;
  const star = document.createElement('span');
  star.className = 'shooting-star';
  star.setAttribute('aria-hidden', 'true');
  const movesToRight = Math.random() >= .5;
  const top = 6 + Math.random() * 48;
  const left = movesToRight ? 2 + Math.random() * 42 : 55 + Math.random() * 34;
  const angle = movesToRight ? 18 + Math.random() * 18 : 144 + Math.random() * 18;
  const length = 90 + Math.random() * 95;
  const distance = Math.max(280, window.innerWidth * (.28 + Math.random() * .18));
  star.style.setProperty('--shooting-top', `${top}vh`);
  star.style.setProperty('--shooting-left', `${left}vw`);
  star.style.setProperty('--shooting-angle', `${angle}deg`);
  star.style.setProperty('--shooting-length', `${length}px`);
  star.style.setProperty('--shooting-distance', `${distance}px`);
  spaceBackground.appendChild(star);
  window.setTimeout(() => star.remove(), 1900);
}
if (spaceBackground && !reduceMotion) {
  window.setTimeout(() => {
    createShootingStar();
    window.setInterval(createShootingStar, 10000);
  }, 3500);
}

