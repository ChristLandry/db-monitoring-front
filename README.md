# Monitoring Platform Frontend

Application Next.js pour consommer l'API Monitoring Platform.

## Installation

```bash
npm install
```

## Configuration

Créez un fichier `.env.local` à la racine du projet avec l'URL de l'API :

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Démarrage

```bash
npm run dev
```

## Pages principales

- `/` : accueil
- `/login` : authentification
- `/dashboard` : résumé et statistiques
- `/users` : liste des utilisateurs
- `/connections` : liste des connexions DB
- `/monitorings` : liste des monitorings

## Remarques

- Les pages utilisent `localStorage` pour stocker le token JWT.
- L'API doit être accessible depuis l'URL configurée dans `NEXT_PUBLIC_API_URL`.
