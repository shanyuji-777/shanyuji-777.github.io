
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

const canvas = document.querySelector('canvas');
function drawLandscape() {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  const pen = canvas.getContext('2d');
  pen.scale(canvas.width / 540, canvas.height / 460);
  pen.fillStyle = '#cd633e';
  pen.beginPath();
  pen.arc(363, 138, 36, 0, Math.PI * 2);
  pen.fill();
  for (let row = 0; row < 86; row++) {
    const depth = row / 85;
    pen.beginPath();
    for (let x = 0; x <= 540; x += 2) {
      const u = x / 540;
      const ridge = Math.sin(u*9 + depth*4) + 0.38*Math.cos(u*19 - depth*6) + 0.13*Math.sin(u*47 + depth*3);
      const y = 193 + depth*166 + (50*ridge - 54*Math.sin(u*3.14))*(1-depth)*Math.sin(u*3.14);
      pen.lineTo(x, y);
    }
    pen.strokeStyle = 'rgba(12,82,119,' + (0.27 + depth*0.57) + ')';
    pen.lineWidth = 1.2;
    pen.stroke();
  }
}
if (canvas) new ResizeObserver(drawLandscape).observe(canvas);
