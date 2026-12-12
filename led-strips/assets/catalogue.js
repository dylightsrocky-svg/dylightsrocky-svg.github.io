const search = document.querySelector('#search');
const sections = [...document.querySelectorAll('[data-series]')];
const shortcuts = [...document.querySelectorAll('#series-links a')];
const resultCount = document.querySelector('#result-count');
const empty = document.querySelector('#empty');

search.hidden = false;
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let total = 0;
  sections.forEach((section, index) => {
    let shown = 0;
    for (const card of section.querySelectorAll('.model')) {
      card.hidden = !card.dataset.search.includes(query);
      if (!card.hidden) shown++;
    }
    section.hidden = shortcuts[index].hidden = shown === 0;
    section.querySelector('.series-title span').textContent = shown + (shown === 1 ? ' model' : ' models');
    total += shown;
  });
  empty.hidden = total > 0;
  resultCount.textContent = total + (total === 1 ? ' model' : ' models') + (query ? ' found' : ' across 8 series');
});

const hero = document.querySelector('#hero');
const heroScenes = [...hero.querySelectorAll('.scene')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration = 15000;
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  currentSlide = index;
  heroScenes.forEach((scene, position) => {
    const active = index === position;
    scene.classList.toggle('active', active);
    scene.inert = !active;
  });
}

function scheduleSlides() {
  clearTimeout(slideTimer);
  const playing = !reducedMotion.matches && heroScenes.length > 1;
  hero.dataset.playing = String(playing);
  if (playing) slideTimer = setTimeout(advanceSlide, slideDuration);
}

async function advanceSlide() {
  for (let offset = 1; offset < heroScenes.length; offset++) {
    const next = (currentSlide + offset) % heroScenes.length;
    try {
      await heroScenes[next].querySelector('img').decode();
    } catch {
      continue;
    }
    if (!reducedMotion.matches) showSlide(next);
    break;
  }
  scheduleSlides();
}

showSlide(0);
heroScenes[0].querySelector('img').decode().then(scheduleSlides, scheduleSlides);
reducedMotion.addEventListener('change', scheduleSlides);
