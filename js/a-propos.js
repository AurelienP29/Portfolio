/**
 * OCEARION — PAGE À PROPOS (Observatoire des Courants Tech)
 * Modale accessible pour lire le résumé détaillé de chaque sujet de veille.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WATCH_ARTICLES = {
    ia: {
      topic: 'Avancées IA · Sources : TechCrunch AI / TLDR AI',
      title: 'Avancées IA & Agents de Code',
      summary:
        'Suivi quotidien via TechCrunch AI et TLDR AI des nouveaux modèles de langage, des avancées en IA générative et de leur intégration dans les IDE pour accélérer le développement tout en gardant un contrôle humain strict.',
      takeaways: [
        'Évaluation régulière des nouveaux modèles et agents de code intégrés aux IDE modernes.',
        'Utilisation raisonnée pour le prototypage, le diagnostic d’erreurs et la rédaction de tests, avec relecture systématique du code généré.',
        'Veille sur les bonnes pratiques de prompting technique et de contextualisation de dépôt.',
      ],
      sourceUrl: 'https://tldr.tech/ai',
      sourceLabel: 'Consulter la source (TechCrunch AI / TLDR AI)',
    },
    cyber: {
      topic: 'Vulnérabilités & Cybersécurité · Source : CERT-FR / ANSSI',
      title: 'Vulnérabilités & Cybersécurité',
      summary:
        'Veille hebdomadaire sur les failles critiques (CVE) publiées par le CERT-FR et les recommandations de l’ANSSI afin d’appliquer au quotidien les bonnes pratiques de sécurisation des architectures web et des bases de données.',
      takeaways: [
        'Suivi des bulletins d’alerte et avis de vulnérabilités (CVE) touchant Java, PHP, Node.js et les SGBD relationnels.',
        'Protection systématique contre les injections SQL, failles XSS/CSRF et mauvaises configurations d’accès.',
        'Maintien à jour des dépendances et principe du moindre privilège sur les comptes applicatifs et serveurs Linux.',
      ],
      sourceUrl: 'https://www.cert.ssi.gouv.fr/',
      sourceLabel: 'Consulter la source (CERT-FR / ANSSI)',
    },
    gamedev: {
      topic: 'Développement de jeux vidéo · Source : Game Developer / Gamasutra',
      title: 'Développement de Jeux Vidéo',
      summary:
        'Observation via Game Developer (ex-Gamasutra) des architectures moteurs (Unity/C#), de la physique temps réel et des techniques de rendu interactif pour nourrir à la fois ma culture d’architecture logicielle et la direction artistique de mes interfaces.',
      takeaways: [
        'Étude des patrons d’architecture temps réel (boucle de jeu, composants, séparation logique/rendu) sous Unity et C#.',
        'Exploration des shaders, des systèmes de particules et de la parallaxe 2.5D pour créer des expériences visuelles immersives.',
        'Réutilisation des principes d’optimisation frame-rate et de fluidité dans mes projets web (dont l’univers Ocearion).',
      ],
      sourceUrl: 'https://www.gamedeveloper.com/',
      sourceLabel: 'Consulter la source (Game Developer / Gamasutra)',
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
