/**
 * OCEARION — PAGE À PROPOS (Observatoire des Courants Tech)
 * Modale accessible pour lire le résumé détaillé de chaque sujet de veille.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WATCH_ARTICLES = {
    ia: {
      topic: 'Intelligence Artificielle · Sources : TechCrunch AI / TLDR AI',
      title: 'Intelligence Artificielle',
      summary:
        "Suivi des nouveaux outils d'aide au développement et des évolutions des modèles de langage, principalement via TechCrunch AI et TLDR AI.",
      takeaways: [
        "Test régulier des nouveaux outils d'assistance au code intégrés aux IDE.",
        "Utilisation pour le prototypage, le débogage ou l'écriture de tests, en relisant toujours le code produit.",
        "Suivi des évolutions des modèles de langage et de leurs limites concrètes.",
      ],
      sourceUrl: 'https://tldr.tech/ai',
      sourceLabel: 'Consulter la source (TechCrunch AI / TLDR AI)',
    },
    cyber: {
      topic: 'Cybersécurité & Vulnérabilités · Source : CERT-FR / ANSSI',
      title: 'Cybersécurité & Vulnérabilités',
      summary:
        'Consultation régulière des alertes de sécurité (CVE) publiées par le CERT-FR et des bonnes pratiques de l’ANSSI pour sécuriser les applications web.',
      takeaways: [
        'Suivi des alertes de sécurité (CVE) concernant Java, PHP, Node.js et les bases de données.',
        'Application des protections de base contre les injections SQL, failles XSS/CSRF et erreurs de droits.',
        'Mise à jour régulière des dépendances et limitation des privilèges sur mes environnements Linux.',
      ],
      sourceUrl: 'https://www.cert.ssi.gouv.fr/',
      sourceLabel: 'Consulter la source (CERT-FR / ANSSI)',
    },
    gamedev: {
      topic: 'Développement de Jeux Vidéo · Source : Game Developer',
      title: 'Développement de Jeux Vidéo',
      summary:
        "Lecture d'articles techniques sur l'architecture des moteurs de jeu (Unity/C#) et la physique temps réel sur Game Developer.",
      takeaways: [
        "Étude de l'architecture des moteurs de jeu (boucle de jeu, composants, séparation logique et affichage) avec Unity et C#.",
        "Compréhension des bases de la physique temps réel et de l'optimisation des performances.",
        "Réutilisation de ces réflexes d'optimisation et de structuration dans mes projets web et logiciels.",
      ],
      sourceUrl: 'https://www.gamedeveloper.com/',
      sourceLabel: 'Consulter la source (Game Developer)',
    },
  };

  const initWatchModal = () => {
    const modal = document.getElementById('watch-modal');
    if (!modal) return;

    const dialog = modal.querySelector('.holo-modal__dialog');
    const closeBtn = document.getElementById('watch-close-btn');
    const closeTargets = modal.querySelectorAll('[data-modal-close]');
    const triggers = document.querySelectorAll('[data-watch-id]');

    const elTopic = document.getElementById('watch-modal-topic');
    const elTitle = document.getElementById('watch-modal-title');
    const elSummary = document.getElementById('watch-modal-summary');
    const elTakeaways = document.getElementById('watch-modal-takeaways');
    const elSource = document.getElementById('watch-modal-source');

    let lastFocus = null;

    const open = (id, triggerEl) => {
      const article = WATCH_ARTICLES[id];
      if (!article) return;

      lastFocus = triggerEl || document.activeElement;

      if (elTopic) elTopic.textContent = article.topic;
      if (elTitle) elTitle.textContent = article.title;
      if (elSummary) elSummary.textContent = article.summary;

      if (elTakeaways) {
        elTakeaways.textContent = '';
        article.takeaways.forEach((point) => {
          const li = document.createElement('li');
          li.textContent = point;
          elTakeaways.appendChild(li);
        });
      }

      if (elSource) {
        elSource.href = article.sourceUrl;
        elSource.querySelector('span').textContent = article.sourceLabel;
      }

      modal.hidden = false;
      document.body.classList.add('modal-open');
      if (dialog) dialog.scrollTop = 0;

      window.requestAnimationFrame(() => {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    };

    const close = () => {
      if (modal.hidden) return;
      modal.classList.remove('is-open');
      document.body.classList.remove('modal-open');

      const finish = () => {
        modal.hidden = true;
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      };

      if (prefersReducedMotion) finish();
      else window.setTimeout(finish, 240);
    };

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => open(btn.dataset.watchId, btn));
    });

    closeTargets.forEach((el) => el.addEventListener('click', close));

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    });
  };

  document.addEventListener('DOMContentLoaded', initWatchModal);
})();
