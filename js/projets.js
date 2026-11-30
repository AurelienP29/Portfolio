/**
 * OCEARION — PAGE PROJETS (Filtres + Modale Holographique d'inspection)
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS_DATA = {
    sogeti: {
      title: "Maintenance & Évolution d'un Logiciel Métier Interne (Sogeti)",
      context: 'Alternance • Depuis Août 2026 · Entreprise (Sogeti)',
      image: 'assets/projects/sogeti-preview.svg',
      imageAlt: "Illustration du logiciel métier interne maintenu et fait évoluer chez Sogeti",
      lead: "Contribution au maintien en condition opérationnelle et à l'évolution d'une application interne utilisée au quotidien par les équipes. Analyse des besoins métiers, résolution d'anomalies et ajout de nouvelles fonctionnalités.",
      demoLabel: 'Discuter de cette expérience',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Projet interne confidentiel',
      githubUrl: null,
      features: [
        'Analyse des besoins métiers et traduction en évolutions fonctionnelles adaptées aux équipes.',
        'Traitement autonome des tickets de maintenance corrective et évolutive.',
        'Diagnostic des anomalies applicatives et investigation directe en base de données MySQL.',
        'Développement et validation des correctifs front-end et back-end (Java / PHP).',
      ],
      role: 'Alternant Développeur Informatique chez Sogeti. Traitement autonome des tickets, diagnostic des bugs en base de données et développement des correctifs front/back tout en respectant les standards internes.',
      challenges: [
        {
          problem: 'Appréhender une base de code existante conséquente',
          solution: 'Lecture méthodique de l’architecture, traçage des flux métiers et documentation progressive des modules critiques avant toute modification.',
        },
        {
          problem: 'Garantir la non-régression lors des correctifs',
          solution: 'Reproduction systématique des anomalies en environnement contrôlé, vérifications croisées en base MySQL et validation rigoureuse avant livraison via Git.',
        },
      ],
      evolutions: [
        'Poursuite de la modernisation progressive des modules clés de l’application.',
        'Renforcement de la documentation technique et des scénarios de tests de non-régression.',
      ],
      stack: ['Java', 'PHP', 'MySQL', 'Git'],
    },
    iut24h: {
      title: '1ère Place — Les 24h des IUT Informatique',
      context: "Compétition Nationale • 2024 • Médaille d'Or · Équipe BUT Informatique",
      image: 'assets/projects/iut24h-preview.svg',
      imageAlt: 'Illustration de la solution logicielle gagnante des 24h des IUT Informatique',
      lead: "Conception et développement d'une solution logicielle complète en équipe dans le cadre d'un défi national de programmation de 24 heures non-stop. Première place obtenue au classement général.",
      demoLabel: 'Échanger sur ce défi',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: "Code hébergé par l'organisation",
      githubUrl: null,
      features: [
        'Résolution d’épreuves d’algorithmique et de développement web sous contrainte de temps réel.',
        'Architecture logicielle mise en place rapidement pour livrer une solution fonctionnelle et complète.',
        'Répartition claire des tâches et intégration continue du code de toute l’équipe sur 24 heures.',
        'Première place au classement général national parmi les équipes d’IUT Informatique.',
      ],
      role: "Membre de l'équipe d'étudiants en BUT Informatique sur 24h continues. Architecture rapide, développement des fonctionnalités clés et coordination technique pour maintenir le rythme jusqu'à la livraison finale.",
      challenges: [
        {
          problem: 'Gérer la fatigue et la pression sur 24 heures continues',
          solution: 'Organisation par cycles courts, priorisation stricte des fonctionnalités à forte valeur et entraide constante au sein de l’équipe.',
        },
        {
          problem: 'Fusionner le code sans conflit sous forte contrainte de temps',
          solution: 'Découpage clair des responsabilités, conventions simples et points de synchronisation fréquents pour intégrer chaque module sereinement.',
        },
      ],
      evolutions: [
        'Capitalisation sur cette méthodologie de travail sous pression dans les projets universitaires et professionnels.',
        'Réutilisation des réflexes d’architecture rapide et de priorisation lors des sprints en entreprise.',
      ],
      stack: ['Algorithmique', 'Développement Web', "Travail d'équipe", 'Gestion de projet'],
    },
    aevum: {
      title: 'Aevum — Hub Personnel de Productivité',
      context: 'Projet Personnel • Full-Stack • 2026 · Solo',
      image: 'assets/projects/aevum-preview.svg',
      imageAlt: "Illustration d'Aevum, hub personnel de productivité web et mobile",
      lead: "Application web et mobile centralisant la gestion des tâches, le suivi d'habitudes, l'organisation universitaire et le suivi budgétaire au sein d'une interface unifiée et inspirée de l'univers Ocearion.",
      demoLabel: 'Me contacter pour une démo',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Code privé (Démo sur demande)',
      githubUrl: 'contact.html',
      githubExternal: false,
      features: [
        'Gestion centralisée des tâches quotidiennes, des objectifs et du suivi d’habitudes.',
        'Espace dédié à l’organisation universitaire (cours, échéances, projets).',
        'Module de suivi budgétaire personnel clair et visuel.',
        'Expérience multiplateforme unifiée entre l’interface web et l’application Android native (Kotlin / Jetpack Compose).',
      ],
      role: "Conception et développement intégral en solo : architecture Back-End Node.js / Express avec Prisma et MongoDB, interface web modulaire inspirée d'Ocearion et application mobile Android native en Kotlin & Jetpack Compose.",
      challenges: [
        {
          problem: "Synchronisation fluide des données entre l'interface web et l'application mobile Android",
          solution: 'Mise en place d’une API REST structurée sous Node.js/Express adossée à Prisma et MongoDB, garantissant un modèle de données cohérent sur tous les supports.',
        },
        {
          problem: "Conception d'une interface modulaire claire regroupant des usages variés",
          solution: 'Système de composants unifiés inspirés de l’univers Ocearion permettant de passer d’un module à l’autre sans surcharge cognitive.',
        },
      ],
      evolutions: [
        'Ajout de nouveaux modules de suivi personnalisés.',
        'Intégration d’automations intelligentes pour réduire les saisies répétitives au quotidien.',
      ],
      stack: ['Node.js', 'Express', 'Prisma', 'MongoDB', 'Kotlin', 'Jetpack Compose'],
    },
    zepbot: {
      title: 'ZepBot — Bot Discord & Automatisation Cloud',
      context: 'Projet Personnel • Cloud & Automatisation • 2026 · Hébergé en continu',
      image: 'assets/projects/zepbot-preview.svg',
      imageAlt: 'Illustration de ZepBot, bot Discord et automatisation Cloud',
      lead: "Assistant automatisé pour serveur Discord capable de collecter des informations web ciblées et d'exécuter des tâches planifiées quotidiennement sans intervention manuelle.",
      demoLabel: 'En savoir plus / Me contacter',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubLabel: 'Code GitHub',
      githubUrl: 'https://github.com/aurelienp29',
      githubExternal: true,
      features: [
        'Collecte automatisée d’informations web ciblées via navigateur headless Puppeteer.',
        'Exécution fiable de tâches planifiées quotidiennement sans intervention manuelle.',
        'Publication structurée et lisible des notifications directement sur Discord.',
        'Hébergement continu 24h/24 sur serveur Linux Ubuntu dans Oracle Cloud.',
      ],
      role: 'Conception, développement Node.js/JavaScript et administration système complète : écriture des scripts Puppeteer, planification des tâches cron et déploiement sur machine virtuelle Linux Ubuntu (Oracle Cloud).',
      challenges: [
        {
          problem: 'Déploiement et administration d’une VM Linux sous ressources limitées (RAM/CPU)',
          solution: 'Optimisation du cycle de vie des instances Puppeteer, fermeture stricte des processus et configuration légère d’Ubuntu pour préserver la mémoire.',
        },
        {
          problem: 'Gestion des tâches cron et contournement des blocages de scraping',
          solution: 'Planification robuste des exécutions avec journalisation des erreurs, temporisations réalistes et gestion propre des en-têtes navigateur.',
        },
      ],
      evolutions: [
        'Ajout de commandes Discord interactives pour piloter les tâches planifiées à la demande.',
        'Tableau de suivi des exécutions et alertes automatiques en cas d’échec réseau.',
      ],
      stack: ['Node.js', 'JavaScript', 'Puppeteer', 'Linux Ubuntu', 'Oracle Cloud'],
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
