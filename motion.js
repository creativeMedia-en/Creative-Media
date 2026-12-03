const intro = document.querySelector('.site-intro');
const replay = document.querySelector('.replay');
const skip = document.querySelector('.intro-skip');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let timer;
let previousFocus;

function closeIntro() {
  if (!intro || intro.hidden) return;
  clearTimeout(timer);
  const focusWasInside = intro.contains(document.activeElement);
  intro.hidden = true;
  document.body.classList.remove('intro-playing');
  document.body.classList.add('intro-complete');
  if (focusWasInside) (previousFocus || replay)?.focus({preventScroll:true});
}

function playIntro(fromButton) {
  if (!intro || motionPreference.matches) return;
  previousFocus = fromButton ? replay : null;
  clearTimeout(timer);
  document.body.classList.remove('intro-complete');
  intro.hidden = false;
  document.body.classList.add('intro-playing');
  if (fromButton) skip?.focus({preventScroll:true});
  timer = setTimeout(closeIntro, 3680);
}

skip?.addEventListener('click', closeIntro);
replay?.addEventListener('click', () => playIntro(true));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' || event.key === 'Tab') closeIntro();
});
motionPreference.addEventListener('change', () => {
  if (replay) replay.hidden = motionPreference.matches;
  if (motionPreference.matches) closeIntro();
});
if (!motionPreference.matches && intro && replay) {
  replay.hidden = false;
  let alreadyPlayed = false;
  try {
    alreadyPlayed = sessionStorage.getItem('hossam-mohamed-assembly-v1') === 'played';
    sessionStorage.setItem('hossam-mohamed-assembly-v1', 'played');
  } catch {}
  if (!alreadyPlayed) playIntro(false);
}
