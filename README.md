# Mon Portfolio

Portfolio de Steven LADOUR, développé avec **Nuxt 4** et **Vue 3**.

**Voir le site : [poyopote.github.io/Portfolio](https://poyopote.github.io/Portfolio/)**

## Aperçu

Ce portfolio présente mes compétences et mes réalisations. Né d'un devoir scolaire en HTML/CSS, il est ensuite passé à React, puis à Nuxt.

## Technologies

- **Nuxt 4, Vue 3 et TypeScript** pour l'application, générée en site statique
- **Tailwind CSS et SCSS** pour les styles
- **Lottie** pour l'animation du logo
- **Heroicons et Devicon** pour les icônes

## Lancer le projet

Il faut npm et Node.js 22.22.3 ou plus récent (branche 22), ou Node.js 24.15 ou plus récent.

```bash
npm ci
```

```bash
npm run dev
```

Le site s'ouvre sur <http://localhost:3000/Portfolio/>. Pour un autre port : `npm run dev -- --port 3001`.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run generate` | Génère le site statique dans `.output/public` |
| `npm run check` | Vérifie les sections et les fichiers du site généré |
| `npm run preview` | Affiche le site généré |

## Organisation

| Dossier | Contenu |
|---|---|
| `pages/` | La page du site |
| `components/` | Les sections et les composants |
| `data/` | Les textes des projets et la liste des compétences |
| `assets/css/` | Les styles SCSS |
| `public/` | Les images, le CV et les animations |

Pour ajouter un projet ou une compétence, modifiez `data/projects.ts` ou `data/skills.ts`.

## Publication

GitHub Actions construit et vérifie le site à chaque pull request. Chaque envoi sur `react-update` le publie ensuite sur GitHub Pages.

- Dans **Settings > Pages**, la source doit être **GitHub Actions**.
- Pour publier à la main, lancez le workflow **Build and deploy** depuis l'onglet Actions. C'est nécessaire après une fusion automatique de Dependabot, qui ne déclenche pas la publication.
- Le site est servi sous `/Portfolio/`. La variable `NUXT_APP_BASE_URL` permet de changer cette adresse.
