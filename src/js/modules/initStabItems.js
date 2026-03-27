export function initStabItems() {
  const groups = document.querySelectorAll('.stab__items');

  if (!groups.length) {
    return;
  }

  const desktopMedia = window.matchMedia('(min-width: 768px)');
  const widthMedia = window.matchMedia('(min-width: 1025px)');

  groups.forEach((group) => {
    const items = Array.from(group.querySelectorAll('.item-stab'));

    if (!items.length) {
      return;
    }

    const ensureActiveItem = () => {
      const activeItem = items.find((item) => item.classList.contains('_active'));

      if (activeItem) {
        return activeItem;
      }

      items[0].classList.add('_active');
      return items[0];
    };

    const resetItemWidth = (item) => {
      item.style.minWidth = '';
      item.style.flexBasis = '';
    };

    const applyInactiveWidth = (item, width) => {
      if (!width) {
        resetItemWidth(item);
        return;
      }

      item.style.minWidth = width;
      item.style.flexBasis = width;
    };

    const clearStoredWidths = () => {
      group.dataset.inactiveWidth = '';

      items.forEach((item) => {
        item.dataset.inactiveWidth = '';
        resetItemWidth(item);
      });
    };

    const updateWidths = () => {
      const activeItem = ensureActiveItem();

      if (!widthMedia.matches) {
        clearStoredWidths();
        resetItemWidth(activeItem);
        return;
      }

      items.forEach((item) => {
        resetItemWidth(item);
      });

      const inactiveItem = items.find((item) => item !== activeItem);
      const inactiveWidth = inactiveItem ? `${inactiveItem.getBoundingClientRect().width}px` : '';

      group.dataset.inactiveWidth = inactiveWidth;

      items.forEach((item) => {
        if (item === activeItem) {
          resetItemWidth(item);
          return;
        }

        item.dataset.inactiveWidth = inactiveWidth;
        applyInactiveWidth(item, inactiveWidth);
      });
    };

    const setActiveItem = (nextItem) => {
      const currentActive = ensureActiveItem();

      if (!nextItem || nextItem === currentActive) {
        return;
      }

      items.forEach((item) => {
        item.classList.remove('_active');
        resetItemWidth(item);
      });

      nextItem.classList.add('_active');
      resetItemWidth(nextItem);

      if (!widthMedia.matches) {
        return;
      }

      const inactiveWidth = group.dataset.inactiveWidth || '';

      items.forEach((item) => {
        if (item === nextItem) {
          return;
        }

        item.dataset.inactiveWidth = inactiveWidth;
        applyInactiveWidth(item, inactiveWidth);
      });
    };

    items.forEach((item) => {
      item.addEventListener('mouseenter', () => {
        if (!desktopMedia.matches) {
          return;
        }

        setActiveItem(item);
      });

      item.addEventListener('click', () => {
        if (desktopMedia.matches) {
          return;
        }

        setActiveItem(item);
      });
    });

    let resizeFrame = null;

    const handleResize = () => {
      if (resizeFrame) {
        cancelAnimationFrame(resizeFrame);
      }

      clearStoredWidths();

      resizeFrame = requestAnimationFrame(() => {
        updateWidths();
        resizeFrame = null;
      });
    };

    updateWidths();
    window.addEventListener('resize', handleResize);
  });
}
