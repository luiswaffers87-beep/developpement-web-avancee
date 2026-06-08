// Script pour la version 1 du Gestionnaire de stock

const catalogue = document.getElementById('catalogue'); // Référence de la grille produits

// Fonction pour récupérer les données saisies dans le formulaire d'ajout
function récupérerProduit() {
    const nom         = document.getElementById('nom').value;
    const description = document.getElementById('description').value;
    const prix        = document.getElementById('prix').value;
    const statut      = document.getElementById('statut').value;
    return { nom, description, prix, statut };
}

// Fonction pour valider les champs du formulaire
function validerFormulaire(nom, description, prix, statut) {
    if (!nom || !description || !prix || !statut) {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    if (isNaN(prix) || prix <= 0) {
        alert("Veuillez entrer un prix valide (nombre positif).");
        return false;
    }

    return true;
}

// Retourne la classe CSS correspondant au statut du produit
function classeStatut(statut) {
    if (statut === 'En stock')         return 'statut-stock';
    if (statut === 'Rupture de stock') return 'statut-rupture';
    return 'statut-autre';
}

// Crée et ajoute une carte produit dans le catalogue
function ajouterProduit() {
    const produit = récupérerProduit();

    if (!validerFormulaire(produit.nom, produit.description, produit.prix, produit.statut)) {
        return;
    }

    const article = document.createElement('article');

    const titre = document.createElement('h3');
    titre.textContent = produit.nom;

    const desc = document.createElement('p');
    desc.textContent = produit.description;

    const prix = document.createElement('p');
    prix.textContent = 'Prix : ' + produit.prix + '€';

    const statutEl = document.createElement('p');
    statutEl.textContent = 'Statut : ' + produit.statut;
    statutEl.className = classeStatut(produit.statut);

    article.appendChild(titre);
    article.appendChild(desc);
    article.appendChild(prix);
    article.appendChild(statutEl);

    catalogue.appendChild(article);

    afficherConfirmation();
}

// Affiche un message de confirmation après l'ajout d'un produit
function afficherConfirmation() {
    alert("Produit ajouté avec succès.");
}

// Filtre les produits en temps réel selon le texte saisi dans la barre de recherche
function rechercherProduit() {
    const recherche = document.getElementById('recherche').value.toLowerCase();
    const produits  = catalogue.querySelectorAll('article');
    let aucunResultat = true;

    produits.forEach(function(article) {
        const nom = article.querySelector('h3').textContent.toLowerCase();
        if (nom.includes(recherche)) {
            article.style.display = '';
            aucunResultat = false;
        } else {
            article.style.display = 'none';
        }
    });

    const messageVide = document.getElementById('message-vide');
    messageVide.style.display = aucunResultat ? '' : 'none';
}

// Applique les classes de statut aux produits déjà présents dans le HTML au chargement
function initialiserStatuts() {
    const produits = catalogue.querySelectorAll('article');
    produits.forEach(function(article) {
        const paragraphes = article.querySelectorAll('p');
        const statutEl = paragraphes[paragraphes.length - 1]; // dernier <p> = statut
        if (!statutEl) return;

        const texte = statutEl.textContent;
        if (texte.includes('En stock'))         statutEl.className = 'statut-stock';
        else if (texte.includes('Rupture'))     statutEl.className = 'statut-rupture';
        else                                    statutEl.className = 'statut-autre';
    });
}

// Point d'entrée : initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    initialiserStatuts();

    const inputRecherche = document.getElementById('recherche');
    if (inputRecherche) {
        inputRecherche.addEventListener('input', rechercherProduit);
    }
});
