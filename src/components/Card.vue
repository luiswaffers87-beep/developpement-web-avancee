<script setup>

defineProps(['carte'])
defineEmits(['supprimer-carte', 'modifier-carte'])

</script>

<template>
    <div class="card" :class="`card--${carte.priorite}`">

        <!-- Bande colorée de priorité -->
        <div class="card-priority-bar"></div>

        <!-- Corps de la carte -->
        <div class="card-body">

            <div class="card-top">
                <h3 class="card-title">{{ carte.titre }}</h3>
                <div class="card-actions">
                    <button class="btn-icon" title="Modifier" @click="$emit('modifier-carte', carte)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button v-if="carte.statut !== 'Terminé'" class="btn-icon btn-icon--danger" title="Supprimer" @click="$emit('supprimer-carte', carte.id)">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                            <path d="M10 11v6M14 11v6"/>
                            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                        </svg>
                    </button>
                </div>
            </div>

            <p class="card-description">{{ carte.description }}</p>

            <!-- Pied de carte -->
            <div class="card-footer">
                <span class="badge" :class="`badge--${carte.priorite}`">
                    {{ carte.priorite }}
                </span>
                <span class="card-date">{{ carte.dateCreation }}</span>
            </div>

        </div>
    </div>
</template>

<style scoped>

/* ===== Carte ===== */
.card {
    display: flex;
    background-color: var(--bg-card);
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-sm);
    overflow: hidden;
    cursor: pointer;
    transition: box-shadow var(--transition), transform var(--transition);
}

.card:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-1px);
}

/* ===== Bande de priorité ===== */
.card-priority-bar {
    width: 4px;
    flex-shrink: 0;
    border-radius: var(--radius-sm) 0 0 var(--radius-sm);
}

.card--haute .card-priority-bar   { background-color: var(--priority-haute); }
.card--moyenne .card-priority-bar { background-color: var(--priority-moyenne); }
.card--basse .card-priority-bar   { background-color: var(--priority-basse); }

/* ===== Corps ===== */
.card-body {
    flex: 1;
    padding: 10px 10px 10px 12px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
}

/* ===== Ligne titre + actions ===== */
.card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
}

.card-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.4;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

/* Les actions sont cachées par défaut, visibles au hover */
.card-actions {
    display: flex;
    gap: 2px;
    opacity: 0;
    transition: opacity var(--transition);
    flex-shrink: 0;
}

.card:hover .card-actions {
    opacity: 1;
}

.btn-icon--danger:hover {
    background-color: var(--priority-haute-bg);
    color: var(--priority-haute);
}

/* ===== Description ===== */
.card-description {
    font-size: 12px;
    color: var(--text-secondary);
    line-height: 1.5;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
}

/* ===== Pied ===== */
.card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 4px;
}

/* ===== Badge priorité ===== */
.badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    text-transform: capitalize;
}

.badge--haute {
    background-color: var(--priority-haute-bg);
    color: var(--priority-haute);
}

.badge--moyenne {
    background-color: var(--priority-moyenne-bg);
    color: var(--priority-moyenne);
}

.badge--basse {
    background-color: var(--priority-basse-bg);
    color: var(--priority-basse);
}

/* ===== Date ===== */
.card-date {
    font-size: 11px;
    color: var(--text-muted);
}

</style>
