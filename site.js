// On narrow screens the links stay visible until the menu is wired up.
const menu = document.querySelector('.menu');
const header = document.querySelector('.masthead');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
menu.hidden = false;

// Visitors control the scene changes. The text stays still.
const scenes = document.querySelectorAll('.landscape img');
const controls = document.querySelector('.scene-bar');
let scene = 0;
controls.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => {
    scenes[scene].classList.remove('active');
    scene = (scene + (index ? 1 : -1) + scenes.length) % scenes.length;
    scenes[scene].classList.add('active');
    controls.querySelector('b').textContent = String(scene + 1).padStart(2, '0');
    controls.style.setProperty('--offset', scene * 100 + '%');
  });
});
controls.hidden = false;

// Mirror the selected workflow on the CRT.
const screenFace = document.querySelector('.screen');
const stages = [...document.querySelectorAll('.stages details')];
const signals = [
  'M0 20h21l6-5 8 10 9-14 8 20 10-16 9 7 8-20 10 35 11-23 8 6h32',
  'M0 20h12V6h15v28h14V6h15v28h14V6h15v28h14V6h15v14h26',
  'M0 20h20l12-14h26l18 28h33l14-14h17M20 20l12 14h26L76 6h33l14 14',
  'M0 34h12l14-10 14 5 22-17 19 12 22-16 13 5 16-9h8'
];
const caption = document.querySelector('.monitor figcaption');
const outputs = ['Opening line', 'Shot list', 'Review queue', 'Next brief'];
function displayStage(index) {
  stages.forEach((stage, i) => {
    stage.open = i === index;
    const summary = stage.querySelector('summary');
    if (stage.open) summary.setAttribute('aria-disabled', 'true');
    else summary.removeAttribute('aria-disabled');
  });

  const active = stages[index];
  screenFace.querySelector('span').textContent = '> ' + active.dataset.command;
  const path = screenFace.querySelector('path');
  path.setAttribute('d', signals[index]);
  if (path.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    path.animate({ strokeDashoffset: [1, 0] }, { duration: 660, easing: 'ease-out' });
  }
  screenFace.querySelector('b').textContent = 'STAGE 0' + (index + 1) + ' / 0' + stages.length;
  caption.querySelector('span').textContent = outputs[index];
  caption.querySelector('p').textContent = active.querySelector('.output').textContent;
}

stages.forEach((stage, index) => {
  stage.querySelector('.output').hidden = true;
  stage.querySelector('summary').addEventListener('click', event => {
    event.preventDefault();
    if (!stage.open) displayStage(index);
  });
});
screenFace.hidden = caption.hidden = false;
displayStage(0);
