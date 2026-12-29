<script lang="ts">
    import Hero from '$lib/components/hero.svelte';
    import { onMount } from 'svelte';
    import type { PageData } from './$types';

    let { data } : { data: PageData } = $props();

    type Article = { id: number; category_id: number; slug: string; title: string };
    type Category = { id: number; name: string };
    type GalleryItem = { category: Category; articles: Article[] };

    function shuffle<T>(arr: T[]): T[] {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--){
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    let cats = $derived((data.categories as Category[]) ?? []);
    let arts = $derived((data.articles as Article[]) ?? []);
    let baseGallery = $derived(cats.map((cat) => ({
        category: cat,
        articles: arts.filter((a) => a.category_id === cat.id),
    })));

    // Initial render (SSR + first client paint) keeps DB order so hydration matches; shuffle happens in onMount.
    let galleryItems = $state<GalleryItem[]>(baseGallery);
    let activeIndices = $state<number[]>(baseGallery.map(() => 0));

    onMount(() => {
        galleryItems = baseGallery.map((g) => ({ ...g, articles: shuffle(g.articles) }));
        const timeouts: ReturnType<typeof setTimeout>[] = [];
        const intervals: ReturnType<typeof setInterval>[] = [];
        galleryItems.forEach((g, idx) => {
            if (g.articles.length < 2) return;
            timeouts.push(setTimeout(() => {
                intervals.push(setInterval(() => {
                    activeIndices[idx] = (activeIndices[idx] + 1) % g.articles.length;
                }, 4000));
            }, idx * 800));
        });
        return () => {
            timeouts.forEach(clearTimeout);
            intervals.forEach(clearInterval);
        };
    });
</script>
<Hero
    title="Douceurs Artisanales"
    subtitle="Bienvenue dans un monde de douceur et de gourmandises"
    cta="Voir nos gâteaux"
    link="articles"
    background="/images/cloud-background.webp"
    articles={data.articles as { id: number; slug: string; title: string; category_id: number }[]}
    />
<div class="page-content home">
    <section class="gallery-section">
        <h2 class="section-title gallery-title">Découvrez la carte</h2>
        <div class="menu-gallery">
            {#each galleryItems as item, idx (item.category.id)}
                <a href="/articles?category={item.category.id}" aria-label={item.category.name} class="category-card">
                    <div class="card-image-wrap">
                        {#if item.articles.length === 0}
                            <div class="slide-placeholder"></div>
                        {:else}
                            {#each item.articles as article, i (article.id)}
                                <img
                                    src="/images/cakes/{article.slug}.webp"
                                    alt={article.title}
                                    class="slide"
                                    class:active={activeIndices[idx] === i}
                                    loading={i === 0 ? 'eager' : 'lazy'}
                                    decoding="async"
                                />
                            {/each}
                        {/if}
                    </div>
                    <span class="category-label">{item.category.name}</span>
                </a>
            {/each}
        </div>
    </section>

    <section class="events-teaser card">
        <div class="events-content">
            <h2 class="section-title">Mariages & Baptemes</h2>
            <p>De la pièce montée traditionnelle au wedding cake à étages, La Recette accompagne vos plus belles occasions avec des créations sur mesure.</p>
            <a class="cta" href="/events">Découvrir les prestations</a>
        </div>
        <div class="events-image" style="background-image: url('/images/macaron-tower.webp')"></div>
    </section>

    <section class="cta-section card">
        <h2 class="section-title">Une envie de douceur ?</h2>
        <p>Parcourez la carte et passez commande en ligne, ou contactez-nous pour un projet sur mesure.</p>
        <div class="cta-buttons">
            <a class="cta" href="/articles">Voir la carte</a>
            <a class="cta outline" href="/about">Tarifs & contact</a>
        </div>
    </section>
</div>
<style>
.home { gap: 4rem; }
.home > section { width: 100%; max-width: 1400px; }

.gallery-section {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
}
.gallery-title { text-align: left; font-size: 3.8em; }

.menu-gallery {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
}
.category-card {
    display: flex;
    flex-direction: column;
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
    text-decoration: none;
    background: var(--card-bg, var(--secondary));
}
.category-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}
.menu-gallery > a:nth-child(3n+1) { --card-bg: var(--secondary); --card-label: var(--tertiary); }
.menu-gallery > a:nth-child(3n+2) { --card-bg: var(--headers); --card-label: var(--tertiary); }
.menu-gallery > a:nth-child(3n+3) { --card-bg: var(--tertiary); --card-label: #2c2118; }
.card-image-wrap {
    position: relative;
    overflow: hidden;
    aspect-ratio: 16 / 11;
    width: 100%;
}
.card-image-wrap > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.card-image-wrap > .slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: opacity 1s ease-in-out;
}
.card-image-wrap > .slide.active { opacity: 1; }
.category-label {
    padding: 1rem 1.2rem 1.2rem;
    color: var(--card-label, var(--tertiary));
    font-family: "Artistic", serif;
    font-size: 1.8rem;
    text-align: left;
    pointer-events: none;
}
.slide-placeholder {
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.08);
}

.events-teaser {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    overflow: hidden;
    align-items: stretch;
    min-height: 320px;
}
.events-content {
    padding: 2.5rem 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1rem;
    align-items: flex-start;
}
.events-content p { line-height: 1.6; }
.events-image {
    background-size: cover;
    background-position: center;
    min-height: 280px;
}

.cta-section {
    text-align: center;
    padding: 3rem 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}
.cta-section p {
    max-width: 600px;
    line-height: 1.6;
}
.cta-buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 1rem;
}

@media (max-width: 1000px) {
    .events-teaser { grid-template-columns: 1fr; }
    .events-image { min-height: 220px; }
}
@media (max-width: 800px) {
    .menu-gallery {
        grid-template-columns: 1fr;
        padding-bottom: 20px;
    }
    .card-image-wrap {
        aspect-ratio: 16 / 10;
    }
    .events-content { padding: 1.8rem 1.5rem; }
}
</style>
