/**
 * OCEARION — PAGE COMPÉTENCES (4 Pôles Orbes Astrolabes)
 * Met à jour l'encadré de contexte concret et les liens projets à l'intérieur de chaque pôle
 * au survol, au clic ou au focus clavier sur un tag lumineux.
 */

(() => {
  'use strict';

  const SKILLS_DATA = {
    // Pôle 01 : Développement Back-End & Applicatif
    java: {
      name: 'Java (langage principal)',
      badge: 'Stage, Alternance & BUT',
      context: "Mon langage principal à l'IUT et en entreprise : programmation orientée objet, maintenance et ajout de fonctionnalités sur l'outil interne chez Arabelle Solutions.",
      projects: [{ label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    php: {
      name: 'PHP',
      badge: 'Stage & Alternance',
      context: "Utilisé en stage puis en alternance chez Arabelle Solutions pour corriger des bugs, maintenir l'existant et développer de nouvelles fonctionnalités.",
      projects: [{ label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    python: {
      name: 'Python',
      badge: 'BUT & Scripts',
      context: "Écriture de scripts d'automatisation, traitement de données et exercices d'algorithmique.",
      projects: [{ label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' }],
    },
    csharp: {
      name: 'C#',
      badge: 'Applicatif & Jeux vidéo',
      context: "Développement applicatif orienté objet et projets personnels autour de Unity.",
      projects: [{ label: 'Veille Jeux Vidéo', href: 'a-propos.html#observatoire' }],
    },
    nodejs: {
      name: 'Node.js / Express',
      badge: 'Projets personnels',
      context: "Création d'API REST (avec Prisma et MongoDB) et développement de scripts automatisés pour mes projets personnels.",
      projects: [
        { label: 'Aevum', href: 'projets.html?projet=aevum' },
        { label: 'ZepBot', href: 'projets.html?projet=zepbot' },
      ],
    },

    // Pôle 02 : Front-End & Mobile
    htmlcss: {
      name: 'HTML5 / CSS3',
      badge: 'Web',
      context: "Intégration de pages web structurées, mises en page Flexbox et Grid, et interfaces adaptées aux différents écrans.",
      projects: [
        { label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' },
        { label: 'Aevum', href: 'projets.html?projet=aevum' },
      ],
    },
    javascript: {
      name: 'JavaScript',
      badge: 'Web & Automatisation',
      context: "Développement d'interactions côté client, appels d'API et scripts d'automatisation avec Puppeteer.",
      projects: [
        { label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' },
        { label: 'ZepBot', href: 'projets.html?projet=zepbot' },
      ],
    },
    kotlin: {
      name: 'Kotlin / Jetpack Compose (Android)',
      badge: 'Mobile',
      context: "Création d'applications Android natives avec Jetpack Compose, connectées à une API back-end.",
      projects: [{ label: 'Aevum', href: 'projets.html?projet=aevum' }],
    },
    uiux: {
      name: 'Intégration responsive',
      badge: 'Web & Mobile',
      context: "Création d'interfaces claires et lisibles sur ordinateur comme sur smartphone.",
      projects: [
        { label: 'Aevum', href: 'projets.html?projet=aevum' },
        { label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' },
      ],
    },

    // Pôle 03 : Bases de données & Environnement
    sql: {
      name: 'MySQL & PostgreSQL',
      badge: 'Alternance & BUT',
      context: "Modélisation relationnelle, requêtes SQL et diagnostic de bugs directement en base de données MySQL chez Arabelle Solutions.",
      projects: [{ label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    mongodb: {
      name: 'MongoDB & Prisma',
      badge: 'Projet personnel',
      context: "Stockage NoSQL et accès typé aux données avec Prisma pour synchroniser le web et le mobile sur Aevum.",
      projects: [{ label: 'Aevum', href: 'projets.html?projet=aevum' }],
    },
    git: {
      name: 'Git / GitHub',
      badge: 'Quotidien',
      context: "Travail en branches et gestion de versions au quotidien dans un service de plus de 80 développeurs, ainsi qu'en équipe lors des 24h des IUT.",
      projects: [
        { label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
        { label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' },
      ],
    },
    linux: {
      name: 'Linux (Ubuntu)',
      badge: 'Système & Hébergement',
      context: "Utilisation en ligne de commande, gestion de services, planification de tâches et maintenance d'une machine virtuelle Ubuntu.",
      projects: [{ label: 'ZepBot', href: 'projets.html?projet=zepbot' }],
    },
    cloud: {
      name: 'Déploiement Cloud (Oracle Cloud)',
      badge: 'Hébergement',
      context: "Déploiement et maintien en ligne d'un bot Node.js et de ses tâches automatiques sur une machine virtuelle Oracle Cloud.",
      projects: [{ label: 'ZepBot', href: 'projets.html?projet=zepbot' }],
    },

    // Pôle 04 : Méthodes, Langues & Savoir-être
    equipe: {
      name: 'Travail en équipe',
      badge: 'Entreprise & 24h des IUT',
      context: "Habitude du travail collaboratif au sein d'un service de plus de 80 développeurs chez Arabelle Solutions et en équipe de 4 lors des 24h des IUT.",
      projects: [
        { label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
        { label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' },
      ],
    },
    autonomie: {
      name: 'Autonomie',
      badge: 'Alternance & Solo',
      context: "Prise en charge de tickets en entreprise et réalisation complète de projets personnels, de la base de données jusqu'au déploiement.",
      projects: [
        { label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
        { label: 'Aevum', href: 'projets.html?projet=aevum' },
      ],
    },
    rigueur: {
      name: 'Rigueur',
      badge: 'Qualité logicielle',
      context: "Attention portée à la lisibilité du code, à la vérification des données et aux tests de non-régression avant chaque livraison.",
      projects: [{ label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' }],
    },
    stress: {
      name: 'Gestion du stress',
      badge: '24h des IUT · Mai 2025',
      context: "Capacité à garder un rythme régulier et à livrer un projet complet sous contrainte de temps, notamment pendant les 24h des IUT à Lyon.",
      projects: [{ label: 'Lion de Bartholdi — 24h des IUT', href: 'projets.html?projet=iut24h' }],
    },
    anglais: {
      name: 'Anglais niveau C2 (bilingue)',
      badge: 'Langue · C2',
      context: "Lecture directe de documentations techniques, veille sur des sources anglophones et échanges à l'écrit comme à l'oral.",
      projects: [
        { label: 'Veille Informatique', href: 'a-propos.html#observatoire' },
        { label: 'Outil métier interne — Arabelle Solutions', href: 'projets.html?projet=sogeti' },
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
