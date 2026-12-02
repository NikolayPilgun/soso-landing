/**
 * Инициализация карусели товаров.
 * @param {HTMLElement} panel — .discover__panel
 * @returns {() => void} — функция очистки (на случай SPA-удаления)
 */
export default function initCarousel(panel) {
  if (!panel) return () => {};

  const carousel = panel.querySelector('.discover__carousel');
  const prevBtn = panel.querySelector('.discover__arrow--prev');
  const nextBtn = panel.querySelector('.discover__arrow--next');

  if (!carousel || !prevBtn || !nextBtn) return () => {};

  function getStep() {
    const card = carousel.querySelector('.product-card');
    if (!card) return carousel.clientWidth;

    const track = carousel.querySelector('.discover__track');
    const gap = track ? parseFloat(getComputedStyle(track).columnGap) || 0 : 0;

    return card.getBoundingClientRect().width + gap;
  }

  function updateArrows() {
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    prevBtn.hidden = carousel.scrollLeft <= 1;
    nextBtn.hidden = carousel.scrollLeft >= maxScroll - 1;
  }

  function scrollByStep(direction) {
    carousel.scrollBy({ left: getStep() * direction, behavior: 'smooth' });
  }

  const onPrev = () => scrollByStep(-1);
  const onNext = () => scrollByStep(1);
  const onScroll = () => updateArrows();
  const onResize = () => updateArrows();

  prevBtn.addEventListener('click', onPrev);
  nextBtn.addEventListener('click', onNext);
  carousel.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  updateArrows();

  // Возврат cleanup-функции — правильная практика
  return function cleanup() {
    prevBtn.removeEventListener('click', onPrev);
    nextBtn.removeEventListener('click', onNext);
    carousel.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}
