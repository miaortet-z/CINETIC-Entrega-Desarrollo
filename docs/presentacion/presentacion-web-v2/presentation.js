'use strict';

(() => {
  const root = document.documentElement;
  const chapters = [...document.querySelectorAll('.chapter')];
  const navLinks = [...document.querySelectorAll('.chapter-nav a')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pauseButton = document.querySelector('#motion-toggle');
  const presentButton = document.querySelector('#presentation-toggle');
  const videos = [...document.querySelectorAll('video')];
  const autoVideos = videos.filter(video => video.dataset.auto === 'true');
  const visibleVideos = new Set();
  let currentChapter = 0;
  let motionPaused = reducedMotion.matches;

  if (!reducedMotion.matches) root.classList.add('js-motion');

  function loadVideo(video) {
    let updated = false;
    video.querySelectorAll('source[data-src]').forEach(source => {
      source.src = source.dataset.src;
      source.removeAttribute('data-src');
      updated = true;
    });
    if (updated) video.load();
  }

  function playIfAllowed(video) {
    if (motionPaused || reducedMotion.matches || document.hidden || video.closest('[hidden]')) return;
    loadVideo(video);
    const play = video.play();
    if (play && typeof play.catch === 'function') play.catch(() => {
      // The visible poster and native play control remain available if autoplay is blocked.
    });
  }

  function updateMotionControl() {
    root.classList.toggle('motion-paused', motionPaused);
    pauseButton.setAttribute('aria-pressed', String(motionPaused));
    pauseButton.title = motionPaused ? 'Reanudar vídeos y animaciones' : 'Pausar vídeos y animaciones';
    pauseButton.querySelector('span').textContent = motionPaused ? 'Reanudar' : 'Pausar';
    pauseButton.querySelector('svg').innerHTML = motionPaused ? '<path d="m8 5 11 7-11 7Z"/>' : '<path d="M8 5v14M16 5v14"/>';
  }

  pauseButton.addEventListener('click', () => {
    motionPaused = !motionPaused;
    if (motionPaused) videos.forEach(video => video.pause());
    else visibleVideos.forEach(video => playIfAllowed(video));
    updateMotionControl();
  });

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      root.classList.remove('js-motion');
      motionPaused = true;
      videos.forEach(video => video.pause());
    }
    updateMotionControl();
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -15px 0px' });
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35 && !video.closest('[hidden]')) {
          visibleVideos.add(video);
          playIfAllowed(video);
        } else {
          visibleVideos.delete(video);
          video.pause();
        }
      });
    }, { threshold: [0, 0.35] });
    autoVideos.forEach(video => videoObserver.observe(video));
  } else {
    root.classList.remove('js-motion');
  }

  // Loading on native play keeps keyboard and touch users in control, including reduced-motion mode.
  videos.forEach(video => {
    video.addEventListener('play', () => {
      loadVideo(video);
      videos.filter(other => other !== video).forEach(other => other.pause());
    });
    video.addEventListener('pointerdown', () => loadVideo(video), { once: true });
    video.addEventListener('keydown', () => loadVideo(video), { once: true });
    video.addEventListener('error', () => {
      // A missing media asset must not obscure the poster or the accompanying explanation.
      video.removeAttribute('autoplay');
    });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach(video => video.pause());
    else visibleVideos.forEach(video => playIfAllowed(video));
  });

  const taskTabs = [...document.querySelectorAll('[data-task]')];
  function activateTask(tab, moveFocus = false) {
    taskTabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
      const video = panel.querySelector('video');
      if (!selected) {
        video.pause();
        visibleVideos.delete(video);
      } else {
        const rect = panel.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          visibleVideos.add(video);
          playIfAllowed(video);
        }
      }
    });
    if (moveFocus) tab.focus();
  }

  function wireTabs(tabs, activate) {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        event.stopPropagation();
        activate(tabs[next], true);
      });
    });
  }
  wireTabs(taskTabs, activateTask);

  const demoDialog = document.querySelector('#demo-dialog');
  const expandedVideo = document.querySelector('#demo-fullscreen');
  let expandedSource = null;
  const taskNames = { planificacion: 'Planificar la secuencia', copiloto: 'Copiloto de fotografía', montaje: 'Primer montaje y entrega editable' };
  document.querySelector('#expand-demo').addEventListener('click', () => {
    const activeTab = taskTabs.find(tab => tab.getAttribute('aria-selected') === 'true');
    const panel = document.getElementById(activeTab.getAttribute('aria-controls'));
    expandedSource = panel.querySelector('video');
    loadVideo(expandedSource);
    const shouldPlay = !expandedSource.paused && !motionPaused && !reducedMotion.matches;
    const currentTime = expandedSource.currentTime;
    expandedSource.pause();
    expandedVideo.poster = expandedSource.poster;
    expandedVideo.src = expandedSource.currentSrc || expandedSource.querySelector('source').src;
    expandedVideo.load();
    document.querySelector('#demo-dialog-title').textContent = taskNames[activeTab.dataset.task];
    demoDialog.showModal();
    expandedVideo.addEventListener('loadedmetadata', () => {
      if (!demoDialog.open) return;
      expandedVideo.currentTime = Math.min(currentTime, expandedVideo.duration || currentTime);
      if (shouldPlay) expandedVideo.play().catch(() => {});
    }, { once: true });
  });
  document.querySelector('#close-demo').addEventListener('click', () => demoDialog.close());
  demoDialog.addEventListener('click', event => {
    if (event.target !== demoDialog) return;
    const rect = demoDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) demoDialog.close();
  });
  demoDialog.addEventListener('close', () => {
    expandedVideo.pause();
    if (expandedSource && visibleVideos.has(expandedSource)) playIfAllowed(expandedSource);
  });

  const phaseCopy = [
    ['A1 · Antes de comprometer producción', 'Revisar qué existe y qué falta. Proponer cobertura y técnicas con una previsión de horas, coste, calendario y revisiones.'],
    ['A2 · Antes de producir en volumen', 'Validar el tratamiento visual mediante storyboard, animatic, referencias, looks e imágenes clave. El estilo aprobado guía la producción.'],
    ['A3 · Antes de incorporar los planos', 'Revisar alternativas y seleccionar versiones de planos, por lote o secuencia. Conservar su ficha, criterios y procedencia.'],
    ['A4 · Antes del acabado', 'Revisar el primer corte editable en Premiere. El montador puede refinarlo y el responsable aprueba el montaje que pasa a VFX, color y sonido.'],
    ['A5 · Antes de entregar', 'Comprobar el máster contra el perfil acordado y verificar película, proyecto editable y medios. La aprobación identifica la versión que se entrega.']
  ];
  const phaseTabs = [...document.querySelectorAll('[data-phase]')];
  function activatePhase(tab, moveFocus = false) {
    phaseTabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    const copy = phaseCopy[Number(tab.dataset.phase)];
    document.querySelector('#phase-detail-label').textContent = copy[0];
    document.querySelector('#phase-detail-text').textContent = copy[1];
    document.querySelector('#phase-detail').setAttribute('aria-labelledby', tab.id);
    if (moveFocus) tab.focus();
  }
  wireTabs(phaseTabs, activatePhase);

  function updateChapter() {
    const targetLine = window.innerHeight * 0.38;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    chapters.forEach((chapter, index) => {
      const rect = chapter.getBoundingClientRect();
      if (rect.top <= targetLine && rect.bottom >= targetLine) nearest = index;
      else if (Math.abs(rect.top - targetLine) < distance) {
        distance = Math.abs(rect.top - targetLine);
      }
    });
    currentChapter = nearest;
    navLinks.forEach((link, index) => {
      if (index === nearest) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    document.querySelector('#chapter-counter').textContent = `${String(nearest + 1).padStart(2, '0')} / 07`;
    document.querySelector('#previous-chapter').disabled = nearest === 0;
    document.querySelector('#next-chapter').disabled = nearest === chapters.length - 1;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('#reading-progress').style.width = `${max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0}%`;
  }

  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { updateChapter(); scrollFrame = 0; });
  }, { passive: true });
  window.addEventListener('resize', updateChapter);

  function goToChapter(index) {
    const safeIndex = Math.max(0, Math.min(chapters.length - 1, index));
    chapters[safeIndex].scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${chapters[safeIndex].id}`);
  }
  document.querySelector('#previous-chapter').addEventListener('click', () => goToChapter(currentChapter - 1));
  document.querySelector('#next-chapter').addEventListener('click', () => goToChapter(currentChapter + 1));

  function updatePresentationMode(active) {
    root.classList.toggle('presentation-mode', active);
    presentButton.setAttribute('aria-pressed', String(active));
    presentButton.querySelector('span').textContent = active ? 'Salir' : 'Presentar';
    presentButton.title = active ? 'Salir del modo presentación' : 'Abrir en pantalla completa';
    document.querySelector('#keyboard-hint').hidden = !active;
  }

  presentButton.addEventListener('click', async () => {
    if (root.classList.contains('presentation-mode')) {
      if (document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen().catch(() => {});
      updatePresentationMode(false);
      return;
    }
    updatePresentationMode(true);
    if (document.documentElement.requestFullscreen) {
      try { await document.documentElement.requestFullscreen(); } catch (_) { /* Presentation navigation also works without fullscreen permission. */ }
    }
    document.querySelector('#presentation').focus({ preventScroll: true });
  });
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) {
      updatePresentationMode(false);
    }
  });

  document.addEventListener('keydown', event => {
    const target = event.target;
    if (document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape' && !demoDialog.open) {
      updatePresentationMode(false);
      return;
    }
    if (target.closest('input,textarea,select,button,a,summary,video,[contenteditable="true"]')) return;
    const presenting = root.classList.contains('presentation-mode');
    if (!presenting) return;
    if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      goToChapter(currentChapter + 1);
    } else if (['ArrowLeft', 'PageUp'].includes(event.key)) {
      event.preventDefault();
      goToChapter(currentChapter - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToChapter(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToChapter(chapters.length - 1);
    }
  });

  updateMotionControl();
  updateChapter();
})();

// Explorador de imágenes de interfaz. No simula cambios de datos de producción.
(()=>{const buttons=[...document.querySelectorAll('[data-source-screen]')];const main=document.querySelector('#source-main');const dialog=document.querySelector('#source-dialog');let current=0;function choose(index){current=index;const button=buttons[index];const title=button.querySelector('span').textContent.replace(/^\s*\d+\s*/, '');main.src=button.querySelector('img').src;main.alt='Propuesta UX: '+title;document.querySelector('#source-title').textContent=title;document.querySelector('#source-number').textContent=String(index+1).padStart(2,'0')+' / 14';buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}buttons.forEach((button,index)=>button.addEventListener('click',()=>choose(index)));document.querySelector('#source-expand').addEventListener('click',()=>{document.querySelector('#source-full').src=main.src;document.querySelector('#source-dialog-title').textContent=document.querySelector('#source-title').textContent;dialog.showModal();});document.querySelector('#source-close').addEventListener('click',()=>dialog.close());})();

document.querySelector('#source-real-size').addEventListener('click',e=>{const d=document.querySelector('#source-dialog');const on=d.classList.toggle('actual-size');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=on?'Ajustar pantalla':'Tamaño real';});
