const work = document.querySelector('#work');
const filters = [...document.querySelectorAll('.work-nav a')];
const sections = [...document.querySelectorAll('.category')];
const status = document.querySelector('.gallery-status');
const viewer = document.querySelector('.project-viewer');
const arabic = document.documentElement.lang === 'ar';

function filterWork(id) {
  for (const section of sections) section.hidden = id !== 'work' && section.id !== id;
  for (const link of filters) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  const count = work.querySelectorAll('.category:not([hidden]) .case').length;
  if (status) status.textContent = arabic ? `${count} أعمال معروضة` : `${count} projects shown`;
}
if (work && filters.length) {
  const all = filters.find(link => link.hasAttribute('data-all'));
  if (all) all.hidden = false;
  filterWork('work');
  for (const link of filters) {
    link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      filterWork(link.hash.slice(1));
    });
  }
}

if (viewer && typeof viewer.showModal === 'function') {
  const title = viewer.querySelector('h2');
  const media = viewer.querySelector('.viewer-media');
  const position = viewer.querySelector('.viewer-position');
  const controls = [...viewer.querySelectorAll('[data-step]')];
  let gallery = [];
  let current = 0;
  let trigger;

  function display(index) {
    current = (index + gallery.length) % gallery.length;
    const link = gallery[current];
    const card = link.closest('.case');
    title.textContent = card.querySelector('h3').textContent;
    const oldVideo = media.querySelector('video');
    oldVideo?.pause();
    const source = card.querySelector('video');
    const full = source ? source.cloneNode(true) : document.createElement('img');
    if (!source) {
      full.src = link.href;
      full.alt = link.querySelector('img').alt;
    }
    media.replaceChildren(full);
    const fmt = new Intl.NumberFormat(arabic ? 'ar-EG' : 'en');
    position.textContent = `${fmt.format(current + 1)} / ${fmt.format(gallery.length)}`;
    controls.forEach(button => { button.disabled = gallery.length <= 1; });
  }

  for (const link of document.querySelectorAll('.case .art')) {
    link.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      gallery = [...work.querySelectorAll('.category:not([hidden]) .case .art')];
      trigger = link;
      display(gallery.indexOf(link));
      viewer.showModal();
      viewer.querySelector('.viewer-close').focus();
    });
  }

  controls.forEach(button => button.addEventListener('click', () => display(current + Number(button.dataset.step))));
  viewer.addEventListener('keydown', event => {
    if (event.target.closest('video') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const forward = arabic ? 'ArrowLeft' : 'ArrowRight';
    display(current + (event.key === forward ? 1 : -1));
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    media.querySelector('video')?.pause();
    media.replaceChildren();
    trigger?.focus({preventScroll:true});
  });
}
