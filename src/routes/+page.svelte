<script lang="ts">
    let clouds = [
        {
            id: 'cloud-3',
            src: '/images/clouds/3.png',
            width: 500,
            height: 300,
            top: 0,
            zIndex: 1,
            direction: 'right',
            speed: 22,
            floatSpeed: 4,
            breatheSpeed: 7,
            title: 'Fraisier',
            excerpt: 'Fraise, crème légère, biscuit moelleux',
            cake: {
                src: '/images/cakes/fraisier.png',
                width: 180,
                bottom: 30
            }
        },
        {
            id: 'cloud-2',
            src: '/images/clouds/2.png',
            width: 650,
            height: 550,
            top: 8,
            zIndex: 2,
            direction: 'left',
            speed: 28,
            floatSpeed: 5.5,
            breatheSpeed: 9,
            title: 'Forêt Noire',
            excerpt: 'Chocolat, cerise, chantilly onctueuse',
            cake: {
                src: '/images/cakes/foret-noire.png',
                width: 250,
                bottom: 30
            }
        },
        {
            id: 'cloud-1',
            src: '/images/clouds/1.png',
            width: 900,
            height: 650,
            top: 15,
            zIndex: 3,
            direction: 'right',
            speed: 40,
            floatSpeed: 6.5,
            breatheSpeed: 11,
            title: 'Fraisier prestige',
            excerpt: 'Fraise gariguette, crème mousseline, pâte sablée',
            cake: {
                src: '/images/cakes/fraisier2.png',
                width: 300,
                bottom: 30
            }
        },
        {
            id: 'cloud-4',
            src: '/images/clouds/4.webp',
            width: 350,
            height: 200,
            top: 4,
            zIndex: 0,
            direction: 'left',
            speed: 16,
            floatSpeed: 3.5,
            breatheSpeed: 6
        },
        {
            id: 'cloud-5',
            src: '/images/clouds/5.webp',
            width: 280,
            height: 160,
            top: 2,
            zIndex: 0,
            direction: 'right',
            speed: 14,
            floatSpeed: 4.2,
            breatheSpeed: 8
        },
        {
            id: 'cloud-6',
            src: '/images/clouds/6.webp',
            width: 400,
            height: 230,
            top: 10,
            zIndex: 1,
            direction: 'left',
            speed: 20,
            floatSpeed: 3.8,
            breatheSpeed: 10
        },
        {
            id: 'cloud-7',
            src: '/images/clouds/7.webp',
            width: 320,
            height: 180,
            top: 18,
            zIndex: 2,
            direction: 'right',
            speed: 18,
            floatSpeed: 5,
            breatheSpeed: 7.5
        }
    ];

    let hoveredId = $state<string | null>(null);
    let els = $state<Record<string, HTMLElement | null>>({});
    let railEls = $state<Record<string, HTMLElement | null>>({});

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
            const scrollNorm = Math.max(-1, Math.min(1, (viewCenter - heroCenter) / (window.innerHeight * 0.6)));

            const maxZ = Math.max(...clouds.map(c => c.zIndex));
            for (const c of clouds) {
                const el = railEls[c.id];
                if (!el) continue;
                const depth = (c.zIndex + 1) / (maxZ + 1);
                const px = mouseNX * depth * 12;
                const py = mouseNY * depth * 8 + scrollNorm * depth * 20;
                el.style.transform = `translate(${px}px, ${py}px)`;
            }

            frame = requestAnimationFrame(apply);
        }

        frame = requestAnimationFrame(apply);
        return () => cancelAnimationFrame(frame);
    });
</script>

<main>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="hero" onmousemove={handleMouseMove}>
        {#each clouds as cloud}
            <div
                class="rail"
                style="
                    top: {cloud.top}%;
                    z-index: {cloud.zIndex};
                "
                bind:this={railEls[cloud.id]}
            >
                <div
                    class={{ cloud: true, paused: hoveredId === cloud.id }}
                    style="
                        width: {cloud.width}px;
                        height: {cloud.height}px;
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
                            alt={cloud.id}
                        >
                    {/if}
                    <div class={{ info: true, 'info-visible': hoveredId === cloud.id }}>
                        <h2 class="info-title">{cloud.title}</h2>
                        <p class="info-excerpt">{cloud.excerpt}</p>
                    </div>
                </div>
            </div>
        {/each}
    </div>
    <section class="about">
        <div class="about-content">
            <img src="/images/borders/4862737.png" alt="" class="border-bg">
            <div class="about-text">
                <h2>A propos.</h2>
                <p>
                    À La Recette, chaque pâtisserie est faite avec passion et souci du détail.
                    J'accorde une attention particulière aux décors faits main, la partie la plus créative et joyeuse de mon travail.
                    Je choisis des ingrédients de qualité, adaptables à vos envies, pour vous garantir des saveurs qui vous ressemblent.
                    Toujours à l'écoute, je prends le temps de comprendre vos demandes afin de créer des douceurs uniques, pour vos occasions spéciales ou simplement pour le plaisir.
                </p>
            </div>
        </div>
    </section>
    <section class="infos">
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 463 463" xml:space="preserve">
                <path d="M367.504 168h-16.002a7.5 7.5 0 0 0 0 15h16.002a7.5 7.5 0 0 0 0-15M111.499 280H95.497a7.5 7.5 0 0 0 0 15h16.002a7.5 7.5 0 0 0 0-15"/>
                <path d="M442.215 248.162c3.028-4.837 4.785-10.547 4.785-16.662s-1.757-11.825-4.785-16.662C453.898 213.487 463 203.539 463 191.5c0-10.422-6.821-19.275-16.232-22.344C443.508 123.859 405.615 88 359.5 88h-256c-46.114 0-84.007 35.859-87.268 81.156C6.821 172.225 0 181.078 0 191.5c0 12.039 9.102 21.987 20.785 23.338C17.757 219.675 16 225.385 16 231.5s1.757 11.825 4.785 16.662C9.102 249.513 0 259.461 0 271.5c0 10.421 6.821 19.275 16.231 22.344C19.493 339.141 57.386 375 103.5 375h256c46.114 0 84.007-35.859 87.268-81.156C456.179 290.775 463 281.922 463 271.5c0-12.039-9.102-21.987-20.785-23.338M31 231.5c0-9.098 7.402-16.5 16.5-16.5h368c9.098 0 16.5 7.402 16.5 16.5s-7.402 16.5-16.5 16.5h-368c-9.098 0-16.5-7.402-16.5-16.5m-16-40c0-4.687 3.813-8.5 8.5-8.5h296.001a7.5 7.5 0 0 0 0-15H31.387c3.765-36.466 34.668-65 72.113-65h256c37.444 0 68.347 28.534 72.113 65H399.5a7.5 7.5 0 0 0 0 15h40c4.687 0 8.5 3.813 8.5 8.5s-3.813 8.5-8.5 8.5h-416c-4.687 0-8.5-3.813-8.5-8.5M439.5 280H143.499a7.5 7.5 0 0 0 0 15h288.114c-3.765 36.466-34.668 65-72.113 65h-256c-37.444 0-68.348-28.535-72.113-65H63.5a7.5 7.5 0 0 0 0-15h-40c-4.687 0-8.5-3.813-8.5-8.5s3.813-8.5 8.5-8.5h416c4.687 0 8.5 3.813 8.5 8.5s-3.812 8.5-8.5 8.5"/>
                <path d="M359.5 135a40.57 40.57 0 0 1 30.184 13.496 7.48 7.48 0 0 0 5.59 2.497 7.47 7.47 0 0 0 5-1.913 7.5 7.5 0 0 0 .584-10.59A55.58 55.58 0 0 0 359.5 120h-32.002a7.5 7.5 0 0 0 0 15zm-63.999-15h-15.999a7.5 7.5 0 0 0 0 15h15.999a7.5 7.5 0 0 0 0-15"/>
            </svg>
            <h3>Fait main</h3>
        </div>
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" xml:space="preserve">
                <path d="M22 13a1 1 0 0 1-1 1h-2a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1m0-6h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2m9 4v5c0 1.608-1.065 4-4 4h-2.443l-1.155 5.258C23.068 26.795 21.574 28 20 28H9c-1.592 0-3.056-1.228-3.333-2.796l-2.304-13.06c-.175-.992-.703-2.588-1.152-3.486L1 6.236C.607 5.451.607 4.635 1 4s1.122-1 2-1h22c.828 0 1.581.345 2.066.946s.662 1.411.486 2.22l-.189.871C30.008 7.236 31 9.464 31 11M20 24a1 1 0 0 0-1-1h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1m1-5a1 1 0 0 0-1-1h-2a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1m4.598-13.258c.047-.218.016-.411-.089-.541C25.404 5.072 25.224 5 25 5H3.088a.25.25 0 0 0-.226.357L4 7.764c.538 1.075 1.123 2.846 1.333 4.032L6.074 16h17.294zM29 11c-.007-.463-.173-2-2-2h-.064l-1.957 9H27c1.904 0 2-1.666 2-2z"/>
            </svg>
            <h3>Sur mesures</h3>
        </div>
        <div>
            <svg version="1.1" id="Uploaded to svgrepo.com" xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 32 32" xml:space="preserve">
                <path d="M16 30c-.46 0-.888-.206-1.174-.566L4.794 16.301a.5.5 0 1 1 .795-.607l10.026 13.125c.178.225.586.232.775-.007.108-.142 11.401-14.926 11.581-15.169.95-1.537 1.26-3.41.849-5.242-.592-2.643-2.778-4.76-5.44-5.268-2.538-.486-5.035.934-6.526 2.423a1.494 1.494 0 0 1-2.133 0c-.983-.981-1.992-1.686-2.997-2.093-1.025-.416-2.068-.526-3.104-.33-2.662.508-4.849 2.625-5.44 5.267a7.03 7.03 0 0 0 .869 5.273.5.5 0 1 1-.849.526c-1.11-1.792-1.464-3.929-.996-6.018.679-3.026 3.182-5.45 6.229-6.032 1.225-.233 2.459-.104 3.666.385 1.13.457 2.249 1.235 3.329 2.312a.497.497 0 0 0 .719 0c1.674-1.67 4.505-3.254 7.421-2.697 3.048.582 5.551 3.006 6.229 6.032.468 2.089.114 4.226-.996 6.018-.018.029-.039.063-11.621 15.227-.292.368-.72.574-1.18.574"/>
                <path class="open_een" d="M16 30c-.46 0-.888-.206-1.174-.566L4.794 16.301a.5.5 0 1 1 .795-.607l10.026 13.125c.178.225.586.232.775-.007.108-.142 11.401-14.926 11.581-15.169.95-1.537 1.26-3.41.849-5.242-.592-2.643-2.778-4.76-5.44-5.268-2.538-.486-5.035.934-6.526 2.423a1.494 1.494 0 0 1-2.133 0c-.983-.981-1.992-1.686-2.997-2.093-1.025-.416-2.068-.526-3.104-.33-2.662.508-4.849 2.625-5.44 5.267a7.03 7.03 0 0 0 .869 5.273.5.5 0 1 1-.849.526c-1.11-1.792-1.464-3.929-.996-6.018.679-3.026 3.182-5.45 6.229-6.032 1.225-.233 2.459-.104 3.666.385 1.13.457 2.249 1.235 3.329 2.312a.497.497 0 0 0 .719 0c1.674-1.67 4.505-3.254 7.421-2.697 3.048.582 5.551 3.006 6.229 6.032.468 2.089.114 4.226-.996 6.018-.018.029-.039.063-11.621 15.227-.292.368-.72.574-1.18.574"/>
            </svg>
            <h3>Avec passion</h3>
        </div>
    </section>
    <section class="socials">
        <h2>Venez découvrir mon monde !</h2>
        <div>
            <a href="https://tiktok.com/@larecette60" target="_blank" rel="noopener noreferrer" class="social-card">
                <img src="/images/borders/4862737.png" alt="" class="border-bg">
                <div class="social-content">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.9 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.59 0 1.15.18 1.62.5V9.46a6.33 6.33 0 0 0-1.62-.23A6.34 6.34 0 0 0 2.92 15.6a6.34 6.34 0 0 0 6.35 6.36 6.34 6.34 0 0 0 6.35-6.36v-6.7a7.55 7.55 0 0 0 4.22 1.3V6.69h-.25Z"/>
                    </svg>
                    <span>TikTok</span>
                </div>
            </a>
            <a href="https://instagram.com/larecette60" target="_blank" rel="noopener noreferrer" class="social-card">
                <img src="/images/borders/4862737.png" alt="" class="border-bg">
                <div class="social-content">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>
                    </svg>
                    <span>Instagram</span>
                </div>
            </a>
            <a href="https://facebook.com/larecette60" target="_blank" rel="noopener noreferrer" class="social-card">
                <img src="/images/borders/4862737.png" alt="" class="border-bg">
                <div class="social-content">
                    <svg viewBox="0 0 24 24" fill="currentColor" class="social-icon">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z"/>
                    </svg>
                    <span>Facebook</span>
                </div>
            </a>
        </div>
    </section>
    </main>

<style>
    .hero {
        position: relative;
        height: 100vh;
        overflow: hidden;
    }

    .hero::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
            to bottom,
            transparent 15%,
            var(--bg) 100%
        );
        pointer-events: none;
        z-index: 10;
    }
    main {
        min-height: 100vh;
    }
    .rail {
        position: absolute;
        width: 100%;
        overflow: visible;
        transition: transform 0.15s ease-out;
        will-change: transform;
    }
    .cloud {
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        opacity: 70%;
        position: relative;
        transition: opacity 0.3s;
        scale: 1.3;
        filter: blur(0.8px);
        -webkit-mask-image: radial-gradient(ellipse at center, black 55%, transparent 100%);
        mask-image: radial-gradient(ellipse at center, black 55%, transparent 100%);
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
    .info-visible {
        opacity: 1;
    }
    .info-title {
        font-family: 'Nickainley', cursive;
        font-size: 2.5em;
        color: var(--text);
        text-shadow: 0 2px 8px rgba(0,0,0,0.15);
        margin: 0;
    }
    .info-excerpt {
        font-size: 1.3em;
        color: var(--text);
        opacity: 1;
        margin: 0.3em 0 0;
    }
    section{
        background-color: var(--bg);
        display: flex;
        flex-direction: row;
        justify-content: center;
    }
    section > div{
        display: grid;
        width: 70%;
        place-items: center;
    }
    section > div > *{
        grid-area: 1 / 1;
    }
    .border-bg{
        width: 100%;
        height: 100%;
        object-fit: fill;
        opacity: 30%;
        pointer-events: none;
    }
    .about-text{
        display: flex;
        flex-direction: column;
        width: 70%;
        gap:5em;
        padding: 2em;
    }
    .infos{
        display: flex;
        flex-direction: row;
        justify-content: space-around ;
        flex-wrap: wrap;
        height:auto;
    }
    .infos > div {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width:20%;
        min-width:250px;
    }
    .infos > div > svg {
        fill: var(--secondary);
        height:300px;
    }
    .socials {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2rem;
        padding: 2rem;
        flex-wrap: wrap;
        text-align: center;
    }
    .socials > div {
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: 2rem;
        padding: 2rem;
        flex-wrap: wrap;
        width: 100%;
    }
    .social-card {
        display: grid;
        place-items: center;
        width: 280px;
        transition: scale 0.25s ease, translate 0.25s ease;
        text-decoration: none;
        color: inherit;
    }
    .social-card:hover {
        scale: 1.05;
        translate: 0 -4px;
    }
    .social-card:hover .border-bg {
        opacity: 50%;
    }
    .social-card > * {
        grid-area: 1 / 1;
    }
    .social-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        z-index: 1;
        color: var(--text);
    }
    .social-icon {
        width: 64px;
        height: 64px;
    }
    .social-content span {
        font-family: 'Nickainley', cursive;
        font-size: 1.5em;
    }
    :global {
        @keyframes cross-right {
            from { margin-left: -100%; }
            to   { margin-left: 100vw; }
        }
        @keyframes cross-left {
            from { margin-left: 100vw; }
            to   { margin-left: -100%; }
        }
        @keyframes float {
            0%, 100% { translate: 0 -6px; }
            50%      { translate: 0 6px; }
        }
        @keyframes breathe {
            0%, 100% { scale: 1; }
            50%      { scale: 1.04; }
        }
    }
</style>