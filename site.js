(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const menu = $('.menu');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    $('.topbar').classList.toggle('expanded', open);
  }
  menu.hidden = false;
  menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      showMenu(false);
      menu.focus();
    }
  });
  $('.topbar').addEventListener('focusout', event => {
    if (!$('.topbar').contains(event.relatedTarget)) showMenu(false);
  });
  root.classList.add('enhanced');

  // Show all examples without scripting. With scripting the longest one
  // reserves its space so the rest of the page stays put when switching.
  function selector(group, region, onSelect) {
    const buttons = [...group.querySelectorAll('button')];
    const items = [...region.querySelectorAll('p')];
    function choose(i) {
      buttons.forEach((button, j) => {
        button.setAttribute('aria-pressed', String(i === j));
        items[j].setAttribute('aria-hidden', String(i !== j));
      });
      onSelect?.(i);
    }
    buttons.forEach((button, i) => {
      button.onclick = () => choose(i);
      button.onkeydown = event => {
        const n = buttons.length;
        const next = {ArrowRight:(i+1)%n, ArrowLeft:(i+n-1)%n, Home:0, End:n-1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        buttons[next].focus();
        choose(next);
      };
    });
    region.dataset.selectable = '';
    group.hidden = false;
    choose(buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true'));
  }
  let month = 2;
  selector($('.dates'), $('.memories'), index => { month = index; });
  selector($('.steps'), $('.examples'));

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = $('.motion');
  const track = $('.trajectory path');
  const length = track.getTotalLength();
  const spark = $('.traveler');
  const gravity = $('.gravity');
  const paint = liquid(gravity);
  let stopped = reduced.matches;
  let frame, last, elapsed = 0;
  const visible = new Set();
  function render(now) {
    const dt = last ? Math.min(80, now - last) : 40;
    if (dt >= 1000 / 25 || stopped) {
      last = now;
      if (!stopped) elapsed += dt / 1000;
      if (stopped || visible.has(track.parentElement)) {
        const point = track.getPointAtLength(length * (.63 + .16 * Math.sin(.18 * elapsed)));
        spark.style.transform = 'translate(' + point.x + 'px,' + point.y + 'px)';
      }
      if (stopped || visible.has(gravity)) paint?.(elapsed, dt, stopped);
    }
    if (!stopped && visible.size && !document.hidden) frame = requestAnimationFrame(render);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    last = 0;
    if (stopped) render(0);
    else if (visible.size && !document.hidden) frame = requestAnimationFrame(render);
  }
  function setPaused(paused) {
    stopped = paused;
    root.classList.toggle('paused', paused);
    root.classList.toggle('playing', !paused);
    motion.title = paused ? 'Play motion' : 'Pause motion';
    motion.setAttribute('aria-label', motion.title);
    motion.querySelector('use').setAttribute('href', paused ? '#play' : '#pause');
    refresh();
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    refresh();
  }, {rootMargin:'120px'});
  observer.observe(track.parentElement);
  if (paint) observer.observe(gravity);
  document.addEventListener('visibilitychange', refresh);
  motion.hidden = false;
  motion.onclick = () => setPaused(!stopped);
  reduced.addEventListener('change', event => setPaused(event.matches));
  setPaused(stopped);

  // A field of four moving masses. Its surface normals catch two lights
  // from opposite sides, with a thin translucent rim around each drop.
  function liquid(container) {
    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width = 430, h = canvas.height = 258;
    const img = ctx.createImageData(w,h);
    const pixels = img.data;
    const {sin, cos, sqrt, max, min, exp} = Math;
    let px = .5, py = .5, touch = false, release = 0, mx = .5, my = .5, force = 0, stage = month;
    function attract(event) {
      const rect = canvas.getBoundingClientRect();
      px = (event.clientX - rect.left) / rect.width;
      py = (event.clientY - rect.top) / rect.height;
      touch = true;
      release = performance.now() + 530;
    }
    canvas.addEventListener('pointermove', attract);
    canvas.addEventListener('pointerdown', attract);
    for (const type of ['pointerleave','pointercancel','pointerup']) {
      canvas.addEventListener(type, () => { touch = false; });
    }
    const noise = Float32Array.from({length:w*h}, () => (Math.random() - .5)*3.5);
    return (time, dt, freeze) => {
      const ease = freeze ? 0 : 1-exp(-dt/210);
      mx += (px-mx)*ease;
      my += (py-my)*ease;
      force += ((touch || performance.now() < release ? 1 : 0)-force)*ease;
      stage += (month-stage)*ease;
      const t = time*.64;
      const spread = 1.32 - .215*stage;
      const x1 = 208+30*sin(t*.67)+force*(mx-.5)*80;
      const y1 = 131+14*cos(t*.85)+force*(my-.5)*52;
      const x2 = 209+spread*(102+52*cos(t))*(1-force)+force*(mx-.5)*272;
      const y2 = 132+spread*48*sin(t-1.5)*(1-force)+force*(my-.5)*160;
      const x3 = 206-spread*(96+42*sin(t*1.15+.8));
      const y3 = 126+41*cos(t*1.3+.2);
      const x4 = 228+spread*119*sin(.61*t-.68);
      const y4 = 132-75*cos(.9*t);
      const radius = (54+stage*7+4*sin(t))**2;
      for (let y=0, i=0; y<h; y++) {
        const dy1=y-y1,dy2=y-y2,dy3=y-y3,dy4=y-y4;
        const v1=dy1*dy1+1,v2=dy2*dy2+1,v3=dy3*dy3+1,v4=dy4*dy4+1;
        for (let x=0; x<w; x++,i+=4) {
          const dx1=x-x1,dx2=x-x2,dx3=x-x3,dx4=x-x4;
          const d1=dx1*dx1+v1,d2=dx2*dx2+v2,d3=dx3*dx3+v3,d4=dx4*dx4+v4;
          const a=radius/d1,b=1180/d2,c=930/d3,d=180/d4;
          const f=a+b+c+d;
          const edge=min(1,x/42,(w-x)/42,y/35,(h-y)/35);
          if (f<.99) {
            pixels[i]=210; pixels[i+1]=88; pixels[i+2]=116;
            pixels[i+3]=edge*f*f*87;
            continue;
          }
          const ax=a/d1,bx=b/d2,cx=c/d3,dx=d/d4;
          const nx=ax*dx1+bx*dx2+cx*dx3+dx*dx4;
          const ny=ax*dy1+bx*dy2+cx*dy3+dx*dy4;
          const scale=1/sqrt((nx*nx+ny*ny)*f+.000018*f*f);
          const u=nx*scale,v=ny*scale;
          const z=sqrt(max(0,1-u*u-v*v));
          const key=max(0,-.65*u-.65*v+.39*z);
          const back=max(0,.52*u+.81*v+.27*z);
          const band=sin(6*u+4*v+z*5+t*.55);
          const amber=max(0,.49-.35*u-.32*v+.16*band-.25*z);
          const glint=161*key**21 + 127*back**18 + 153*max(0,1-z)**3 + noise[i>>2];
          pixels[i]=32+179*amber+94*key+back*82+glint;
          pixels[i+1]=21+51*amber+67*key+back*75+glint;
          pixels[i+2]=46+29*amber+45*key+back*145+glint;
          pixels[i+3]=edge*min(255,87+(f-.99)*7200);
        }
      }
      ctx.putImageData(img,0,0);
      container.querySelector('.fallback-orb').hidden = true;
    };
  }
})();
