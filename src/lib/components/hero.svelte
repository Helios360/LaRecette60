<script lang="ts">
    import { onMount } from 'svelte';
    import { stripAccents } from '$lib/utils';

    let {
        title,
        subtitle,
        cta = '',
        link = '',
        img = '',
        background = "/images/cloud-background.webp",
        articles = []
    }: {
        title: string;
        subtitle: string;
        cta?: string;
        link?: string;
        img?: string;
        background?: string;
        articles?: { id: number; slug: string; title: string; category_id: number }[];
    } = $props();

    // Fallback: fetch articles from API when no prop provided (e.g. non-home pages)
    let localArticles = $state(articles);
    onMount(() => {
        if (localArticles.length === 0 && typeof fetch !== 'undefined') {
            fetch('/api/articles')
                .then(r => r.json())
                .then(data => { localArticles = data; })
                .catch(() => {});
        }
    });

    interface Cloud {
        id: string;
        src: string;
        width: number;
        height: number;
        top: number;
        zIndex: number;
        direction: 'right' | 'left';
        speed: number;
        floatSpeed: number;
        breatheSpeed: number;
        title?: string;
        excerpt?: string;
        cake?: {
            src: string;
            width: number;
            bottom: number;
        };
    }

    // Base cloud config — cake slots get filled from DB articles
    interface BaseCloud {
        id: string; src: string; width: number; height: number; top: number;
        zIndex: number; direction: 'right' | 'left'; speed: number;
        floatSpeed: number; breatheSpeed: number; cakeSlot: boolean;
    }
    const baseClouds: BaseCloud[] = [
        { id: 'cloud-3', src: '/images/clouds/3.png', width: 400, height: 240, top: 12, zIndex: 1, direction: 'right', speed: 22, floatSpeed: 4, breatheSpeed: 7, cakeSlot: true },
        { id: 'cloud-2', src: '/images/clouds/2.png', width: 520, height: 440, top: 8, zIndex: 2, direction: 'left', speed: 28, floatSpeed: 5.5, breatheSpeed: 9, cakeSlot: true },
        { id: 'cloud-1', src: '/images/clouds/1.png', width: 720, height: 520, top: 15, zIndex: 3, direction: 'right', speed: 40, floatSpeed: 6.5, breatheSpeed: 11, cakeSlot: true },
        { id: 'cloud-4', src: '/images/clouds/4.webp', width: 280, height: 160, top: 10, zIndex: 0, direction: 'left', speed: 16, floatSpeed: 3.5, breatheSpeed: 6, cakeSlot: false },
        { id: 'cloud-5', src: '/images/clouds/5.webp', width: 220, height: 125, top: 6, zIndex: 0, direction: 'right', speed: 14, floatSpeed: 4.2, breatheSpeed: 8, cakeSlot: false },
        { id: 'cloud-6', src: '/images/clouds/6.webp', width: 320, height: 180, top: 10, zIndex: 1, direction: 'left', speed: 20, floatSpeed: 3.8, breatheSpeed: 10, cakeSlot: false },
        { id: 'cloud-7', src: '/images/clouds/7.webp', width: 250, height: 140, top: 18, zIndex: 2, direction: 'right', speed: 18, floatSpeed: 5, breatheSpeed: 7.5, cakeSlot: false }
    ];

    const cakeSlotSizes = [
        { width: 180, bottom: 30 },
        { width: 250, bottom: 30 },
        { width: 300, bottom: 30 }
    ];

    // Pick up to 3 articles for the cake clouds
    let clouds = $derived.by(() => {
        let articleIdx = 0;
        return baseClouds.map((base) => {
            const { cakeSlot, ...rest } = base;
            if (!cakeSlot) return rest as Cloud;
            const article = localArticles[articleIdx];
            articleIdx++;
            if (!article) return rest as Cloud;
            const size = cakeSlotSizes[articleIdx - 1] ?? cakeSlotSizes[0];
            return {
                ...rest,
                title: stripAccents(article.title),
                excerpt: article.slug,
                cake: { src: `/images/cakes/${article.slug}.webp`, width: size.width, bottom: size.bottom }
            } satisfies Cloud;
        });
    });

    let hoveredId = $state<string | null>(null);
    let railEls = $state<Record<string, HTMLElement | null>>({});
    let els = $state<Record<string, HTMLElement | null>>({});

    let mouseNX = $state(0);
    let mouseNY = $state(0);

    function handleMouseMove(e: MouseEvent) {
        const mx = e.clientX;
        const my = e.clientY;

        mouseNX = (mx / window.innerWidth - 0.5) * 2;
        mouseNY = (my / window.innerHeight - 0.5) * 2;

        for (let i = clouds.length - 1; i >= 0; i--) {
            const cloud = clouds[i];
            const el = els[cloud.id];
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            if (mx >= rect.left && mx <= rect.right && my >= rect.top && my <= rect.bottom) {
                if (hoveredId !== cloud.id) hoveredId = cloud.id;
                return;
            }
        }
        if (hoveredId !== null) hoveredId = null;
    }

    $effect(() => {
        let frame: number;

        function apply() {
            const hero = document.querySelector('.hero');
            if (!hero) return;
            const rect = hero.getBoundingClientRect();
            const heroCenter = rect.top + rect.height / 2;
            const viewCenter = window.innerHeight / 2;
            const scrollNorm = Math.max(
                -1,
                Math.min(1, (viewCenter - heroCenter) / (window.innerHeight * 0.6))
            );

            const maxZ = Math.max(...clouds.map((c) => c.zIndex));
            for (const c of clouds) {
                const el = railEls[c.id];
                if (!el) continue;
                const depth = (c.zIndex + 1) / (maxZ + 1);
                const px = mouseNX * depth * 30;
                const py = mouseNY * depth * 20 + scrollNorm * depth * 20;
                el.style.transform = `translate(${px}px, ${py}px)`;
            }

            frame = requestAnimationFrame(apply);
        }

        frame = requestAnimationFrame(apply);
        return () => cancelAnimationFrame(frame);
    });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="hero" class:has-img={!!img} style="--hero-bg: url('{background}')" onmousemove={handleMouseMove}>
    <!-- Cloud layer -->
    {#each clouds as cloud (cloud.id)}
        <div
            class="rail"
            style="top: {cloud.top}%; z-index: {cloud.zIndex};"
            bind:this={railEls[cloud.id]}
        >
            <div
                class={{ cloud: true, paused: hoveredId === cloud.id }}
                style="
                    width: min({cloud.width}px, 60vw);
                    height: min({cloud.height}px, 35vw);
                    background-image: url('{cloud.src}');
                    animation:
                        cross-{cloud.direction} {cloud.speed}s linear infinite,
                        float {cloud.floatSpeed}s ease-in-out infinite,
                        breathe {cloud.breatheSpeed}s ease-in-out infinite;
                "
                bind:this={els[cloud.id]}
            >
                {#if cloud.cake}
                    <img
                        src={cloud.cake.src}
                        width={cloud.cake.width}
                        height="auto"
                        class="cloudy-cake"
                        style="bottom: {cloud.cake.bottom}%"
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />
                {/if}
                {#if cloud.title}
                    <div class={{ info: true, 'info-visible': hoveredId === cloud.id }}>
                        <h2 class="info-title">{cloud.title}</h2>
                        <p class="info-excerpt">{cloud.excerpt}</p>
                    </div>
                {/if}
            </div>
        </div>
    {/each}

    <!-- Hero text overlay -->
    <div id="infos" class="hero-text">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {#if cta}
            <a class="cta" href="/{link}">{cta}</a>
        {/if}
    </div>

    {#if img}
        <span class="hero-img">
            <img src="{img}" alt="Hero" width="200px" height="200px">
        </span>
    {/if}
</div>

<style>
    h1 { color: var(--tertiary); }
    .hero {
        position: relative;
        height: 75vh;
        min-height: 75svh;
        overflow: hidden;
        width: 100%;
        background-image:
            linear-gradient(rgba(245, 183, 161, 0.6), rgba(245, 183, 161, 0.4)),
            var(--hero-bg);
        background-size: cover;
        background-position: 50%;
        background-repeat: no-repeat;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .hero::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, transparent 50%, var(--background) 90%);
        pointer-events: none;
        z-index: 10;
    }

    .scroll-hint {
        position: absolute;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        z-index: 12;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.3rem;
        color: var(--tertiary);
        font-size: 0.85rem;
        opacity: 0.7;
        animation: scrollFade 3s ease-in-out infinite;
        pointer-events: none;
    }
    .scroll-hint span {
        display: block;
        width: 1.5rem;
        height: 1.5rem;
        border-right: 2px solid var(--tertiary);
        border-bottom: 2px solid var(--tertiary);
        transform: rotate(45deg);
        animation: scrollBounce 2s ease-in-out infinite;
    }
    @keyframes scrollFade {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 0.8; }
    }
    @keyframes scrollBounce {
        0%, 100% { transform: rotate(45deg) translate(0, 0); }
        50% { transform: rotate(45deg) translate(4px, 4px); }
    }

    @media (prefers-reduced-motion: reduce) {
        .rail { animation: none !important; }
        .cloud { animation: none !important; }
        .scroll-hint { animation: none !important; }
        .scroll-hint span { animation: none !important; }
    }

    .hero-text {
        position: absolute;
        z-index: 11;
        left: 6%;
        top: 58%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: left;
        gap: 1.5rem;
        max-width: 500px;
        color: var(--tertiary);
    }

    .hero-text h1 {
        font-size: clamp(2.5rem, 6vw, 5em);
        line-height: 1.1;
        letter-spacing: 0.04em;
        text-shadow: 0 2px 4px rgba(0,0,0,0.15), 0 4px 12px rgba(0,0,0,0.1);
    }

    .hero-text p {
        font-size: 1.3em;
        max-width: 440px;
        text-shadow: 0 2px 8px rgba(0,0,0,0.3);
        line-height: 1.4;
    }

    .hero-text :global(.cta) {
        border-color: var(--cta);
        background-color: var(--cta);
        color: var(--cta-text);
        font-size: 1.5rem;
        padding: 20px;
        margin: 20px 0;
        width: auto;
        min-width: 200px;
    }

    .hero-text :global(.cta:hover) {
        background-color: var(--cta-hover);
        color: var(--cta-text);
    }

    .hero-img {
        position: absolute;
        z-index: 11;
        top: 40%;
        left: 40%;
    }

    .hero-img img {
        width: 60%;
        height: auto;
        border-radius: 40px;
        object-fit: contain;
    }

    /* Cloud system */
    .rail {
        position: absolute;
        width: 100%;
        overflow: visible;
        will-change: transform;
    }

    .cloud {
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        opacity: 85%;
        position: relative;
        transition: opacity 0.3s;
        filter: blur(0.5px);
        -webkit-mask-image: radial-gradient(ellipse at center, black 70%, transparent 100%);
        mask-image: radial-gradient(ellipse at center, black 70%, transparent 100%);
    }

    .paused {
        animation-play-state: paused !important;
        opacity: 1;
    }

    .cloudy-cake {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        border-radius: 8px;
        z-index: 2;
        opacity: 80%;
        pointer-events: none;
    }

    .info {
        position: absolute;
        bottom: 15%;
        left: 50%;
        transform: translateX(-50%);
        text-align: center;
        opacity: 0;
        transition: opacity 0.3s cubic-bezier(0.075, 0.82, 0.165, 1);
        pointer-events: none;
        z-index: 3;
    }

    .info-visible { opacity: 1; }

    .info-title {
        font-family: 'Nickainley', cursive;
        font-size: 2.5em;
        color: var(--text);
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        margin: 0;
    }

    .info-excerpt {
        font-size: 1.3em;
        color: var(--text);
        margin: 0.3em 0 0;
    }

    @media (max-width: 800px), (hover: none), (pointer: coarse) {
        .hero-text {
            left: 50%;
            transform: translate(-50%, -50%);
            align-items: center;
            text-align: center;
            max-width: 90%;
        }
        .hero-text h1 { font-size: clamp(2rem, 10vw, 3.5em); }
        .hero-text :global(.cta) { min-width: 100%; }
        .cloudy-cake { display: none; }
        .info { display: none; }
    }
</style>