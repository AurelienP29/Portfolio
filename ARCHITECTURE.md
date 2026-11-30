# Architecture Multi-Pages — Ocearion

## Arborescence complète du projet

```text
Portfolio/
├── index.html                  # Accueil — Le Sanctuaire / Hub d'exploration plein écran (Astrolabe + 4 artefacts SVG)
├── a-propos.html               # Chroniques & Explorations (Avatar hexagonal, Frise courant marin, Observatoire Veille)
├── projets.html                # Galerie des Reliques & Réalisations (Cartes biseautées + Modale holographique)
├── competences.html            # Cartographie Stellaire des Savoirs (4 constellations + Inspecteur latéral)
├── contact.html                # Terminal de Communication (Formulaire console + RGPD + Copie e-mail animée)
├── css/
│   ├── ocearion.css            # Feuille de style globale (palette, HUD holographique, décor vivant, boutons)
│   ├── sanctuary-hub.css       # Scène plein écran index.html (Astrolabe, 4 artefacts, panneaux holo, grille 2x2 mobile)
│   └── pages.css               # Styles des 4 pages intérieures (cartes biseautées, modales, constellations, console)
├── js/
│   ├── ocearion-core.js        # Moteur partagé : Canvas parallaxe étoiles/plancton, HUD mobile, toast CV
│   ├── sanctuary-hub.js        # Émission de particules bioluminescentes au survol/focus des artefacts
│   ├── projets.js              # Filtres, deep-linking (?projet=...) et modale holographique d'inspection
│   ├── competences.js          # Inspecteur interactif des 24 nœuds de compétences & liens vers projets
│   ├── a-propos.js             # Modale de résumé de l'Observatoire des Courants Tech
│   └── contact.js              # Bouton "Copier l'e-mail" animé + validation formulaire & RGPD obligatoire
└── assets/
    ├── avatar-ocearion.svg     # Portrait/avatar vectoriel Ocearion
    └── projects/               # 4 aperçus SVG 16:9 ultra-légers pour les cartes projets
```

## Palette & Contraste WCAG vérifié

| Élément | Couleur | Contraste | Rôle |
| :--- | :--- | :--- | :--- |
| Fond abyssal | `#030712` → `#071324` | — | Profondeur océanique nocturne |
| Cyan électrique | `#00F5D4` | **14.3 : 1** (texte `#030712`) | Bioluminescence, page active du HUD, micro-accents |
| Violet nébuleux | `#9B5DE5` | — | Profondeur cosmique et halos nébuleux |
| Bleu abyssal | `#00BBF9` | — | Courants marins, bordures cristallines, liens |
| Or stellaire | `#FEE440` | **15.8 : 1** (texte `#030712`) | Boutons d'action majeurs et bouton CV PDF |
| Texte courant | `#F8FAFC` / `#CBD5E1` | **19.5 : 1** / **12+ : 1** (AAA) | Lisibilité maximale sur toutes les pages |
