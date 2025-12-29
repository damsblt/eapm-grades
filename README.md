# 🎖️ Entraînement aux Grades de Police

Une plateforme interactive pour s'entraîner à reconnaître les grades de police municipale avec des flashcards.

## 📋 Description

Cette application web permet de s'entraîner à reconnaître les grades de police grâce à un système de cartes à double face :
- **Recto (face avant)** : Image du grade (insigne)
- **Verso (face arrière)** : Nom du grade en texte

Cliquez sur une carte pour la retourner et découvrir le nom du grade.

## 🚀 Fonctionnalités

- ✨ Cartes à double face avec animation 3D
- 👮 Deux catégories : Police et SPM
- 🔀 Mélange aléatoire des cartes
- 🔄 Retournement de toutes les cartes d'un coup
- 📱 Design responsive (adapté mobile et desktop)
- 🎨 Interface moderne et intuitive
- 📊 Lecture automatique depuis fichiers Excel

## 🧠 Aide-mémoire (diagramme Mermaid)

Un diagramme Mermaid (ordre **exactement** celui des fichiers Excel) est disponible ici : `MEMO_GRADES.md`.

## 📁 Structure du projet

```
grades/
├── index.html              # Page principale
├── styles.css              # Styles CSS
├── script.js               # Logique JavaScript
├── package.json            # Configuration npm
├── Police/
│   ├── grades_police.xlsx  # Fichier Excel avec les grades Police
│   └── image/              # Images des grades Police
├── SPM/
│   ├── grades_spm.xlsx     # Fichier Excel avec les grades SPM
│   └── image/              # Images des grades SPM
└── README.md               # Ce fichier
```

## 📊 Format des fichiers Excel

Les fichiers Excel doivent avoir la structure suivante :
- **Colonne A** : Texte du grade (verso de la carte)
- **Colonne B** : Peut contenir des images Excel (ignorées, les images sont dans le dossier `image/`)

La première ligne peut contenir les en-têtes (ex: "Texte", "Image") qui seront automatiquement ignorés.

## 🖼️ Organisation des images

Les images doivent être nommées pour correspondre au texte de la colonne A :
- Le texte est normalisé (minuscules, accents supprimés, espaces → tirets)
- Exemple : "Agent de police" → cherche `agent-de-police.png` ou `agent-de-police.jpg`

Les images sont recherchées dans :
- `Police/image/` pour la catégorie Police
- `SPM/image/` pour la catégorie SPM

## 🛠️ Installation

1. Clonez ce dépôt :
```bash
git clone <votre-url-github>
cd grades
```

2. **Installer les dépendances** (optionnel, pour le serveur de développement) :
```bash
npm install
```

3. **Lancer le serveur de développement** :
```bash
npm run dev
```

Ou utilisez un serveur local :
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js (http-server)
npx http-server
```

4. Ouvrez votre navigateur sur `http://localhost:8080`

## 📝 Configuration

### Ajouter des grades

1. **Ouvrez le fichier Excel** (`Police/grades_police.xlsx` ou `SPM/grades_spm.xlsx`)
2. **Ajoutez une ligne** avec :
   - Colonne A : Le nom du grade (ex: "Capitaine")
   - Colonne B : Peut être vide ou contenir une référence
3. **Ajoutez l'image** dans le dossier correspondant (`Police/image/` ou `SPM/image/`)
4. **Nommez l'image** pour correspondre au texte (ex: `capitaine.png`)

### Format des noms d'images

Le système essaie automatiquement plusieurs variantes :
- `nom-grade.png`
- `nom-grade.jpg`
- `nom-grade.png` (sans accents)
- `nom-grade.png` (avec tirets)

## 🎯 Utilisation

1. **Sélectionnez une catégorie** : Cliquez sur "Police" ou "SPM"
2. **Cliquez sur une carte** pour la retourner et voir le nom du grade
3. **Utilisez les boutons** :
   - 🔀 **Mélanger** : Réorganise les cartes aléatoirement
   - 🔄 **Retourner toutes** : Retourne toutes les cartes d'un coup

## 🌐 Compatibilité

- ✅ Chrome/Edge (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari (dernières versions)
- ✅ Mobile (iOS et Android)

## 🔧 Technologies utilisées

- **HTML5** / **CSS3** : Interface utilisateur
- **JavaScript (ES6+)** : Logique de l'application
- **SheetJS** : Lecture des fichiers Excel
- **CSS 3D Transforms** : Animation des cartes

## 📄 Licence

Ce projet est libre d'utilisation pour des fins éducatives.

## 👤 Auteur

Créé pour l'entraînement aux grades de police municipale.
