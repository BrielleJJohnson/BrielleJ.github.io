// Get the toggle button
const toggleBtn = document.getElementById('theme-toggle');

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const setPressed = (isDark) => {
    toggleBtn.setAttribute('aria-pressed', String(isDark));
  };

  // Initialize on load
  setPressed(root.getAttribute('data-theme') === 'dark');

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setPressed(next === 'dark');
  });
});
