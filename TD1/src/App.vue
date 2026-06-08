<script setup>
// Script pour la version Vue du monitoring de sécurité

import { ref } from 'vue';

// Données du formulaire pour ajouter une règle

const port = ref('');
const ip_source = ref('');
const type = ref('');
const severite = ref('');

const alertes = ref([
    { id: 1, date: "2024-06-01 12:00:00", ip_source: "192.168.1.1:5015", type: "Tentative de connexion", severite: "Élevé" },
    { id: 2, date: "2024-06-01 12:05:00", ip_source: "192.168.1.2:5016", type: "Accès non autorisé", severite: "Moyen" },
]);

// Fonction pour afficher les règles dans la section "Règles de Sécurité"

function afficherRegles() {
        
    if (!validerFormulaire(port.value, ip_source.value, type.value, severite.value)) {
        return; // Arrête l'exécution si le formulaire n'est pas valide
    }

    alertes.value.push({
        id: alertes.value.length + 1,
        date: new Date().toLocaleString('sv-SE'), // Format YYYY-MM-DD HH:MM:SS
        ip_source: ip_source.value + ":" + port.value,
        type: type.value,
        severite: severite.value
    });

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

</script>

<template>
    <header>
            <div class="logo">
            <IMG SRC="asset/logo.jpg" ALT="Logo non trouvé" title="Logo" />
            </div>
            <div class="title">
            <h1>Serveur Sécurité - Monitoring</h1>
            </div>
            <div class="version">
            <p>Version 1.0 - 2026-05-04</p>
            </div>
    </header>

        <h2>Alertes de sécurité</h2>
        <table id ="alertes">
            <thead>
            <tr>
                <th> ID </th>
                <th> Date </th>
                <th> Adresse IP source </th>
                <th> Type d'alerte </th>
                <th> Niveau de sévérité </th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="alerte in alertes" :key="alerte.id">
                <td> {{ alerte.id }} </td>
                <td> {{ alerte.date }} </td>
                <td> {{ alerte.ip_source }} </td>
                <td> {{ alerte.type }} </td>
                <td> {{ alerte.severite }} </td>
            </tr>
            </tbody>
        </table>

        <h2>Ajouter une règle</h2>
        <form method ="post" @submit.prevent="afficherRegles">
            <div>
            <label for="port">Port :</label>
            <input type ="text" v-model="port">
            </div>
            <div>
            <label for="ip_source">IP source :</label>
            <input type ="text" v-model="ip_source">
            </div>
            <div>
            <label for="type">Type :</label>
            <select name="type" v-model="type">
                <option value="Tentative connexion">Tentative de connexion</option>
                <option value="Accès non autorisé">Accès non autorisé</option>
                <option value="Autre">Autre</option>
            </select>
            </div>
            <div>
            <label for="severite">Sévérité :</label>
            <select name="severite" v-model="severite">
                <option value="Faible">Faible</option>
                <option value="Moyen">Moyen</option>
                <option value="Élevé">Élevé</option>
            </select>
            </div>

            <div>
            <label for="action">Action :</label>
            <div>
            <input type="radio" name="action" id="actoriser" value="actoriser">
            <label for="actoriser">Actoriser</label>
            <input type="radio" name="action" id="bloquer" value="bloquer">
            <label for="bloquer">Bloquer</label>
            </div></div>
            <p>
                <button type="button" @click="afficherRegles()">Envoyer</button>
            </p>

        </form>

        <h2>Veille sécurité</h2>
        
        <article>
            <h3>Nouvelle faille detectée</h3>
            <p>Une vulnérabilité critique a été identifiée sur certains serveurs web.</p>
            <h4><a href="rapport-faille.html" target="_blank">Lire le rapport</a></h4>
        </article>

        <article>
            <h3>Mise à jour de sécurité</h3>
            <p>Un correctif important est disponible pour les systèmes Linux.</p>
            <h4><a href="rapport-faille.html" target="_blank">Voir les détails</a></h4>
        </article>

    

</template>

<style scoped>

header{
    background-color:bisque;
    width: auto;
    display: flex;
    align-items: center;
}

header .logo img{
    width: 100%;
    height: auto;
    vertical-align: middle;     
}

header .title{
    flex: 1;
}

header .version{
    white-space: nowrap;     
}

table{ 
    table-layout: fixed;
    width: 100%;
    border-collapse: collapse;
    border: 2px solid salmon;
}

th, td, tbody{
    border: 1px solid salmon;
    padding: 10px;
}

thead{
    background-color: bisque;
    border: 2px solid salmon;
    padding: 10px;
}

button{
    background-color: bisque;
    border: 2px solid salmon;
    padding: 10px;
    cursor: pointer;
}

article{
    background-color: bisque;
    border: 2px solid salmon;
    padding: 10px;
    margin-top: 10px;
}

</style>
