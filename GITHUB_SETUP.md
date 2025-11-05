# 🚀 Guide de Publication sur GitHub

## Initialisation du dépôt Git

1. **Initialiser Git** (si pas déjà fait) :
```bash
cd "/Users/damien/Documents/Formation Police municipale GE/grades"
git init
```

2. **Ajouter tous les fichiers** :
```bash
git add .
```

3. **Créer le premier commit** :
```bash
git commit -m "Initial commit: Application d'entraînement aux grades de police"
```

## Créer le dépôt sur GitHub

1. **Allez sur GitHub.com** et créez un nouveau dépôt :
   - Cliquez sur le bouton "+" en haut à droite
   - Sélectionnez "New repository"
   - Donnez un nom au dépôt (ex: `grades-police` ou `entrainement-grades-police`)
   - Choisissez si vous voulez qu'il soit public ou privé
   - **NE cochez PAS** "Initialize with README" (vous avez déjà un README)
   - Cliquez sur "Create repository"

2. **Connecter votre dépôt local à GitHub** :
```bash
# Remplacez <votre-username> et <nom-du-repo> par vos valeurs
git remote add origin https://github.com/<votre-username>/<nom-du-repo>.git
```

3. **Pousser votre code sur GitHub** :
```bash
git branch -M main
git push -u origin main
```

## Activer GitHub Pages (optionnel)

Pour héberger votre application gratuitement sur GitHub Pages :

1. **Allez dans les paramètres de votre dépôt** :
   - Settings → Pages

2. **Configurez la source** :
   - Source: Deploy from a branch
   - Branch: main
   - Folder: / (root)
   - Cliquez sur "Save"

3. **Votre site sera disponible** à :
   `https://<votre-username>.github.io/<nom-du-repo>/`

## Commandes Git utiles

```bash
# Voir l'état des fichiers
git status

# Ajouter des fichiers modifiés
git add .

# Créer un commit
git commit -m "Description des changements"

# Envoyer sur GitHub
git push

# Récupérer les changements
git pull
```

## Structure recommandée pour les commits

- `feat:` : Nouvelle fonctionnalité
- `fix:` : Correction de bug
- `docs:` : Documentation
- `style:` : Formatage
- `refactor:` : Refactorisation

Exemples :
```bash
git commit -m "feat: Ajout de nouvelles images de grades"
git commit -m "fix: Correction de l'affichage mobile"
git commit -m "docs: Mise à jour du README"
```


