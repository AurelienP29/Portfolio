# Design System — Ocearion

Univers esthétique inspiré de la science-fiction **abyssale et cosmique** : lisibilité maximale, profondeur nocturne et touches de bioluminescence maîtrisées.

## 1. Palette de couleurs & Contraste WCAG

| Rôle | Token CSS | Valeur | Contraste sur `#050B16` | Usage strict |
| :--- | :--- | :--- | :--- | :--- |
| Fond principal | `--bg-abyss` | `#050B16` | — | Arrière-plan global |
| Surface Glassmorphism | `--surface-glass` | `rgba(13, 25, 48, 0.75)` | — | Cartes, panneaux, formulaires (`backdrop-filter: blur(14px)`) |
| Bordure lumineuse | `--border-glow` | `rgba(56, 189, 248, 0.25)` | — | Contour fin des cartes et barres |
| Accent principal | `--accent-cyan` | `#38BDF8` | **10.3 : 1** (AAA) | Bioluminescence, liens, icônes, états actifs |
| Accent secondaire (CTA) | `--accent-gold` | `#FBBF24` | **11.7 : 1** (AAA, texte `#050B16`) | **Exclusivement** les appels à l'action principaux (`.btn--primary`) |
| Texte principal | `--text-primary` | `#F1F5F9` | **17.5 : 1** (AAA) | Titres, valeurs clés, libellés |
| Texte secondaire | `--text-secondary` | `#94A3B8` | **7.3 : 1** (AAA) | Paragraphes, descriptions, métadonnées |

## 2. Typographie

- **Titres (`--font-display`)** : `Space Grotesk` (poids 500, 600, 700), `letter-spacing: -0.02em`.
- **Corps de texte (`--font-body`)** : `Inter` (poids 400, 500, 600), taille de base `1.0625rem` (17px), interlignage `1.7`.
- **Métadonnées & tags (`--font-mono`)** : pile système monospace pour les badges, dates et libellés techniques.

## 3. Règles ergonomiques strictes

1. **Navigation sticky (`<header class="site-header">`)** : 5 liens maximum (`Accueil`, `À propos`, `Projets`, `Compétences`, `Contact`) + bouton distinctif `Télécharger CV (PDF)`.
2. **Règle de soulignement** : aucun texte statique, titre, badge ou bouton n'est souligné (`text-decoration: none`). Seuls les liens hypertextes (`.text-link`, `.nav-link`, liens de contact) sont soulignés **au survol et au focus clavier**.
3. **Cibles interactives** : hauteur minimale `48px` pour les boutons principaux et champs de formulaire, `44px` minimum pour les liens de navigation et filtres.
4. **Accessibilité clavier** : lien d'évitement `.skip-link`, contours `:focus-visible` de `3px` hautement contrastés, support complet de `prefers-reduced-motion`.
5. **Performance (< 3s)** : HTML5/CSS3/Vanilla JS sans dépendances lourdes, polices chargées avec `preconnect` et `display=swap`, Canvas limité à ≤ 44 particules et mis en pause lorsque l'onglet est inactif.
