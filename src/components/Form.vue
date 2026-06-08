<script setup>
import { ref, watch } from 'vue';

const titre = ref('');
const description = ref('');
const priorite = ref('');
const statut = ref('À faire');
const dateCreation = ref('');

const props = defineProps(['carteAModifier'])

const emit = defineEmits(['ajouterCarte', 'modifierCarte', 'fermer'])

// watch sur carteAModifier pour pré-remplir les champs quand on passe en mode édition
watch(() => props.carteAModifier, (carte) => {
     if (carte) {
         titre.value = carte.titre
         description.value = carte.description
         priorite.value = carte.priorite
         statut.value = carte.statut
         dateCreation.value = carte.dateCreation
     }
})

function creationTache() {
    if (!validerFormulaire(titre.value, description.value, priorite.value, statut.value, dateCreation.value)) {
        return;
    }

    const nouvelleCarte = {
        id: Date.now(),
        titre: titre.value,
        description: description.value,
        priorite: priorite.value,
        statut: statut.value,
        dateCreation: dateCreation.value
    }

    if (props.carteAModifier) {
        emit('modifierCarte', { ...nouvelleCarte, id: props.carteAModifier.id })
    } else {
        emit('ajouterCarte', nouvelleCarte)
    }

    titre.value = '';
    description.value = '';
    priorite.value = '';
    statut.value = 'À faire';
    dateCreation.value = '';
}

function validerFormulaire(titre, description, priorite, statut, dateCreation) {
    if (!titre || !description || !priorite || !statut || !dateCreation) {
        alert("Veuillez remplir tous les champs.");
        return false;
    }
    return true;
}
</script>

<template>
    <form class="form" @submit.prevent="creationTache">

        <div class="form-body">

            <!-- Titre -->
            <div class="form-group">
                <label class="form-label" for="titre">Titre <span class="form-required">*</span></label>
                <input
                    id="titre"
                    class="form-input"
                    type="text"
                    placeholder="Nom de la tâche…"
                    v-model="titre"
                />
            </div>

            <!-- Description -->
            <div class="form-group">
                <label class="form-label" for="description">Description <span class="form-required">*</span></label>
                <textarea
                    id="description"
                    class="form-input form-textarea"
                    placeholder="Décrivez la tâche…"
                    v-model="description"
                    rows="3"
                ></textarea>
            </div>

            <!-- Priorité (boutons radio) -->
            <div class="form-group">
                <label class="form-label">Priorité <span class="form-required">*</span></label>
                <div class="form-radio-group">
                    <label class="form-radio form-radio--basse" :class="{ active: priorite === 'basse' }">
                        <input type="radio" value="basse" v-model="priorite" />
                        Basse
                    </label>
                    <label class="form-radio form-radio--moyenne" :class="{ active: priorite === 'moyenne' }">
                        <input type="radio" value="moyenne" v-model="priorite" />
                        Moyenne
                    </label>
                    <label class="form-radio form-radio--haute" :class="{ active: priorite === 'haute' }">
                        <input type="radio" value="haute" v-model="priorite" />
                        Haute
                    </label>
                </div>
            </div>

            <!-- Statut -->
            <div class="form-group">
                <label class="form-label" for="statut">Colonne de destination <span class="form-required">*</span></label>
                <select id="statut" class="form-input form-select" v-model="statut">
                    <option value="" disabled>Choisir un statut…</option>
                    <option value="À faire">À faire</option>
                    <option value="En cours">En cours</option>
                    <option value="En attente">En attente</option>
                    <option value="Abandonné">Abandonné</option>
                    <option value="Terminé">Terminé</option>
                </select>
            </div>

            <!-- Date -->
            <div class="form-group">
                <label class="form-label" for="dateCreation">Date d'échéance <span class="form-required">*</span></label>
                <input
                    id="dateCreation"
                    class="form-input"
                    type="date"
                    v-model="dateCreation"
                />
            </div>

        </div>

        <!-- Actions -->
        <div class="form-footer">
            <button type="button" class="btn btn-ghost" @click="$emit('fermer')">Annuler</button>
            <button v-if="!props.carteAModifier" type="submit" class="btn btn-primary">Ajouter</button>
            <button v-else type="submit" class="btn btn-primary">Modifier</button>
        </div>

    </form>
</template>

<style scoped>

.form {
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow: hidden;
}

/* ===== Corps scrollable ===== */
.form-body {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.form-body::-webkit-scrollbar {
    width: 4px;
}

.form-body::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 2px;
}

/* ===== Groupe de champ ===== */
.form-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.form-label {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.form-required {
    color: var(--priority-haute);
}

/* ===== Inputs ===== */
.form-input {
    width: 100%;
    padding: 9px 12px;
    border: 1.5px solid #e5e7eb;
    border-radius: var(--radius-md);
    font-size: 13px;
    color: var(--text-primary);
    background-color: #fafafa;
    outline: none;
    transition: border-color var(--transition), box-shadow var(--transition), background-color var(--transition);
    font-family: inherit;
}

.form-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
    background-color: #fff;
}

.form-input::placeholder {
    color: var(--text-muted);
}

.form-textarea {
    resize: vertical;
    min-height: 72px;
    line-height: 1.5;
}

.form-select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
    padding-right: 36px;
}

/* ===== Boutons radio priorité ===== */
.form-radio-group {
    display: flex;
    gap: 8px;
}

.form-radio {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 7px 0;
    border-radius: var(--radius-md);
    border: 1.5px solid #e5e7eb;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color var(--transition), background-color var(--transition), color var(--transition);
    user-select: none;
    background-color: #fafafa;
    color: var(--text-secondary);
}

.form-radio input[type="radio"] {
    display: none;
}

.form-radio--basse.active {
    border-color: var(--priority-basse);
    background-color: var(--priority-basse-bg);
    color: var(--priority-basse);
}

.form-radio--moyenne.active {
    border-color: var(--priority-moyenne);
    background-color: var(--priority-moyenne-bg);
    color: var(--priority-moyenne);
}

.form-radio--haute.active {
    border-color: var(--priority-haute);
    background-color: var(--priority-haute-bg);
    color: var(--priority-haute);
}

.form-radio--basse:hover:not(.active) { border-color: var(--priority-basse); color: var(--priority-basse); }
.form-radio--moyenne:hover:not(.active) { border-color: var(--priority-moyenne); color: var(--priority-moyenne); }
.form-radio--haute:hover:not(.active) { border-color: var(--priority-haute); color: var(--priority-haute); }

/* ===== Pied du formulaire ===== */
.form-footer {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 20px;
    border-top: 1px solid #f1f5f9;
    background-color: #fafafa;
    flex-shrink: 0;
}

</style>
