<script lang="ts">
    import { enhance } from '$app/forms';
    import type { ActionData, PageData } from './$types';

    let { data, form }: { data: PageData; form: ActionData } = $props();

    let search = $state('');
    let creating = $state(false);
    let editingId = $state<number | null>(null);

    let filtered = $derived.by(() => {
        const q = search.trim().toLowerCase();
        if (!q) return data.optionTypes;
        return data.optionTypes.filter((t: any) =>
            (t.name ?? '').toLowerCase().includes(q) ||
            (t.label ?? '').toLowerCase().includes(q)
        );
    });
</script>

<div class="admin-card card">
    <div class="head">
        <h2>Types de proprietes ({data.optionTypes.length})</h2>
        <div class="head-actions">
            <input type="search" placeholder="Rechercher..." bind:value={search} />
            <button type="button" onclick={() => { creating = !creating; editingId = null; }}>
                {creating ? 'Annuler' : 'Nouveau type'}
            </button>
        </div>
    </div>

    <p class="hint">
        Les types de proprietes definissent les categories de personnalisation
        (ex: Taille, Garniture, Decoration...) qui seront ensuite associees a
        chaque categorie d'articles avec des options concretes (prix, ordre...).
    </p>

    {#if form?.message}<p class="alert ok">{form.message}</p>{/if}
    {#if form?.error}<p class="alert error">{form.error}</p>{/if}

    {#if creating}
        <form method="POST" action="?/create" use:enhance={() => async ({ result, update }) => {
            if (result.type === 'success') creating = false;
            await update();
        }} class="form-card">
            <h3>Nouveau type</h3>
            <div class="form">
                <label>
                    Nom technique*
                    <input type="text" name="name" required maxlength="50" placeholder="ex: taille" />
                </label>
                <label>
                    Libelle*
                    <input type="text" name="label" required maxlength="100" placeholder="ex: Taille" />
                </label>
                <label>
                    Ordre
                    <input type="number" name="sort_order" value="0" />
                </label>
                <div class="actions">
                    <button type="submit">Creer</button>
                </div>
            </div>
        </form>
    {/if}

    {#if !filtered.length}
        <p>Aucun type de propriete.</p>
    {:else}
        <ul class="list">
            {#each filtered as t (t.id)}
                <li class:open={editingId === t.id}>
                    <button type="button" class="row" onclick={() => { editingId = editingId === t.id ? null : t.id; creating = false; }}>
                        <span class="info">
                            <strong>{t.label}</strong>
                            <span class="meta">{t.name} &middot; ordre {t.sort_order}</span>
                        </span>
                    </button>

                    {#if editingId === t.id}
                        <div class="edit">
                            <form method="POST" action="?/update" use:enhance={() => async ({ result, update }) => {
                                if (result.type === 'success') editingId = null;
                                await update();
                            }} class="form">
                                <input type="hidden" name="id" value={t.id} />
                                <label>
                                    Nom technique*
                                    <input type="text" name="name" value={t.name} required maxlength="50" />
                                </label>
                                <label>
                                    Libelle*
                                    <input type="text" name="label" value={t.label} required maxlength="100" />
                                </label>
                                <label>
                                    Ordre
                                    <input type="number" name="sort_order" value={t.sort_order} />
                                </label>
                                <div class="actions">
                                    <button type="submit">Enregistrer</button>
                                </div>
                            </form>
                            <form method="POST" action="?/delete" use:enhance class="delete-form">
                                <input type="hidden" name="id" value={t.id} />
                                <button class="danger" type="submit"
                                    onclick={(e) => { if (!confirm('Supprimer ce type ? Les options liees seront bloquees.')) e.preventDefault(); }}>
                                    Supprimer
                                </button>
                            </form>
                        </div>
                    {/if}
                </li>
            {/each}
        </ul>
    {/if}
</div>

<style>
.admin-card { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
.head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.head h2 { font-family: "Artistic", serif; font-size: 1.7rem; color: var(--headers); }
.head-actions { display: flex; gap: 0.7rem; align-items: center; }
.head-actions input { min-width: 220px; }
.hint { font-family: "Visibility", serif; font-size: 0.9rem; opacity: 0.75; padding: 0.5rem 0; }

.alert { padding: 0.6rem 0.9rem; border-radius: var(--smaller-radius); font-family: "Visibility", serif; }
.alert.ok { background-color: #d6efd6; color: #245524; }
.alert.error { background-color: #f6d6d6; color: #6b1f1f; }

.form-card {
    border-radius: var(--smaller-radius);
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
}
.form-card h3 { font-family: "Artistic", serif; font-size: 1.3rem; color: var(--headers); }

.list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.list li {
    border: 2px solid var(--text);
    border-radius: var(--smaller-radius);
    overflow: hidden;
    padding: 0;
}
.row {
    width: 100%;
    background-color: transparent;
    color: var(--text);
    border: none;
    padding: 0.7rem 1rem;
    display: flex;
    gap: 0.8rem;
    align-items: center;
    text-align: left;
    cursor: pointer;
    font-family: "Visibility", serif;
    border-radius: 0;
}
.row:hover { background-color: var(--background); color: var(--text); }
.row .info { display: flex; flex-direction: column; gap: 0.2rem; }
.row .info .meta { font-size: 0.8rem; opacity: 0.7; }

.edit { padding: 1rem; border-top: 2px solid var(--text); }
.form { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.8rem; }
.form label { display: flex; flex-direction: column; gap: 0.3rem; font-family: "Visibility", serif; font-size: 0.9rem; color: var(--text); }
.actions { grid-column: 1 / -1; display: flex; justify-content: flex-end; }
.delete-form { margin-top: 0.7rem; display: flex; justify-content: flex-end; }
.danger { background-color: #a83232; border-color: #a83232; }
.danger:hover { background-color: var(--surface); color: #a83232; border-color: #a83232; }
@media (max-width: 800px) {
    .form { grid-template-columns: 1fr; }
}
</style>