(function () {
  function initTablist(tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) {
      return;
    }

    const panelMap = new Map();

    tabs.forEach((tab, index) => {
      if (!tab.id) {
        tab.id = `${tablist.id || 'tablist'}-tab-${index + 1}`;
      }
      const controls = tab.getAttribute('aria-controls');
      const panel = controls ? document.getElementById(controls) : null;
      if (panel) {
        if (!panel.hasAttribute('role')) {
          panel.setAttribute('role', 'tabpanel');
        }
        if (!panel.hasAttribute('aria-labelledby')) {
          panel.setAttribute('aria-labelledby', tab.id);
        }
        panelMap.set(tab, panel);
      }
    });

    const activateTab = (targetTab, options = {}) => {
      const { setFocus = true } = options;
      if (!targetTab) {
        return;
      }

      tabs.forEach((tab) => {
        const isActive = tab === targetTab;
        tab.setAttribute('aria-selected', String(isActive));
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      panelMap.forEach((panel, tab) => {
        const isActive = tab === targetTab;
        panel.hidden = !isActive;
        panel.classList.toggle('is-active', isActive);
        panel.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      if (setFocus) {
        targetTab.focus();
      }
    };

    const handleKeydown = (event, currentTab) => {
      const { key } = event;
      const currentIndex = tabs.indexOf(currentTab);
      if (currentIndex === -1) {
        return;
      }

      let nextIndex = null;

      switch (key) {
        case 'ArrowRight':
        case 'ArrowDown':
          nextIndex = (currentIndex + 1) % tabs.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
          break;
        case 'Home':
          nextIndex = 0;
          break;
        case 'End':
          nextIndex = tabs.length - 1;
          break;
        default:
          break;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex]);
      }
    };

    const initiallySelected = tablist.querySelector('[role="tab"][aria-selected="true"]');
    const fallbackTab = initiallySelected || tabs[0];

    tabs.forEach((tab) => {
      if (!tab.hasAttribute('aria-selected')) {
        tab.setAttribute('aria-selected', 'false');
      }
      tab.setAttribute('tabindex', tab === fallbackTab ? '0' : '-1');

      tab.addEventListener('click', (event) => {
        event.preventDefault();
        activateTab(tab, { setFocus: false });
      });

      tab.addEventListener('keydown', (event) => handleKeydown(event, tab));
    });

    activateTab(fallbackTab, { setFocus: false });
    tablist.setAttribute('data-tabs-ready', 'true');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[role="tablist"]').forEach((tablist) => initTablist(tablist));
  });
})();
