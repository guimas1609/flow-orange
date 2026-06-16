// ── Urgência — altere VAGAS todo mês; MES é gerado automaticamente ──
const VAGAS = 5;
const MES   = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(new Date());
const urgenciaTexto = `Apenas ${VAGAS} ${VAGAS === 1 ? 'vaga disponível' : 'vagas disponíveis'} em ${MES}`;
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

// ─── Carousel: clona os itens para loop infinito sem editar o HTML ───
const carouselTrack = document.getElementById('carouselTrack');
if (carouselTrack) {
  Array.from(carouselTrack.children).forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    carouselTrack.appendChild(clone);
  });
}
