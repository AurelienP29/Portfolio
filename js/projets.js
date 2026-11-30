/**
 * OCEARION — PAGE PROJETS (Filtres + Modale Holographique d'inspection)
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECTS_DATA = {
    pelagos: {
      title: 'Pelagos — Portail de suivi logistique',
      context: '2025–2026 · Alternance (Sogeti) · Équipe Agile de 5',
      image: 'assets/projects/pelagos-preview.svg',
      imageAlt: 'Aperçu du tableau de bord Pelagos de suivi logistique en temps réel',
      lead: 'Application métier utilisée quotidiennement par 120 opérateurs pour suivre l’avancement des expéditions, déclarer un incident en quelques secondes et produire des bilans d’activité fiables.',
      demoLabel: 'Demander une démo privée',
      demoUrl: 'contact.html',
      demoExternal: false,
      githubUrl: 'https://github.com/alex-moreau-dev/pelagos-showcase',
      features: [
        'Tableau de bord en direct avec filtres multicritères (statut, entrepôt, transporteur, priorité).',
        'Parcours guidé de déclaration d’incidents avec suivi horodaté et alertes automatiques.',
        'Gestion fine des droits (opérateur, superviseur, administrateur) via OAuth2/JWT.',
        'Export PDF et CSV des bilans mensuels pour les comités de direction.',
      ],
      role: 'Développeur Full-Stack en alternance chez Sogeti (Capgemini). J’ai conçu la bibliothèque de composants React/TypeScript, développé 60 % des endpoints REST Node.js/PostgreSQL, rédigé les tests d’intégration et automatisé le déploiement Docker sur GitLab CI.',
      challenges: [
        {
          problem: 'Recherches lentes sur plus de 400 000 expéditions archivées',
          solution: 'Création d’index composites PostgreSQL et pagination par curseur, abaissant le temps de réponse médian de 920 ms à 140 ms (-85 %).',
        },
        {
          problem: 'Modifications simultanées d’un même incident par deux opérateurs',
          solution: 'Mise en place d’un verrouillage optimiste (versioning) accompagné d’une notification visuelle non bloquante.',
        },
      ],
      evolutions: [
        'Mode hors ligne léger sur tablette pour les équipes en zone de quai.',
        'Connecteurs webhook temps réel vers l’ERP client pour synchroniser les retours.',
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'GitLab CI'],
    },
    aetherplan: {
      title: 'AetherPlan — Planificateur de soutenances',
      context: '2026 · IUT (SAE BUT3) · Équipe de 4',
      image: 'assets/projects/aetherplan-preview.svg',
      imageAlt: 'Aperçu de l’interface de planification AetherPlan',
      lead: 'Outil conçu pour la scolarité d’un département d’IUT afin d’organiser automatiquement les salles et jurys de soutenances sans aucun conflit horaire.',
      demoLabel: 'Voir la démo en ligne',
      demoUrl: 'https://aetherplan-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/aetherplan',
      features: [
        'Import CSV en un clic des étudiants, enseignants, disponibilités et capacités de salles.',
        'Génération automatique d’un planning complet sans double réservation.',
        'Ajustement manuel par glisser-déposer avec détection instantanée des conflits.',
        'Export iCalendar (.ics) compatible Google Calendar, Outlook et Apple Calendar.',
      ],
      role: 'Référent Back-End & Architecture au sein d’une équipe de 4 étudiants. Modélisation PostgreSQL, API REST Java 21 / Spring Boot documentée sous OpenAPI, conception de l’algorithme de placement et maintien d’une couverture de tests JUnit 5 à 84 %.',
      challenges: [
        {
          problem: 'Calcul trop long lors du placement simultané de 90 soutenances et 25 jurys',
          solution: 'Combinaison d’une heuristique gloutonne et d’un backtracking borné produisant un planning optimal en moins de 1,2 seconde.',
        },
        {
          problem: 'Développement parallèle Front-End / Back-End sur un sprint universitaire de 6 semaines',
          solution: 'Démarche API-first avec contrat OpenAPI figé en semaine 1 et serveur de mocks automatisé.',
        },
      ],
      evolutions: [
        'Envoi automatique des convocations personnalisées par e-mail avec rappel 24 h avant.',
        'Prise en compte des préférences horaires des intervenants entreprises.',
      ],
      stack: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL', 'JUnit 5', 'OpenAPI'],
    },
    abysswatch: {
      title: 'AbyssWatch — Observatoire des données marines',
      context: '2025 · Projet Personnel · Solo',
      image: 'assets/projects/abysswatch-preview.svg',
      imageAlt: 'Aperçu du tableau de bord océanographique AbyssWatch',
      lead: 'Plateforme qui collecte des relevés publics de bouées maritimes (température, courants, salinité) pour visualiser la santé du littoral et repérer rapidement les anomalies thermiques.',
      demoLabel: 'Explorer la démo & API',
      demoUrl: 'https://abysswatch-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/abysswatch',
      features: [
        'Collecte automatisée des jeux de données ouverts de stations météo-marines.',
        'API REST publique rapide et documentée avec filtres par zone côtière et période.',
        'Détection automatique des écarts anormaux par rapport aux moyennes saisonnières.',
        'Tableau de bord léger permettant de comparer les tendances sur 7, 30 et 365 jours.',
      ],
      role: 'Conception et réalisation intégrale en solo : scripts d’ingestion Python, modélisation temporelle TimescaleDB, API FastAPI, cache Redis et déploiement conteneurisé Docker.',
      challenges: [
        {
          problem: 'Sources de données ouvertes aux formats et unités hétérogènes',
          solution: 'Pipeline de normalisation strict avec schémas Pydantic et journalisation claire des relevés invalides.',
        },
        {
          problem: 'Requêtes d’agrégation sur 12 mois trop lentes en direct',
          solution: 'Vues matérialisées TimescaleDB couplées à un cache Redis (TTL 15 min), maintenant la latence médiane sous 45 ms.',
        },
      ],
      evolutions: [
        'Système d’alertes par flux RSS / webhook sur une bouée précise.',
        'Export des séries nettoyées au format Parquet pour la recherche étudiante.',
      ],
      stack: ['Python', 'FastAPI', 'Redis', 'TimescaleDB', 'Docker'],
    },
    kronolab: {
      title: 'KronoLab — Révision collaborative hors ligne',
      context: '2025 · IUT (SAE BUT2) · Binôme',
      image: 'assets/projects/kronolab-preview.svg',
      imageAlt: 'Aperçu de l’application KronoLab sur ordinateur et mobile',
      lead: 'Application web et mobile aidant les étudiants à créer des fiches de cours, s’entraîner par quiz chronométrés et continuer à réviser dans les transports sans connexion internet.',
      demoLabel: 'Tester la démo web',
      demoUrl: 'https://kronolab-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/kronolab',
      features: [
        'Création et partage de paquets de fiches de révision classés par UE et matière.',
        'Mode quiz chronométré utilisant la répétition espacée pour renforcer la mémorisation.',
        'Fonctionnement complet hors ligne avec synchronisation automatique au retour du réseau.',
        'Accessibilité complète clavier & lecteurs d’écran (Lighthouse Accessibilité 100/100).',
      ],
      role: 'Développeur Front-End & Mobile (en binôme). J’ai réalisé l’interface Vue 3, le compagnon Android en Kotlin avec stockage local Room et l’audit complet Performance / WCAG AA.',
      challenges: [
        {
          problem: 'Perte de progression lors des coupures réseau dans le métro',
          solution: 'Persistance locale (IndexedDB côté web, Room côté Kotlin) et file de synchronisation résolvant les conflits par horodatage.',
        },
        {
          problem: 'Temps de chargement initial élevé sur réseau mobile faible',
          solution: 'Découpage du bundle et mise en cache Service Worker, atteignant 99/100 en Performance sur Lighthouse.',
        },
      ],
      evolutions: [
        'Salles de quiz multijoueurs en temps réel pour réviser entre camarades de promo.',
        'Import direct de notes Markdown pour générer automatiquement des flashcards.',
      ],
      stack: ['Kotlin', 'Vue 3', 'Node.js', 'MySQL', 'PWA'],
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

      if (elGithub) elGithub.href = data.githubUrl;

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
