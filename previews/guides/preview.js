// Let readers explore a guide outside the comparison frame.
if (window.top !== window.self) {
  for (const link of document.links) {
    if (link.getAttribute('href').startsWith('../../') || link.getAttribute('href') === 'call.html') {
      link.target = '_blank';
      link.rel = 'noopener';
    }
  }
  for (const form of document.forms) form.target = '_blank';
}
const filters = document.querySelector('#filters');
if (filters) {
  const search = filters.querySelector('input');
  const chips = filters.querySelectorAll('[data-filter]');
  const groups = document.querySelectorAll('[data-group]');
  const reset = filters.querySelector('#reset');
  function update(selected) {
    const q = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    for (const chip of chips) {
      if (selected) chip.setAttribute('aria-pressed', chip === selected);
    }
    const topic = filters.querySelector('[aria-pressed=true]').dataset.filter;
    for (const group of groups) {
      let visible = 0;
      for (const row of group.querySelectorAll('.row')) {
        const text = (row.textContent + ' ' + row.dataset.search).toLowerCase();
        row.hidden = (topic !== '0' && topic !== group.dataset.group) || !q.every(word => text.includes(word));
        if (!row.hidden) visible++;
      }
      group.hidden = !visible;
      count += visible;
    }
    filters.querySelector('#count').textContent = count ? count + (count === 1 ? ' guide' : ' guides') : 'No matches. Try another word or clear the filters.';
    reset.hidden = count !== 0;
  }
  search.addEventListener('input', () => update());
  for (const chip of chips) chip.addEventListener('click', () => update(chip));
  reset.addEventListener('click', () => {search.value = ''; update(chips[0]); search.focus()});
  filters.hidden = false;
  update();
}
