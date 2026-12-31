document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.site-panel');

  navButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.dataset.target;
      const targetPanel = document.getElementById(targetId);

      // If this button is already active, close the panel (toggle behavior)
      if (button.classList.contains('active')) {
        button.classList.remove('active');
        if (targetPanel) targetPanel.classList.remove('active');
        return;
      }

      // Otherwise: deactivate all
      navButtons.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Activate the chosen one
      button.classList.add('active');
      if (targetPanel) {
        targetPanel.classList.add('active');

        // Lazy-load iframe on first open
        const iframe = targetPanel.querySelector('iframe');
        if (iframe && !iframe.src) {
          iframe.src = iframe.dataset.src;
        }
      }
    });
  });
});
