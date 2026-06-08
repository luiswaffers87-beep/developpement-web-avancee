<script setup>
import { ref, computed, watch } from 'vue';
import Column from './Column.vue';
import Form from './Form.vue';

const formVisible = ref(false);

// Définition des colonnes (métadonnées uniquement)
const colonnes = [
    { id: 1, nom: "À faire",    statut: "À faire"   },
    { id: 2, nom: "En cours",   statut: "En cours"  },
    { id: 3, nom: "En attente", statut: "En attente"},
    { id: 4, nom: "Terminé",    statut: "Terminé"   },
    { id: 5, nom: "Abandonné",  statut: "Abandonné" },
];

// Liste plate de toutes les cartes
const cartes = ref([
    {
        id: 1,
        titre: "Tâche 1",
        description: "Description de la tâche 1",
        priorite: "haute",
        statut: "À faire",
        dateCreation: "2024-01-01"
    },
    {
        id: 2,
        titre: "Tâche 2",
        description: "Description de la tâche 2",
        priorite: "moyenne",
        statut: "À faire",
        dateCreation: "2024-01-02"
    }
]);

// Computed : cartes filtrées par statut pour chaque colonne
const cartesByStatut = computed(() => {
    const map = {};
    colonnes.forEach(col => map[col.statut] = []);
    cartes.value.forEach(carte => {
        if (map[carte.statut] !== undefined) {
            map[carte.statut].push(carte);
        }
    });
    return map;
});

// Restaurer les cartes depuis localStorage au chargement
 const savedCartes = localStorage.getItem('cartes')
 if (savedCartes) cartes.value = JSON.parse(savedCartes)

// Watch sur cartes pour sauvegarder dans localStorage à chaque modification
watch(cartes, (newVal) => { localStorage.setItem('cartes', JSON.stringify(newVal)) }, { deep: true })

// ref pour stocker la carte en cours d'édition (null = mode ajout)
const carteAModifier = ref(null)

function ajouterCarte(nouvelleCarte) {
    cartes.value.push(nouvelleCarte);
}

function supprimerCarte(id) {
     cartes.value = cartes.value.filter(carte => carte.id !== id);
 }

function ouvrirEdition(carte) { 
    carteAModifier.value = carte;
    formVisible.value = true;
}

function modifierCarte(carteModifiee) { 
    const index = cartes.value.findIndex(carte => carte.id === carteModifiee.id);
    if (index !== -1) {
        cartes.value[index] = carteModifiee;
    }
    carteAModifier.value = null;
    formVisible.value = false;
}

</script>

<template>
    <div class="board-wrapper">

        <header class="board-header">
            <div class="board-header__left">
                <span class="board-logo">✦</span>
                <h1 class="board-title">TaskFlow</h1>
            </div>
            <div class="board-header__right">
                <button class="btn btn-primary" @click="formVisible = !formVisible; carteAModifier = null">
                    <span>+</span>
                    Nouvelle tâche
                </button>
            </div>
        </header>

        <div class="board-body">

            <main class="board-columns">
                <Column
                    v-for="colonne in colonnes"
                    :key="colonne.id"
                    :colonne="colonne"
                    :cartes="cartesByStatut[colonne.statut]"
                    @supprimer-carte="supprimerCarte($event)"
                    @modifier-carte="ouvrirEdition($event)"
                />
            </main>

            <aside class="board-sidebar" :class="{ 'board-sidebar--open': formVisible }">
                <div class="board-sidebar__header">
                    <h2 class="board-sidebar__title">{{ carteAModifier ? 'Modifier la tâche' : 'Nouvelle tâche' }}</h2>
                    <button class="btn-icon" @click="formVisible = false">✕</button>
                </div>
                <Form @ajouter-carte="ajouterCarte" @fermer="formVisible = false"
                 :carte-a-modifier="carteAModifier" @modifier-carte="modifierCarte" />
            </aside>

        </div>
    </div>
</template>

<style scoped>

.board-wrapper {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: var(--bg-app);
}

.board-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    height: 56px;
    background-color: var(--bg-header);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    flex-shrink: 0;
    z-index: 100;
}

.board-header__left {
    display: flex;
    align-items: center;
    gap: 10px;
}

.board-logo {
    font-size: 20px;
    color: var(--accent);
    line-height: 1;
}

.board-title {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-on-dark);
    letter-spacing: -0.02em;
}

.board-header__right {
    display: flex;
    align-items: center;
    gap: 10px;
}

.board-body {
    display: flex;
    flex: 1;
    overflow: hidden;
}

.board-columns {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 24px;
    overflow-x: auto;
    flex: 1;
    min-width: 0;
}

.board-columns::-webkit-scrollbar {
    height: 8px;
}

.board-columns::-webkit-scrollbar-track {
    background: transparent;
}

.board-columns::-webkit-scrollbar-thumb {
    background-color: #d1d5db;
    border-radius: 4px;
}

.board-columns::-webkit-scrollbar-thumb:hover {
    background-color: #9ca3af;
}

.board-sidebar {
    width: 0;
    overflow: hidden;
    background-color: var(--bg-form);
    border-left: 1px solid #e5e7eb;
    box-shadow: -4px 0 16px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    transition: width 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}

.board-sidebar--open {
    width: 360px;
}

.board-sidebar__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 20px 0;
    flex-shrink: 0;
}

.board-sidebar__title {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-primary);
}

</style>
