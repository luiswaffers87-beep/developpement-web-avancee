<script setup>
import { ref, computed, watch } from 'vue';
import Column from './Column.vue';
import Form from './Form.vue';

const formVisible = ref(false);

// Bonus : recherche
const recherche = ref('');
const filtresPriorite = ref([]);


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
    cartesFiltrees.value.forEach(carte => {
        if (map[carte.statut] !== undefined) {
            map[carte.statut].push(carte);
        }
    });
    return map;
});

//Computed : cartes filtrées par recherche et par priorité
const cartesFiltrees = computed(() => {
    let resultat = cartes.value;

    if (recherche.value) {
        const terme = recherche.value.toLowerCase();
        resultat = resultat.filter(carte =>
            carte.titre.toLowerCase().includes(terme) ||
            carte.description.toLowerCase().includes(terme)
        );
    }
    
    if (filtresPriorite.value.length > 0) {
        resultat = resultat.filter(c => filtresPriorite.value.includes(c.priorite))
    }

    return resultat;
});

//Computed : stats
const stats = computed(() => {
    const total = cartes.value.length;
    const terminees = cartes.value.filter(c => c.statut === 'Terminé').length;
    const enCours = cartes.value.filter(c => c.statut === 'En cours').length;
    const enAttente = cartes.value.filter(c => c.statut === 'En attente').length;
    const aFaire = cartes.value.filter(c => c.statut === 'À faire').length;
    const abandonnees = cartes.value.filter(c => c.statut === 'Abandonné').length;

    return {
        total,
        terminees,
        enCours,
        enAttente,
        aFaire,
        abandonnees,
        pourcentage:              total === 0 ? 0 : Math.round((terminees  / total) * 100),
        pourcentageAbandonnees:   total === 0 ? 0 : Math.round((abandonnees / total) * 100),
        pourcentageEnCours:       total === 0 ? 0 : Math.round((enCours    / total) * 100),
        pourcentageEnAttente:     total === 0 ? 0 : Math.round((enAttente  / total) * 100),
        pourcentageAFaire:        total === 0 ? 0 : Math.round((aFaire     / total) * 100)
    };
});

function toggleFiltre(priorite) { 
    const index = filtresPriorite.value.indexOf(priorite)
    if (index === -1) filtresPriorite.value.push(priorite)
    else filtresPriorite.value.splice(index, 1)
 }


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
            <div class="board-header__center">
                <input v-model="recherche" type="text" class="search-input" placeholder="Rechercher…">
                <div class="filter-group">
                    <button class="filter-btn filter-btn--haute"   :class="{ active: filtresPriorite.includes('haute') }"   @click="toggleFiltre('haute')">Haute</button>
                    <button class="filter-btn filter-btn--moyenne" :class="{ active: filtresPriorite.includes('moyenne') }" @click="toggleFiltre('moyenne')">Moyenne</button>
                    <button class="filter-btn filter-btn--basse"   :class="{ active: filtresPriorite.includes('basse') }"   @click="toggleFiltre('basse')">Basse</button>
                </div>
            </div>
            <div class="board-header__right">
                <button class="btn btn-primary" @click="formVisible = !formVisible; carteAModifier = null">
                    <span>+</span>
                    Nouvelle tâche
                </button>
            </div>
        </header>

        <div class="board-stats">
            <div class="stat-item">
                <span class="stat-value">{{ stats.total }}</span>
                <span class="stat-label">Total</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
                <span class="stat-value stat-value--afaire">{{ stats.pourcentageAFaire }}%</span>
                <span class="stat-label">À faire</span>
            </div>
            <div class="stat-item">
                <span class="stat-value stat-value--encours">{{ stats.pourcentageEnCours }}%</span>
                <span class="stat-label">En cours</span>
            </div>
            <div class="stat-item">
                <span class="stat-value stat-value--enattente">{{ stats.pourcentageEnAttente }}%</span>
                <span class="stat-label">En attente</span>
            </div>
            <div class="stat-item">
                <span class="stat-value stat-value--abandonne">{{ stats.pourcentageAbandonnees }}%</span>
                <span class="stat-label">Abandonné</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-progress">
                <div class="stat-progress__bar">
                    <div class="stat-progress__fill" :style="{ width: stats.pourcentage + '%' }"></div>
                </div>
                <span class="stat-progress__label">{{ stats.pourcentage }}% complété</span>
            </div>
        </div>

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

.board-header__center {
    display: flex;
    align-items: center;
    gap: 12px;
}

/* ===== Filtres priorité ===== */
.filter-group {
    display: flex;
    gap: 6px;
}

.filter-btn {
    padding: 5px 12px;
    border-radius: 999px;
    border: 1.5px solid transparent;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    background-color: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.6);
    transition: background-color var(--transition), color var(--transition), border-color var(--transition);
}

.filter-btn:hover {
    background-color: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.9);
}

.filter-btn--haute.active   { background-color: var(--priority-haute-bg);   color: var(--priority-haute);   border-color: var(--priority-haute); }
.filter-btn--moyenne.active { background-color: var(--priority-moyenne-bg); color: var(--priority-moyenne); border-color: var(--priority-moyenne); }
.filter-btn--basse.active   { background-color: var(--priority-basse-bg);   color: var(--priority-basse);   border-color: var(--priority-basse); }

.search-input {
    width: 240px;
    padding: 7px 14px;
    border: 1.5px solid rgba(255, 255, 255, 0.15);
    border-radius: var(--radius-md);
    background-color: rgba(255, 255, 255, 0.08);
    color: var(--text-on-dark);
    font-size: 13px;
    font-family: inherit;
    outline: none;
    transition: border-color var(--transition), background-color var(--transition);
}

.search-input::placeholder {
    color: rgba(255, 255, 255, 0.4);
}

.search-input:focus {
    border-color: rgba(255, 255, 255, 0.4);
    background-color: rgba(255, 255, 255, 0.12);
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

/* ===== Stats ===== */
.board-stats {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 0 24px;
    height: 44px;
    background-color: #ffffff;
    border-bottom: 1px solid #e5e7eb;
    flex-shrink: 0;
}

.stat-item {
    display: flex;
    align-items: baseline;
    gap: 5px;
    padding: 0 12px;
}

.stat-value {
    font-size: 15px;
    font-weight: 700;
    color: var(--text-primary);
}

.stat-value--afaire    { color: var(--col-afaire); }
.stat-value--encours   { color: var(--col-encours); }
.stat-value--enattente { color: var(--col-enattente); }
.stat-value--termine   { color: var(--col-termine); }
.stat-value--abandonne { color: var(--col-abandonne); }

.stat-label {
    font-size: 11px;
    font-weight: 500;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.stat-divider {
    width: 1px;
    height: 20px;
    background-color: #e5e7eb;
    margin: 0 4px;
    flex-shrink: 0;
}

.stat-progress {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 12px;
    flex: 1;
}

.stat-progress__bar {
    flex: 1;
    height: 6px;
    background-color: #e5e7eb;
    border-radius: 999px;
    overflow: hidden;
    max-width: 160px;
}

.stat-progress__fill {
    height: 100%;
    background-color: var(--col-termine);
    border-radius: 999px;
    transition: width 0.4s ease;
}

.stat-progress__label {
    font-size: 12px;
    font-weight: 600;
    color: var(--col-termine);
    white-space: nowrap;
}

</style>
