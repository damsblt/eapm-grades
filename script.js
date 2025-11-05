// Gestion des cartes et interactions avec lecture Excel

let cards = [];
let currentCards = [];
let currentCategory = 'police';

// Configuration des catégories
const categories = {
    police: {
        excelFile: 'Police/grades_police.xlsx',
        imagePath: 'Police/image/',
        name: 'Police'
    },
    spm: {
        excelFile: 'SPM/grades_spm.xlsx',
        imagePath: 'SPM/image/',
        name: 'SPM'
    }
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Vérifier que SheetJS est chargé
    if (typeof XLSX === 'undefined') {
        console.error('❌ SheetJS (XLSX) n\'est pas chargé!');
        const container = document.querySelector('.container');
        if (container) {
            container.innerHTML = '<div style="padding: 40px; text-align: center; color: red; font-size: 1.5rem;">❌ Erreur: La bibliothèque SheetJS n\'est pas chargée. Vérifiez votre connexion internet.</div>';
        }
        return;
    }
    
    setupEventListeners();
    loadCategory('police');
});

function setupEventListeners() {
    // Boutons de catégorie
    document.getElementById('policeBtn').addEventListener('click', () => loadCategory('police'));
    document.getElementById('spmBtn').addEventListener('click', () => loadCategory('spm'));
    
    // Bouton mélanger
    document.getElementById('shuffleBtn').addEventListener('click', shuffleCards);
    
    // Bouton retourner toutes
    document.getElementById('flipAllBtn').addEventListener('click', flipAllCards);
}

async function loadCategory(category) {
    currentCategory = category;
    
    // Mettre à jour les boutons actifs
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    // Afficher le message de chargement
    const loadingMsg = document.getElementById('loadingMessage');
    const container = document.getElementById('cardsContainer');
    loadingMsg.style.display = 'block';
    container.innerHTML = '';
    
    try {
        const categoryConfig = categories[category];
        const cardsData = await loadExcelData(categoryConfig.excelFile, categoryConfig.imagePath);
        
        currentCards = cardsData;
        initializeCards();
        loadingMsg.style.display = 'none';
        
        if (cardsData.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: white; padding: 40px; font-size: 1.2rem;">⚠️ Aucune carte trouvée dans le fichier Excel. Vérifiez que les colonnes A et B contiennent des données.</div>';
        }
    } catch (error) {
        console.error('Erreur lors du chargement:', error);
        loadingMsg.innerHTML = `❌ Erreur: ${error.message}`;
        container.innerHTML = `<div style="text-align: center; color: white; padding: 40px; font-size: 1.2rem;">❌ Erreur: ${error.message}<br/>Vérifiez que le fichier Excel existe et que le serveur peut y accéder.</div>`;
        setTimeout(() => {
            loadingMsg.style.display = 'none';
        }, 5000);
    }
}

async function loadExcelData(excelPath, imagePath) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', excelPath, true);
        xhr.responseType = 'arraybuffer';
        
        xhr.onload = function(e) {
            if (xhr.status === 200) {
                try {
                    if (!xhr.response) {
                        throw new Error('Réponse vide du serveur');
                    }
                    
                    const data = new Uint8Array(xhr.response);
                    const workbook = XLSX.read(data, { type: 'array' });
                    
                    // Prendre la première feuille
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    
                    // Convertir en JSON
                    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
                    
                    // Traiter les données (colonne A = texte, colonne B = image)
                    const cards = [];
                    
                    // Filtrer les lignes vides et les en-têtes
                    jsonData.forEach((row, index) => {
                        // Ignorer les lignes complètement vides
                        if (!row || (row.length === 0)) {
                            return;
                        }
                        
                        // Vérifier si c'est une ligne d'en-tête
                        const firstCell = String(row[0] || '').toLowerCase().trim();
                        const secondCell = String(row[1] || '').toLowerCase().trim();
                        
                        // Ignorer UNIQUEMENT la première ligne si elle contient des mots-clés d'en-tête
                        // Ne pas être trop agressif, ignorer seulement si c'est clairement un en-tête
                        const headerKeywords = ['texte', 'text', 'image', 'img'];
                        const isHeader = index === 0 && (
                            headerKeywords.some(keyword => firstCell === keyword || secondCell === keyword) ||
                            (firstCell === 'a' && secondCell === 'b') ||
                            (firstCell.includes('recto') && secondCell.includes('verso'))
                        );
                        
                        if (isHeader) {
                            return;
                        }
                        
                        // Format Excel:
                        // Colonne A = texte (verso de la carte + nom de référence pour trouver l'image)
                        // Colonne B = peut contenir des images Excel (ignorées, on utilise le dossier image/)
                        const texte = String(row[0] || '').trim();  // Colonne A = texte
                        const colonneB = String(row[1] || '').trim(); // Colonne B (ignorée, juste pour référence)
                        
                        // Ignorer les lignes où la colonne A est vide
                        if (!texte || texte === '') {
                            return;
                        }
                        
                        // Ignorer les lignes qui sont juste des numéros (probablement des numéros de ligne)
                        if (!isNaN(texte) && texte.length < 5 && !colonneB) {
                            return;
                        }
                        
                        // Recto = image correspondant au texte de la colonne A (cherchée dans le dossier image/)
                        // Verso = texte de la colonne A
                        
                        // Construire le chemin de l'image pour le recto en utilisant le texte de la colonne A
                        let rectoImage = null;
                        if (texte) {
                            // Normaliser le texte pour faire correspondre avec le nom du fichier image
                            const normalizedText = texte
                                .toLowerCase()
                                .normalize('NFD')
                                .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
                                .replace(/\s+/g, '-')
                                .replace(/[^a-z0-9-]/g, '');
                            
                            // Générer toutes les variantes possibles pour trouver l'image
                            const possiblePaths = [
                                // Avec texte normalisé
                                `${imagePath}${normalizedText}.png`,
                                `${imagePath}${normalizedText}.jpg`,
                                // Avec texte en minuscules avec tirets
                                `${imagePath}${texte.toLowerCase().replace(/\s+/g, '-')}.png`,
                                `${imagePath}${texte.toLowerCase().replace(/\s+/g, '_')}.png`,
                                `${imagePath}${texte.toLowerCase().replace(/\s+/g, '-')}.jpg`,
                                // Sans préfixes communs
                                `${imagePath}${normalizedText.replace(/grade-|insigne-|police-|spm-/g, '')}.png`,
                                `${imagePath}${normalizedText.replace(/grade-|insigne-|police-|spm-/g, '')}.jpg`,
                                // Avec le texte original (au cas où)
                                `${imagePath}${texte}.png`,
                                `${imagePath}${texte}.jpg`,
                                // Avec texte original en minuscules
                                `${imagePath}${texte.toLowerCase()}.png`,
                                `${imagePath}${texte.toLowerCase()}.jpg`
                            ];
                            
                            // Stocker toutes les variantes pour essayer de charger l'image
                            rectoImage = {
                                paths: possiblePaths,
                                currentPath: 0
                            };
                        }
                        
                        const card = {
                            id: index,
                            recto: null, // Le recto sera l'image
                            verso: texte, // Le verso est le texte de la colonne A
                            rectoImage: rectoImage, // Image trouvée via le texte de la colonne A
                            versoImage: null // Pas d'image au verso
                        };
                        
                        cards.push(card);
                    });
                    
                    resolve(cards);
                } catch (error) {
                    reject(new Error('Erreur lors de la lecture du fichier Excel: ' + error.message));
                }
            } else {
                reject(new Error(`Impossible de charger le fichier: ${xhr.status}`));
            }
        };
        
        xhr.onerror = function() {
            console.error('❌ Erreur réseau lors du chargement:', excelPath);
            reject(new Error('Erreur réseau lors du chargement du fichier Excel: ' + excelPath + ' (Status: ' + xhr.status + ')'));
        };
        
        xhr.onabort = function() {
            reject(new Error('Chargement annulé'));
        };
        
        try {
            xhr.send();
        } catch (error) {
            console.error('❌ Erreur lors de l\'envoi de la requête:', error);
            reject(new Error('Erreur lors de l\'envoi de la requête: ' + error.message));
        }
    });
}

function isImagePath(text) {
    return text && (text.includes('.png') || text.includes('.jpg') || text.includes('.jpeg'));
}

function findImageForText(text, imagePath) {
    if (!text) return null;
    
    // Normaliser le texte pour correspondre aux noms de fichiers
    const normalize = (str) => {
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '');
    };
    
    const normalizedText = normalize(text);
    
    // Liste des variantes possibles pour le nom de fichier
    const possibleNames = [
        normalizedText + '.png',
        normalizedText + '.jpg',
        normalizedText + '.jpeg',
        text.toLowerCase().replace(/\s+/g, '-') + '.png',
        text.toLowerCase().replace(/\s+/g, '_') + '.png',
        text.toLowerCase().replace(/\s+/g, '-') + '.jpg',
        // Variantes avec des mots-clés communs
        normalizedText.replace(/grade-|insigne-|police-|spm-/g, '') + '.png',
        normalizedText.replace(/grade-|insigne-|police-|spm-/g, '') + '.jpg'
    ];
    
    // Retourner le premier nom possible (l'image sera vérifiée côté client)
    // On essaie d'abord avec le nom le plus probable
    return possibleNames[0];
}

function initializeCards() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    cards = [];
    
    // Créer les cartes
    currentCards.forEach((cardData, index) => {
        const card = createCard(cardData, index);
        container.appendChild(card);
        cards.push(card);
    });
    
    // Mettre à jour le compteur
    document.getElementById('totalCards').textContent = currentCards.length;
}

function createCard(cardData, index) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.index = index;
    
    const cardInner = document.createElement('div');
    cardInner.className = 'card-inner';
    
    // Face recto = image (correspondant au texte de la colonne A, cherchée dans dossier image/)
    const cardFront = document.createElement('div');
    cardFront.className = 'card-front';
    
    // Recto : afficher l'image depuis rectoImage (trouvée via le texte de la colonne A)
    const rectoContent = createCardContent(null, cardData.rectoImage);
    cardFront.appendChild(rectoContent);
    
    // Face verso = texte (colonne A)
    const cardBack = document.createElement('div');
    cardBack.className = 'card-back';
    
    // Verso : afficher le texte depuis verso (colonne A)
    const versoContent = createCardContent(cardData.verso, null);
    cardBack.appendChild(versoContent);
    
    // Assembler la carte
    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);
    
    // Ajouter l'événement de clic
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });
    
    return card;
}

function createCardContent(text, imagePath) {
    const content = document.createElement('div');
    content.className = 'card-content';
    
    // Si on a un chemin d'image (peut être un objet avec plusieurs variantes ou un string)
    if (imagePath) {
        let pathsToTry = [];
        let currentIndex = 0;
        
        // Si c'est un objet avec plusieurs variantes
        if (typeof imagePath === 'object' && imagePath.paths) {
            pathsToTry = imagePath.paths;
            currentIndex = imagePath.currentPath || 0;
        } else {
            // Si c'est juste un string
            pathsToTry = [imagePath];
        }
        
        const img = document.createElement('img');
        img.alt = text || 'Image';
        img.className = 'card-image';
        
        // Fonction pour essayer de charger l'image suivante
        const tryNextImage = () => {
            if (currentIndex < pathsToTry.length) {
                const currentPath = pathsToTry[currentIndex];
                img.src = currentPath;
                currentIndex++;
            } else {
                // Toutes les variantes ont échoué, afficher le texte de secours
                img.style.display = 'none';
                const textElement = document.createElement('div');
                textElement.className = 'card-text';
                textElement.textContent = text || 'Image non trouvée';
                content.appendChild(textElement);
            }
        };
        
        // Si l'image ne charge pas, essayer la suivante
        img.onerror = function() {
            tryNextImage();
        };
        
        // Commencer par essayer la première variante
        tryNextImage();
        
        content.appendChild(img);
    } else if (text) {
        // Si pas d'image, afficher le texte
        const textElement = document.createElement('div');
        textElement.className = 'card-text';
        textElement.textContent = text;
        content.appendChild(textElement);
    } else {
        // Cas par défaut si rien n'est fourni
        const textElement = document.createElement('div');
        textElement.className = 'card-text';
        textElement.textContent = '?';
        content.appendChild(textElement);
    }
    
    return content;
}

function shuffleCards() {
    // Mélanger l'ordre des cartes
    currentCards.sort(() => Math.random() - 0.5);
    
    // Réinitialiser les cartes
    initializeCards();
    
    // Réinitialiser les états de flip
    cards.forEach(card => {
        card.classList.remove('flipped');
    });
}

function flipAllCards() {
    const allFlipped = cards.every(card => card.classList.contains('flipped'));
    
    cards.forEach(card => {
        if (allFlipped) {
            card.classList.remove('flipped');
        } else {
            card.classList.add('flipped');
        }
    });
}
