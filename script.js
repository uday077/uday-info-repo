const root = document.documentElement;
const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');
const theme = document.querySelector('#theme');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:920px)').addEventListener('change', () => setMenu(false));

function useDarkMode(dark) {
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
try { useDarkMode(localStorage.getItem('uday-theme') === 'dark'); } catch {}
theme.addEventListener('click', () => {
  useDarkMode(!root.classList.contains('dark'));
  try { localStorage.setItem('uday-theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch {}
});

const clock = document.querySelector('#local-time');
const india = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit'
});
function updateTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = india.format(now) + ' IST';
}
updateTime();
setInterval(updateTime, 15000);

const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
function updateNavigation() {
  const nearEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 3;
  const current = nearEnd ? sections.at(-1) : sections.findLast(section => section.getBoundingClientRect().top <= 140);
  links.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
updateNavigation();
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
