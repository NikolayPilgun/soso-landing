/* js/modules/press-slider.js */
export default function initPress(press) {
  if (!press) return () => {};

  const dots = press.querySelectorAll('.press__dot');
  const arrow = press.querySelector('.press__arrow');
  let index = 0;

  function setActive(i) {
    index = (i + dots.length) % dots.length;
    dots.forEach((d, k) => {
      d.classList.toggle('press__dot--active', k === index);
      d.setAttribute('aria-selected', k === index ? 'true' : 'false');
    });
  }

  const onClick = (e) => {
    const dot = e.target.closest('.press__dot');
    if (dot) setActive([...dots].indexOf(dot));
  };

  const onArrow = () => setActive(index + 1);

  press.addEventListener('click', onClick);
  arrow?.addEventListener('click', onArrow);

  return () => {
    press.removeEventListener('click', onClick);
    arrow?.removeEventListener('click', onArrow);
  };
}
