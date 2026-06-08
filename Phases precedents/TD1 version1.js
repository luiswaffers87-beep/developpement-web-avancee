// Script pour la version 1 du monitoring de sécurité

// Fonction pour récupérer les données saisies par l'utilisateur
function récupérerRegles() { 
    
    const port = document.getElementById('port').value;
    const ip_source = document.getElementById('ip_source').value;
    const type = document.getElementById('type').value;
    const date = new Date().toLocaleString('sv-SE'); // Format YYYY-MM-DD HH:MM:SS
    const severite = document.getElementById('severite').value; // Récupère la sévérité sélectionnée
    return { port, ip_source, type, date, severite };
}

tableauRegles = document.getElementById('alertes'); // Récupère la référence du tableau des alertes

// Fonction pour afficher les règles dans la section "Règles de Sécurité"

function afficherRegles() {
    
    const regle = récupérerRegles();
    
    if (!validerFormulaire(regle.port, regle.ip_source, regle.type, regle.severite)) {
        return; // Arrête l'exécution si le formulaire n'est pas valide
    }

    const nouvelleLigne = tableauRegles.insertRow(); // Crée une nouvelle ligne dans le tableau
    
    const cellId = nouvelleLigne.insertCell(0); // Crée une cellule pour l'ID
    const cellDate = nouvelleLigne.insertCell(1); // Crée une cellule pour la date
    const cellIpSource = nouvelleLigne.insertCell(2); // Crée une cellule pour l'IP source : Port
    const cellType = nouvelleLigne.insertCell(3); // Crée une cellule pour le type 
    const cellSeverite = nouvelleLigne.insertCell(4); // Crée une cellule pour la sévérité 

    cellId.innerHTML = tableauRegles.rows.length - 1; // Affiche l'ID (numéro de ligne) 
    cellDate.innerHTML = regle.date;    // Affiche la date de création de la règle
    cellIpSource.innerHTML = regle.ip_source+":"+regle.port; // Affiche l'IP source et le port
    cellType.innerHTML = regle.type;    // Affiche le type de règle
    cellSeverite.innerHTML = regle.severite; // Affiche la sévérité de la règle

    afficherAlerte(); // Affiche une alerte de confirmation après l'ajout de la règle
}

//Fontion pour vérifier les champs rentres par l'utilisateur
function validerFormulaire(port, ip_source, type, severite) {
    if (!port || !ip_source || !type || !severite) {
        alert("Veuillez remplir tous les champs.");
        return false;
    }

    if (isNaN(port)) {
        alert("Veuillez entrer un numéro de port.");
        return false;
    }

    if (port < 1 || port > 65535) {
        alert("Veuillez entrer un numéro de port valide (1-65535).");
        return false;
    }

    if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(ip_source)) {
        alert("Veuillez entrer une adresse IP valide.");
        return false;
    }

    return true;

}

//Fontion pour afficher une alerte ou message de confirmation lors de l'ajout d'une règle
function afficherAlerte() {
    alert("Règle ajoutée avec succès.");
}

