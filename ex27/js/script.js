const md = document.getElementById('md');
const mdTitle = document.getElementById('mdTitle');
const mdBody = document.getElementById('mdBody');

md.addEventListener('show.bs.dialog', (event) => {
  const trigger = event.relatedTarget;
  if (!trigger) return;

  mdTitle.textContent = trigger.getAttribute('data-title') || '';
  mdBody.textContent = trigger.getAttribute('data-info') || '';
});
