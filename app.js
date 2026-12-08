'use strict';
const root = document.querySelector('#face-root');
const button = document.querySelector('#face-switch');
const errorBox = document.querySelector('#site-error');
const base = new URL('./', document.baseURI);
let config, active = -1, activeCSS = null, switching = false;
const cache = new Map();
const keys = ['telegram', 'email', 'github'];

async function get(url, type) {
  const response = await fetch(url, {cache: 'no-cache'});
  if (!response.ok) throw new Error(`${response.status}: ${url}`);
  return type === 'json' ? response.json() : response.text();
}
function contactURL(key, value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const raw = value.trim();
    const url = new URL(key === 'email' && !raw.startsWith('mailto:') ? `mailto:${raw}` : raw);
    if (key === 'email') return url.protocol === 'mailto:' && url.pathname ? url.href : null;
    return url.protocol === 'https:' && url.hostname === (key === 'telegram' ? 't.me' : 'github.com') ? url.href : null;
  } catch { return null; }
}
function prepareContacts(fragment) {
  fragment.querySelectorAll('[data-contact]').forEach(link => {
    const key = link.dataset.contact;
    const value = keys.includes(key) && contactURL(key, config.contacts[key]);
    if (value) { link.href = value; link.removeAttribute('aria-disabled'); }
    else { link.removeAttribute('href'); link.setAttribute('aria-disabled', 'true'); }
  });
}
function preload(face) {
  if (cache.has(face.id)) return cache.get(face.id);
  const folder = new URL(`faces/${face.id}/`, base);
  const task = get(new URL('view.html', folder)).then(html => ({html, css: new URL('style.css', folder).href}));
  cache.set(face.id, task);
  task.catch(() => cache.delete(face.id));
  return task;
}
function loadCSS(href) {
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href; link.media = 'not all';
    link.onload = () => resolve(link);
    link.onerror = () => { link.remove(); reject(new Error('Could not load face stylesheet')); };
    document.head.append(link);
  });
}
function requestedFace() {
  const id = location.hash.slice(1);
  const requested = config.faces.findIndex(face => face.id === id);
  if (requested !== -1) return requested;
  const initial = config.faces.findIndex(face => face.id === config.defaultFace);
  return initial === -1 ? 0 : initial;
}
function reportError(message) { errorBox.textContent = message; errorBox.hidden = false; }
async function showFace(index, updateURL = true) {
  if (switching || index === active) return;
  switching = true; button.disabled = true; root.setAttribute('aria-busy', 'true');
  errorBox.hidden = true;
  let nextCSS;
  try {
    const face = config.faces[index];
    const data = await preload(face);
    const template = document.createElement('template');
    template.innerHTML = data.html;
    prepareContacts(template.content);
    nextCSS = await loadCSS(data.css);
    root.removeAttribute('data-entering');
    document.body.dataset.face = face.id;
    nextCSS.media = 'all';
    activeCSS?.remove(); activeCSS = nextCSS;
    root.replaceChildren(template.content);
    root.setAttribute('data-entering', '');
    active = index;
    const next = config.faces[(index + 1) % config.faces.length];
    document.querySelector('#face-name').textContent = face.name;
    document.querySelector('#face-count').textContent = `${String(index + 1).padStart(2, '0')} / ${String(config.faces.length).padStart(2, '0')}`;
    button.setAttribute('aria-label', `Next face: ${next.name}`);
    button.title = `Switch to ${next.name}`;
    button.hidden = config.faces.length < 2;
    document.querySelector('meta[name="theme-color"]').content = face.themeColor || '#070814';
    document.querySelector('#face-announcement').textContent = `${face.name} face, ${index + 1} of ${config.faces.length}`;
    if (updateURL && location.hash !== `#${face.id}`) history.replaceState(null, '', `#${face.id}`);
    if (config.faces.length > 1) preload(next).catch(() => {});
  } catch (err) {
    if (nextCSS && nextCSS !== activeCSS) nextCSS.remove();
    console.error(err); reportError('Could not load this face. Please try again.');
  } finally { switching = false; button.disabled = false; root.setAttribute('aria-busy', 'false'); }
}
async function init() {
  try {
    config = await get(new URL('config.json', base), 'json');
    if (!config.contacts || !Array.isArray(config.faces) || !config.faces.length || config.faces.some(face => !/^[a-z0-9-]+$/.test(face.id) || typeof face.name !== 'string') || new Set(config.faces.map(f => f.id)).size !== config.faces.length) throw new Error('Invalid config.json');
    button.addEventListener('click', () => showFace((active + 1) % config.faces.length));
    window.addEventListener('hashchange', () => showFace(requestedFace(), false));
    await showFace(requestedFace());
  } catch (err) {
    console.error(err); root.setAttribute('aria-busy', 'false');
    reportError('Could not load config.json. Open this site through GitHub Pages or a local HTTP server.');
  }
}
init();
