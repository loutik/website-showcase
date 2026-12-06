# Loutik — Site vitrine

![Bannière de Loutik](./public/banniere_loutik.svg)

## Contexte

Ce dépôt contient le site vitrine de **Loutik**, une initiative personnelle qui propose un hébergement gratuit et souverain aux projets open-source non lucratifs. Le site présente les services hébergés, l’infrastructure et les modalités pour proposer un projet.

Le site est généré statiquement avec [Astro](https://astro.build/) et servi par NGINX. Il est disponible à l’adresse [www.loutik.fr](https://www.loutik.fr).

## Structure du dépôt

```text
.
├── public/                 # Images, icônes et documents publics
├── src/
│   ├── components/         # Composants Astro partagés
│   ├── content/projects/   # Fiches des services hébergés
│   ├── data/               # Configuration du site et liens
│   ├── layouts/            # Mise en page commune
│   ├── pages/              # Pages Astro et routes du site
│   └── styles/             # Styles globaux
├── Dockerfile              # Construction et image de production
├── docker-compose.yml      # Lancement du site avec Docker Compose
├── nginx.conf              # Configuration du serveur web
├── package.json            # Dépendances et commandes npm
└── astro.config.mjs        # Configuration Astro
```

Les principales pages sont `/` (accueil), `/infrastructure` et `/proposer`. Les projets présentés sur la page d’accueil sont définis dans `src/content/projects/`.

## Utilisation

### Prérequis

- Node.js `>=22.23.4` et npm pour le développement local
- Docker avec Docker Compose pour exécuter le conteneur

### Développement local

```bash
git clone https://github.com/loutik/website-showcase.git
cd website-showcase
npm ci
npm run dev
```

Astro affiche l’adresse locale du serveur de développement dans le terminal.

Pour générer le site statique et le prévisualiser :

```bash
npm run build
npm run preview
```

### Exécution avec Docker

À la racine du dépôt, construisez et démarrez le site :

```bash
docker compose up --build -d
```

Le site est alors accessible sur [http://localhost:8080](http://localhost:8080). Pour arrêter le conteneur :

```bash
docker compose down
```

## Bonnes pratiques et sécurité

- Utilisez `npm ci` pour installer les versions verrouillées dans `package-lock.json`.
- Vérifiez les changements localement avec `npm run build` avant de les proposer.
- Ne placez pas de secrets ni de données sensibles dans le dépôt : le site est publié comme contenu statique.
- L’image de production exécute NGINX avec un utilisateur non privilégié.

## Licence

Le projet est distribué sous licence [GNU GPL v3](./LICENSE.md).

## Mainteneur

- **Louis MEDO** | [LinkedIn](https://www.linkedin.com/in/louismedo/) | [Portfolio](https://louis.loutik.fr/) | [GitHub](https://github.com/FireToak) | [louis.medo@loutik.fr](mailto:louis.medo@loutik.fr)

<div align="center">
<br>
<small><i>Dernière mise à jour : 6 décembre 2026</i></small>
</div>
