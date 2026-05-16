# MIL & CENT

Maquette statique HTML/CSS/JS pour présentation client.

## Aperçu en ligne

Production Vercel actuelle :

- https://wedding-teal-six-16.vercel.app/

## Structure

- `project/milcent/`
  - source principale de la maquette
  - `index.html`
  - `styles.css`
  - `shared.js`
  - `img/`
- `vercel.json`
  - sert la maquette `project/milcent` à la racine du site sur Vercel

## Lancer en local

Depuis la racine du projet :

```bash
cd /Users/mata/App/26k/wedding/project/milcent
python3 -m http.server 4321
```

Puis ouvrir :

- `http://127.0.0.1:4321/`
- ou `http://[::1]:4321/`

## Modifier la maquette

Les fichiers à modifier en priorité :

- `project/milcent/index.html`
- `project/milcent/styles.css`
- `project/milcent/shared.js`

Note importante :

- une partie du style global est dans `styles.css`
- une autre partie est inline dans `index.html`
- pour les sections spécifiques, vérifier les deux

## Déployer sur Vercel

Le projet Vercel est déjà lié via `.vercel/project.json`.

Déploiement :

```bash
cd /Users/mata/App/26k/wedding
npx vercel deploy --prod --yes
```

Si `npx` demande de télécharger le CLI, accepter.

## Partage client

Pour partager rapidement la maquette :

- URL publique Vercel : `https://wedding-teal-six-16.vercel.app/`
- ou exécution locale via serveur statique si revue sur machine locale

## GitHub

Le projet peut être publié comme dépôt public GitHub une fois l'authentification `gh` valide sur la machine.

Exemple de publication :

```bash
cd /Users/mata/App/26k/wedding
git init
git add .
git commit -m "Initial public site release"
gh repo create <repo-name> --public --source=. --remote=origin --push
```

Au moment de cette mise à jour, le CLI GitHub local nécessite une ré-authentification :

```bash
gh auth login -h github.com
```
