// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => nav.classList.toggle('open'));
}

// Фильтр каталога
const filters = document.getElementById('filters');
const grid = document.getElementById('productGrid');
if (filters && grid) {
  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    filters.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    grid.querySelectorAll('.product').forEach(p => {
      const cats = (p.dataset.cat || '').split(' ');
      p.classList.toggle('hide', f !== 'all' && !cats.includes(f));
    });
  });
}

// ===== Лайтбокс (увеличенное превью) =====
(function(){
  const links = [...document.querySelectorAll('a.zoom')];
  if (!links.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = `
    <div class="lightbox-inner">
      <button class="lightbox-close" aria-label="Закрыть">×</button>
      <img alt="">
      <div class="lightbox-caption"></div>
    </div>`;
  document.body.appendChild(box);

  const img = box.querySelector('img');
  const cap = box.querySelector('.lightbox-caption');

  function open(a){
    img.src = a.getAttribute('href');
    img.alt = a.dataset.caption || '';
    cap.textContent = a.dataset.caption || '';
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    box.classList.remove('open');
    document.body.style.overflow = '';
  }

  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    open(a);
  }));

  box.querySelector('.lightbox-close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();