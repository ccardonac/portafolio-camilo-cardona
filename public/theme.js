(() => {
  try {
    const preference = localStorage.getItem('portfolio-theme');
    if (preference === 'light' || preference === 'dark') {
      document.documentElement.dataset.theme = preference;
    }
  } catch {
    // The stylesheet follows the device preference when storage is unavailable.
  }
})();
