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
      name: 'Java 21',
      badge: 'IUT & Projets',
      context: 'Programmation orientée objet avancée, patrons de conception et algorithmes d’optimisation sous contraintes pour la planification automatique.',
      projects: [{ label: 'AetherPlan (SAE BUT3)', href: 'projets.html?projet=aetherplan' }],
    },
    spring: {
      name: 'Spring Boot',
      badge: 'SAE & Entreprise',
      context: 'Développement d’API REST sécurisées, validation métier, persistance JPA/Hibernate et documentation automatique OpenAPI.',
      projects: [{ label: 'AetherPlan (SAE BUT3)', href: 'projets.html?projet=aetherplan' }],
    },
    nodejs: {
      name: 'Node.js',
      badge: 'Alternance (Quotidien)',
      context: 'Création de services Back-End TypeScript (Express / NestJS), authentification OAuth2/JWT et exports PDF/CSV en production chez Sogeti.',
      projects: [
        { label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' },
        { label: 'KronoLab (SAE BUT2)', href: 'projets.html?projet=kronolab' },
      ],
    },
    python: {
      name: 'Python & FastAPI',
      badge: 'Projet personnel',
      context: 'Pipelines d’ingestion et de normalisation de données ouvertes avec Pydantic et API REST rapide (< 45 ms).',
      projects: [{ label: 'AbyssWatch (Perso)', href: 'projets.html?projet=abysswatch' }],
    },
    apirest: {
      name: 'API REST & Sécurité',
      badge: 'Production',
      context: 'Conception API-first, gestion fine des rôles (RBAC), pagination par curseur et respect des bonnes pratiques OWASP.',
      projects: [
        { label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' },
        { label: 'AbyssWatch (Perso)', href: 'projets.html?projet=abysswatch' },
      ],
    },
    tests: {
      name: 'Tests unitaires (JUnit / Jest)',
      badge: 'Entreprise & SAE',
      context: 'Tests automatisés unitaires et d’intégration lancés dans les pipelines CI/CD pour fiabiliser chaque livraison.',
      projects: [
        { label: 'AetherPlan (84 % couverture)', href: 'projets.html?projet=aetherplan' },
        { label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' },
      ],
    },

    // Pôle 02 : Développement Web & Mobile
    typescript: {
      name: 'TypeScript',
      badge: 'Alternance (Quotidien)',
      context: 'Typage strict partagé entre Front-End et Back-End pour sécuriser le travail en équipe et accélérer la maintenance.',
      projects: [{ label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' }],
    },
    react: {
      name: 'React',
      badge: 'Alternance (Quotidien)',
      context: 'Développement de tableaux de bord métiers réactifs, composants réutilisables et gestion fluide de filtres multicritères pour 120 opérateurs.',
      projects: [{ label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' }],
    },
    vue: {
      name: 'Vue 3 & PWA',
      badge: 'SAE BUT2',
      context: 'Application web progressive installable avec Service Worker et IndexedDB permettant la révision 100 % hors connexion.',
      projects: [{ label: 'KronoLab (SAE BUT2)', href: 'projets.html?projet=kronolab' }],
    },
    angular: {
      name: 'Angular',
      badge: 'SAE BUT3',
      context: 'Interface d’administration de plannings avec formulaires réactifs, détection de conflits et consommation typée de l’API.',
      projects: [{ label: 'AetherPlan (SAE BUT3)', href: 'projets.html?projet=aetherplan' }],
    },
    kotlin: {
      name: 'Kotlin (Android)',
      badge: 'SAE BUT2',
      context: 'Développement du compagnon Android de KronoLab avec stockage local Room et synchronisation automatique au retour du réseau.',
      projects: [{ label: 'KronoLab (SAE BUT2)', href: 'projets.html?projet=kronolab' }],
    },
    wcag: {
      name: 'HTML5, CSS3 & Accessibilité WCAG',
      badge: 'Production & Portfolio',
      context: 'Balises sémantiques, contrastes WCAG AA/AAA, navigation clavier complète et chargement ultra-rapide (< 3 s).',
      projects: [
        { label: 'KronoLab (100/100 Accessibilité)', href: 'projets.html?projet=kronolab' },
        { label: 'Portfolio Ocearion', href: 'index.html' },
      ],
    },

    // Pôle 03 : Bases de données & Systèmes
    postgresql: {
      name: 'PostgreSQL',
      badge: 'Alternance & SAE',
      context: 'Modélisation relationnelle, requêtes analytiques et création d’index composites ayant réduit les temps de recherche de 85 % sur Pelagos.',
      projects: [
        { label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' },
        { label: 'AetherPlan (SAE BUT3)', href: 'projets.html?projet=aetherplan' },
      ],
    },
    mysql: {
      name: 'MySQL',
      badge: 'IUT & SAE',
      context: 'Conception de schémas relationnels, requêtes optimisées et migrations pour applications web étudiantes.',
      projects: [{ label: 'KronoLab (SAE BUT2)', href: 'projets.html?projet=kronolab' }],
    },
    redis: {
      name: 'Redis & TimescaleDB',
      badge: 'Projet personnel',
      context: 'Stockage de séries temporelles océanographiques et cache distribué abaissant la latence médiane de l’API sous 45 ms.',
      projects: [{ label: 'AbyssWatch (Perso)', href: 'projets.html?projet=abysswatch' }],
    },
    docker: {
      name: 'Docker & Compose',
      badge: 'Alternance',
      context: 'Conteneurisation reproductible des environnements de développement et de production (multi-stage builds).',
      projects: [
        { label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' },
        { label: 'AbyssWatch (Perso)', href: 'projets.html?projet=abysswatch' },
      ],
    },
    cicd: {
      name: 'Git & GitLab CI',
      badge: 'Alternance (Quotidien)',
      context: 'Workflow GitFlow, revues de Merge Requests, exécution automatique des tests, linters et builds Docker.',
      projects: [{ label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' }],
    },
    linux: {
      name: 'Linux & Bash',
      badge: 'Quotidien',
      context: 'Scripting d’automatisation, déploiement sur serveurs Linux, diagnostic réseau et gestion de services.',
      projects: [{ label: 'AbyssWatch (Perso)', href: 'projets.html?projet=abysswatch' }],
    },

    // Pôle 04 : Savoir-être (Soft Skills)
    equipe: {
      name: 'Travail en équipe',
      badge: 'Entreprise & SAE',
      context: 'Collaboration fluide avec développeurs seniors, Product Owners et designers : entraide, pair programming et revues de code bienveillantes.',
      projects: [
        { label: 'Pelagos (Équipe de 5)', href: 'projets.html?projet=pelagos' },
        { label: 'AetherPlan (Équipe de 4)', href: 'projets.html?projet=aetherplan' },
      ],
    },
    autonomie: {
      name: 'Autonomie & Initiative',
      badge: 'Alternance & Solo',
      context: 'Investigation méthodique des anomalies, proposition d’architectures documentées et capacité à mener un projet complet de A à Z.',
      projects: [{ label: 'AbyssWatch (Solo)', href: 'projets.html?projet=abysswatch' }],
    },
    agile: {
      name: 'Gestion de projet Agile (Scrum)',
      badge: 'Alternance (Sogeti)',
      context: 'Participation active aux rituels Scrum (daily, sprint planning, démos clients, rétrospectives) et suivi des tickets Jira.',
      projects: [{ label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' }],
    },
    resolution: {
      name: 'Résolution de problèmes',
      badge: 'Force clé',
      context: 'Démarche analytique sur des sujets complexes : optimisation SQL, placement sous contraintes et synchronisation hors ligne.',
      projects: [
        { label: 'Pelagos (-85 % latence)', href: 'projets.html?projet=pelagos' },
        { label: 'AetherPlan (Algorithme)', href: 'projets.html?projet=aetherplan' },
      ],
    },
    communication: {
      name: 'Communication claire',
      badge: 'Technique & Métier',
      context: 'Vulgarisation des enjeux techniques pour des interlocuteurs non-techniques, documentation soignée et soutenances claires.',
      projects: [{ label: 'Pelagos (Alternance)', href: 'projets.html?projet=pelagos' }],
    },
    veille: {
      name: 'Veille technologique',
      badge: 'Continue',
      context: 'Suivi régulier de l’actualité IA (RAG/LLM), cybersécurité (OWASP) et performance web pour maintenir des pratiques modernes.',
      projects: [{ label: 'Observatoire Technologique', href: 'a-propos.html#observatoire' }],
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

  document.addEventListener('DOMContentLoaded', initSkillPoles);
})();
