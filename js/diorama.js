/**
 * OCEARION — MOTEUR DIORAMA 2.5D (index.html)
 * 1. Parallaxe douce multicouche (transform: translate3d) au mouvement de la souris
 * 2. Canvas atmosphérique : poussière d'étoiles, bancs de plancton doré/cyan, et bulles/éclats au survol des portails
 * 3. Ultra-optimisé : une seule boucle RAF, pause hors onglet actif, respect de prefers-reduced-motion
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const initDioramaEngine = () => {
    const canvas = document.getElementById('diorama-particles');
    const layers = Array.from(document.querySelectorAll('[data-parallax]'));
    const landmarks = Array.from(document.querySelectorAll('.landmark[data-burst-color]'));

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let plankton = [];
    let bursts = [];
    let rafId = null;

    // Coordonnées souris normalisées [-1, 1] avec interpolation douce
    const mouse = { tx: 0, ty: 0, cx: 0, cy: 0 };
    let hoveredLandmark = null;
    let emitAccumulator = 0;

    const PLANKTON_TONES = [
      { rgb: '0, 245, 212', glow: 'rgba(0, 245, 212, 0.7)' },   // Cyan bioluminescent
      { rgb: '254, 228, 64', glow: 'rgba(254, 228, 64, 0.65)' }, // Plancton doré
      { rgb: '0, 187, 249', glow: 'rgba(0, 187, 249, 0.65)' },   // Bleu abyssal
      { rgb: '255, 117, 151', glow: 'rgba(255, 117, 151, 0.5)' }, // Spores corail
    ];

    const seedParticles = () => {
      const compact = window.innerWidth < 768;
      const starCount = compact ? 55 : 110;
      const planktonCount = compact ? 28 : 56;

      // Étoiles concentrées dans le haut cosmique (0% à 58% de la hauteur)
      stars = Array.from({ length: starCount }, () => {
        const yRatio = Math.pow(Math.random(), 1.35) * 0.62;
        return {
          x: Math.random() * width,
          y: yRatio * height,
          r: 0.55 + Math.random() * 1.25,
          depth: 0.15 + Math.random() * 0.45,
          alpha: 0.25 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.01 + Math.random() * 0.018,
          gold: Math.random() > 0.85,
        };
      });

      // Bancs de plancton doré & cyan répartis en bancs fluides dans l'océan
      const schoolCenters = [
        { x: width * 0.2, y: height * 0.65 },
        { x: width * 0.5, y: height * 0.52 },
        { x: width * 0.8, y: height * 0.68 },
      ];

      plankton = Array.from({ length: planktonCount }, (_, i) => {
        const inSchool = i % 2 === 0;
        const school = schoolCenters[i % schoolCenters.length];
        const tone = PLANKTON_TONES[i % PLANKTON_TONES.length];
        const x = inSchool
          ? school.x + (Math.random() - 0.5) * width * 0.32
          : Math.random() * width;
        const y = inSchool
          ? school.y + (Math.random() - 0.5) * height * 0.34
          : height * 0.22 + Math.random() * height * 0.78;

        return {
          x,
          y,
          r: 1.3 + Math.random() * 2.2,
          vx: 0.08 + Math.random() * 0.18,
          vy: -(0.12 + Math.random() * 0.24),
          amp: 0.22 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.015,
          alpha: 0.35 + Math.random() * 0.5,
          depth: 0.4 + Math.random() * 0.8,
          tone,
        };
      });
    };

    const spawnPortalBurst = (el, count) => {
      const target = el.querySelector('.landmark__artwork') || el;
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const color = el.dataset.burstColor || '0, 245, 212';
      const secondary = el.dataset.burstSecondary || '254, 228, 64';

      for (let i = 0; i < count; i += 1) {
        const useGold = i % 3 === 0;
        bursts.push({
          x: rect.left + rect.width * (0.18 + Math.random() * 0.64),
          y: rect.top + rect.height * (0.25 + Math.random() * 0.55),
          vx: (Math.random() - 0.5) * 0.9,
          vy: -(0.65 + Math.random() * 1.45),
          r: 1.5 + Math.random() * 2.4,
          life: 1,
          decay: 0.012 + Math.random() * 0.014,
          rgb: useGold ? secondary : color,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();

      if (width <= 960) {
        layers.forEach((layer) => {
          layer.style.transform = '';
        });
      }

      if (prefersReducedMotion) drawFrame(false);
    };

    const updateParallax = () => {
      if (width <= 960) return;
      const maxShiftX = 26;
      const maxShiftY = 14;

      for (const layer of layers) {
        const depth = parseFloat(layer.dataset.parallax || '0');
        const tx = (-mouse.cx * maxShiftX * depth).toFixed(2);
        const ty = (-mouse.cy * maxShiftY * depth).toFixed(2);
        layer.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }
    };

    const drawFrame = (animate = true) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        mouse.cx += (mouse.tx - mouse.cx) * 0.055;
        mouse.cy += (mouse.ty - mouse.cy) * 0.055;
        updateParallax();

        if (hoveredLandmark) {
          emitAccumulator += 1;
          if (emitAccumulator >= 8) {
            spawnPortalBurst(hoveredLandmark, 3);
            emitAccumulator = 0;
          }
        }
      }

      // 1. Poussière d'étoiles en voûte cosmique
      ctx.shadowBlur = 0;
      for (const s of stars) {
        if (animate) s.phase += s.speed;
        const px = s.x - mouse.cx * s.depth * 18;
        const py = s.y - mouse.cy * s.depth * 10;
        const a = s.alpha * (0.62 + 0.38 * Math.sin(s.phase));

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(254, 228, 64, ${a.toFixed(3)})`
          : `rgba(248, 250, 252, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Bancs de plancton doré / cyan
      for (const p of plankton) {
        if (animate) {
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase) * p.amp;
          p.y += p.vy;

          if (p.y < -14) {
            p.y = height + 14;
            p.x = Math.random() * width;
          }
          if (p.x > width + 14) p.x = -14;
          if (p.x < -14) p.x = width + 14;
        }

        const px = p.x - mouse.cx * p.depth * 24;
        const py = p.y - mouse.cy * p.depth * 14;
        const a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tone.rgb}, ${a.toFixed(3)})`;
        ctx.shadowBlur = 11;
        ctx.shadowColor = p.tone.glow;
        ctx.fill();
      }

      // 3. Particules ascendantes au survol d'un portail
      if (bursts.length > 0) {
        bursts = bursts.filter((b) => b.life > 0.03);
        for (const b of bursts) {
          b.x += b.vx + Math.sin(b.life * 8) * 0.25;
          b.y += b.vy;
          b.life -= b.decay;

          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r * (0.4 + 0.6 * b.life), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${b.rgb}, ${Math.max(0, b.life).toFixed(3)})`;
          ctx.shadowBlur = 14;
          ctx.shadowColor = `rgba(${b.rgb}, 0.85)`;
          ctx.fill();
        }
      }

      if (animate && !document.hidden) {
        rafId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    resize();

    let resizeTimer;
    window.addEventListener(
      'resize',
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resize, 160);
      },
      { passive: true }
    );

    if (!prefersReducedMotion) {
      window.addEventListener(
        'pointermove',
        (event) => {
          mouse.tx = (event.clientX / window.innerWidth - 0.5) * 2;
          mouse.ty = (event.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );

      landmarks.forEach((el) => {
        el.addEventListener('pointerenter', () => {
          hoveredLandmark = el;
          spawnPortalBurst(el, 12);
        });
        el.addEventListener('pointerleave', () => {
          if (hoveredLandmark === el) hoveredLandmark = null;
        });
        el.addEventListener('focus', () => {
          hoveredLandmark = el;
          spawnPortalBurst(el, 10);
        });
        el.addEventListener('blur', () => {
          if (hoveredLandmark === el) hoveredLandmark = null;
        });
      });

      rafId = window.requestAnimationFrame(() => drawFrame(true));

      document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = window.requestAnimationFrame(() => drawFrame(true));
        }
      });
    }
  };

  document.addEventListener('DOMContentLoaded', initDioramaEngine);
})();
