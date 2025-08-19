const htmlEl = document.documentElement;

function setTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  try { localStorage.setItem('ds-theme', theme); } catch {}
  const icon = document.querySelector('#themeToggleBtn md-icon');
  if (icon) icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
}

function initTheme() {
  const saved = (() => { try { return localStorage.getItem('ds-theme'); } catch { return null; } })();
  if (saved === 'dark' || saved === 'light') {
    setTheme(saved);
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
}

function bindThemeControls() {
  const toggleBtn = document.getElementById('themeToggleBtn');
  const switchEl = document.getElementById('themeSwitch');
  const input = document.getElementById('primaryColorInput');

  toggleBtn?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (switchEl) switchEl.selected = next === 'dark';
  });

  if (switchEl) {
    switchEl.addEventListener('change', () => {
      setTheme(switchEl.selected ? 'dark' : 'light');
    });
  }

  if (input) {
    input.addEventListener('input', () => {
      document.documentElement.style.setProperty('--md-sys-color-primary', input.value);
    });
  }
}

function bindNav() {
  const tabs = document.querySelector('md-tabs');
  const panels = Array.from(document.querySelectorAll('.panel'));
  tabs?.addEventListener('change', (e) => {
    const active = e.target.activeTab?.id?.replace('tab', 'panel');
    panels.forEach((el) => el.classList.toggle('active', el.id === active));
  });

  const menuBtn = document.getElementById('menuBtn');
  const sidebar = document.getElementById('sidebar');
  menuBtn?.addEventListener('click', () => sidebar?.classList.toggle('open'));
}

initTheme();
bindThemeControls();
bindNav();

