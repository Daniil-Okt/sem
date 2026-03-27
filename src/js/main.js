/**
 * !(i)
 * Код попадает в итоговый файл, только когда вызвана функция, например FLSFunctions.spollers();
 * Или когда импортирован весь файл, например import "files/script.js";
 * Неиспользуемый код в итоговый файл не попадает.

 * Если мы хотим добавить модуль следует его раскомментировать
 */
// import MousePRLX from './libs/parallaxMouse'
// import AOS from 'aos'
// import Swiper, { Navigation, Pagination } from 'swiper';

import BaseHelpers from './helpers/base-helpers';
import PopupManager from './modules/popup-manager';
import BurgerMenu from './modules/burger-menu';
import { smoothScroll } from './libs/smoothScroll';
import { initScrollProgress } from './libs/scrollProgress';
import { initStabItems } from './modules/initStabItems.js';
import SimpleParallax from 'simple-parallax-js/vanilla';
import { initFooterBannerAnim } from './libs/footerBannerAnim.js';
import { fixVHUnitsOnMobile } from './modules/fixVHUnitsOnMobile.js';

// import { running } from './libs/running';

// import Tabs from './modules/tabs';
// import Accordion from './modules/accordion';

// import { cursorPoint } from './libs/cursorPoint';

BaseHelpers.checkWebpSupport();
/* Добавление класса touch для HTML если браузер мобильный */
// BaseHelpers.addTouchClass();
/* Добавление loaded для HTML после полной загрузки страницы */
BaseHelpers.addLoadedClass();
/* Фиксированный header */
BaseHelpers.headerFixed(10);


/** ===================================================================================
 * Cкролл Lenis
 * */
// new MousePRLX();
// smoothScroll()


/** ===================================================================================
 * Открытие/закрытие модальных окон
 * Чтобы модальное окно открывалось и закрывалось
 * На окно повешай атрибут data-popup="<название окна>"
 * На кнопку, которая вызывает окно повешай атрибут data-type="<название окна>"

 * На обертку(.popup) окна добавь атрибут '[data-close-overlay]'
 * На кнопку для закрытия окна добавь класс '.button-close'
 * */
new PopupManager();

/** ===================================================================================
 *  Модуль для работы с меню (Бургер)
 * */
new BurgerMenu().init();


/** ===================================================================================
 *  Библиотека для анимаций
 *  документация: https://michalsnik.github.io/aos
 * */
// AOS.init();

/** ===================================================================================
 * Параллакс мышей
 * */
// new MousePRLX();


/** ===================================================================================
 * Анимация точки курсора
 * */
// cursorPoint()


/** ===================================================================================
 * Бегущая строка
 * */
// running()

/** ===================================================================================
 * Кастомный скролл бар
 * Добавить класс scrollbar-custom к элементу
 * */
// initScrollProgress()



/* ТАБЫ ================================================================================================
 	* На wrapper блока табов добавить атрибут data-tabs="название"
	* Для обертки title табов добавить класс "tabs__nav"
	* Для title таба добавить класс "tabs__trigger"
	* Для обертки body табов добавить класс "tabs__content"
	* Для body таба добавить класс "tabs__panel"
*/
// new Tabs('название', {
// 	onChange: (data) => {
// 		console.log(data);
// 	},
// });
/* АККАРДЕОН ===========================================================================================
 	* Класс wrapper блока аккардеона добавить в инициализацию аккардиона
	* Каждый элемент аккардеона обернуть в блок с классом "accordion__item"
	* Для title аккардеона добавить класс "accordion__header"
	* Для content аккардеона добавить класс "accordion__content"
*/
// new Accordion('.accordion', {
// 	shouldOpenAll: false, // true
// 	defaultOpen: [], // [0,1]
// 	collapsedClass: 'open',
// });

/* Динамический адаптив =================================================================================
* Что бы перебросить блок в другой блок, повешай на него атрибут:
* data-da="class блока куда нужно перебросить, брекпоинт(ширина экрана), позиция в блоке(цифра либо first,last)"
*/
/*Расскоментировать для использования*/
import { useDynamicAdapt } from './modules/dynamicAdapt.js'
import { runningAnit } from './libs/running.js';
useDynamicAdapt()

/* Маска для инпута tel =================================================================================
	* Добавить класс tel к нужному инпуту 
*/
import { maskTel } from './modules/index.js'
maskTel()

/* Cкрыть меню при клике на его ссылки ==================================================================
*/
import { toggleLinkMenuNoOpen } from './modules/index.js'
toggleLinkMenuNoOpen()

/* Cкрыть меню при клике вне его ========================================================================
	* Добавить к меню класс 'your-menu'
*/
import { toggleOutClickMenuRemoveOpen } from './modules/index.js'
toggleOutClickMenuRemoveOpen()

/* Удалить класс _active при клике вне элемента =========================================================
	* Передать в функцию нужный элемент и класс который нужно удалить
*/
// import { removeClassOutClickElement } from './modules/index.js'
// const elements = document.querySelectorAll('.class'); 
// removeClassOutClickElement(elements, '.removeClass')

/* Инициализация  swiper =================================================================================
*/
// const swiper = new Swiper('.swiper', {
//   speed: 800,
//   spaceBetween: 16,
//   slidesPerView: 1.4,
//   modules: [Autoplay, Navigation, Pagination],
//   loop: true,
//   initialSlide: 1,
//   autoplay: {
//     delay: 2500,
//     stopOnLastSlide: false,
//     disableOnIteration: false,
//   },
//   navigation: {
//     prevEl: ".reviews__button-slider-prev",
//     nextEl: ".reviews__button-slider-next"
//   },
//   pagination: {
//     el: ".card-slider__pagination",
//     dynamicBullets: true,
//     clickable: true,
//   },
//   breakpoints: {
//     1400: {
//       slidesPerView: 4,
//       spaceBetween: 24,
//   	},
//     1650: {
//         slidesPerView: 4,
//         spaceBetween: 48,
//     }
//   },
// });


/* Валидация формы ======================================================================================
* В константу записывает нужную форму
* В переменную formNAME передаем форму
* В переменную popupTranks передаем окно благодарности
* Добавить класс _email на input type='mail'
* Добавить класс tel на input type='tel'
* Добавить каласс _req на input которые нужно проверить 
* Добавить каласс _obligat на input которые обязательны для заполнения
* Добавить класс .popup-thanks для модального окна спасибо
  Раскоментировать для использования
*/ 
import { validForm } from './modules/validFrom.js'

// const popupTranks = document.querySelector('.popup-thanks')
// const formNAME = document.getElementById('form-NAME')
const forms = document.querySelectorAll('form')
//==== валидация ====
//==== валидация ====
forms.forEach(form => {
	validForm(form)
	// sendForm(form)
});
//==== отправка ====

//==== валидация ====

//==== валидация ====

//==== валидация ====

//==== валидация ====
// =======================================================================================================

/* Добавление класса _active родителю при клике ==========================================================
	* Вызвать функцию и передать в нее массив нужных элементов
	* При клике на элемент, у всех элементов класс удаляется
*/
// import { toggleActiveClassParent } from './modules/index.js'
// const elementAll = document.querySelectorAll('.class');
// toggleActiveClassParent(elementAll)

/* Динамический класса _active элементу при клике ========================================================
	* Вызвать функцию и передать в нее массив нужных элементов
	* При клике на элемент, у всех элементов класс удаляется
*/
// import { toggleActiveClass } from './modules/index.js'
// const elementAll = document.querySelectorAll('.item-stab');
// toggleActiveClass(elementAll)


fixVHUnitsOnMobile()

runningAnit()


window.addEventListener('load', () => {
  	setTimeout(() => {
		const provFon = document.querySelectorAll('.prov__fon img');
		provFon.forEach(img => {
			new SimpleParallax(img, {
				orientation: 'down',
				delay: .1
			});
		});

		const itemServImg = document.querySelectorAll('.item-serv__img img');
		itemServImg.forEach(img => {
			new SimpleParallax(img, {
				orientation: 'down',
				delay: .1
			});
		});

		const itemExperFon = document.querySelectorAll('.item-exper__fon img');
		itemExperFon.forEach(img => {
			new SimpleParallax(img, {
				orientation: 'down',
				delay: .1
			});
		});
		
		const qualImg1 = document.querySelectorAll('.qual__img._1 img');
		if (qualImg1) {
			new SimpleParallax(qualImg1, {
				orientation: 'down right',
				overflow: true,
				delay: .6,
				scale: 1.5
			});
		}

		const qualImg2 = document.querySelectorAll('.qual__img._2 img');
		if (qualImg2) {
			new SimpleParallax(qualImg2, {
				orientation: 'up left',
				overflow: true,
				delay: .6,
				scale: 1.4
			});
		}

		const qualImg3 = document.querySelectorAll('.qual__img._3 img');
		if (qualImg3) {
			new SimpleParallax(qualImg3, {
				orientation: 'left',
				overflow: true,
				delay: .6,
				scale: 1.3
			});
		}

		const qualImg4 = document.querySelectorAll('.qual__img._4 img');
		if (qualImg4) {
			new SimpleParallax(qualImg4, {
				orientation: 'down',
				overflow: true,
				delay: .6,
				scale: 1.5
			});
		}
		
	}, 50);
})

function imgLazy() {
	const runWithDelay = (element, callback) => {
		const delay = Number(element.dataset.delay);

		if (!Number.isNaN(delay) && delay > 0) {
			setTimeout(callback, delay);
			return;
		}

		callback();
	};

	const getSrcsetUrl = (srcset) => {
		if (!srcset) {
			return '';
		}

		const firstSource = srcset.split(',')[0];

		if (!firstSource) {
			return '';
		}

		return firstSource.trim().split(/\s+/)[0] || '';
	};

	const preloadImage = (url) => new Promise((resolve, reject) => {
		if (!url) {
			resolve();
			return;
		}

		const image = new Image();
		image.onload = () => resolve();
		image.onerror = reject;
		image.src = url;
	});

	const waitForImageIfNeeded = (element, getUrl) => new Promise((resolve) => {
		if (!element.hasAttribute('data-wait')) {
			resolve();
			return;
		}

		const preloadUrl = getUrl();

		preloadImage(preloadUrl)
			.then(resolve)
			.catch(resolve);
	});

	const waitForDelayIfNeeded = (element) => new Promise((resolve) => {
		runWithDelay(element, resolve);
	});

	// Обычные img
	document.querySelectorAll('img.lazy').forEach((img) => {
		waitForDelayIfNeeded(img)
			.then(() => waitForImageIfNeeded(img, () => img.dataset.src || getSrcsetUrl(img.dataset.srcset)))
			.then(() => {
				if (img.dataset.src) img.src = img.dataset.src;
				if (img.dataset.srcset) img.srcset = img.dataset.srcset;
			});
	});

	// picture + source
	document.querySelectorAll('picture.lazy').forEach((picture) => {
		waitForDelayIfNeeded(picture)
			.then(() => waitForImageIfNeeded(picture, () => {
				const sources = Array.from(picture.querySelectorAll('source'));
				const matchedSource = sources.find((source) => {
					if (!source.dataset.srcset) {
						return false;
					}

					if (!source.media) {
						return true;
					}

					return window.matchMedia(source.media).matches;
				});
				const img = picture.querySelector('img');

				return matchedSource?.dataset.srcset
					? getSrcsetUrl(matchedSource.dataset.srcset)
					: img?.dataset.src || getSrcsetUrl(img?.dataset.srcset);
			}))
			.then(() => {
				picture.querySelectorAll('source').forEach((source) => {
					if (source.dataset.srcset) {
						source.setAttribute('srcset', source.dataset.srcset);
					}
				});

				const img = picture.querySelector('img');
				if (img) {
					if (img.dataset.srcset) {
						img.setAttribute('srcset', img.dataset.srcset);
					}
					if (img.dataset.src) {
						img.setAttribute('src', img.dataset.src);
					}
				}

				const updatedPicture = picture.cloneNode(true);
				updatedPicture.classList.remove('lazy');
				picture.replaceWith(updatedPicture);
			});
	});

	// iframe
	document.querySelectorAll('iframe.lazy').forEach((iframe) => {
		runWithDelay(iframe, () => {
			if (iframe.dataset.src) {
				iframe.src = iframe.dataset.src;
			}
		});

		// Дополнительно: можно удалить класс lazy после загрузки
		iframe.addEventListener('load', function onLoad() {
			this.classList.remove('lazy');
			this.removeEventListener('load', onLoad);
		});
	});
}
window.addEventListener('load', () => {
	setTimeout(imgLazy, 20)
});

window.addEventListener('load', () => {
	setTimeout(() => {
		initStabItems();
	}, 1000);
});




//календарь
const startInput = document.querySelector('.js-date-start');
const endInput = document.querySelector('.js-date-end');

if (startInput && endInput) {
  startInput.addEventListener('change', () => {
    endInput.min = startInput.value;

    if (endInput.value && endInput.value < startInput.value) {
      endInput.value = startInput.value;
    }
  });

  endInput.addEventListener('change', () => {
    startInput.max = endInput.value;

    if (startInput.value && startInput.value > endInput.value) {
      startInput.value = endInput.value;
    }
  });
}




initFooterBannerAnim()
