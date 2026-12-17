(() => {
  'use strict';
  const root = document.querySelector('#production-estimator');
  if (!root) return;
  const i18n = window.CineticI18n, t = (key, values) => i18n.t(key, values);
  const q = selector => root.querySelector(selector);
  const dialog = document.querySelector('#production-plan-dialog');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, timer = 0, current = { time: 0, cost: 0 }, chosenFile = null, fileError = false;
  const money = n => n.toLocaleString(i18n.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const nfmt = n => n.toLocaleString(i18n.locale, { maximumFractionDigits: 1 });
  const v = id => Math.max(0, Number(q('#' + id).value) || 0);
  const days = n => t(Math.abs(n - 1) < .001 ? 'day' : 'days', { n: nfmt(n) });

  function compute() {
    const shoot = v('est-shoot'), edit = v('est-edit'), mode = q('#est-mode').value;
    const share = mode === 'ai' ? 1 : v('est-share') / 100;
    const rs = v('est-rate-shoot'), re = v('est-rate-edit'), budget = v('est-ai-budget');
    const afterShoot = shoot * (1 - .9 * share), afterEdit = edit * (1 - .6 * share);
    const before = shoot + edit, after = afterShoot + afterEdit;
    const beforeCost = shoot * rs + edit * re, afterCost = afterShoot * rs + afterEdit * re + budget;
    return { shoot, edit, mode, share, rs, re, budget, afterShoot, afterEdit, before, after, beforeCost, afterCost,
      time: before ? 100 * (before - after) / before : 0,
      cost: beforeCost ? 100 * (beforeCost - afterCost) / beforeCost : 0 };
  }
  function percent(n) { return (Math.abs(n) < .05 ? '' : n < 0 ? '+' : '−') + nfmt(Math.abs(n)) + '%'; }
  function paint(a) {
    q('[data-result=time]').textContent = percent(a.time);
    q('[data-result=cost]').textContent = percent(a.cost);
    q('[data-cost-label]').textContent = t(a.cost < 0 ? 'de aumento del coste directo estimado' : 'de ahorro del coste directo estimado');
    document.querySelectorAll('[data-impact-time]').forEach(x => x.textContent = percent(a.time));
    document.querySelectorAll('[data-impact-cost]').forEach(x => x.textContent = percent(a.cost));
  }
  function summary(a) {
    return t('email.summary', {
      mode: t(a.mode === 'ai' ? 'Solo IA' : 'Híbrido'), share: nfmt(a.share * 100),
      shoot: nfmt(a.shoot), edit: nfmt(a.edit), afterShoot: nfmt(a.afterShoot), afterEdit: nfmt(a.afterEdit), time: nfmt(a.time),
      beforeCost: money(a.beforeCost), afterCost: money(a.afterCost), budget: money(a.budget), rs: money(a.rs), re: money(a.re)
    });
  }
  function updateLinks(a) {
    const body = t('email.intro') + '\n\n' + summary(a) + '\n\n' + t('email.needs') + '\n';
    q('#est-contact').href = 'mailto:hola@zoopa.es?subject=' + encodeURIComponent(t('email.subject')) + '&body=' + encodeURIComponent(body);
  }
  function refreshMail() {
    const notes = document.querySelector('#plan-notes').value;
    const body = t('email.planIntro') + '\n\n' + t('email.attachment') + ' ' + (chosenFile ? chosenFile.name : t('pendiente')) + '\n\n' + notes + '\n\n' + summary(compute());
    document.querySelector('#plan-send').href = 'mailto:hola@zoopa.es?subject=' + encodeURIComponent(t('email.planSubject')) + '&body=' + encodeURIComponent(body);
  }
  function calculate({ animate = true } = {}) {
    cancelAnimationFrame(frame);
    const a = compute();
    q('#est-share-row').hidden = a.mode === 'ai';
    q('#est-share-value').textContent = nfmt(a.share * 100) + '%';
    q('[data-shoot-after]').textContent = days(a.afterShoot);
    q('[data-edit-after]').textContent = days(a.afterEdit);
    q('[data-before-days]').textContent = nfmt(a.before) + ' → ' + days(a.after);
    q('[data-before-cost]').textContent = money(a.beforeCost);
    q('[data-after-cost]').textContent = money(a.afterCost);
    updateLinks(a); refreshMail();
    const old = { ...current }, t0 = performance.now();
    const duration = animate && !reduced.matches && !document.documentElement.classList.contains('motion-paused') ? 900 : 0;
    q('[data-est-status]').textContent = t(duration ? 'RECALCULANDO LA ESTIMACIÓN…' : 'ESTIMACIÓN ACTUALIZADA');
    function tick(now) {
      const f = duration ? Math.min(1, (now - t0) / duration) : 1, ease = 1 - Math.pow(1 - f, 3);
      current = { time: old.time + (a.time - old.time) * ease, cost: old.cost + (a.cost - old.cost) * ease };
      paint(current);
      if (f < 1) frame = requestAnimationFrame(tick);
      else {
        current = { time: a.time, cost: a.cost };
        q('[data-est-status]').textContent = t(a.beforeCost ? 'ESTIMACIÓN ORIENTATIVA · SUPUESTOS EDITABLES' : 'AÑADE JORNADAS Y TARIFAS PARA ESTIMAR');
      }
    }
    frame = requestAnimationFrame(tick);
  }
  root.querySelectorAll('input,select').forEach(element => element.addEventListener('input', () => {
    clearTimeout(timer); timer = setTimeout(calculate, 120);
  }));
  q('#est-upload').onclick = () => { dialog.showModal(); document.querySelector('#plan-message').textContent = ''; };
  document.querySelector('#plan-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => q('#est-upload').focus({ preventScroll: true }));
  const input = document.querySelector('#production-plan-file'), drop = document.querySelector('#production-plan-drop');
  const fileLabel = document.querySelector('#plan-file-name');
  function fileStatus() {
    fileLabel.textContent = fileError ? t('Elige PDF, DOCX, XLSX, XLS, CSV o TXT de hasta 20 MB.') : chosenFile
      ? chosenFile.name + ' · ' + Math.ceil(chosenFile.size / 1024) + ' KB · ' + t('preparado localmente') : '';
  }
  function selectFile(file) {
    if (!file) return;
    fileError = !/\.(pdf|docx|xlsx|xls|csv|txt)$/i.test(file.name) || file.size > 20 * 1024 * 1024;
    chosenFile = fileError ? null : file;
    fileStatus(); refreshMail();
  }
  document.querySelector('#plan-choose').onclick = () => input.click();
  input.onchange = event => selectFile(event.target.files[0]);
  document.querySelector('#plan-notes').oninput = refreshMail;
  ['dragenter', 'dragover'].forEach(name => drop.addEventListener(name, event => { event.preventDefault(); drop.classList.add('dragover'); }));
  ['dragleave', 'drop'].forEach(name => drop.addEventListener(name, event => { event.preventDefault(); drop.classList.remove('dragover'); }));
  drop.addEventListener('drop', event => selectFile(event.dataTransfer.files[0]));
  document.querySelector('#plan-send').onclick = event => {
    if (!chosenFile) { event.preventDefault(); document.querySelector('#plan-message').textContent = t('Selecciona tu plan antes de preparar el correo.'); return; }
    refreshMail();
  };
  document.addEventListener('cinetic:languagechange', () => { calculate({ animate: false }); fileStatus(); });
  calculate();
  window.CineticEstimate = { calculate: compute };
})();
