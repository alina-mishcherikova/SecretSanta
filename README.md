# Secret Santa 🎁

Application web en français pour organiser un échange de cadeaux Secret Santa. Le groupe utilise un seul téléphone : chacun découvre à son tour la personne à qui il offrira un cadeau, puis passe l’appareil au participant suivant.

**[Voir le site sur GitHub Pages](https://alina-mishcherikova.github.io/SecretSanta/)**

## Fonctionnalités

- Ajout et suppression des participants, pour un groupe de 3 à 9 personnes, avec vérification des noms en double.
- Tirage aléatoire : chaque personne offre et reçoit un cadeau, sans pouvoir tirer son propre nom.
- Révélation individuelle dans une enveloppe animée et suivi des participants ayant terminé leur tour.
- Code organisateur à 4 chiffres pour accéder au récapitulatif des associations.
- Possibilité de relancer le tirage avec le même groupe ou de terminer la session.
- Interface responsive, illustrations de Noël et animations tenant compte de la préférence de réduction des mouvements.

## Utilisation

1. Cliquer sur **Organiser le tirage** et saisir les noms des participants.
2. Choisir le code organisateur à 4 chiffres, puis lancer le tirage.
3. Passer le téléphone à chaque participant pour qu’il sélectionne son nom et ouvre son enveloppe.
4. Utiliser le code organisateur pour consulter le récapitulatif si nécessaire.

Les données restent dans la mémoire de la page : actualiser ou fermer celle-ci réinitialise la session. L’application fonctionne sans compte ni serveur ; le code organisateur masque le récapitulatif dans l’interface et ne constitue pas une authentification côté serveur.

## Technologies

- **React et TypeScript** pour l’interface et la gestion des états.
- **Vite** pour le développement et la compilation.
- **Sass (SCSS)** pour les styles.
- **Motion** pour les animations et **Lucide React** pour les icônes.
- **GitHub Actions et GitHub Pages** pour le déploiement.

## Installation et lancement

Prérequis : Node.js 24 (version utilisée par le workflow de déploiement) et npm.

```bash
git clone https://github.com/alina-mishcherikova/SecretSanta.git
cd SecretSanta
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite dans le terminal.

### Commandes disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarrer le serveur de développement. |
| `npm run build` | Vérifier les types TypeScript et générer le site dans `dist/`. |
| `npm run preview` | Prévisualiser localement le site compilé. |
| `npm run lint` | Vérifier le code avec ESLint. |

En développement, ajouter `?demo` à l’URL permet d’ouvrir directement le tirage avec des participants de démonstration. Le paramètre `?demo=Ana,Bo,Cy` permet de choisir leurs noms.

## Structure du projet

```text
src/
├── components/   # Composants réutilisables
├── hooks/        # Gestion du clavier pour le code numérique
├── screens/      # Écrans du parcours utilisateur
├── styles/       # Styles SCSS et adaptation aux écrans
├── App.tsx       # Navigation et état de la session
├── data.ts       # Illustrations et algorithme de tirage
└── types.ts      # Types des participants, associations et écrans
public/images/   # Illustrations utilisées dans l’interface
```

## Déploiement

Chaque push sur `main` déclenche le workflow `.github/workflows/deploy.yml`, qui compile le projet et le publie sur GitHub Pages. Le workflow peut également être lancé manuellement. La base `/SecretSanta/` est définie dans `vite.config.ts` pour servir les ressources depuis le sous-répertoire du dépôt.
