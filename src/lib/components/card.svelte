<script lang="ts">
    import { enhance } from "$app/forms";
    let data = $props()
    let popup: HTMLDialogElement;
</script>
<div class="card">
    <dialog bind:this={popup}>
        <h3>Combien de parts ?</h3>
        {#each data.options as opt}
        <form 
            method="POST" 
            action="?/addToCart" 
            use:enhance={() => {
                return async ({result, update}) => {
                    if(result.type === 'success'){
                        popup.close();
                        await update();
                    }
                };
            }}>
            <input type="hidden" name="articleId" value={data.itemId}/>
            <input type="hidden" name="slices" value={Number(opt.label.replace(/\D/g, ''))}/>
            <button type="submit">{Number(opt.label.replace(/\D/g, ''))} parts</button>
        </form>
        {/each}
        <button onclick={()=>popup.close()}>Retour</button>
    </dialog>
    <img src="{data.img}" alt="{data.title}" class="card-img" loading="lazy" decoding="async">
    <span class="infos">
        <h3>{data.title}</h3>
        <h4>{data.subtitle}</h4>
        <p>Tailles : {data.options.map((o: any) => o.label.replace(/\D/g, '')).join(', ')}</p>
        <span class="buttons-holder">
            <a class="cta seemore" href="/articles/{data.seemore}">VOIR PLUS</a>
            <button onclick={()=>popup.showModal()}>AJOUTER</button>
        </span>
    </span>
</div>
<style>
.card {
    z-index: 5;
    width: 300px;
    border-radius: var(--smaller-radius);
    overflow: hidden;
    background-color: var(--card-bg, var(--surface));
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 4px 8px rgba(0,0,0,0.08);
}
.card .infos :where(h3, h4, p) {
    color: var(--card-text, var(--text));
}
.card-img {
    height: 200px;
    object-fit: cover;
}
.infos {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    height:100%;
    justify-content: space-between;
}
button { width: 100%; }
.seemore {
    font-size: 13px;
    font-weight: 600;
    padding: 0.5rem 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--card-text, var(--text));
}
@media (max-width:614px){
    .card {
        width: 100%;
    }
}
</style>