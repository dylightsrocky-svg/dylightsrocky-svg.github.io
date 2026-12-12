const copy = document.querySelector('#copy-link');
const status = document.querySelector('#share-status');
copy.addEventListener('click', async () => {
  const link = copy.dataset.url;
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = 'Link copied.';
  } catch {
    const fallback = document.createElement('a');
    fallback.href = link;
    fallback.textContent = link;
    status.replaceChildren('Copy this link: ', fallback);
  }
});
