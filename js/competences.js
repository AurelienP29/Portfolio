/**
 * OCEARION — PAGE COMPÉTENCES (4 Pôles Orbes Astrolabes)
 * Met à jour l'encadré de contexte concret et les liens projets à l'intérieur de chaque pôle
 * au survol, au clic ou au focus clavier sur un tag lumineux.
 */

(() => {
  'use strict';

  const SKILLS_DATA = {
    // Pôle 01 : Développement Applicatif & Back-End
    java: {
      name: 'Java (Langage principal, POO, architecture)',
      badge: 'Stage, Alternance & BUT',
      context: 'Langage principal utilisé au quotidien : programmation orientée objet, architecture applicative propre, maintenance et évolution de l’outil métier interne chez Arabelle Solutions (via Sogeti).',
      projects: [{ label: 'Outil Métier Interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    csharp: {
      name: 'C# (Applicatif & Unity)',
      badge: 'Applicatif & Jeux vidéo',
      context: 'Développement applicatif structuré et expérimentation autour des architectures moteurs Unity, de la physique temps réel et des mécaniques interactives.',
      projects: [{ label: 'Veille Jeux Vidéo (Observatoire)', href: 'a-propos.html#observatoire' }],
    },
    python: {
      name: 'Python (Scripting & traitement)',
      badge: 'Scripting & Algorithmique',
      context: 'Écriture de scripts d’automatisation, traitement de données et prototypage rapide d’algorithmes.',
      projects: [{ label: '24h des IUT Informatique', href: 'projets.html?projet=iut24h' }],
    },
    nodejs: {
      name: 'Node.js / Express',
      badge: 'Full-Stack & Automatisation',
      context: 'Conception d’API REST modulaires (avec Prisma & MongoDB) et développement de services automatisés hébergés en continu.',
      projects: [
        { label: 'Aevum (Hub Productivité)', href: 'projets.html?projet=aevum' },
        { label: 'ZepBot (Bot Discord Cloud)', href: 'projets.html?projet=zepbot' },
      ],
    },
    php: {
      name: 'PHP',
      badge: 'Stage & Alternance',
      context: 'Maintenance évolutive, diagnostic d’anomalies et développement de nouvelles fonctionnalités back-end sur l’outil métier interne chez Arabelle Solutions (via Sogeti).',
      projects: [{ label: 'Outil Métier Interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },

    // Pôle 02 : Web, Mobile & Interfaces
    htmlcss: {
      name: 'HTML5 / CSS3',
      badge: 'Interfaces & Ocearion',
      context: 'Structuration sémantique, mises en page modernes Grid/Flexbox, animations fluides et direction artistique sur mesure (univers Ocearion).',
      projects: [
        { label: 'Portfolio Ocearion', href: 'index.html' },
        { label: 'Aevum (Interface Web)', href: 'projets.html?projet=aevum' },
      ],
    },
    javascript: {
      name: 'JavaScript',
      badge: 'Web & Automatisation',
      context: 'Interactions dynamiques côté client (Canvas, modales accessibles, parallaxe) et scripts d’automatisation avancée avec Puppeteer.',
      projects: [
        { label: 'ZepBot (Puppeteer & Cloud)', href: 'projets.html?projet=zepbot' },
        { label: '24h des IUT Informatique', href: 'projets.html?projet=iut24h' },
      ],
    },
    kotlin: {
      name: 'Kotlin & Jetpack Compose (Android natif)',
      badge: 'Développement Mobile',
      context: 'Conception d’applications Android natives modernes avec interfaces déclaratives Jetpack Compose et synchronisation fluide avec une API back-end.',
      projects: [{ label: 'Aevum (Application Mobile)', href: 'projets.html?projet=aevum' }],
    },
    uiux: {
      name: 'Design UI/UX & Responsive',
      badge: 'Expérience Utilisateur',
      context: 'Conception d’interfaces modulaires claires, lisibles sur desktop comme sur mobile, alliant identité visuelle marquée et confort d’utilisation.',
      projects: [
        { label: 'Aevum (Design Ocearion)', href: 'projets.html?projet=aevum' },
        { label: 'Portfolio Ocearion', href: 'index.html' },
      ],
    },

    // Pôle 03 : Données, Systèmes & DevOps
    sql: {
      name: 'MySQL & PostgreSQL',
      badge: 'Stage, Alternance & BUT',
      context: 'Modélisation relationnelle, requêtes SQL complexes et maintenance directe de la base de données MySQL en environnement d’entreprise chez Arabelle Solutions (via Sogeti).',
      projects: [{ label: 'Outil Métier Interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    mongodb: {
      name: 'MongoDB & Prisma ORM',
      badge: 'Full-Stack Perso',
      context: 'Modélisation orientée documents et accès typé aux données via Prisma ORM pour synchroniser efficacement web et mobile.',
      projects: [{ label: 'Aevum (Hub Productivité)', href: 'projets.html?projet=aevum' }],
    },
    linux: {
      name: 'Linux (Ubuntu)',
      badge: 'Administration & Hébergement',
      context: 'Administration de machines virtuelles Ubuntu en ligne de commande, gestion des tâches cron, des services et des ressources limitées (RAM/CPU).',
      projects: [{ label: 'ZepBot (VM Ubuntu)', href: 'projets.html?projet=zepbot' }],
    },
    git: {
      name: 'Git / GitHub',
      badge: 'Quotidien',
      context: 'Gestion de versions rigoureuse au sein d’un service de plus de 80 développeurs, travail collaboratif en branches sans conflit et suivi propre des livraisons en entreprise comme en compétition.',
      projects: [
        { label: 'Outil Métier Interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
        { label: '24 Heures des IUT (Médaille d’Or Web)', href: 'projets.html?projet=iut24h' },
      ],
    },
    cloud: {
      name: 'Déploiement Cloud (Oracle Cloud, Vercel, Render)',
      badge: 'Production & Hébergement',
      context: 'Mise en ligne et maintien en condition opérationnelle d’applications web, d’API et de bots hébergés en continu sur le cloud.',
      projects: [
        { label: 'ZepBot (Oracle Cloud)', href: 'projets.html?projet=zepbot' },
        { label: 'Aevum (Full-Stack)', href: 'projets.html?projet=aevum' },
      ],
    },
    virtualisation: {
      name: 'Virtualisation',
      badge: 'Systèmes & Lab',
      context: 'Création, configuration et isolation d’environnements Linux et de machines virtuelles pour le développement, les tests et le déploiement.',
      projects: [{ label: 'ZepBot (VM Oracle Cloud)', href: 'projets.html?projet=zepbot' }],
    },

    // Pôle 04 : Savoir-être, Langues & Méthodes
    equipe: {
      name: 'Travail en équipe & Communication',
      badge: 'Entreprise & Compétition',
      context: 'Collaboration fluide au sein d’un service de plus de 80 développeurs chez Arabelle Solutions (via Sogeti), et coordination efficace en équipe de 4 lors des 24 Heures des IUT.',
      projects: [
        { label: '24 Heures des IUT (Or Web · 4e général)', href: 'projets.html?projet=iut24h' },
        { label: 'Stage & Alternance — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
      ],
    },
    anglais: {
      name: 'Anglais — Niveau C2 (Maîtrise bilingue)',
      badge: 'Langue · Niveau C2',
      context: 'Maîtrise bilingue à l’écrit comme à l’oral : lecture fluide de documentations techniques, veille quotidienne sur des sources anglophones (TechCrunch AI, TLDR AI, Game Developer) et communication en environnement international.',
      projects: [
        { label: 'Observatoire Technologique (Veille)', href: 'a-propos.html#observatoire' },
        { label: 'Stage & Alternance — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
      ],
    },
    stress: {
      name: 'Gestion du stress (éprouvée aux 24 Heures des IUT)',
      badge: 'Médaille d’Or Web · Mai 2025',
      context: 'Capacité à garder les idées claires, prioriser l’essentiel et livrer sous forte contrainte de temps pendant 24 heures non-stop (1re place Web et 4e au général à l’IUT Lyon 1 Doua).',
      projects: [{ label: '24 Heures des IUT — IUT Lyon 1 Doua', href: 'projets.html?projet=iut24h' }],
    },
    autonomie: {
      name: 'Autonomie & Résolution de problèmes',
      badge: 'Alternance & Solo',
      context: 'Traitement autonome de tickets complexes, diagnostic méthodique des anomalies et conduite intégrale de projets personnels de la conception au déploiement.',
      projects: [
        { label: 'Stage & Alternance — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
        { label: 'Aevum (Solo)', href: 'projets.html?projet=aevum' },
      ],
    },
    rigueur: {
      name: 'Rigueur & Qualité logicielle',
      badge: 'Méthode',
      context: 'Souci constant de la non-régression, de la clarté du code et de la fiabilité des fonctionnalités livrées au quotidien aux utilisateurs.',
      projects: [{ label: 'Outil Métier Interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    creativite: {
      name: 'Curiosité créative',
      badge: 'Univers Ocearion & Veille',
      context: 'Envie d’allier ingénierie logicielle sérieuse et univers graphiques immersifs (comme Ocearion), nourrie par une veille active (TechCrunch AI / TLDR AI, CERT-FR / ANSSI, Game Developer / Gamasutra).',
      projects: [
        { label: 'Observatoire Technologique', href: 'a-propos.html#observatoire' },
        { label: 'Aevum (Design Ocearion)', href: 'projets.html?projet=aevum' },
      ],
    },
  };

  const initSkillPoles = () => {
    const poles = Array.from(document.querySelectorAll('.skill-pole'));
    if (poles.length === 0) return;

    poles.forEach((pole) => {
      const buttons = Array.from(pole.querySelectorAll('.skill-orb-tag[data-skill]'));
      const elName = pole.querySelector('[data-pole-name]');
      const elBadge = pole.querySelector('[data-pole-badge]');
      const elText = pole.querySelector('[data-pole-text]');
      const elLinks = pole.querySelector('[data-pole-links]');

      const updatePole = (skillKey, activeBtn) => {
        const data = SKILLS_DATA[skillKey];
        if (!data) return;

        buttons.forEach((btn) => {
          btn.setAttribute('aria-pressed', String(btn === activeBtn));
        });

        if (elName) elName.textContent = data.name;
        if (elBadge) elBadge.textContent = data.badge;
        if (elText) elText.textContent = data.context;

        if (elLinks) {
          elLinks.textContent = '';
          data.projects.forEach((proj) => {
            const a = document.createElement('a');
            a.className = 'pole-project-link';
            a.href = proj.href;
            a.textContent = `${proj.label} →`;
            elLinks.appendChild(a);
          });
        }
      };

      buttons.forEach((btn) => {
        const key = btn.dataset.skill;
        btn.addEventListener('click', () => updatePole(key, btn));
        btn.addEventListener('pointerenter', () => updatePole(key, btn));
        btn.addEventListener('focus', () => updatePole(key, btn));
      });

      const initialBtn = pole.querySelector('.skill-orb-tag[aria-pressed="true"]') || buttons[0];
      if (initialBtn) {
        updatePole(initialBtn.dataset.skill, initialBtn);
      }
    });
  };

  const initMiniOrbHover = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const poles = Array.from(document.querySelectorAll('.skill-pole'));
    if (poles.length === 0) return;

    const BASE_RATE = 1;
    const HOVER_RATE = -2.5;
    const LERP_FACTOR = 0.1;

    poles.forEach((pole) => {
      const rings = Array.from(pole.querySelectorAll('.mini-orb__ring-a, .mini-orb__ring-b'));
      if (rings.length === 0) return;

      let currentRate = BASE_RATE;
      let targetRate = BASE_RATE;
      let rafId = null;

      const getRingAnimations = () =>
        rings.flatMap((ring) => (typeof ring.getAnimations === 'function' ? ring.getAnimations() : []));

      // Décale currentTime d'un multiple entier de la durée pour permettre
      // une lecture inversée (playbackRate < 0) sans jamais atteindre 0 ni sauter d'angle.
      const ensureReverseHeadroom = (anims) => {
        anims.forEach((anim) => {
          const timing = anim.effect && typeof anim.effect.getComputedTiming === 'function'
            ? anim.effect.getComputedTiming()
            : null;
          const duration = timing && typeof timing.duration === 'number' ? timing.duration : 0;
          if (duration > 0 && typeof anim.currentTime === 'number' && anim.currentTime < duration * 100) {
            anim.currentTime += duration * 1000;
          }
        });
      };

      const applyRate = (anims, rate) => {
        anims.forEach((anim) => {
          if (typeof anim.updatePlaybackRate === 'function') {
            anim.updatePlaybackRate(rate);
          } else {
            anim.playbackRate = rate;
          }
        });
      };

      const step = () => {
        const anims = getRingAnimations();
        if (anims.length === 0) {
          rafId = null;
          return;
        }

        const diff = targetRate - currentRate;
        if (Math.abs(diff) < 0.015) {
          currentRate = targetRate;
          applyRate(anims, currentRate);
          rafId = null;
          return;
        }

        currentRate += diff * LERP_FACTOR;
        applyRate(anims, currentRate);
        rafId = window.requestAnimationFrame(step);
      };

      const transitionTo = (nextTarget) => {
        targetRate = nextTarget;
        if (nextTarget < 0) {
          ensureReverseHeadroom(getRingAnimations());
        }
        if (rafId === null) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      pole.addEventListener('mouseenter', () => transitionTo(HOVER_RATE));
      pole.addEventListener('mouseleave', () => transitionTo(BASE_RATE));
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initSkillPoles();
    initMiniOrbHover();
  });
})();
