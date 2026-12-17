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
    const comparison = document.querySelector('#comparativa').getBoundingClientRect();
    if (comparison.top <= targetLine && comparison.bottom >= targetLine) nearest = 5;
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
    if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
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

// Four production views: planning/shots as captures; photography/colour as live UX prototypes.
(()=>{const buttons=[...document.querySelectorAll('[data-source-screen]')],main=document.querySelector('#source-main'),dialog=document.querySelector('#source-dialog'),nativeDialog=document.querySelector('#native-studio-dialog'),nativeBody=document.querySelector('#native-studio-body');let current=0,moved=null,home=null;function choose(index){current=index;const button=buttons[index],title=button.querySelector('span').textContent.replace(/^\s*\d+\s*/, '');main.hidden=index>=2;if(index<2){main.src=button.querySelector('img').src;main.alt=title;}document.querySelector('#native-camera').hidden=index!==2;document.querySelector('#native-color').hidden=index!==3;document.querySelector('#source-title').textContent=title;document.querySelector('#source-number').textContent=String(index+1).padStart(2,'0')+' / 04';document.querySelector('#source-expand').textContent=index>=2?'Abrir herramienta en grande':'Ampliar pantalla';buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));document.querySelector('#source-expand').addEventListener('click',()=>{if(current>=2){moved=document.querySelector(current===2?'#native-camera':'#native-color');home=moved.parentElement;nativeBody.append(moved);document.querySelector('#native-studio-title').textContent=current===2?'Fotografía / cámara, óptica y luz':'Color / mesa de etalonaje';nativeDialog.showModal();return;}document.querySelector('#source-full').src=main.src;document.querySelector('#source-dialog-title').textContent=document.querySelector('#source-title').textContent;document.querySelector('#source-dialog>p').textContent='Prototipo visual de evolución · Datos y acciones de demostración';dialog.classList.remove('actual-size');document.querySelector('#source-real-size').setAttribute('aria-pressed','false');document.querySelector('#source-real-size').textContent='Tamaño real';dialog.showModal();});document.querySelector('#source-close').addEventListener('click',()=>dialog.close());document.querySelector('#native-studio-close').onclick=()=>nativeDialog.close();nativeDialog.addEventListener('close',()=>{if(moved&&home)home.insertBefore(moved,main.nextSibling);document.querySelector('#source-expand').focus({preventScroll:true});});})();

document.querySelector('#source-real-size').addEventListener('click',e=>{const d=document.querySelector('#source-dialog');const on=d.classList.toggle('actual-size');e.currentTarget.setAttribute('aria-pressed',String(on));e.currentTarget.textContent=window.CineticI18n.t(on?'Ajustar pantalla':'Tamaño real');});

document.querySelectorAll('[data-actual-screen]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#source-full').src=button.querySelector('img').src;document.querySelector('#source-dialog-title').textContent=button.dataset.actualScreen;document.querySelector('#source-dialog>p').textContent='Captura del sistema actual aportada por Zoopa';document.querySelector('#source-dialog').classList.remove('actual-size');document.querySelector('#source-real-size').setAttribute('aria-pressed','false');document.querySelector('#source-real-size').textContent='Tamaño real';document.querySelector('#source-dialog').showModal();}));

// Presentation-only relation explorer: all data is local, with no production actions.
(() => {
  const demo = document.querySelector('#relationship-demo');
  const dialog = document.querySelector('#relationship-dialog');
  const home = document.querySelector('#relationship-home');
  const tabs = [...demo.querySelectorAll('[data-relation-view]')];
  const steps = [...demo.querySelectorAll('[data-tour-step]')];
  const play = demo.querySelector('#relationship-play');
  const progress = demo.querySelector('.relation-progress');
  const panels = {mapa:'relation-map',desglose:'relation-breakdown',ficha:'relation-sheet'};
  const titles = {mapa:'Mapa de relaciones',desglose:'Desglose por escena',ficha:'Ficha y continuidad'};
  const details = {
    all:['Escenas, planos y assets','S01 · Introducción / S02 · Hallazgo en el vertedero','Selecciona el camión para ver el asset compartido entre las dos escenas.'],
    camion:['Camión de basura','S01 · P_001 y S02 · P_008','Una ficha compartida permite localizar el mismo objeto en ambas escenas.'],
    S01:['S01 · Introducción','7 planos visibles; P_001 desplegado','El plano P_001 conecta personajes, localizaciones y atrezo.'],
    S02:['S02 · Hallazgo en el vertedero','5 planos visibles; P_008 desplegado','El plano P_008 comparte el camión con P_001 de la introducción.'],
    P001:['P_001 · Introducción','Daniel, Edwin, Carles Porta, Koh Phangan, muelle y camión','Cada vínculo conserva el contexto entre plano y ficha.'],
    P008:['P_008 · Hallazgo en el vertedero','Trabajador, vertedero municipal y camión','Un mismo asset puede aparecer en escenas y planos distintos.'],
    daniel:['Daniel Sancho · L03','Vinculado a P_001 / S01 en esta vista','El look L03 figura en la captura original; no se deducen sus otras apariciones.'],
    edwin:['Edwin Arrieta · L01','Vinculado a P_001 / S01 en esta vista','La ficha y el look se mantienen asociados al plano.'],
    porta:['Carles Porta · L01','Vinculado a P_001 / S01 en esta vista','Relación de biblioteca observada en la captura aportada por Zoopa.'],
    koh:['Koh Phangan','Vinculada a P_001 / S01','La localización forma parte del contexto visual del plano.'],
    muelle:['Muelle de Koh Phangan','Vinculado a P_001 / S01','La biblioteca conserva el vínculo entre localización y plano.'],
    trabajador:['Trabajador del vertedero · L01','Vinculado a P_008 / S02','Personaje y look vinculados al plano desplegado.'],
    vertedero:['Vertedero municipal','Vinculado a P_008 / S02','Localización asociada al hallazgo en el vertedero.']
  };
  const copy = [demo.querySelector('#relation-selection'),demo.querySelector('#relation-links'),demo.querySelector('#relation-reason')];
  let step=0,elapsed=0,playing=false,visible=false,last=0,focus='all';
  const duration=8000;
  function select(key){
    focus=key; const selected=details[key]||details.all;copy.forEach((e,i)=>e.textContent=selected[i]);
    const edges=[...demo.querySelectorAll('.relation-edge')];
    const related=new Set([key]);
    edges.forEach(edge=>{const tokens=edge.dataset.links.split(' ');if(tokens.includes(key))tokens.forEach(t=>related.add(t));});
    demo.querySelectorAll('.relation-node').forEach(n=>{n.classList.toggle('is-muted',key!=='all'&&!related.has(n.dataset.focus));n.classList.toggle('is-active',key!=='all'&&n.dataset.focus===key);});
    edges.forEach(e=>{const active=key!=='all'&&e.dataset.links.split(' ').includes(key);e.classList.toggle('is-linked',active);e.classList.toggle('is-muted',key!=='all'&&!active);});
  }
  function view(name){tabs.forEach(t=>{const active=t.dataset.relationView===name;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;demo.querySelector('#'+t.getAttribute('aria-controls')).hidden=!active;});demo.querySelector('#relationship-view-title').textContent=titles[name];}
  function setStep(n){step=n;elapsed=0;steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));view(n<2?'mapa':n===2?'desglose':'ficha');select(n===0?'all':'camion');updateProgress();}
  function updateProgress(){const value=((step+elapsed/duration)/4)*100;progress.firstElementChild.style.width=value+'%';progress.setAttribute('aria-valuenow',String(Math.round(value)));}
  function setPlay(on){playing=on;play.setAttribute('aria-pressed',String(on));play.textContent=on?'Pausar recorrido':'Reproducir recorrido';}
  play.addEventListener('click',()=>{if(!playing&&step===3&&elapsed>=duration-100)setStep(0);setPlay(!playing);});
  steps.forEach((b,i)=>b.addEventListener('click',()=>{setPlay(false);setStep(i);}));
  tabs.forEach((tab,i)=>{
    const choose=()=>{setPlay(false);view(tab.dataset.relationView);select(tab.dataset.relationView==='mapa'?'all':'camion');};
    tab.addEventListener('click',choose);tab.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();e.stopPropagation();tabs[n].click();tabs[n].focus();});
  });
  demo.querySelectorAll('[data-focus]').forEach(n=>{
    const choose=()=>{setPlay(false);if(n.dataset.focus==='camion')setStep(focus==='camion'?0:1);else select(n.dataset.focus===focus?'all':n.dataset.focus);};
    n.addEventListener('click',choose);n.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();choose();}});
  });
  document.querySelector('#relationship-expand').addEventListener('click',()=>{document.querySelector('#relationship-dialog-body').append(demo);dialog.showModal();});
  document.querySelector('#relationship-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{home.append(demo);requestAnimationFrame(()=>document.querySelector('#relationship-expand').focus({preventScroll:true}));});
  if('IntersectionObserver'in window)new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);},{threshold:.1}).observe(home);
  else visible=true;
  function tick(now){const dt=last?Math.min(now-last,250):0;last=now;if(playing&&!document.hidden&&(visible||dialog.open)&&!document.documentElement.classList.contains('motion-paused')){elapsed+=dt;if(elapsed>=duration){if(step<3)setStep(step+1);else{elapsed=duration;setPlay(false);}}updateProgress();}requestAnimationFrame(tick);}requestAnimationFrame(tick);
  setStep(0);
})();

// Full-size media viewer shared by every video in the presentation.
(() => {
 const dialog=document.querySelector('#media-dialog'),player=document.querySelector('#media-video');let sourceVideo=null;
 document.querySelectorAll('video:not(#media-video)').forEach((video,index)=>{
  const actions=document.createElement('div');actions.className='media-view-actions';
  const button=document.createElement('button');button.type='button';button.className='media-enlarge';button.textContent='Ver vídeo en grande';button.dataset.mediaNumber=String(index+1);button.setAttribute('aria-label',window.CineticI18n.t('video.enlarge',{n:index+1}));
  const hint=document.createElement('p');hint.textContent='Pausa, amplía y revisa cada pantalla a tu ritmo.';actions.append(button,hint);video.after(actions);
  button.addEventListener('click',()=>{sourceVideo=video;const url=video.currentSrc||video.querySelector('source')?.getAttribute('src');if(!url)return;const time=video.currentTime;document.querySelectorAll('video').forEach(v=>v.pause());player.src=url;player.poster=video.poster;document.querySelector('#media-title').textContent=index===0?'Muestra de producción · Ganaderos':'Recorrido de la herramienta';dialog.showModal();player.addEventListener('loadedmetadata',()=>{player.currentTime=Math.min(time,player.duration||time);player.playbackRate=Number(document.querySelector('#media-speed').value);player.play().catch(()=>{});},{once:true});player.load();});
 });
 document.querySelector('#media-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{player.pause();if(sourceVideo&&Number.isFinite(player.currentTime))sourceVideo.currentTime=player.currentTime;});
 document.querySelector('#media-speed').addEventListener('change',e=>player.playbackRate=Number(e.target.value));
})();

document.querySelectorAll('[data-design-screen]').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#source-full').src=button.dataset.designSrc;document.querySelector('#source-dialog-title').textContent=button.dataset.designScreen;document.querySelector('#source-dialog>p').textContent='Rediseño de interfaz basado en la captura original · Navegación de demostración';document.querySelector('#source-dialog').classList.remove('actual-size');document.querySelector('#source-real-size').setAttribute('aria-pressed','false');document.querySelector('#source-real-size').textContent='Tamaño real';document.querySelector('#source-dialog').classList.remove('actual-size');document.querySelector('#source-real-size').setAttribute('aria-pressed','false');document.querySelector('#source-real-size').textContent='Tamaño real';document.querySelector('#source-dialog').showModal();}));

(()=>{const items=[...document.querySelectorAll('[data-celluloid-parallax]')],reduce=matchMedia('(prefers-reduced-motion: reduce)'),root=document.documentElement;let scheduled=false;function paint(){scheduled=false;for(const image of items){if(reduce.matches||root.classList.contains('motion-paused')){image.style.transform='';continue;}const r=image.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)image.style.transform=`translate3d(0,${Math.max(-36,Math.min(36,(innerHeight/2-r.top-r.height/2)*.1))}px,0)`;}}addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(paint)}},{passive:true});addEventListener('resize',paint);reduce.addEventListener('change',paint);document.querySelector('#motion-toggle').addEventListener('click',paint);const dialog=document.querySelector('#ppm-product-dialog'),open=document.querySelector('#ppm-open');open.addEventListener('click',()=>{document.querySelectorAll('video').forEach(v=>v.pause());dialog.showModal()});document.querySelector('#ppm-product-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>requestAnimationFrame(()=>open.focus({preventScroll:true})));paint()})();

// Focused comparison keeps the CINETIC column and the selected alternative visible.
(()=>{const select=document.querySelector('#comparison-select'),table=document.querySelector('.feature-comparison');select.addEventListener('change',()=>{table.classList.toggle('focused-comparison',select.value!=='all');table.querySelectorAll('[data-competitor]').forEach(cell=>{cell.hidden=select.value!=='all'&&cell.dataset.competitor!=='cinetic'&&cell.dataset.competitor!==select.value;});});})();
