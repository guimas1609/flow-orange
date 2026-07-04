// ── Urgência — altere VAGAS todo mês; MES é gerado automaticamente ──
const VAGAS = 5;
const MES   = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(new Date());
const urgenciaTexto = `Apenas ${VAGAS} ${VAGAS === 1 ? 'vaga disponível' : 'vagas disponíveis'}`;
document.querySelectorAll('.urgency-text').forEach(el => { el.textContent = urgenciaTexto; });

// Ano dinâmico no footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menu mobile
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Fecha o menu ao clicar em qualquer link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

// Scroll-reveal com IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = parseFloat(entry.target.dataset.delay || 0) * 1000;
    setTimeout(() => entry.target.classList.add('is-visible'), delay);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Header: solid class on scroll (dark theme; light theme is always solid via CSS)
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const onScroll = () => siteHeader.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─── Carrossel de Depoimentos ───
(function () {
  const track = document.getElementById('depTrack');
  const prevBtn = document.getElementById('depPrev');
  const nextBtn = document.getElementById('depNext');
  const dotsEl  = document.getElementById('depDots');
  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.dep-card'));
  const total  = cards.length;
  let current  = 0;
  let timer;

  // Cria os pontos
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dep-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Depoimento ' + (i + 1));
    dot.addEventListener('click', () => { clearInterval(timer); goTo(i); startAuto(); });
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dotsEl.querySelectorAll('.dep-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function startAuto() {
    timer = setInterval(() => goTo(current + 1), 5000);
  }

  prevBtn.addEventListener('click', () => { clearInterval(timer); goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { clearInterval(timer); goTo(current + 1); startAuto(); });

  // Suporte a swipe no mobile
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { clearInterval(timer); goTo(current + (diff > 0 ? 1 : -1)); startAuto(); }
  });

  startAuto();
})();

// ─── Galeria — configuração do Google Drive ───
const DRIVE_API_KEY   = 'AIzaSyB5WNlkbst0-A4XioNoLe2jh307ETfrt_w';   // substitua após criar no Google Cloud Console
const DRIVE_FOLDER_ID = '1uA_zaU4dnzD2ityk5Al19SQbpgwSuYkk'; // parte final da URL da pasta no Drive

function initGaleriaSlideshow() {
  const track   = document.getElementById('galTrack');
  const prevBtn = document.getElementById('galPrev');
  const nextBtn = document.getElementById('galNext');
  const dotsEl  = document.getElementById('galDots');
  if (!track) return;

  dotsEl.innerHTML = '';
  const slides = Array.from(track.querySelectorAll('.galeria-slide'));
  const total  = slides.length;
  if (!total) return;
  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'galeria-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Foto ' + (i + 1));
    dot.addEventListener('click', () => { clearInterval(timer); goTo(i); startAuto(); });
    dotsEl.appendChild(dot);
  });

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dotsEl.querySelectorAll('.galeria-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function startAuto() {
    timer = setInterval(() => goTo(current + 1), 3500);
  }

  prevBtn.addEventListener('click', () => { clearInterval(timer); goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { clearInterval(timer); goTo(current + 1); startAuto(); });

  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { clearInterval(timer); goTo(current + (diff > 0 ? 1 : -1)); startAuto(); }
  });

  startAuto();
}

// Busca fotos do Google Drive e monta os slides
(function () {
  const track = document.getElementById('galTrack');
  if (!track) return;

  const url = `https://www.googleapis.com/drive/v3/files`
    + `?q='${DRIVE_FOLDER_ID}'+in+parents+and+mimeType+contains+'image/'`
    + `&fields=files(id,name)&orderBy=name&key=${DRIVE_API_KEY}`;

  fetch(url)
    .then(r => r.json())
    .then(data => {
      if (!data.files || !data.files.length) throw new Error('sem fotos');
      data.files.forEach(file => {
        const div = document.createElement('div');
        div.className = 'galeria-slide';
        const img = document.createElement('img');
        img.src     = `https://lh3.googleusercontent.com/d/${file.id}`;
        img.alt     = file.name;
        img.loading = 'lazy';
        div.appendChild(img);
        track.appendChild(div);
      });
      initGaleriaSlideshow();
    })
    .catch(() => {
      // fallback: usa slides já presentes no HTML (se houver)
      if (track.querySelectorAll('.galeria-slide').length) {
        initGaleriaSlideshow();
      }
    });
})();

// ─── Carousel: clona os itens para loop infinito sem editar o HTML ───
const carouselTrack = document.getElementById('carouselTrack');
if (carouselTrack) {
  Array.from(carouselTrack.children).forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    carouselTrack.appendChild(clone);
  });
}
