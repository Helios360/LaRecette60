<script lang="ts">
    import Hero from '$lib/components/hero.svelte';
    import { enhance } from '$app/forms';
    import type { PageData } from './$types';

    let { data }: { data: PageData } = $props();
    let article = $derived(data.article);

    let popup: HTMLDialogElement;

    const SITE_URL = 'https://www.larecette60.com';
    let imageUrl = $derived(
        `${SITE_URL}${article.cover_image_key ? `/uploads/${article.cover_image_key}` : `/images/cakes/${article.slug}.webp`}`
    );
    let productSchema = $derived({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: article.title,
        description: article.subtitle,
        image: imageUrl,
        brand: { '@type': 'Brand', name: 'La Recette' },
        offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/articles/${article.slug}`,
            priceCurrency: 'EUR',
            price: String(article.price),
            availability: 'https://schema.org/InStock'
        }
    });

    // Build ordered list of option type groups
    let optionGroups = $derived.by(() => {
        const groups: { typeId: number; label: string; options: any[] }[] = [];
        const seen = new Set<number>();
        for (const opt of data.options) {
            if (!seen.has(opt.option_type_id)) {
                seen.add(opt.option_type_id);
                groups.push({
                    typeId: opt.option_type_id,
                    label: opt.option_type_label ?? opt.option_type_name,
                    options: data.optionsByType[String(opt.option_type_id)] ?? []
                });
            }
        }
        return groups;
    });

    // Step state
    let step = $state(0);
    let selections: Record<number, number> = $state({});

    function select(optionTypeId: number, optionId: number) {
        selections[optionTypeId] = optionId;
    }

    function isSelected(optionTypeId: number, optionId: number) {
        return selections[optionTypeId] === optionId;
    }

    function next() {
        if (step < optionGroups.length - 1) step++;
    }

    function prev() {
        if (step > 0) step--;
    }

    function canProceed() {
        const current = optionGroups[step];
        return current && selections[current.typeId] !== undefined;
    }

    function isComplete() {
        return optionGroups.every((g) => selections[g.typeId] !== undefined);
    }

    function openPopup() {
        step = 0;
        popup.showModal();
    }

    // Compute total price preview
    let totalPrice = $derived.by(() => {
        let total = article.price;
        for (const opt of data.options) {
            if (selections[opt.option_type_id] === opt.id && opt.price_modifier > 0) {
                total += opt.price_modifier;
            }
        }
        return total;
    });

    // Flatten selected option IDs for the form
    let selectedOptionIds = $derived(Object.values(selections));
</script>

<svelte:head>
    <title>{article.title} — La Recette</title>
    <meta name="description" content={article.subtitle} />
    <meta property="og:type" content="product">
    <meta property="og:title" content={`${article.title} — La Recette`}>
    <meta property="og:description" content={article.subtitle}>
    <meta property="og:image" content={imageUrl}>
    <meta name="twitter:title" content={`${article.title} — La Recette`}>
    <meta name="twitter:description" content={article.subtitle}>
    <meta name="twitter:image" content={imageUrl}>
    {@html `<script type="application/ld+json">${JSON.stringify(productSchema)}</` + `script>`}
</svelte:head>

<Hero
    title={article.title}
    subtitle={article.subtitle}
    background="/images/boutique-irl.webp"
/>

<div class="page-content">
    <article class="detail">
        <img class="detail-img" src={article.cover_image_key ? `/uploads/${article.cover_image_key}` : `/images/cakes/${article.slug}.webp`} alt={article.title} />
        <div class="detail-body">
            <h2 class="section-title">{article.title}</h2>
            <h3>{article.subtitle}</h3>
            <p class="meta"><strong>Prix :</strong> à partir de {article.price} € / part</p>

            {#if article.details_html}
                <div class="details">
                    {@html article.details_html}
                </div>
            {/if}

            <div class="actions">
                <a class="back" href="/articles">RETOUR</a>
                <button class="add" onclick={openPopup}>AJOUTER AU PANIER</button>
            </div>
        </div>
    </article>

    <dialog bind:this={popup}>
        <h3>Personnalisez votre {article.title}</h3>

        {#if optionGroups.length > 0}
            <div class="step-indicator">
                {#each optionGroups as g, i}
                    <span class="step-dot" class:active={i === step} class:done={selections[g.typeId] !== undefined}>{i + 1}</span>
                {/each}
            </div>

            <div class="step-content">
                <h4>{optionGroups[step].label}</h4>
                <div class="step-options">
                    {#each optionGroups[step].options as opt (opt.id)}
                        <label class="option-item" class:selected={isSelected(opt.option_type_id, opt.id)}>
                            <input
                                type="radio"
                                name="opt_group_{opt.option_type_id}"
                                value={opt.id}
                                checked={isSelected(opt.option_type_id, opt.id)}
                                onchange={() => select(opt.option_type_id, opt.id)}
                            />
                            <span class="opt-label">{opt.label}</span>
                            {#if opt.price_modifier > 0}
                                <span class="opt-plus">+{opt.price_modifier} €</span>
                            {/if}
                        </label>
                    {/each}
                </div>
            </div>

            <div class="step-nav">
                <button onclick={prev} disabled={step === 0}>Précédent</button>
                {#if step < optionGroups.length - 1}
                    <button onclick={next} disabled={!canProceed()}>Suivant</button>
                {:else}
                    <form
                        method="POST"
                        action="?/addToCart"
                        use:enhance={() => {
                            return async ({ result, update }) => {
                                if (result.type === 'success') {
                                    popup.close();
                                    await update();
                                }
                            };
                        }}
                    >
                        <input type="hidden" name="articleId" value={article.id} />
                        {#each selectedOptionIds as optId (optId)}
                            <input type="hidden" name="opt_{optId}" value={optId} />
                        {/each}
                        <button type="submit" disabled={!isComplete()}>
                            Ajouter — {totalPrice.toFixed(2)} €
                        </button>
                    </form>
                {/if}
            </div>
        {:else}
            <p>Aucune option disponible pour cet article.</p>
            <form
                method="POST"
                action="?/addToCart"
                use:enhance={() => {
                    return async ({ result, update }) => {
                        if (result.type === 'success') {
                            popup.close();
                            await update();
                        }
                    };
                }}
            >
                <input type="hidden" name="articleId" value={article.id} />
                <button type="submit">Ajouter au panier — {article.price} €</button>
            </form>
        {/if}

        <button class="close-btn" onclick={() => popup.close()}>Annuler</button>
    </dialog>
</div>

<style>
.detail {
    z-index: 5;
    width: 100%;
    max-width: 1200px;
    padding: 2rem;
    background-color: var(--surface);
    border-radius: var(--smaller-radius);
    display: flex;
    gap: 2rem;
    box-shadow: 0 4px 8px rgba(0,0,0,0.08);
}
.detail-img {
    width: 40%;
    max-width: 450px;
    object-fit: cover;
    border-radius: var(--smaller-radius);
}
.detail-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.meta { margin: 0; }
.details {
    line-height: 1.6;
    margin-top: 0.5rem;
}
.actions {
    display: flex;
    gap: 1rem;
    margin-top: auto;
    padding-top: 1.5rem;
}
.actions > * { flex: 1; }
.back {
    font-family: "Visibility", serif;
    color: var(--outline);
    font-size: 0.9rem;
    font-weight: 600;
    padding: 0.75rem 1rem;
    border: 2px solid var(--outline);
    border-radius: var(--smaller-radius);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.5s cubic-bezier(0.075, 0.82, 0.165, 1);
}
.back:hover { background-color: var(--outline); color: var(--cta-text); }

/* Dialog / Step form */
dialog {
    padding: 2rem;
    border: 2px solid var(--text);
    border-radius: var(--smaller-radius);
    background-color: var(--surface);
    min-width: 380px;
    max-width: 500px;
}
dialog h3 {
    font-family: "Artistic", serif;
    font-size: 1.3rem;
    color: var(--headers);
    margin-bottom: 1rem;
}
.step-indicator {
    display: flex;
    gap: 0.5rem;
    justify-content: center;
    margin-bottom: 1rem;
}
.step-dot {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 2px solid var(--text);
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: "Visibility", serif;
    font-size: 0.85rem;
    color: var(--text);
    background-color: transparent;
}
.step-dot.active {
    background-color: var(--primary);
    color: var(--cta-text);
    border-color: var(--primary);
}
.step-dot.done {
    background-color: var(--text);
    color: var(--surface);
    border-color: var(--text);
}
.step-content h4 {
    font-family: "Artistic", serif;
    font-size: 1.1rem;
    color: var(--headers);
    margin-bottom: 0.8rem;
}
.step-options {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
}
.option-item {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 0.8rem;
    border: 2px solid var(--outline);
    border-radius: var(--smaller-radius);
    cursor: pointer;
    font-family: "Visibility", serif;
    font-size: 0.95rem;
    color: var(--text);
    transition: all 0.2s ease;
}
.option-item:hover {
    border-color: var(--primary);
}
.option-item.selected {
    border-color: var(--primary);
    background-color: var(--primary);
    color: var(--cta-text);
}
.option-item input[type="radio"] {
    display: none;
}
.option-item .opt-label { flex: 1; }
.option-item .opt-plus {
    font-size: 0.85rem;
    opacity: 0.85;
}
.option-item.selected .opt-plus {
    opacity: 0.9;
}
.step-nav {
    display: flex;
    gap: 0.7rem;
    justify-content: space-between;
    margin-top: 0.5rem;
}
.step-nav form { display: contents; }
.step-nav button {
    flex: 1;
    padding: 0.6rem 1rem;
    font-family: "Visibility", serif;
    font-size: 0.95rem;
    border: 2px solid var(--primary);
    background-color: var(--primary);
    color: var(--cta-text);
    border-radius: var(--smaller-radius);
    cursor: pointer;
    transition: all 0.2s ease;
}
.step-nav button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}
.step-nav button:hover:not(:disabled) {
    background-color: var(--cta-hover);
}
.close-btn {
    margin-top: 0.7rem;
    width: 100%;
    padding: 0.5rem;
    font-family: "Visibility", serif;
    font-size: 0.9rem;
    background: transparent;
    border: none;
    color: var(--text);
    opacity: 0.6;
    cursor: pointer;
}
.close-btn:hover { opacity: 1; }

@media (max-width: 800px), (hover: none), (pointer: coarse) {
    .detail { flex-direction: column; padding: 1rem; }
    .detail-img { width: 100%; max-width: none; }
    dialog { min-width: unset; width: 90%; padding: 1.5rem; }
}
</style>