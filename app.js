/**
 * FLK Portfolio — Parallax, Galería en Muro Negro y Reproductor YouTube
 */

(function () {
  'use strict';

  const hero = document.getElementById('hero');
  const wallSection = document.getElementById('wallSection');
  const siteNav = document.getElementById('siteNav');
  const projectsBoard = document.getElementById('projectsBoard');
  const showreelBtn = document.getElementById('showreelBtn');

  // Elementos del Modal
  const videoModal = document.getElementById('videoModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalRole = document.getElementById('modalRole');
  const modalYoutubeLink = document.getElementById('modalYoutubeLink');
  const modalPlayerContainer = document.getElementById('modalPlayerContainer');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isCoarsePointer = window.matchMedia('(pointer: coarse)');
  let lastFocusedEl = null;

  /* =======================================================================
     1. EFECTO PARALLAX (Hero ~0.35x vs Muro negro 1x) + Cambio de Tema en Nav
     ======================================================================= */
  let ticking = false;

  function isIntroRunning() {
    const root = document.documentElement;
    return root.classList.contains('has-intro') && !root.classList.contains('intro-complete');
  }

  function updateParallaxAndNav() {
    ticking = false;

    const scrollY = isIntroRunning() ? 0 : window.scrollY || window.pageYOffset;
    const heroHeight = hero ? hero.offsetHeight : window.innerHeight * 0.9;

    // En desktop aplica parallax 0.35x por JS; en móvil táctil usa sticky nativo (60/120fps sin jitter)
    if (hero && !prefersReducedMotion.matches && !isCoarsePointer.matches) {
      const clampedScroll = Math.min(scrollY, heroHeight * 1.25);
      const heroOffset = clampedScroll * 0.35;
      hero.style.transform = `translate3d(0, -${heroOffset.toFixed(2)}px, 0)`;
    } else if (hero && hero.style.transform) {
      hero.style.transform = '';
    }

    // Cambia la barra de navegación de papel editorial a muro carbón al cubrir la portada
    if (wallSection && siteNav) {
      const wallTop = wallSection.getBoundingClientRect().top;
      const threshold = siteNav.offsetHeight + 12;
      const isOnWall = wallTop <= threshold;

      document.documentElement.classList.toggle('on-wall', isOnWall);

      if (isOnWall) {
        siteNav.classList.remove('theme-paper');
        siteNav.classList.add('theme-wall');
      } else {
        siteNav.classList.remove('theme-wall');
        siteNav.classList.add('theme-paper');
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallaxAndNav);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('touchmove', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateParallaxAndNav();

  /* =======================================================================
     2. RENDERIZADO DE LA GALERÍA DE PROYECTOS DESDE projects.js
     ======================================================================= */
  function createHandPlaySvg() {
    return `
      <svg class="hand-play" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M18,12 L52,32 L17,52 Z" />
        <path class="play-scratch" d="M16,10 L53,31 L16,54 L19,13" />
      </svg>
    `;
  }

  function renderProjects() {
    if (!projectsBoard || typeof FLK_PROJECTS === 'undefined') return;

    const fragment = document.createDocumentFragment();

    FLK_PROJECTS.forEach((project, index) => {
      const slot = document.createElement('div');
      slot.className = 'project-card-slot';
      slot.dataset.index = String(index);

      // Etiqueta al margen superior (ej. "FLK")
      if (project.marginTag) {
        const tag = document.createElement('span');
        tag.className = 'wall-margin-tag';
        tag.setAttribute('aria-hidden', 'true');
        tag.textContent = project.marginTag;
        slot.appendChild(tag);
      }

      // Nota al margen izquierdo (ej. "ARCHIVE / PAINT / INK")
      if (project.marginNote) {
        const note = document.createElement('span');
        note.className = 'wall-margin-note';
        note.setAttribute('aria-hidden', 'true');
        note.textContent = project.marginNote;
        slot.appendChild(note);
      }

      const button = document.createElement('button');
      button.type = 'button';
      button.className = `project-photo project-photo--${project.aspect || 'landscape'}`;
      button.dataset.id = project.id;
      button.style.setProperty('--tilt', project.tilt || '0deg');
      button.setAttribute(
        'aria-label',
        `Reproducir ${project.title.replace(/\n/g, ' ')} (${project.role})`
      );

      // Cintas adhesivas desgastadas en esquinas
      const tapesHtml = (project.tapes || [])
        .map((pos) => `<span class="tape tape--${pos}" aria-hidden="true"></span>`)
        .join('');

      const hintHtml = project.showHint
        ? `<span class="project-yt-hint" aria-hidden="true">YOUTUBE ↗</span>`
        : '';

      button.innerHTML = `
        ${tapesHtml}
        <div class="project-media">
          <img
            src="${project.image}"
            alt="${project.title.replace(/\n/g, ' ')}"
            class="project-img"
            loading="lazy"
          />
          <div class="photo-distress" aria-hidden="true"></div>
          <h3 class="project-title">${project.title}</h3>
          ${createHandPlaySvg()}
          ${hintHtml}
        </div>
      `;

      button.addEventListener('click', () => {
        openVideoModal({
          title: project.title.replace(/\n/g, ' '),
          role: `${project.role}${project.year ? ` · ${project.year}` : ''}`,
          youtubeId: project.youtubeId,
        });
      });

      slot.appendChild(button);

      if (project.footerPrompt) {
        const prompt = document.createElement('div');
        prompt.className = 'wall-footer-prompt';
        prompt.setAttribute('aria-hidden', 'true');
        prompt.textContent = project.footerPrompt;
        slot.appendChild(prompt);
      }

      fragment.appendChild(slot);
    });

    projectsBoard.innerHTML = '';
    projectsBoard.appendChild(fragment);
  }

  /* =======================================================================
     3. REPRODUCTOR MODAL DE YOUTUBE
     ======================================================================= */
  function extractYoutubeId(input) {
    if (!input) return '';
    const trimmed = String(input).trim();
    const match = trimmed.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : trimmed;
  }

  function openVideoModal({ title, role, youtubeId }) {
    if (!videoModal || !modalPlayerContainer) return;

    const cleanId = extractYoutubeId(youtubeId);
    lastFocusedEl = document.activeElement;

    modalTitle.textContent = title;
    modalRole.textContent = role || '';
    modalYoutubeLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(cleanId)}`;

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(cleanId)}?autoplay=1&rel=0&playsinline=1`;
    iframe.title = title;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    modalPlayerContainer.innerHTML = '';
    modalPlayerContainer.appendChild(iframe);

    videoModal.hidden = false;
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;

    videoModal.hidden = true;
    document.body.classList.remove('modal-open');
    modalPlayerContainer.innerHTML = '';

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeVideoModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeVideoModal);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && videoModal && !videoModal.hidden) {
      closeVideoModal();
    }
  });

  if (showreelBtn && typeof FLK_SHOWREEL !== 'undefined') {
    showreelBtn.addEventListener('click', () => {
      openVideoModal(FLK_SHOWREEL);
    });
  }

  // Mantiene scrollY = 0 durante toda la animación de entrada (evita que Live Preview / navegador suba la sección negra)
  if (document.documentElement.classList.contains('has-intro')) {
    const snapToTop = () => {
      if (isIntroRunning()) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    };

    snapToTop();
    window.addEventListener('load', snapToTop, { once: true });
    window.addEventListener('pageshow', snapToTop, { once: true });
    window.setTimeout(snapToTop, 60);
    window.setTimeout(snapToTop, 200);

    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      document.documentElement.classList.add('intro-complete');
      updateParallaxAndNav();
    }, 2420);
  }

  renderProjects();
})();
