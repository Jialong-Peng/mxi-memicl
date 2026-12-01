const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101513' : '#fafbfa';
}
try { if (localStorage.getItem('mxi-memicl-theme') === 'dark') setTheme('dark'); } catch {}
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('mxi-memicl-theme', theme); } catch {}
});

const navLinks = [...document.querySelectorAll('.contents a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
function updateNavigation() {
  const offset = window.innerWidth <= 800 ? 155 : 130;
  let active = sections[0];
  for (const section of sections) if (section.getBoundingClientRect().top <= offset) active = section;
  for (const link of navLinks) {
    if (link.getAttribute('href') === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
let queued = false;
window.addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { updateNavigation(); queued = false; });
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

const copyButton = document.querySelector('#copy-citation');
copyButton.addEventListener('click', async () => {
  const text = document.querySelector('#bibtex').textContent.trim();
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Citation copied to clipboard.';
    copyButton.textContent = 'Copied';
    setTimeout(() => { copyButton.textContent = 'Copy citation'; }, 2500);
  } catch {
    status.textContent = 'Copy is unavailable in this browser. Select the citation text or download the .bib file.';
  }
});
