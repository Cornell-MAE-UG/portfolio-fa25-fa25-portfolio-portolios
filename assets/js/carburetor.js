const venturiExplorer = document.querySelector('[data-venturi-explorer]');

if (venturiExplorer) {
  const control = venturiExplorer.querySelector('[data-venturi-control]');
  const selector = control.querySelector('select');
  const cases = venturiExplorer.querySelectorAll('[data-venturi-case]');

  function showSelectedCase() {
    for (const panel of cases) {
      panel.hidden = panel.dataset.venturiCase !== selector.value;
    }
  }

  selector.addEventListener('change', showSelectedCase);
  window.addEventListener('pageshow', showSelectedCase);
  showSelectedCase();
  control.hidden = false;
}
