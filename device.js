
(() => {
  function installDeviceLayout() {
    const library = document.getElementById('tori-library');
    if (!library) return;
    let scheduled = false;
    function shareBookFrame() {
      scheduled = false;
      const reader = library.querySelector('.ts-library-reader:not([hidden])');
      const rect = reader?.getBoundingClientRect();
      parent.postMessage({ type: 'storybook-device-frame',
        rect: rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null,
        overlay: Boolean(library.querySelector('dialog[open]')),
        ink: reader ? getComputedStyle(reader).getPropertyValue('--book-paper').trim() : ''
      }, '*');
    }
    function schedule() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(shareBookFrame);
    }
    window.addEventListener('message', event => {
      if (event.source !== parent || event.data?.type !== 'storybook-device-insets') return;
      for (const side of ['top', 'right', 'bottom', 'left']) {
        const value = event.data.insets?.[side];
        if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 200) {
          document.documentElement.style.setProperty('--storybook-host-safe-' + side, value + 'px');
        }
      }
      schedule();
    });
    const resize = new ResizeObserver(schedule);
    resize.observe(library);
    library.querySelectorAll('.ts-library-reader').forEach(reader => resize.observe(reader));
    new MutationObserver(schedule).observe(library, {
      subtree: true, attributes: true, attributeFilter: ['hidden', 'data-open-book', 'open']
    });
    window.addEventListener('resize', schedule);
    parent.postMessage({ type: 'storybook-device-ready' }, '*');
    schedule();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installDeviceLayout, { once: true });
  else installDeviceLayout();
})();

