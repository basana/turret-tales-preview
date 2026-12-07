/* Standard Christmas layout only. No map or GPS changes. */
(() => {
  if (typeof XMAS_MODE === 'undefined' || !XMAS_MODE) return;
  const note = document.getElementById('guideNote');
  const links = document.getElementById('quickLinks');
  const castlesView = document.getElementById('view-castles');
  if (!note || !links || !castlesView) return;
  document.body.classList.add('standard-navigation-first');
  function placeLinks() {
    if (links.parentNode !== castlesView) castlesView.prepend(links);
  }
  placeLinks();
  new MutationObserver(placeLinks).observe(castlesView, {childList:true});
  const originalPopup = openInfoPopup;
  openInfoPopup = function(kind) {
    originalPopup(kind);
    if (kind !== 'about' && kind !== 'guideInfo') return;
    const body = document.getElementById('moreMenuBody');
    if (!body) return;
    const copy = note.cloneNode(true);
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copy.querySelector('.note-branch-shape')?.remove();
    copy.classList.add('standard-about-note');
    copy.style.display = 'flex';
    body.prepend(copy);
  };
})();
