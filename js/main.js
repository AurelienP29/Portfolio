/**
 * OCEARION — Script principal (Vanilla JS, ultra-léger)
 * - Particules abyssales & stellaires optimisées sur Canvas
 * - Navigation mobile accessible (clavier + ARIA)
 * - Scroll spy discret (IntersectionObserver)
 * - Filtrage des projets
 * - Validation du formulaire de contact
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. Arrière-plan Canvas : Étoiles lointaines & plancton bioluminescent
     ======================================================================== */
  const initOcearionCanvas = () => {
    const canvas = document.getElementById('ocearion-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    const createParticles = () => {
      const isCompact = window.innerWidth < 768;
      const count = isCompact ? 24 : 44;
      particles = Array.from({ length: count }, (_, index) => {
        const isPlankton = index % 3 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isPlankton ? 1.4 + Math.random() * 1.8 : 0.7 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * (isPlankton ? 0.14 : 0.04),
          vy: isPlankton ? -(0.06 + Math.random() * 0.14) : (Math.random() - 0.5) * 0.03,
          baseAlpha: isPlankton ? 0.35 + Math.random() * 0.35 : 0.22 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.006 + Math.random() * 0.01,
          isPlankton,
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
      createParticles();
      if (prefersReducedMotion) drawFrame(false);
    };

    const drawFrame = (animate = true) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.speed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isPlankton) {
          ctx.fillStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.55)';
        } else {
          ctx.fillStyle = `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
          ctx.shadowBlur = 0;
        }

        ctx.fill();
      }

      if (animate && !document.hidden) {
        rafId = window.requestAnimationFrame(() => drawFrame(true));
      }
    };

    resize();

    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    }, { passive: true });

    if (!prefersReducedMotion) {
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

  /* ========================================================================
     2. En-tête collant & Menu mobile accessible
     ======================================================================== */
  const initNavigation = () => {
    const header = document.querySelector('.site-header');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const closeMenu = () => {
      if (!toggle || !menu) return;
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    };

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        menu.classList.toggle('is-open', !isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
          closeMenu();
          toggle.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (
          menu.classList.contains('is-open') &&
          !menu.contains(event.target) &&
          !toggle.contains(event.target)
        ) {
          closeMenu();
        }
      });
    }

    // Scroll spy discret pour mettre en avant la section active
    const sections = navLinks
      .map((link) => {
        const targetId = link.getAttribute('href')?.replace('#', '');
        return targetId ? document.getElementById(targetId) : null;
      })
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const setActiveLink = (id) => {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('is-active', isMatch);
          if (isMatch) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveLink(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  };

  /* ========================================================================
     3. Filtrage des projets
     ======================================================================== */
  const initProjectFilters = () => {
    const buttons = Array.from(document.querySelectorAll('.filter-btn'));
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const status = document.getElementById('projects-status');

    if (buttons.length === 0 || cards.length === 0) return;

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter || 'all';

        buttons.forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn === button));
        });

        let visibleCount = 0;
        cards.forEach((card) => {
          const cardCategory = card.dataset.category || '';
          const shouldShow = category === 'all' || cardCategory === category;
          card.hidden = !shouldShow;
          if (shouldShow) visibleCount += 1;
        });

        if (status) {
          status.textContent = `${visibleCount} projet${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}.`;
        }
      });
    });
  };

  /* ========================================================================
     4. Formulaire de contact (Validation côté client accessible)
     ======================================================================== */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = form.elements.namedItem('name')?.value.trim();
      const email = form.elements.namedItem('email')?.value.trim();
      const message = form.elements.namedItem('message')?.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Merci de renseigner votre nom, votre adresse e-mail et votre message.';
        feedback.className = 'form-feedback form-feedback--error';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedback.textContent = 'Veuillez saisir une adresse e-mail valide.';
        feedback.className = 'form-feedback form-feedback--error';
        return;
      }

      feedback.textContent =
        'Message prêt à être envoyé ! (Mode démonstration — connectez Formspree, EmailJS ou votre API pour l’envoi réel.)';
      feedback.className = 'form-feedback form-feedback--success';
      form.reset();
    });
  };

  /* ========================================================================
     5. Retour utilisateur sur le bouton CV (Placeholder)
     ======================================================================== */
  const initCvToast = () => {
    const toast = document.getElementById('toast');
    const cvButtons = document.querySelectorAll('[data-cv-trigger]');
    if (!toast || cvButtons.length === 0) return;

    let hideTimer;
    const showToast = (message) => {
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 4200);
    };

    cvButtons.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        const href = btn.getAttribute('href');
        if (!href || href === '#cv-placeholder') {
          event.preventDefault();
          showToast('CV PDF (placeholder) : remplacez le lien par votre fichier assets/CV.pdf.');
        }
      });
    });
  };

  /* ========================================================================
     6. Modale de détails projet (Accessible : Échap, clic extérieur, focus trap)
     ======================================================================== */
  const PROJECTS_DATA = {
    pelagos: {
      title: 'Pelagos — Portail de suivi logistique',
      context: 'Expérience Professionnelle / Alternance · 2026',
      image: 'assets/projects/pelagos-preview.svg',
      imageAlt: 'Aperçu du tableau de bord Pelagos de suivi logistique en temps réel',
      lead: 'Portail métier déployé en production chez Sogeti (Capgemini) pour 120 opérateurs. Il centralise le suivi des expéditions, la déclaration d’incidents et l’export automatisé de rapports d’activité.',
      demoLabel: 'Demander une démo privée',
      demoUrl: '#contact',
      demoExternal: false,
      githubUrl: 'https://github.com/alex-moreau-dev/pelagos-showcase',
      features: [
        'Tableau de bord temps réel avec filtres multicritères (statut, dépôt, transporteur, urgence).',
        'Workflow de déclaration et suivi d’incidents avec historique horodaté et notifications.',
        'Gestion fine des droits utilisateurs (opérateur, superviseur, administrateur) via OAuth2/JWT.',
        'Génération de bilans mensuels PDF/CSV prêts pour les comités d’exploitation.',
      ],
      role: 'Développeur Full-Stack en alternance au sein d’une équipe Agile de 5 personnes. J’ai conçu l’architecture des composants React, développé 60 % des endpoints REST Node.js/PostgreSQL, écrit les tests d’intégration et automatisé le déploiement Docker sur GitLab CI.',
      challenges: [
        {
          problem: 'Lenteur des recherches sur plus de 400 000 lignes d’expéditions',
          solution: 'Création d’index composites PostgreSQL et pagination par curseur, réduisant le temps de réponse médian de 920 ms à 140 ms (-85 %).',
        },
        {
          problem: 'Conflits d’édition lorsqu’un incident était traité par deux opérateurs simultanément',
          solution: 'Mise en place d’un verrouillage optimiste (versioning de ressource) avec alerte visuelle claire dans l’interface.',
        },
      ],
      evolutions: [
        'Ajout d’un mode hors ligne léger sur tablette pour les équipes en entrepôt.',
        'Intégration de webhooks vers l’ERP client pour synchroniser automatiquement les retours.',
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'GitLab CI'],
    },
    aetherplan: {
      title: 'AetherPlan — Planificateur de soutenances',
      context: 'Projet Universitaire (SAE BUT3) · Équipe de 4',
      image: 'assets/projects/aetherplan-preview.svg',
      imageAlt: 'Aperçu de l’interface de planification AetherPlan',
      lead: 'Application développée pour automatiser la création des plannings de soutenances d’un département d’IUT, en tenant compte des disponibilités des jurys et de la capacité des salles.',
      demoLabel: 'Voir la démo interactive',
      demoUrl: 'https://aetherplan-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/aetherplan',
      features: [
        'Import des listes d’étudiants, tuteurs et salles depuis des fichiers CSV en un clic.',
        'Génération automatique d’un planning sans conflit avec possibilité d’ajustement manuel.',
        'Détection instantanée des chevauchements (enseignant ou salle déjà occupés).',
        'Export iCalendar (.ics) pour synchronisation directe avec Google Calendar et Outlook.',
      ],
      role: 'Référent Back-End & Architecture sur une équipe de 4 étudiants. J’ai modélisé la base relationnelle, conçu l’API Spring Boot documentée sous OpenAPI, implémenté l’algorithme de placement sous contraintes et maintenu 84 % de couverture de tests JUnit 5.',
      challenges: [
        {
          problem: 'Explosion combinatoire lors du placement simultané de 90 soutenances et 25 enseignants',
          solution: 'Implémentation d’une heuristique gloutonne couplée à un backtracking borné, calculant un planning valide en moins de 1,2 seconde.',
        },
        {
          problem: 'Coordination Front-End / Back-End sur un délai universitaire serré de 6 semaines',
          solution: 'Approche API-first avec contrat OpenAPI validé dès la semaine 1 et mocks générés pour travailler en parallèle.',
        },
      ],
      evolutions: [
        'Prise en compte des préférences horaires des intervenants externes.',
        'Envoi automatique des convocations par e-mail avec rappel 24 h avant la soutenance.',
      ],
      stack: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL', 'JUnit 5', 'OpenAPI'],
    },
    abysswatch: {
      title: 'AbyssWatch — Suivi des données marines',
      context: 'Projet Personnel · Solo',
      image: 'assets/projects/abysswatch-preview.svg',
      imageAlt: 'Aperçu de la carte de télémétrie environnementale AbyssWatch',
      lead: 'Plateforme d’agrégation de données publiques océanographiques permettant de visualiser l’évolution de la température, des courants et des alertes côtières sur un tableau de bord épuré.',
      demoLabel: 'Explorer l’API & Démo',
      demoUrl: 'https://abysswatch-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/abysswatch',
      features: [
        'Collecte planifiée de relevés ouverts issus de bouées météo-marines françaises.',
        'API REST publique documentée avec filtrage par zone géographique et période.',
        'Détection automatique d’anomalies thermiques par rapport aux moyennes saisonnières.',
        'Tableau de bord web léger affichant les tendances sur 7, 30 et 365 jours.',
      ],
      role: 'Conception et réalisation complète en autonomie : choix de la stack, scripts d’ingestion Python, modélisation de séries temporelles, API FastAPI, mise en cache Redis et déploiement conteneurisé.',
      challenges: [
        {
          problem: 'Sources de données hétérogènes avec formats de dates et unités incohérents',
          solution: 'Création d’un pipeline de normalisation strict validé par Pydantic avec journalisation des relevés rejetés.',
        },
        {
          problem: 'Requêtes d’agrégation annuelles coûteuses en temps CPU',
          solution: 'Utilisation des vues matérialisées TimescaleDB et mise en cache Redis (TTL 15 min), abaissant la latence médiane sous 45 ms.',
        },
      ],
      evolutions: [
        'Ajout d’abonnements RSS / e-mail pour recevoir une alerte sur une station précise.',
        'Export des jeux de données nettoyés au format Parquet pour l’analyse scientifique.',
      ],
      stack: ['Python', 'FastAPI', 'Redis', 'TimescaleDB', 'Docker'],
    },
    kronolab: {
      title: 'KronoLab — Révision collaborative',
      context: 'Projet Universitaire (SAE BUT2) · Web & Mobile',
      image: 'assets/projects/kronolab-preview.svg',
      imageAlt: 'Aperçu de l’application KronoLab sur ordinateur et mobile',
      lead: 'Application web progressive et compagnon Android permettant aux étudiants de créer des fiches synthétiques, réviser par quiz chronométrés et synchroniser leurs progrès hors ligne.',
      demoLabel: 'Tester la démo web',
      demoUrl: 'https://kronolab-demo.example.com',
      demoExternal: true,
      githubUrl: 'https://github.com/alex-moreau-dev/kronolab',
      features: [
        'Création et partage de paquets de cartes de révision par matière et niveau.',
        'Mode quiz chronométré basé sur la répétition espacée pour optimiser la mémorisation.',
        'Fonctionnement complet hors connexion avec synchronisation automatique au retour du réseau.',
        'Interface 100 % navigable au clavier et conforme WCAG AA (score Lighthouse Accessibilité : 100/100).',
      ],
      role: 'Développeur Front-End & Mobile (binôme). J’ai développé l’application web Vue 3, le module Android en Kotlin pour le mode hors ligne, ainsi que l’audit complet d’accessibilité et de performance.',
      challenges: [
        {
          problem: 'Perte de progression lors des coupures réseau dans les transports',
          solution: 'Stockage local persistant (IndexedDB côté web, Room côté Kotlin) avec file de synchronisation résolvant les conflits par horodatage.',
        },
        {
          problem: 'Temps de chargement initial trop élevé sur connexion mobile 3G',
          solution: 'Découpage du bundle (code splitting) et mise en cache Service Worker, atteignant 99/100 en Performance sur Lighthouse.',
        },
      ],
      evolutions: [
        'Mode révision à plusieurs en temps réel (salles de quiz entre camarades de promo).',
        'Import direct de notes en Markdown pour générer des flashcards automatiquement.',
      ],
      stack: ['Kotlin', 'Vue 3', 'Node.js', 'MySQL', 'PWA'],
    },
  };

  const initProjectModal = () => {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const dialog = modal.querySelector('.project-modal__dialog');
    const closeBtn = document.getElementById('modal-close-btn');
    const triggers = document.querySelectorAll('[data-project-modal]');
    const closeTargets = modal.querySelectorAll('[data-modal-close]');

    const elContext = document.getElementById('modal-project-context');
    const elImg = document.getElementById('modal-project-img');
    const elTitle = document.getElementById('modal-project-title');
    const elLead = document.getElementById('modal-project-lead');
    const elDemoLink = document.getElementById('modal-demo-link');
    const elGithubLink = document.getElementById('modal-github-link');
    const elFeatures = document.getElementById('modal-project-features');
    const elRole = document.getElementById('modal-project-role');
    const elChallenges = document.getElementById('modal-project-challenges');
    const elEvolutions = document.getElementById('modal-project-evolutions');
    const elStack = document.getElementById('modal-project-stack');

    let lastFocusedElement = null;

    const populateList = (container, items) => {
      if (!container) return;
      container.textContent = '';
      items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        container.appendChild(li);
      });
    };

    const populateChallenges = (container, challenges) => {
      if (!container) return;
      container.textContent = '';
      challenges.forEach(({ problem, solution }) => {
        const li = document.createElement('li');
        const strong = document.createElement('strong');
        strong.textContent = `${problem} : `;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(solution));
        container.appendChild(li);
      });
    };

    const populateStack = (container, stack) => {
      if (!container) return;
      container.textContent = '';
      stack.forEach((tech) => {
        const li = document.createElement('li');
        li.className = 'tag';
        li.textContent = tech;
        container.appendChild(li);
      });
    };

    const openModal = (projectId, triggerEl) => {
      const project = PROJECTS_DATA[projectId];
      if (!project) return;

      lastFocusedElement = triggerEl || document.activeElement;

      if (elContext) elContext.textContent = project.context;
      if (elImg) {
        elImg.src = project.image;
        elImg.alt = project.imageAlt;
      }
      if (elTitle) elTitle.textContent = project.title;
      if (elLead) elLead.textContent = project.lead;
      if (elRole) elRole.textContent = project.role;

      if (elDemoLink) {
        elDemoLink.href = project.demoUrl;
        elDemoLink.querySelector('span').textContent = project.demoLabel;
        if (project.demoExternal) {
          elDemoLink.setAttribute('target', '_blank');
          elDemoLink.setAttribute('rel', 'noopener noreferrer');
        } else {
          elDemoLink.removeAttribute('target');
          elDemoLink.removeAttribute('rel');
        }
      }

      if (elGithubLink) {
        elGithubLink.href = project.githubUrl;
      }

      populateList(elFeatures, project.features);
      populateChallenges(elChallenges, project.challenges);
      populateList(elEvolutions, project.evolutions);
      populateStack(elStack, project.stack);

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

      const finishClose = () => {
        modal.hidden = true;
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
          lastFocusedElement.focus();
        }
      };

      if (prefersReducedMotion) {
        finishClose();
      } else {
        window.setTimeout(finishClose, 240);
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openModal(trigger.dataset.projectModal, trigger);
      });
    });

    closeTargets.forEach((target) => {
      target.addEventListener('click', closeModal);
    });

    // Si le lien démo pointe vers une ancre interne (ex: #contact), fermer la modale
    if (elDemoLink) {
      elDemoLink.addEventListener('click', () => {
        const href = elDemoLink.getAttribute('href') || '';
        if (href.startsWith('#')) {
          closeModal();
        }
      });
    }

    // Fermeture via Échap + piège de focus clavier dans la modale
    document.addEventListener('keydown', (event) => {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === 'Tab' && dialog) {
        const focusable = Array.from(
          dialog.querySelectorAll(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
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
  };

  document.addEventListener('DOMContentLoaded', () => {
    initOcearionCanvas();
    initNavigation();
    initProjectFilters();
    initProjectModal();
    initContactForm();
    initCvToast();
  });
})();
