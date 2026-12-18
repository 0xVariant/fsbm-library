# FSBM Library

Bibliothèque numérique de la Faculté des Sciences Ben M'Sik. Le site centralise les liens vers les ressources pédagogiques organisées par filière.

**Site :** https://fsbmc.vercel.app/

## Organisation du dépôt

```text
.
├── public/                 # Logos et fichiers statiques
├── src/
│   ├── components/         # Composants Astro réutilisables
│   ├── data/
│   │   ├── catalogue/      # Une configuration JSON par filière
│   │   └── site-config.json
│   ├── layouts/            # Layouts partagés
│   ├── pages/              # Pages du site
│   └── styles/             # Styles globaux
├── docs/                   # Documentation technique et modèle de données
├── migrations/             # Migrations SQL Cloudflare D1
├── worker/                 # API Cloudflare Worker
├── astro.config.mjs
├── package.json
└── wrangler.toml
```

## Développement

Node.js et npm sont nécessaires.

```bash
npm install
npm run dev
```

Commandes disponibles :

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur local Astro |
| `npm run check` | Vérification Astro et TypeScript |
| `npm run build` | Vérification puis génération du site |
| `npm run preview` | Prévisualisation du build |
| `npm run worker:check` | Vérification TypeScript du Worker |
| `npm run worker:dev` | Lancement local du Worker |
| `npm run worker:deploy` | Déploiement du Worker |
| `npm run verify` | Vérifications complètes du site et du Worker |

## Catalogue

Chaque filière possède son propre fichier `src/data/catalogue/<slug>/catalogue.json`. Les liens de ressources sont hébergés sur Google Drive ; leurs droits d'accès sont gérés directement depuis Drive.

## Déploiement

Le site statique est déployé sur **Vercel** depuis la branche `main`. La configuration du projet et du domaine se fait dans le tableau de bord Vercel.

L'API optionnelle utilise Cloudflare Workers, D1 et R2. Ses paramètres et son modèle de données sont documentés dans `wrangler.toml`, `migrations/` et `docs/`. Ne jamais committer de secrets ou de fichiers `.dev.vars`.

## Contribuer

1. Créer une branche ou un fork.
2. Effectuer les changements.
3. Lancer `npm run verify` avant de proposer une Pull Request.
4. Décrire clairement les changements et vérifier les liens Google Drive.

Ne partagez pas de documents personnels, confidentiels ou protégés par des droits d'auteur sans autorisation.

## Liens

- [Site web](https://fsbmc.vercel.app/)
- [Dépôt GitHub](https://github.com/0xVariant/fsbm-library)
- [Issues](https://github.com/0xVariant/fsbm-library/issues)
- [Pull Requests](https://github.com/0xVariant/fsbm-library/pulls)

---

*وَقُل رَّبِّ زِدْنِي عِلْمًا 🪻*
