/**
 * OCEARION — PAGE PROJETS (Filtres + Modale Holographique d'inspection)
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS_DATA = {
    sogeti: {
      title: 'Outil métier interne — Arabelle Solutions (via Sogeti)',
      context: 'Stage (avril–juin 2026) suivi d’une alternance (depuis septembre 2026) chez Arabelle Solutions à Belfort',
      image: 'assets/arabelle.jpg',
      imageAlt: "Aperçu de l'outil métier interne développé et maintenu chez Arabelle Solutions (via Sogeti)",
      lead: "Stage de fin de 2e année poursuivi en alternance au sein d'un service de plus de 80 développeurs. J'ai d'abord développé un glossaire d'acronymes intégré à l'application interne, puis j'ai pris en charge la résolution de tickets et l'ajout de fonctionnalités.",
      demoLabel: 'Me contacter à ce sujet',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Code interne confidentiel',
      githubUrl: null,
      features: [
        "Développement d'un glossaire d'acronymes intégré à l'application interne pendant mon stage de fin de 2e année.",
        "Prise en charge de tickets de correction et d'évolution en alternance.",
        "Diagnostic de bugs en base de données MySQL.",
        "Développement de correctifs front-end et back-end (Java, PHP) et tests de non-régression.",
      ],
      role: "Compréhension d'une base de code existante conséquente, diagnostic de bugs en base de données, développement de correctifs front/back et tests de non-régression.",
      challenges: [
        {
          problem: "Prendre en main une base de code existante conséquente",
          solution: "Lecture progressive du code, échanges avec les développeurs de l'équipe et respect des conventions en place avant chaque modification.",
        },
        {
          problem: "Éviter les régressions sur un outil utilisé au quotidien",
          solution: "Reproduction des bugs en environnement de test, vérification des données dans MySQL et tests de non-régression avant chaque livraison.",
        },
      ],
      evolutions: [
        "Poursuite de la résolution de tickets et de l'ajout de fonctionnalités sur l'application interne.",
        "Amélioration continue de la documentation et des tests de non-régression.",
      ],
      stack: ['Java', 'PHP', 'MySQL', 'Git'],
    },
    iut24h: {
      title: 'Lion de Bartholdi — 24h des IUT Informatique',
      context: "Compétition Nationale • Mai 2025 · Épreuve nationale de 24h continues à l'IUT Lyon 1 Doua",
      image: 'assets/lion_24h.png',
      imageAlt: "Aperçu du site Lion de Bartholdi développé lors des 24h des IUT Informatique à Lyon",
      lead: "Site web développé en équipe de 4 étudiants lors d'un défi de programmation de 24 heures non-stop à Lyon. Notre équipe a remporté la médaille d'or sur l'épreuve Web et terminé 4e au classement général (sur les épreuves Algorithme, Web et Sécurité).",
      demoLabel: 'Voir le site',
      demoUrl: 'https://lucadussol.github.io/lion-de-bartholdi/',
      demoExternal: true,
      githubLabel: 'Code GitHub',
      githubUrl: 'https://github.com/AurelienP29/lion-de-bartholdi',
      githubExternal: true,
      features: [
        "Médaille d'or (1re place) sur l'épreuve Web lors de l'édition de mai 2025 à l'IUT Lyon 1 Doua.",
        "4e place au classement général sur les 3 épreuves : Algorithme, Web et Sécurité.",
        "Développement des pages et des interactions en HTML5, CSS3 et JavaScript en 24 heures.",
        "Travail en équipe de 4 étudiants avec fusion du code en continu sur GitHub.",
      ],
      role: "Répartition rapide des tâches, développement des pages et interactions sous forte contrainte de temps, et fusion du code en continu sur GitHub.",
      challenges: [
        {
          problem: "Avancer vite sous forte contrainte de temps (24h non-stop)",
          solution: "Répartition claire des pages et fonctionnalités entre les 4 membres dès le début de l'épreuve pour livrer l'essentiel à temps.",
        },
        {
          problem: "Fusionner le code sans bloquer le reste de l'équipe",
          solution: "Commits fréquents sur GitHub et points rapides entre nous pour intégrer les changements sans conflit.",
        },
      ],
      evolutions: [
        "Réutilisation de cette organisation sur mes projets d'équipe à l'IUT et en entreprise.",
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
    },
    aevum: {
      title: 'Aevum — Application de gestion personnelle',
      context: 'Projet Personnel • 2026 · Projet personnel développé en solo',
      image: 'assets/aevum.png',
      imageAlt: "Aperçu d'Aevum, application web et mobile de gestion personnelle",
      lead: "Application web et mobile que j'ai développée pour regrouper mes outils d'organisation au quotidien : liste de tâches, suivi d'habitudes, planning de cours et suivi de budget.",
      demoLabel: 'Me contacter à ce sujet',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Dépôt privé',
      githubUrl: null,
      features: [
        "Liste de tâches et suivi d'habitudes au quotidien.",
        "Planning de cours et organisation des échéances de l'IUT.",
        "Suivi simple de mon budget personnel.",
        "Interface claire synchronisée entre le web et l'application Android (Kotlin).",
      ],
      role: "Conception de l'API back-end, modélisation de la base de données et création d'une interface claire synchronisée entre le web et Android.",
      challenges: [
        {
          problem: "Synchroniser les données entre le web et l'application Android",
          solution: "Mise en place d'une API REST en Node.js et Express avec Prisma et MongoDB pour utiliser le même modèle de données sur les deux supports.",
        },
        {
          problem: "Regrouper plusieurs outils dans une interface simple",
          solution: "Séparation en vues claires pour chaque besoin (tâches, habitudes, cours, budget) afin de rester lisible au quotidien.",
        },
      ],
      evolutions: [
        "Ajout de vues de suivi plus détaillées pour le budget et les habitudes.",
        "Amélioration continue de l'application mobile Android.",
      ],
      stack: ['Node.js', 'Express', 'Prisma', 'MongoDB', 'Kotlin'],
    },
    zepbot: {
      title: 'ZepBot — Bot Discord automatisé',
      context: 'Projet Personnel • 2026 · Projet personnel hébergé en continu',
      image: 'assets/zep.png',
      imageAlt: "Aperçu de ZepBot, bot Discord automatisé en Node.js",
      lead: "Bot Discord développé en Node.js pour automatiser la récupération d'informations sur le web et publier des rappels quotidiens sur un serveur sans intervention manuelle.",
      demoLabel: 'Me contacter à ce sujet',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Code GitHub',
      githubUrl: 'https://github.com/AurelienP29/zepBot',
      githubExternal: true,
      features: [
        "Récupération automatique d'informations sur le web via Puppeteer.",
        "Planification de tâches automatiques pour publier des rappels quotidiens sur Discord.",
        "Fonctionnement autonome sans intervention manuelle.",
        "Hébergement en continu sur une machine virtuelle Linux Ubuntu chez Oracle Cloud.",
      ],
      role: "Développement des scripts de collecte de données, planification des tâches automatiques et déploiement sur une machine virtuelle Linux Ubuntu chez Oracle Cloud.",
      challenges: [
        {
          problem: "Faire tourner Puppeteer sur une VM Linux aux ressources limitées",
          solution: "Fermeture propre des instances de navigateur après chaque exécution et configuration légère sur Ubuntu pour limiter l'usage RAM/CPU.",
        },
        {
          problem: "Assurer des rappels quotidiens fiables",
          solution: "Planification des exécutions avec journalisation des erreurs pour repérer et corriger rapidement les éventuels blocages.",
        },
      ],
      evolutions: [
        "Ajout de commandes Discord pour déclencher certains rappels à la demande.",
        "Ajout d'alertes automatiques en cas d'erreur de récupération.",
      ],
      stack: ['Node.js', 'JavaScript', 'Puppeteer', 'Linux', 'Oracle Cloud'],
    },
  };

  const initFilters = () => {
    const buttons = Array.from(document.querySelectorAll('.relic-filter-btn'));
    const cards = Array.from(document.querySelectorAll('.relic-card'));
    const status = document.getElementById('relics-status');
    if (buttons.length === 0 || cards.length === 0) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));

        let count = 0;
        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.hidden = !match;
          if (match) count += 1;
        });

        if (status) {
          status.textContent = `${count} projet${count > 1 ? 's' : ''} affiché${count > 1 ? 's' : ''}.`;
        }
      });
    });
  };

  const initModal = () => {
    const modal = document.getElementById('holo-modal');
    if (!modal) return;

    const dialog = modal.querySelector('.holo-modal__dialog');
    const closeBtn = document.getElementById('holo-close-btn');
    const closeTargets = modal.querySelectorAll('[data-modal-close]');
    const triggers = document.querySelectorAll('[data-inspect-project]');

    const elContext = document.getElementById('holo-context');
    const elImg = document.getElementById('holo-img');
    const elTitle = document.getElementById('holo-title');
    const elLead = document.getElementById('holo-lead');
    const elDemo = document.getElementById('holo-demo');
    const elGithub = document.getElementById('holo-github');
    const elFeatures = document.getElementById('holo-features');
    const elRole = document.getElementById('holo-role');
    const elChallenges = document.getElementById('holo-challenges');
    const elEvolutions = document.getElementById('holo-evolutions');
    const elStack = document.getElementById('holo-stack');

    let lastFocus = null;

    const fillList = (container, items) => {
      if (!container) return;
      container.textContent = '';
      items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        container.appendChild(li);
      });
    };

    const fillChallenges = (container, items) => {
      if (!container) return;
      container.textContent = '';
      items.forEach(({ problem, solution }) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = `${problem} : `;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(solution));
        container.appendChild(li);
      });
    };

    const fillStack = (container, stack) => {
      if (!container) return;
      container.textContent = '';
      stack.forEach((tech) => {
        const li = document.createElement('li');
        li.className = 'tag';
        li.textContent = tech;
        container.appendChild(li);
      });
    };

    const openModal = (id, triggerEl) => {
      const data = PROJECTS_DATA[id];
      if (!data) return;

      lastFocus = triggerEl || document.activeElement;

      if (elContext) elContext.textContent = data.context;
      if (elImg) {
        elImg.src = data.image;
        elImg.alt = data.imageAlt;
      }
      if (elTitle) elTitle.textContent = data.title;
      if (elLead) elLead.textContent = data.lead;
      if (elRole) elRole.textContent = data.role;

      if (elDemo) {
        elDemo.href = data.demoUrl;
        elDemo.querySelector('span').textContent = data.demoLabel;
        if (data.demoExternal) {
          elDemo.setAttribute('target', '_blank');
          elDemo.setAttribute('rel', 'noopener noreferrer');
        } else {
          elDemo.removeAttribute('target');
          elDemo.removeAttribute('rel');
        }
      }

      if (elGithub) {
        const ghSpan = elGithub.querySelector('span');
        if (ghSpan) ghSpan.textContent = data.githubLabel || 'Code GitHub';

        if (data.githubUrl) {
          elGithub.href = data.githubUrl;
          elGithub.removeAttribute('aria-disabled');
          elGithub.style.pointerEvents = '';
          elGithub.style.opacity = '';
          if (data.githubExternal !== false) {
            elGithub.setAttribute('target', '_blank');
            elGithub.setAttribute('rel', 'noopener noreferrer');
          } else {
            elGithub.removeAttribute('target');
            elGithub.removeAttribute('rel');
          }
        } else {
          elGithub.removeAttribute('href');
          elGithub.removeAttribute('target');
          elGithub.removeAttribute('rel');
          elGithub.setAttribute('aria-disabled', 'true');
          elGithub.style.pointerEvents = 'none';
          elGithub.style.opacity = '0.82';
        }
      }

      fillList(elFeatures, data.features);
      fillChallenges(elChallenges, data.challenges);
      fillList(elEvolutions, data.evolutions);
      fillStack(elStack, data.stack);

      modal.hidden = false;
      document.body.classList.add('modal-open');
      if (dialog) dialog.scrollTop = 0;

      window.requestAnimationFrame(() => {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus();
      });
    };

    const closeModal = () => {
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
      btn.addEventListener('click', () => openModal(btn.dataset.inspectProject, btn));
    });

    closeTargets.forEach((el) => el.addEventListener('click', closeModal));

    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'Tab' && dialog) {
        const focusable = Array.from(
          dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Ouverture automatique si ?projet=... est présent dans l'URL (depuis competences.html)
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('projet');
    if (requested && PROJECTS_DATA[requested]) {
      openModal(requested);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initFilters();
    initModal();
  });
})();
