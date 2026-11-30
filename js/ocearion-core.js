/**
 * OCEARION CORE — Moteur partagé sur toutes les pages
 * 1. Décor vivant Canvas : poussière d'étoiles en parallaxe souris + plancton bioluminescent
 * 2. HUD flottant : état de défilement & menu mobile accessible au clavier
 * 3. Retour discret sur le bouton CV PDF placeholder
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Canvas vivant multicouche (Étoiles parallaxe + Plancton luminescent)
     ======================================================================== */
  const initLivingBackdrop = () => {
    const canvas = document.getElementById('ocearion-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let plankton = [];
    let rafId = null;

    // Parallaxe douce au mouvement de la souris (normalisée [-1, 1])
    const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    const PLANKTON_PALETTE = [
      { rgb: '0, 245, 212', glow: 'rgba(0, 245, 212, 0.55)' },   // Cyan électrique
      { rgb: '0, 187, 249', glow: 'rgba(0, 187, 249, 0.5)' },    // Bleu abyssal
      { rgb: '155, 93, 229', glow: 'rgba(155, 93, 229, 0.45)' }, // Violet nébuleux
    ];

    const seedScene = () => {
      const compact = window.innerWidth < 768;
      const starCount = compact ? 38 : 74;
      const planktonCount = compact ? 14 : 26;

      stars = Array.from({ length: starCount }, () => {
        const depth = 0.25 + Math.random() * 0.75;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.55 + depth * 1.05,
          depth,
          baseAlpha: 0.22 + depth * 0.5,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.008 + Math.random() * 0.014,
          isGold: Math.random() > 0.94,
        };
      });

      plankton = Array.from({ length: planktonCount }, (_, i) => {
        const tone = PLANKTON_PALETTE[i % PLANKTON_PALETTE.length];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.5 + Math.random() * 2.1,
          vy: -(0.12 + Math.random() * 0.22),
          driftAmp: 0.25 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.01 + Math.random() * 0.012,
          baseAlpha: 0.28 + Math.random() * 0.42,
          depth: 0.6 + Math.random() * 0.6,
          tone,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedScene();
      if (prefersReducedMotion) render(false);
    };

    const render = (animate = true) => {
      ctx.clearRect(0, 0, width, height);

      // Interpolation douce de la parallaxe souris
      if (animate) {
        pointer.currentX += (pointer.targetX - pointer.currentX) * 0.045;
        pointer.currentY += (pointer.targetY - pointer.currentY) * 0.045;
      }

      // Couche 1 : Poussière d'étoiles en parallaxe douce
      ctx.shadowBlur = 0;
      for (const s of stars) {
        if (animate) s.twinklePhase += s.twinkleSpeed;

        const px = s.x + pointer.currentX * s.depth * 22;
        const py = s.y + pointer.currentY * s.depth * 18;
        const alpha = s.baseAlpha * (0.68 + 0.32 * Math.sin(s.twinklePhase));

        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(254, 228, 64, ${alpha.toFixed(3)})`
          : `rgba(248, 250, 252, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Couche 2 : Plancton bioluminescent flottant
      for (const p of plankton) {
        if (animate) {
          p.phase += p.phaseSpeed;
          p.y += p.vy;
          p.x += Math.sin(p.phase) * p.driftAmp;

          if (p.y < -16) {
            p.y = height + 16;
            p.x = Math.random() * width;
          }
          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;
        }

        const px = p.x + pointer.currentX * p.depth * 30;
        const py = p.y + pointer.currentY * p.depth * 24;
        const alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));

        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tone.rgb}, ${alpha.toFixed(3)})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.tone.glow;
        ctx.fill();
      }

      if (animate && !document.hidden) {
        rafId = window.requestAnimationFrame(() => render(true));
      }
    };

    resize();

    let resizeTimer;
    window.addEventListener(
      'resize',
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 180);
      },
      { passive: true }
    );

    if (!prefersReducedMotion) {
      window.addEventListener(
        'pointermove',
        (event) => {
          pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
          pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );

      rafId = window.requestAnimationFrame(() => render(true));

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = window.requestAnimationFrame(() => render(true));
        }
      });
    }
  };

  /* ========================================================================
     2. HUD flottant & Navigation mobile accessible
     ======================================================================== */
  const initHud = () => {
    const header = document.querySelector('.hud-header');
    const toggle = document.getElementById('hud-toggle');
    const nav = document.getElementById('hud-nav');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!toggle || !nav) return;

    const closeNav = () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
        closeNav();
      }
    });
  };

  /* ========================================================================
     3. Toast CV PDF (Placeholder)
     ======================================================================== */
  const initCvFeedback = () => {
    const toast = document.getElementById('toast');
    const triggers = document.querySelectorAll('[data-cv-trigger]');
    if (!toast || triggers.length === 0) return;

    let timer;
    triggers.forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        const href = trigger.getAttribute('href');
        if (!href || href === '#cv-placeholder') {
          event.preventDefault();
          toast.textContent = 'CV PDF (placeholder) : ajoutez votre fichier dans assets/CV.pdf puis mettez à jour le lien.';
          toast.classList.add('is-visible');
          window.clearTimeout(timer);
          timer = window.setTimeout(() => toast.classList.remove('is-visible'), 4200);
        }
      });
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initLivingBackdrop();
    initHud();
    initCvFeedback();
  });
})();
