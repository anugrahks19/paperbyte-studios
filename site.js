for (const trigger of document.querySelectorAll('[data-preview]')) {
  const dialog = document.getElementById(trigger.dataset.preview);
  if (!dialog || typeof dialog.showModal !== 'function') continue;

  trigger.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener('close', () => trigger.focus());
}
