/**
 * Точка входа SoSo.
 * Скрипт подключён с type="module" — deferred by default,
 * DOM гарантированно готов к моменту выполнения.
 */

'use strict';

import initCarousel from './modules/discover-carousel.js';
import initPress from './modules/press-slider.js';

// Инициализация всех интерактивных блоков страницы.
function init() {
  // Карусели — их может быть несколько на странице.
  document.querySelectorAll('.discover__panel').forEach((panel) => initCarousel(panel));
  document.querySelectorAll('.press').forEach(initPress);

  // Следующие модули добавляются здесь по мере появления секций:
  // initTabs();
  // initMobileMenu();
  // initAccordion();
}

// Модули выполняются до DOMContentLoaded (deferred),
// но страховка нужна на случай подключения без type="module"
// или загрузки main.js асинхронно позже.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
