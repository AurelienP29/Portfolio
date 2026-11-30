/**
 * OCEARION — PAGE À PROPOS (Observatoire des Courants Tech)
 * Modale accessible pour lire le résumé détaillé de chaque sujet de veille.
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WATCH_ARTICLES = {
    ia: {
      topic: 'Intelligence Artificielle · Sept. 2026',
      title: 'Fiabiliser les assistants IA métiers grâce au RAG et à l’évaluation continue',
      summary:
        'L’intégration de modèles de langage (LLM) dans des outils d’entreprise nécessite d’ancrer les réponses dans une base documentaire maîtrisée (Retrieval-Augmented Generation) plutôt que de se fier uniquement aux connaissances internes du modèle.',
      takeaways: [
        'Découpage intelligent des documents (chunking sémantique) et recherche hybride vectorielle + mots-clés.',
        'Citations explicites des sources pour permettre à l’utilisateur humain de vérifier chaque réponse.',
        'Mise en place de jeux de tests d’évaluation automatisés pour détecter les hallucinations lors des mises à jour.',
      ],
      sourceUrl: 'https://huggingface.co/blog',
      sourceLabel: 'Consulter la source (Hugging Face Blog)',
    },
    cyber: {
      topic: 'Cybersécurité · Nov. 2026',
      title: 'OWASP API Security : sécuriser ses endpoints dès la conception',
      summary:
        'Les failles d’autorisation au niveau des objets (BOLA) restent la vulnérabilité numéro 1 des API REST modernes. Adopter une approche Security by Design dès le maquettage de l’API évite des correctifs coûteux en production.',
      takeaways: [
        'Vérification systématique des droits sur chaque ressource côté serveur (jamais uniquement côté Front-End).',
        'Validation stricte des schémas d’entrée (Zod / Pydantic / Bean Validation) et limitation de débit (rate limiting).',
        'Rotation courte des jetons JWT, cookies HttpOnly et journalisation des événements sensibles.',
      ],
      sourceUrl: 'https://owasp.org/API-Security/',
      sourceLabel: 'Consulter la source (OWASP API Security)',
    },
    dev: {
      topic: 'Développement · Oct. 2026',
      title: 'Performance Web & Éco-conception : viser moins de 2 secondes sur mobile',
      summary:
        'Un site rapide consomme moins d’énergie, convertit mieux et reste accessible sur tous les réseaux. En privilégiant le HTML/CSS natif, les SVG vectoriels et un JavaScript parcimonieux, on atteint facilement 95–100 sur Lighthouse.',
      takeaways: [
        'Éviter d’importer un framework lourd lorsqu’une interaction native HTML/CSS/Vanilla JS suffit.',
        'Optimiser les polices (preconnect + display=swap) et charger les médias hors écran en lazy-loading.',
        'Respecter prefers-reduced-motion et mettre en pause les animations Canvas hors onglet actif.',
      ],
      sourceUrl: 'https://web.dev/learn/performance',
      sourceLabel: 'Consulter la source (web.dev Performance)',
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
