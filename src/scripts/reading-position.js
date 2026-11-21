const chapters = [...document.querySelectorAll('.milestone')];
const chapterLinks = [...document.querySelectorAll('.route-list a, .cover-route a')];
const rail = document.querySelector('.route-list');
const progressBar = document.querySelector('.progress');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pendingReveals = new Map();
const revealOffset = 32;

let activeChapter;
let frame = 0;

function clampProgress(value) {
  return Math.max(0, Math.min(1, value));
}

function finishReveal(element) {
  if (!pendingReveals.delete(element)) return;
  element.style.removeProperty('--reveal-progress');
  element.style.removeProperty('--reveal-translate');
}

function setRevealProgress(element, progress) {
  pendingReveals.set(element, progress);
  element.style.setProperty('--reveal-progress', progress);
  element.style.setProperty('--reveal-translate', `0 ${(1 - progress) * revealOffset}px`);
}

function updateReveals(scrollY, viewportHeight, scrollable) {
  const distance = Math.max(160, Math.min(240, viewportHeight * 0.24));
  const atPageEnd = scrollY >= scrollable - 1;
  const updates = [];

  for (const [element, progress] of pendingReveals) {
    // Measure the group's layout position without the shift already applied.
    const top = element.getBoundingClientRect().top - (1 - progress) * revealOffset;
    const start = scrollY + top - viewportHeight * 0.85;
    const end = Math.min(start + distance, scrollable);
    const next = atPageEnd ? 1 : clampProgress((scrollY - start) / Math.max(1, end - start));
    if (next > progress) updates.push([element, next]);
  }

  for (const [element, progress] of updates) {
    if (progress === 1) finishReveal(element);
    else setRevealProgress(element, progress);
  }
}

function updateReadingPosition() {
  frame = 0;
  const { innerHeight: viewportHeight, scrollY } = window;
  const readingLine = viewportHeight * 0.35;
  const positions = chapters.map(chapter => chapter.getBoundingClientRect().top);
  const activeIndex = positions.findLastIndex(top => top <= readingLine);
  const scrollable = document.documentElement.scrollHeight - viewportHeight;
  const timelineLength = positions.at(-1) - positions[0];

  const pageProgress = scrollable > 0 ? clampProgress(scrollY / scrollable) : 0;
  const timelineProgress = timelineLength > 0
    ? clampProgress((readingLine - positions[0]) / timelineLength)
    : 0;

  progressBar.style.transform = `scaleX(${pageProgress})`;
  rail.style.setProperty('--timeline-progress', timelineProgress);
  if (!reduceMotion.matches) updateReveals(scrollY, viewportHeight, scrollable);

  const nextChapter = chapters[activeIndex];
  if (nextChapter === activeChapter) return;

  activeChapter?.classList.remove('is-current');
  activeChapter = nextChapter;
  activeChapter?.classList.add('is-current');

  for (const link of chapterLinks) {
    if (activeChapter && link.hash === `#${activeChapter.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  const currentLink = rail.querySelector('[aria-current]');
  if (!currentLink || rail.scrollWidth <= rail.clientWidth) return;

  const linkBounds = currentLink.getBoundingClientRect();
  const railBounds = rail.getBoundingClientRect();
  if (linkBounds.left < railBounds.left || linkBounds.right > railBounds.right) {
    rail.scrollTo({
      left: rail.scrollLeft + linkBounds.left - railBounds.left - (rail.clientWidth - linkBounds.width) / 2,
      behavior: reduceMotion.matches ? 'instant' : 'smooth',
    });
  }
}

function queueReadingUpdate() {
  if (!frame) frame = requestAnimationFrame(updateReadingPosition);
}

function openLinkedProject() {
  const hash = window.location.hash.slice(1);
  const target = hash ? document.getElementById(hash) : null;
  const group = target?.closest('[data-reveal]') ??
    target?.querySelector(':scope > [data-reveal], :scope > .chapter-copy > [data-reveal]');
  finishReveal(group);
  if (target instanceof HTMLDetailsElement && target.closest('.projects')) {
    target.open = true;
  }
  queueReadingUpdate();
}

if (!reduceMotion.matches) {
  const belowViewport = [...document.querySelectorAll('[data-reveal]')]
    .filter(element => element.getBoundingClientRect().top >= window.innerHeight);
  for (const element of belowViewport) {
    setRevealProgress(element, 0);
  }
}

document.addEventListener('focusin', event => finishReveal(event.target.closest('[data-reveal]')));
reduceMotion.addEventListener('change', () => {
  if (!reduceMotion.matches) return;
  for (const element of pendingReveals.keys()) finishReveal(element);
});
window.addEventListener('scroll', queueReadingUpdate, { passive: true });
window.addEventListener('resize', queueReadingUpdate);
window.addEventListener('hashchange', openLinkedProject);
new ResizeObserver(queueReadingUpdate).observe(document.body);
openLinkedProject();
