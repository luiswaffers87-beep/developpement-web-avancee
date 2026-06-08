<script setup>
import Card from './Card.vue';

defineProps(['colonne', 'cartes'])
defineEmits(['supprimer-carte', 'modifier-carte'])

</script>

<template>
    <div class="column" :class="`column--${colonne.id}`">

        <!-- En-tête de colonne -->
        <div class="column-header">
            <div class="column-header__left">
                <span class="column-accent-dot"></span>
                <h2 class="column-title">{{ colonne.nom }}</h2>
            </div>
            <span class="column-count">{{ cartes.length }}</span>
        </div>

        <!-- Liste des cartes -->
        <div class="column-cards">
            <Card
                v-for="carte in cartes"
                :key="carte.id"
                :carte="carte"
                @supprimer-carte="$emit('supprimer-carte', $event)"
                @modifier-carte="$emit('modifier-carte', $event)"
            />

            <!-- Message si colonne vide -->
            <div v-if="cartes.length === 0" class="column-empty">
                <span class="column-empty__icon">○</span>
                <p>Aucune tâche</p>
            </div>
        </div>

    </div>
</template>

<style scoped>

.column {
    display: flex;
    flex-direction: column;
    width: 272px;
    min-width: 272px;
    max-height: calc(100vh - 56px - 48px);
    background-color: var(--bg-column);
    border-radius: var(--radius-lg);
    overflow: hidden;
    flex-shrink: 0;
}

/* Couleur d'accent par colonne via border-top */
.column--1 { border-top: 3px solid var(--col-afaire); }
.column--2 { border-top: 3px solid var(--col-encours); }
.column--3 { border-top: 3px solid var(--col-enattente); }
.column--4 { border-top: 3px solid var(--col-termine); }
.column--5 { border-top: 3px solid var(--col-abandonne); }

/* Couleur du dot par colonne */
.column--1 .column-accent-dot { background-color: var(--col-afaire); }
.column--2 .column-accent-dot { background-color: var(--col-encours); }
.column--3 .column-accent-dot { background-color: var(--col-enattente); }
.column--4 .column-accent-dot { background-color: var(--col-termine); }
.column--5 .column-accent-dot { background-color: var(--col-abandonne); }

/* ===== En-tête ===== */
.column-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 14px 10px;
    flex-shrink: 0;
}

.column-header__left {
    display: flex;
    align-items: center;
    gap: 8px;
}

.column-accent-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
}

.column-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.04em;
}

.column-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    background-color: #d1d5db;
    color: var(--text-secondary);
    font-size: 11px;
    font-weight: 700;
    border-radius: 999px;
}

/* ===== Liste de cartes (scrollable) ===== */
.column-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 4px 10px 10px;
    overflow-y: auto;
    flex: 1;
}

.column-cards::-webkit-scrollbar {
    width: 4px;
}

.column-cards::-webkit-scrollbar-thumb {
    background-color: #d1d5db;
    border-radius: 2px;
}

/* ===== État vide ===== */
.column-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 24px 12px;
    color: var(--text-muted);
    font-size: 12px;
    user-select: none;
}

.column-empty__icon {
    font-size: 20px;
    opacity: 0.5;
}

</style>
