// Intersection Observer for reveal-on-scroll
(function() {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Optional: unobserve to prevent re-trigger
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  // Timeline: activate glow when steps enter viewport
  const timelineObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-active');
        timelineObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.5 });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
    document.querySelectorAll('.timeline__step').forEach((step) => timelineObserver.observe(step));
  });
})();

// Optional tilt effect for portfolio cards (subtle)
(function() {
  const MAX_TILT = 6; // degrees
  function handleMove(event) {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width; // 0..1
    const y = (event.clientY - rect.top) / rect.height; // 0..1
    const tiltX = (0.5 - y) * MAX_TILT;
    const tiltY = (x - 0.5) * MAX_TILT;
    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  }
  function resetTilt(event) {
    const card = event.currentTarget;
    card.style.transform = '';
  }
  document.addEventListener('DOMContentLoaded', () => {
    // Opt-in tilt via data attribute to avoid combining hover effects unintentionally
    document.querySelectorAll('.portfolio-card[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', handleMove);
      card.addEventListener('mouseleave', resetTilt);
    });
  });
})();
