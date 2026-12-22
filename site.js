const toggle = document.querySelector('#language');
const translations = document.querySelectorAll('[data-en]');
translations.forEach(element => element.dataset.zh = element.textContent);
function setLanguage(english) {
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  translations.forEach(element => {
    element.textContent = english ? element.dataset.en : element.dataset.zh;
  });
  toggle.textContent = english ? '中文' : 'English';
  toggle.lang = english ? 'zh-CN' : 'en';
}
const query = new URLSearchParams(location.search);
function updateLanguage(english) {
  setLanguage(english);
  for (const link of document.querySelectorAll('a[href*=".html"]')) {
    link.search = english ? '?lang=en' : '';
  }
}
updateLanguage(query.get('lang') === 'en');
toggle.onclick = () => {
  const english = document.documentElement.lang !== 'en';
  updateLanguage(english);
  const url = new URL(location.href);
  if (english) url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
};

const slides = document.querySelectorAll('.gallery img');
if (slides.length > 1) {
  const paging = document.querySelector('.paging');
  const playback = document.querySelector('#playback');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let current = 0;
  let timer;

  function moveSlide(step) {
    slides[current].setAttribute('aria-hidden', 'true');
    current = (current + step + slides.length) % slides.length;
    slides[current].setAttribute('aria-hidden', 'false');
  }

  function schedule() {
    clearInterval(timer);
    if (!paused && !document.hidden) {
      timer = setInterval(() => moveSlide(1), 5000);
    }
  }

  function setPaused(value) {
    paused = value;
    playback.classList.toggle('paused', paused);
    playback.setAttribute('aria-label', paused ? '播放轮播 / Play slideshow' : '暂停轮播 / Pause slideshow');
    schedule();
  }

  for (const button of paging.querySelectorAll('[data-step]')) {
    button.onclick = () => {
      moveSlide(Number(button.dataset.step));
      schedule();
    };
  }
  playback.onclick = () => setPaused(!paused);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) setPaused(true);
  });
  setPaused(paused);
  paging.hidden = false;
}
