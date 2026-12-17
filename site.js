const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const sun = themeButton.innerHTML;
const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
const english = root.lang === 'en';

function setTheme(theme) {
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  themeButton.innerHTML = theme === 'dark' ? sun : moon;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
  try { localStorage.setItem('portfolio_theme_v2', theme); } catch {}
}

let theme;
try { theme = localStorage.getItem('portfolio_theme_v2'); } catch {}
setTheme(theme === 'dark' ? 'dark' : 'light');
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

const toast = document.querySelector('#toast');
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

document.querySelector('#btn-email').addEventListener('click', async () => {
  const address = 'zhmingrui2025@lzu.edu.cn';
  const label = document.querySelector('#email-label');
  label.textContent = address;
  try {
    await navigator.clipboard.writeText(address);
    showToast(english ? 'Email copied' : '邮箱已复制');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(label);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    showToast(english ? 'Select and copy the address' : '请手动复制邮箱');
  }
});
document.querySelector('#btn-print').addEventListener('click', () => window.print());
