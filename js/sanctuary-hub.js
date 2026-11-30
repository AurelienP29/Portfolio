/**
 * OCEARION — SANCTUARY HUB INTERACTIONS
 * Émet des particules bioluminescentes depuis l'artefact survolé ou focalisé au clavier.
 * Ultra-léger : 0% CPU au repos (la boucle RAF s'arrête dès que les particules s'éteignent).
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const initArtifactSparks = () => {
    const canvas = document.getElementById('hub-burst-canvas');
    const artifacts = Array.from(document.querySelectorAll('.artifact[data-spark-color]'));
    if (!canvas || artifacts.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let sparks = [];
    let rafId = null;
    let activeArtifact = null;
    let emitTimer = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnSparks = (el, count = 6) => {
      const visual = el.querySelector('.artifact__visual') || el;
      const rect = visual.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const color = el.dataset.sparkColor || '0, 245, 212';

      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.55 + Math.random() * 1.45;
        sparks.push({
          x: cx + (Math.random() - 0.5) * 32,
          y: cy + (Math.random() - 0.5) * 32,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.65,
          radius: 1.4 + Math.random() * 2.2,
          life: 1,
          decay: 0.016 + Math.random() * 0.018,
          color,
        });
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      sparks = sparks.filter((p) => p.life > 0.02);

      for (const p of sparks) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.012; // Légère flottabilité ascendante
        p.life -= p.decay;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(0, p.life).toFixed(3)})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${p.color}, 0.75)`;
        ctx.fill();
      }

      if (sparks.length > 0 && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const startEmitting = (el) => {
      activeArtifact = el;
      spawnSparks(el, 10);
      window.clearInterval(emitTimer);
      emitTimer = window.setInterval(() => {
        if (activeArtifact && !document.hidden) {
          spawnSparks(activeArtifact, 3);
        }
      }, 170);
    };

    const stopEmitting = () => {
      activeArtifact = null;
      window.clearInterval(emitTimer);
      emitTimer = null;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    artifacts.forEach((artifact) => {
      artifact.addEventListener('pointerenter', () => startEmitting(artifact));
      artifact.addEventListener('pointerleave', stopEmitting);
      artifact.addEventListener('focus', () => startEmitting(artifact));
      artifact.addEventListener('blur', stopEmitting);
    });
  };

  document.addEventListener('DOMContentLoaded', initArtifactSparks);
})();
