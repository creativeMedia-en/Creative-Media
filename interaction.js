const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector('.reading-progress');
const reveal = [...document.querySelectorAll('.section-head, .category-title, .case, .bio > *, .foot > *')];
let observer;
let framePending = false;

function syncProgress() {
  framePending = false;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
  progress?.style.setProperty('--reading', String(ratio));
}

function requestProgress() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(syncProgress);
}

function syncMotion() {
  observer?.disconnect();
  if (!reduced.matches && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('entered');
        observer.unobserve(entry.target);
      }
    }, {threshold:0.14});
    reveal.filter(item => !item.classList.contains('entered')).forEach(item => observer.observe(item));
  }
}
window.addEventListener('scroll', requestProgress, {passive:true});
window.addEventListener('resize', requestProgress, {passive:true});
document.querySelector('.work-nav')?.addEventListener('click', requestProgress);
reduced.addEventListener('change', syncMotion);
syncProgress();
syncMotion();
