const lock = document.querySelector('#lock');
const desktop = document.querySelector('#desktop');
const workspace = document.querySelector('#workspace');
const enter = lock.querySelector('.enter');
const menus = [...document.querySelectorAll('.clock-menu, .window-options')];
const dock = document.querySelector('.dock');
const windows = new Map([...workspace.querySelectorAll('[data-app]')].map(element => [
  element.dataset.app, { element, body: element.querySelector('.app-body'), mode: 'closed' },
]));
// The old route and this route render the same Astro components at build time.
const finder = workspace.querySelector('.finder');
const projectList = finder.querySelector('nav');
const projectContent = finder.querySelector('.project-content');
const projectBack = projectContent.querySelector('[data-project-list]');
const previewItems = [...windows.get('preview').element.querySelectorAll('[data-preview-item]')];
const previewVideo = windows.get('preview').element.querySelector('video');
let previewFile = 'portrait';
const textEditor = windows.get('textedit').element;
const documentText = textEditor.querySelector('[data-document-content]');
let textDocument = null;
let documentRequest = 0;

function labelProjectFile(element, type, label) {
  const icon = Object.assign(document.createElement('span'), { className: 'project-file-icon', textContent: type });
  icon.dataset.type = type;
  icon.setAttribute('aria-hidden', 'true');
  element.append(icon, Object.assign(document.createElement('span'), { textContent: label }));
}
const chapters = workspace.querySelectorAll('.milestone');
for (const chapter of chapters) {
  const projects = [...chapter.querySelectorAll('details.project-entry, details.project-visual')];
  if (!projects.length) continue;
  const group = document.createElement('h4');
  group.textContent = ({ paninti: 'Full Stack', backend: 'Backend', frontend: 'Frontend & DevOps', 'lead-backend': 'Lead Backend' })[chapter.id];
  const folders = document.createElement('div');
  folders.className = 'project-folders';
  projectList.append(group, folders);
  for (const item of projects) {
    const title = item.querySelector('.project-title').textContent;
    const makeLink = () => Object.assign(document.createElement('a'), { href: '#' + item.id, textContent: title });
    item.before(makeLink());
    const folder = makeLink();
    const icon = document.createElement('span');
    icon.className = 'project-folder-icon';
    icon.setAttribute('aria-hidden', 'true');
    folder.prepend(icon);
    folders.append(folder);
    const article = document.createElement('article');
    article.id = item.id;
    article.hidden = true;
    const heading = document.createElement('h3');
    heading.textContent = title;
    heading.tabIndex = -1;
    const date = item.querySelector('.caption');
    const files = document.createElement('div');
    files.className = 'project-files';
    const readOverview = Object.assign(document.createElement('button'), { type: 'button' });
    readOverview.dataset.open = 'textedit';
    readOverview.dataset.projectDocument = item.id;
    readOverview.setAttribute('aria-controls', 'app-textedit');
    labelProjectFile(readOverview, 'TXT', 'Overview.txt');
    files.append(readOverview);
    if (item.id === 'commerce') {
      for (const [key, type, label] of [['storefront-image', 'IMG', 'Storefront preview.webp'], ['storefront-demo', 'MP4', 'Storefront demo.mp4']]) {
        const button = Object.assign(document.createElement('button'), { type: 'button' });
        labelProjectFile(button, type, label);
        button.dataset.open = 'preview';
        button.dataset.previewFile = key;
        button.setAttribute('aria-controls', 'app-preview');
        files.append(button);
      }
      const visit = Object.assign(document.createElement('a'), {
        href: 'https://paninti.com/', target: '_blank', rel: 'noopener',
      });
      visit.setAttribute('aria-label', 'Visit storefront (opens in a new tab)');
      labelProjectFile(visit, 'URL', 'Visit storefront ↗');
      files.append(visit);
    }
    article.append(heading, date, files);
    projectContent.append(article);
    item.remove();
  }
}
workspace.querySelector('#projects')?.removeAttribute('id');
const chaptersById = new Map([...chapters].map(chapter => [chapter.id, chapter]));
const projectsById = new Map([...projectContent.querySelectorAll('article')].map(project => [project.id, project]));

let topLayer = 0;
let current = null;
let unlocked = false;
let restoringFocus = false;
let phone = false;
let navigation = { app: null, detail: null, depth: 0 };
let entry = 0;
const readingPositions = new Map();
let projectReturn = null;
history.replaceState({ portfolio: navigation }, '');
history.scrollRestoration = 'manual';

function focus(element) {
  restoringFocus = true;
  element?.focus({ preventScroll: true });
  restoringFocus = false;
}

function showLock(show) {
  lock.hidden = !show;
  desktop.hidden = show;
  unlocked = !show;
  if (show) {
    previewVideo.pause();
    for (const state of windows.values()) state.animation?.cancel();
    focus(enter);
    return;
  }
  syncLayout();
  if (phone && navigation.app) showMobile(navigation, true);
  else focus(phone ? dock.querySelector('button') : desktop.querySelector('.owner'));
}

function activate(app, moveFocus = true) {
  const state = windows.get(app);
  current = app;
  state.layer = ++topLayer;
  state.element.style.zIndex = state.layer;
  document.querySelector('#active-app').textContent = dock.querySelector(`[data-open="${app}"]`).textContent.trim();
  for (const [name, item] of windows) item.element.classList.toggle('active', app === name);
  if (moveFocus) focus(state.element.querySelector('h2'));
}

function paintWindows() {
  for (const [app, state] of windows) {
    state.element.hidden = phone ? navigation.app !== app : state.mode !== 'open' && !state.departing;
    dock.querySelector(`[data-open="${app}"]`).classList.toggle('running', state.mode !== 'closed');
  }
  desktop.classList.toggle('in-app', phone && !!navigation.app);
  if (windows.get('preview').element.hidden) previewVideo.pause();
}

function geometry(state, requested = state.rect, center = false) {
  const width = workspace.clientWidth;
  const height = workspace.clientHeight;
  if (!width || !height) return;
  const defaultHeight = state.element.dataset.app === 'about' ? 410 : 570;
  const w = Math.min(width, Math.max(310, requested?.w ?? 755));
  const h = Math.min(height, Math.max(215, requested?.h ?? defaultHeight));
  const x = center || !requested ? (width - w) / 2 : Math.max(0, Math.min(width - w, requested.x));
  const y = center || !requested ? (height - h) / 2 : Math.max(0, Math.min(height - h, requested.y));
  state.rect = { x, y, w, h };
  const shown = state.maximized ? { x: 0, y: 0, w: width, h: height } : state.rect;
  Object.assign(state.element.style, { left: shown.x + 'px', top: shown.y + 'px', width: shown.w + 'px', height: shown.h + 'px' });
}

function selectProject(id) {
  projectList.hidden = !!id;
  projectContent.hidden = !id;
  for (const project of projectsById.values()) project.hidden = project.id !== id;
  if (id) {
    windows.get('projects').body.scrollTop = 0;
    focus(projectsById.get(id)?.querySelector('h3'));
  }
}

function selectPreview(file = previewFile) {
  previewFile = file;
  previewVideo.pause();
  for (const item of previewItems) item.hidden = item.dataset.previewItem !== file;
  if (file === 'storefront-demo' && !previewVideo.hasAttribute('src')) previewVideo.src = previewVideo.dataset.source;
}

async function showTextDocument(id) {
  const project = projectsById.get(id);
  if (!project) return;
  textDocument = id;
  const request = ++documentRequest;
  const url = `/projects/${id}/Overview.txt`;
  textEditor.querySelector('[data-document-project]').textContent = project.querySelector('h3').textContent;
  textEditor.querySelector('[data-document-download]').href = url;
  windows.get('textedit').body.scrollTop = 0;
  documentText.textContent = 'Loading…';
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Unable to open project overview');
    const text = await response.text();
    if (request === documentRequest) documentText.textContent = text;
  } catch {
    if (request === documentRequest) documentText.textContent = 'Unable to load this file. Reopen it to try again or use the download link.';
  }
}

function showChapter(id, moveFocus = true) {
  const window = windows.get('journey').element;
  window.classList.toggle('has-chapter', !!id);
  if (phone) for (const chapter of chapters) chapter.hidden = !!id && chapter.id !== id;
  else for (const chapter of chapters) chapter.hidden = false;
  if (id && moveFocus) {
    const target = chaptersById.get(id);
    target?.scrollIntoView();
    focus(target);
  }
}

function showMobile(view, restore = false) {
  navigation = view;
  paintWindows();
  if (view.app === 'projects') {
    selectProject(view.detail);
    projectBack.hidden = !!view.fromProjectList;
  }
  if (view.app === 'journey') showChapter(view.detail);
  if (view.app === 'preview') selectPreview(view.detail ?? previewFile);
  if (view.app === 'textedit' && view.detail !== textDocument) showTextDocument(view.detail);
  if (!view.app) {
    focus(workspace.querySelector('.shortcuts button'));
    return;
  }
  const state = windows.get(view.app);
  const back = state.element.querySelector('[data-back]');
  back.hidden = !view.depth;
  back.textContent = view.fromProjectList ? '‹ Projects' : view.detail && view.app === 'journey' ? '‹ Timeline' : '‹ Back';
  const previous = restore && readingPositions.get(view.key);
  if (!view.detail || view.app === 'preview' || view.app === 'textedit' || previous?.trigger) focus(previous?.trigger || state.element.querySelector('h2'));
  state.body.scrollTop = previous ? previous.top : 0;
}

function goMobile(app, detail) {
  if (app === navigation.app && detail === navigation.detail) return;
  if (navigation.app) readingPositions.set(navigation.key, { top: windows.get(navigation.app).body.scrollTop, trigger: document.activeElement });
  const fromProjectList = app === 'projects' && !!detail && navigation.app === 'projects' && !navigation.detail;
  const view = { app, detail, fromProjectList, depth: navigation.depth + 1, key: ++entry };
  history.pushState({ portfolio: view }, '');
  showMobile(view);
}

addEventListener('popstate', event => {
  navigation = event.state?.portfolio ?? { app: null, detail: null, depth: 0 };
  if (unlocked && phone) showMobile(navigation, true);
});

function openApp(app, detail = null) {
  if (phone) {
    goMobile(app, detail);
    return;
  }
  const state = windows.get(app);
  const wasClosed = state.mode === 'closed';
  const restoring = state.mode === 'minimized';
  stopWindowMotion(state);
  state.mode = 'open';
  paintWindows();
  geometry(state, state.rect, wasClosed);
  activate(app);
  if (app === 'projects' && (detail || wasClosed)) selectProject(detail);
  if (app === 'projects') projectBack.hidden = false;
  if (app === 'journey' && detail) showChapter(detail);
  if (app === 'preview' && detail) selectPreview(detail);
  if (app === 'textedit' && detail) showTextDocument(detail);
  if (restoring) dockAnimation(app, state, true);
  else if (wasClosed) animateWindow(state, [{ opacity: 0, transform: 'translateY(8px) scale(.985)' }, { opacity: 1, transform: 'none' }], 180);
}

function syncLayout() {
  const compact = innerWidth < 768 || (innerWidth < 1000 && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600);
  const changed = compact !== phone;
  phone = compact;
  desktop.classList.toggle('phone', phone);
  if (phone && changed && current && !navigation.app) {
    const detail = current === 'projects' ? projectContent.querySelector('article:not([hidden])')?.id
      : current === 'textedit' ? textDocument : null;
    goMobile(current, detail ?? null);
  }
  if (phone) {
    if (changed) showMobile(navigation, true);
    return;
  }
  if (changed && navigation.app) openApp(navigation.app, navigation.detail);
  showChapter(null, false);
  paintWindows();
  for (const state of windows.values()) if (state.rect) geometry(state);
}

function stopWindowMotion(state) {
  const animation = state.animation;
  state.animation = null;
  animation?.cancel();
  state.departing = false;
  state.element.inert = false;
  state.element.classList.remove('departing');
}

function animateWindow(state, frames, duration, departing = false) {
  if (motion.matches) return;
  const animation = state.element.animate(frames, { duration, easing: 'cubic-bezier(.24,.72,.32,1)' });
  state.animation = animation;
  state.departing = departing;
  state.element.inert = departing;
  state.element.classList.toggle('departing', departing);
  const finish = () => {
    if (state.animation !== animation) return;
    stopWindowMotion(state);
    if (state.mode === 'closed') state.body.scrollTop = 0;
    paintWindows();
  };
  animation.finished.then(finish, finish);
}

function dockAnimation(app, state, reverse) {
  const icon = dock.querySelector(`[data-open="${app}"]`).getBoundingClientRect();
  const rect = state.element.getBoundingClientRect();
  const dx = icon.x + icon.width / 2 - rect.x - rect.width / 2;
  const dy = icon.y + icon.height / 2 - rect.y - rect.height / 2;
  const rectangle = 'polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)';
  const frames = [
    { transform: 'none', clipPath: rectangle, opacity: 1 },
    { transform: `translate(${dx * .34}px, ${dy * .53}px) scale(.83,.67)`,
      clipPath: 'polygon(0% 0%, 100% 0%, 86% 50%, 66% 100%, 34% 100%, 14% 50%)', opacity: 1 },
    { transform: `translate(${dx}px, ${dy}px) scale(.055,.035)`, clipPath: rectangle, opacity: 0 },
  ];
  animateWindow(state, reverse ? frames.reverse() : frames, 340, !reverse);
}

// Reserve the page's context menu for a future desktop action menu.
document.addEventListener('contextmenu', event => event.preventDefault());

// Keep ordinary scrolling and leave the browser's reset zoom shortcut available.
document.addEventListener('wheel', event => {
  if (event.ctrlKey || event.metaKey) event.preventDefault();
}, { passive: false });
for (const gesture of ['gesturestart', 'gesturechange']) {
  document.addEventListener(gesture, event => event.preventDefault(), { passive: false });
}
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && ['+', '=', '-'].includes(event.key)) event.preventDefault();
});

document.addEventListener('click', event => {
  const opener = event.target.closest('[data-open]');
  const anchor = event.target.closest('#workspace a[href^="#"]');
  const control = event.target.closest('[data-window]');
  for (const menu of menus) if (!menu.contains(event.target)) menu.open = false;
  if (opener) {
    const detail = opener.dataset.previewFile ?? opener.dataset.projectDocument ?? null;
    if (phone && detail) focus(opener);
    openApp(opener.dataset.open, detail);
  } else if (anchor) {
    event.preventDefault();
    const id = anchor.hash.slice(1);
    if (projectsById.has(id)) {
      const fromFolder = projectList.contains(anchor);
      if (phone && fromFolder) focus(anchor);
      projectReturn = fromFolder ? { trigger: anchor, top: windows.get('projects').body.scrollTop } : null;
      openApp('projects', id);
    } else if (chaptersById.has(id)) openApp('journey', id);
    else if (windows.has(id)) openApp(id);
  } else if (event.target.closest('[data-project-list]')) {
    if (phone) {
      goMobile('projects', null);
    } else {
      selectProject(null);
      windows.get('projects').body.scrollTop = projectReturn?.top ?? 0;
      focus(projectReturn?.trigger ?? projectList.querySelector('h3'));
    }
  } else if (event.target.closest('[data-back]')) {
    if (navigation.depth) history.back();
  } else if (event.target.closest('[data-home]')) {
    history.go(-navigation.depth);
  } else if (event.target.closest('[data-lock]')) {
    showLock(true);
  } else if (control) {
    const app = control.closest('[data-app]').dataset.app;
    const state = windows.get(app);
    const action = control.dataset.window;
    const before = state.element.getBoundingClientRect();
    stopWindowMotion(state);
    if (action === 'maximize') {
      state.maximized = !state.maximized;
      control.setAttribute('aria-label', (state.maximized ? 'Restore ' : 'Maximize ') + state.element.querySelector('h2').textContent);
      geometry(state);
      const after = state.element.getBoundingClientRect();
      animateWindow(state, [
        { transformOrigin: 'top left', transform: `translate(${before.x - after.x}px, ${before.y - after.y}px) scale(${before.width / after.width}, ${before.height / after.height})` },
        { transformOrigin: 'top left', transform: 'none' },
      ], 260);
      return;
    }
    if (action === 'minimize') dockAnimation(app, state, false);
    if (app === 'preview') previewVideo.pause();
    state.mode = action === 'close' ? 'closed' : 'minimized';
    if (action === 'close') {
      animateWindow(state, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], 160, true);
      if (!state.departing) state.body.scrollTop = 0;
      state.maximized = false;
      state.element.querySelector('[data-window="maximize"]').setAttribute('aria-label', 'Maximize ' + state.element.querySelector('h2').textContent);
    }
    paintWindows();
    const next = [...windows].filter(([, item]) => item.mode === 'open').sort((a, b) => b[1].layer - a[1].layer)[0];
    if (next) {
      activate(next[0]);
      if (app === 'preview' && action === 'close' && next[0] === 'about') {
        focus(next[1].element.querySelector('.portrait-open'));
      } else if (action === 'close' && next[0] === 'projects') {
        if (app === 'preview') focus(next[1].element.querySelector(`[data-preview-file="${previewFile}"]`));
        if (app === 'textedit') focus(next[1].element.querySelector(`article:not([hidden]) [data-project-document="${textDocument}"]`));
      }
    } else {
      current = null;
      document.querySelector('#active-app').textContent = 'Desktop';
      const target = (app === 'preview' || app === 'textedit') && action === 'close'
        ? desktop.querySelector('.owner')
        : dock.querySelector(`[data-open="${app}"]`);
      focus(target);
    }
  }
});

for (const [app, state] of windows) {
  const element = state.element;
  let drag;
  let frame;
  element.addEventListener('focusin', () => {
    if (!phone && !restoringFocus && current !== app) activate(app, false);
  });
  element.addEventListener('pointerdown', event => {
    if (phone || event.button !== 0) return;
    activate(app, false);
    if (state.maximized || event.target.closest('button, details, input')) return;
    const edge = event.target.dataset.edge;
    if (!edge && !event.target.closest('.titlebar')) return;
    event.preventDefault();
    stopWindowMotion(state);
    element.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, rect: { ...state.rect }, edge };
  });
  element.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    const { x, y, w, h } = drag.rect;
    const edge = drag.edge;
    const left = Math.max(0, Math.min(x + w - 310, x + dx));
    const top = Math.max(0, Math.min(y + h - 215, y + dy));
    const rect = edge ? {
      x: edge.includes('w') ? left : x,
      y: edge.includes('n') ? top : y,
      w: edge.includes('w') ? w + x - left : edge.includes('e') ? Math.min(workspace.clientWidth - x, w + dx) : w,
      h: edge.includes('n') ? h + y - top : edge.includes('s') ? Math.min(workspace.clientHeight - y, h + dy) : h,
    } : { x: x + dx, y: y + dy, w, h };
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => geometry(state, rect));
  });
  element.addEventListener('lostpointercapture', () => { drag = undefined; });
  const options = element.querySelector('.window-options');
  options.querySelector('summary').addEventListener('click', () => {
    if (options.open) return;
    for (const input of options.querySelectorAll('input')) input.value = Math.round(state.rect[input.dataset.geometry]);
  });
  options.addEventListener('change', event => {
    const input = event.target;
    if (!Number.isFinite(input.valueAsNumber)) return;
    stopWindowMotion(state);
    state.maximized = false;
    element.querySelector('[data-window="maximize"]').setAttribute('aria-label', 'Maximize ' + element.querySelector('h2').textContent);
    geometry(state, { ...state.rect, [input.dataset.geometry]: input.valueAsNumber });
    input.value = Math.round(state.rect[input.dataset.geometry]);
  });
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
function startBootIntro() {
  const root = document.documentElement;
  const pending = root.hasAttribute('data-boot-pending');
  delete root.dataset.bootPending;
  if (!pending || motion.matches) return;
  try {
    sessionStorage.setItem('mac-boot-seen', '1');
  } catch {
    return;
  }

  const intro = document.querySelector('#boot-intro');
  const skip = intro.querySelector('.boot-skip');
  lock.inert = true;
  intro.hidden = false;
  const finish = () => {
    if (intro.hidden) return;
    clearTimeout(deadline);
    motion.removeEventListener('change', finish);
    intro.hidden = true;
    lock.inert = false;
    focus(enter);
  };
  const deadline = setTimeout(finish, 2100);
  intro.addEventListener('animationend', event => {
    if (event.target === intro) finish();
  });
  skip.addEventListener('click', finish, { once: true });
  motion.addEventListener('change', finish, { once: true });
  focus(skip);
}

const clocks = [...document.querySelectorAll('[data-clock]')];
const timeFormatter = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' });
const dateFormatter = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' });
let clockTimer;
function updateClock() {
  clearTimeout(clockTimer);
  const now = new Date();
  for (const clock of clocks) {
    clock.textContent = timeFormatter.format(now);
    clock.dateTime = now.toISOString();
  }
  lock.querySelector('[data-date]').textContent = dateFormatter.format(now);
  if (!document.hidden) clockTimer = setTimeout(updateClock, 60_050 - Date.now() % 60_000);
}

const scenes = ['morning', 'sunset', 'night'];
const layers = [...document.querySelectorAll('.wallpapers > div')];
const hour = new Date().getHours();
let scene = hour < 6 || hour >= 20 ? 2 : hour >= 16 ? 1 : 0;
let layer = 1;
let wallpaperTimer;
let wallpaperRequest = 0;
let firstWallpaper = true;
async function setWallpaper(index) {
  const request = ++wallpaperRequest;
  const image = new Image();
  image.src = `/wallpapers/${scenes[index]}-${innerWidth < 768 ? 'portrait' : 'wide'}.webp`;
  try {
    await image.decode();
    if (request !== wallpaperRequest) return;
    const next = 1 - layer;
    layers[next].style.backgroundImage = `url("${image.src}")`;
    layers[next].classList.toggle('wallpaper-first', firstWallpaper);
    layers[next].classList.add('wallpaper-ready');
    layers[layer].classList.remove('wallpaper-first', 'wallpaper-ready');
    firstWallpaper = false;
    layer = next;
    scene = index;
  } catch {
    // Keep the current wallpaper or the base color.
  }
}
function scheduleWallpaper() {
  clearTimeout(wallpaperTimer);
  if (!motion.matches && !document.hidden) wallpaperTimer = setTimeout(async () => {
    await setWallpaper((scene + 1) % scenes.length);
    scheduleWallpaper();
  }, 300_000);
}

motion.addEventListener('change', () => {
  if (motion.matches) for (const state of windows.values()) state.animation?.cancel();
  scheduleWallpaper();
});
document.addEventListener('visibilitychange', () => {
  updateClock();
  scheduleWallpaper();
});
let portraitWallpaper = innerWidth < 768;
addEventListener('resize', () => {
  for (const state of windows.values()) state.animation?.cancel();
  if (unlocked) syncLayout();
  if (portraitWallpaper !== (innerWidth < 768)) {
    portraitWallpaper = !portraitWallpaper;
    setWallpaper(scene);
  }
});
enter.addEventListener('click', () => showLock(false));
enter.disabled = false;
updateClock();
startBootIntro();
setWallpaper(scene);
scheduleWallpaper();
