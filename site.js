{
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // Slow celestial parallax on the home hero. Off under reduced motion.
  const art = document.querySelector('.hero-art');
  if (art) {
    let queued = false;
    const move = () => {
      queued = false;
      if (still.matches) { art.style.transform = ''; return; }
      const y = Math.min(window.scrollY, window.innerHeight);
      art.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, {passive: true});
    move();
  }

  // The Engine stages are native <details>, so they work without script.
  // With script, the CRT screen mirrors whichever stage is open.
  const screen = document.querySelector('.crt-screen');
  const stages = [...document.querySelectorAll('.stage')];
  if (screen && stages.length) {
    const command = screen.querySelector('[data-command]');
    const step = screen.querySelector('[data-step]');
    const show = (stage) => {
      const index = stages.indexOf(stage);
      command.textContent = `> ${stage.dataset.command}`;
      step.textContent = `stage ${index + 1} of ${stages.length}`;
    };
    for (const stage of stages) {
      stage.addEventListener('toggle', () => {
        if (stage.open) show(stage);
        else if (!stages.some(s => s.open)) { command.textContent = '> engine'; step.textContent = 'pick a stage'; }
      });
    }
    const open = stages.find(s => s.open);
    if (open) show(open);
  }
}
