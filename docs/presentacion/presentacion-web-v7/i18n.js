/* Local presentation copy only. Embedded application prototypes stay in Spanish. */
(() => {
  'use strict';
  const { copies, messages } = JSON.parse(document.querySelector('#presentation-translations').textContent);
  const languages = ['es', 'en', 'ca'];
  const normalise = value => value.replace(/\s+/g, ' ').trim();
  // Interactive controls may recreate their nodes using the language already on
  // screen. Recover the Spanish source so a later language switch also updates them.
  const reverseCopies = new Map();
  for (const [source, translations] of Object.entries(copies)) {
    for (const translated of Object.values(translations)) {
      if (!reverseCopies.has(normalise(translated))) reverseCopies.set(normalise(translated), source);
    }
  }
  const sourceKey = value => copies[normalise(value)] ? normalise(value) : reverseCopies.get(normalise(value));
  const texts = new Map(), attributes = new Map();
  const selector = document.querySelector('#language-select');
  const excluded = 'script,style,noscript,[data-no-translate],#relationship-demo,#native-camera,#native-color';
  let language = 'es';
  const locales = { es: 'es-ES', en: 'en-GB', ca: 'ca-ES' };

  function t(source, values = {}) {
    let result = messages[source]?.[language] ?? (language === 'es' ? source : copies[normalise(source)]?.[language] ?? source);
    return result.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
  }
  function ignored(element) { return !element || Boolean(element.closest(excluded)); }
  function applyText(node, source) {
    const translated = t(source.trim());
    const result = source.replace(source.trim(), translated);
    if (node.nodeValue !== result) node.nodeValue = result;
  }
  function rememberText(node) {
    if (ignored(node.parentElement)) return;
    const value = node.nodeValue;
    const key = sourceKey(value);
    if (!key) return;
    const source = value.replace(value.trim(), key);
    texts.set(node, source);
    applyText(node, source);
  }
  const translatedAttributes = ['title', 'alt', 'aria-label', 'placeholder', 'data-actual-screen', 'data-design-screen', 'content'];
  function rememberAttributes(element) {
    if (ignored(element)) return;
    for (const name of translatedAttributes) {
      const current = element.getAttribute(name);
      if (!current) continue;
      const source = sourceKey(current);
      if (!source) continue;
      if (!attributes.has(element)) attributes.set(element, new Map());
      attributes.get(element).set(name, source);
      const translated = t(source);
      if (current !== translated) element.setAttribute(name, translated);
    }
  }
  function scan(node) {
    if (node.nodeType === Node.TEXT_NODE) { rememberText(node); return; }
    if (node.nodeType !== Node.ELEMENT_NODE || ignored(node)) return;
    rememberAttributes(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(child) {
        if (child.nodeType === Node.ELEMENT_NODE) return ignored(child) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      const child = walker.currentNode;
      if (child.nodeType === Node.TEXT_NODE) rememberText(child);
      else rememberAttributes(child);
    }
  }
  function updateContactLinks() {
    document.querySelectorAll('a[href^="mailto:"]:not(#est-contact):not(#plan-send)').forEach(link => {
      link.href = 'mailto:hola@zoopa.es?subject=' + encodeURIComponent(t('email.subject'));
    });
  }
  function setLanguage(next, { persist = true, updateUrl = true } = {}) {
    if (!languages.includes(next)) return;
    language = next;
    document.documentElement.lang = language;
    selector.value = language;
    for (const [node, source] of texts) {
      if (!node.isConnected) { texts.delete(node); continue; }
      applyText(node, source);
    }
    for (const [element, values] of attributes) {
      if (!element.isConnected) { attributes.delete(element); continue; }
      for (const [name, source] of values) element.setAttribute(name, t(source));
    }
    if (persist) { try { localStorage.setItem('cinetic-presentation-language', language); } catch (_) {} }
    if (updateUrl) {
      try { const url = new URL(location.href); url.searchParams.set('lang', language); history.replaceState(null, '', url); } catch (_) {}
    }
    updateContactLinks();
    document.querySelectorAll('[data-media-number]').forEach(button => {
      button.setAttribute('aria-label', t('video.enlarge', { n: button.dataset.mediaNumber }));
    });
    document.dispatchEvent(new CustomEvent('cinetic:languagechange', { detail: { language } }));
  }
  window.CineticI18n = { t, setLanguage, get language() { return language; }, get locale() { return locales[language]; } };
  scan(document.documentElement);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') rememberText(record.target);
      else if (record.type === 'attributes') rememberAttributes(record.target);
      else for (const node of record.addedNodes) scan(node);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: translatedAttributes });
  selector.addEventListener('change', () => setLanguage(selector.value));
  let saved;
  try { saved = localStorage.getItem('cinetic-presentation-language'); } catch (_) {}
  const requested = new URLSearchParams(location.search).get('lang');
  setLanguage(languages.includes(requested) ? requested : languages.includes(saved) ? saved : 'es', { persist: false, updateUrl: false });
})();
