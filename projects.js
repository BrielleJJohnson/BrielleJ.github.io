document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('project-carousel');
  if (!carousel) return;

  const cards = Array.from(carousel.querySelectorAll('.card'));
  const zoneLeft = carousel.querySelector('.carousel-zone-left');
  const zoneRight = carousel.querySelector('.carousel-zone-right');
  const N = cards.length;
  let center = 0;


  function render() {
    cards.forEach((card, i) => {
      let offset = i - center;
      // Math to handle looping correctly
      if (offset > N / 2) offset -= N;
      if (offset < -N / 2) offset += N;

      let slot;
      if (offset === 0) slot = 'center';
      else if (offset === -1) slot = 'left';
      else if (offset === 1) slot = 'right';
      else slot = 'hidden';

      card.dataset.slot = slot;
    });
  }

  function next() {
    center = (center + 1) % N;
    render();
  }
  function prev() {
    center = (center - 1 + N) % N;
    render();
  }

  // 2-Second Hover Logic
  function armAdvance(zone, action) {
    let timer = null;
    let holdInterval = null;

    const clearAll = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (holdInterval) {
        clearInterval(holdInterval);
        holdInterval = null;
      }
    };

    zone.addEventListener('mouseenter', () => {
      timer = setTimeout(() => {
        action();
        // If they keep hovering, keep flipping every 2 seconds
        holdInterval = setInterval(action, 2000);
      }, 2000);
    });

    zone.addEventListener('mouseleave', clearAll);
    zone.addEventListener('click', () => {
      clearAll();
      action();
    });
  }

  armAdvance(zoneRight, next);
  armAdvance(zoneLeft, prev);

  // Initial render
  render();
});
