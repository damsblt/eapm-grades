# Guide de Configuration

## 📸 Préparation des Images

Pour utiliser cette application, vous devez d'abord extraire les images individuelles de chaque grade depuis votre document `IMG_7037.JPG`.

### Étapes recommandées :

1. **Ouvrir le document** dans un éditeur d'images (GIMP, Photoshop, Preview sur Mac, etc.)

2. **Découper chaque grade** :
   - Sélectionnez chaque insigne de grade
   - Copiez-le en tant qu'image séparée
   - Sauvegardez-le dans le dossier `images/`

3. **Nommer les fichiers** de manière claire :
   - `garde-municipal.jpg`
   - `brigadier.jpg`
   - `brigadier-chef.jpg`
   - etc.

4. **Mettre à jour `grades-data.js`** :
   - Ouvrez le fichier `grades-data.js`
   - Ajoutez une entrée pour chaque grade avec :
     - Un `id` unique (numéro séquentiel)
     - Le `name` du grade
     - Le `image` chemin (ex: `"images/nom-du-grade.jpg"`)

### Exemple complet :

```javascript
const gradesData = [
    {
        id: 1,
        name: "Garde municipal",
        image: "images/garde-municipal.jpg"
    },
    {
        id: 2,
        name: "Brigadier",
        image: "images/brigadier.jpg"
    },
    {
        id: 3,
        name: "Brigadier-chef",
        image: "images/brigadier-chef.jpg"
    }
    // ... continuez pour tous les grades
];
```

## 🚀 Démarrer l'application

Une fois les images ajoutées et le fichier `grades-data.js` mis à jour :

1. Ouvrez `index.html` dans votre navigateur
2. Ou utilisez un serveur local :
   ```bash
   # Python
   python -m http.server 8000
   
   # Node.js
   npx http-server
   ```

## 💡 Astuce

Si vous avez beaucoup de grades, vous pouvez créer un script pour automatiser la création des entrées dans `grades-data.js` en utilisant les noms des fichiers dans le dossier `images/`.


