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
          showToast('CV PDF indisponible : ajoutez votre fichier dans assets/CV_PAILLARD_Aurelien.pdf.');
        }
      });
    });
  };

  /* ========================================================================
     6. Modale de détails projet (Accessible : Échap, clic extérieur, focus trap)
     ======================================================================== */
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
      githubUrl: 'https://github.com/aurelienp29',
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
      githubUrl: 'https://github.com/aurelienp29',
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
      githubUrl: 'contact.html',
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
      githubUrl: 'https://github.com/aurelienp29',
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
