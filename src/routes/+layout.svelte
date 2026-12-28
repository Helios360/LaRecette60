<script lang="ts">
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import CloudCurtain from '#lib/components/cloud-curtain.svelte';

	let { children }: LayoutProps = $props();
	let canonical = $derived(
		`https://www.larecette60.com${page.url.pathname === '/' ? '/' : page.url.pathname.replace(/\/$/, '')}`
	);
</script>

<svelte:head>
	<title>Pâtisseries artisanales dans l'Oise | La Recette</title>
	<meta
		name="description"
		content="Pâtisseries artisanales dans l'Oise : number cakes, gâteaux à thèmes, petits fours sucrés/salés. Ingrédients de qualité et décors faits main. Commandez en ligne."
	/>
	<link rel="canonical" href={canonical} />
	<meta name="author" content="La Recette" />
	<meta
		name="keywords"
		content="La recette, Larecette, larecette60, patisserie, oise, compiegne, gourmandises, number cake, cake topper, gateaux a themes, petits fours, artisan, salé, sucré"
	/>

	<link href="/app.css" rel="stylesheet" />
	<link rel="icon" type="image/webp" href="/larecette.webp" />
	<link rel="shortcut icon" href="/larecette.webp" />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="fr_FR" />
	<meta property="og:site_name" content="La Recette" />
	<meta property="og:title" content="Pâtisseries artisanales dans l'Oise | La Recette" />
	<meta
		property="og:description"
		content="Pâtisseries artisanales dans l'Oise : number cakes, gâteaux à thèmes, petits fours sucrés/salés. Ingrédients de qualité et décors faits main. Commandez en ligne."
	/>
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="https://www.larecette60.com/images/larecette.webp" />
	<meta property="og:image:alt" content="La Recette — pâtisseries artisanales" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Pâtisseries artisanales dans l'Oise | La Recette" />
	<meta
		name="twitter:description"
		content="Pâtisseries artisanales dans l'Oise : number cakes, gâteaux à thèmes, petits fours sucrés/salés. Ingrédients de qualité et décors faits main. Commandez en ligne."
	/>
	<meta name="twitter:image" content="https://www.larecette60.com/images/larecette.webp" />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- JSON-LD structured data, safe static content -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Bakery',
		name: 'La Recette',
		url: 'https://www.larecette60.com',
		image: 'https://www.larecette60.com/images/larecette.webp',
		description:
			"Pâtisseries artisanales dans l'Oise : number cakes, gâteaux à thèmes, petits fours sucrés/salés. Ingrédients de qualité et décors faits main. Commandez en ligne.",
		priceRange: '€€',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Canny-sur-Matz',
			addressRegion: 'Oise',
			addressCountry: 'FR'
		},
		areaServed: { '@type': 'AdministrativeArea', name: 'Oise' },
		sameAs: [
			'https://www.facebook.com/larecette60/',
			'https://www.instagram.com/larecette_60',
			'https://www.tiktok.com/@larecette60'
		]
	})}</` + `script>`}
</svelte:head>

<header>
	<div class="title">
		<img src="/larecette.webp" alt="La Recette" class="logo" />
		<h1>LaRecette</h1>
	</div>
	<nav>
		<a href={resolve('/menu')}>
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M22 22.75H2c-.41 0-.75-.34-.75-.75s.34-.75.75-.75h20c.41 0 .75.34.75.75s-.34.75-.75.75"
				/>
				<path
					d="M20.89 22.75c-.41 0-.75-.34-.75-.75v-9c0-1.24-1.16-2.25-2.58-2.25H6.44c-1.42 0-2.58 1.01-2.58 2.25v9c0 .41-.34.75-.75.75s-.75-.34-.75-.75v-9c0-2.07 1.83-3.75 4.08-3.75h11.11c2.25 0 4.08 1.68 4.08 3.75v9a.74.74 0 0 1-.74.75"
				/>
				<path
					d="M18.44 10.75c-.41 0-.75-.34-.75-.75V7.17c0-.78-.75-1.42-1.66-1.42H7.98c-.92 0-1.66.64-1.66 1.42V10c0 .41-.34.75-.75.75s-.76-.34-.76-.75V7.17c0-1.61 1.42-2.92 3.16-2.92h8.05c1.74 0 3.16 1.31 3.16 2.92V10a.74.74 0 0 1-.74.75m-1.11 7a2.1 2.1 0 0 1-2.1-2.1v-.31c0-.33-.27-.6-.6-.6s-.6.27-.6.6v.31a2.1 2.1 0 1 1-4.2 0v-.31c0-.33-.27-.6-.6-.6s-.6.27-.6.6v.31a2.1 2.1 0 1 1-4.2 0v-.33c0-.32-.26-.59-.59-.6h-.37a.755.755 0 0 1-.74-.76c.01-.41.34-.74.75-.74h.38c1.14.02 2.07.96 2.07 2.1v.33c0 .33.27.6.6.6s.6-.27.6-.6v-.31a2.1 2.1 0 1 1 4.2 0v.31c0 .33.27.6.6.6s.6-.27.6-.6v-.31a2.1 2.1 0 1 1 4.2 0v.31c0 .33.27.6.6.6s.6-.27.6-.6v-.31c0-1.16.94-2.1 2.1-2.1h.45c.41 0 .75.34.75.75s-.34.75-.75.75h-.45c-.33 0-.6.27-.6.6v.31a2.1 2.1 0 0 1-2.1 2.1"
				/>
				<path
					d="M8 5.75c-.41 0-.75-.34-.75-.75V3c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75m8 0c-.41 0-.75-.34-.75-.75V3c0-.41.34-.75.75-.75s.75.34.75.75v2c0 .41-.34.75-.75.75m-4 0c-.41 0-.75-.34-.75-.75V2c0-.41.34-.75.75-.75s.75.34.75.75v3c0 .41-.34.75-.75.75"
				/>
			</svg>
			<p>Carte</p>
		</a>
		<a href={resolve('/events')}>
			<svg viewBox="0 0 14 14" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M5.715 4.48a.41.41 0 0 0 .405-.404.41.41 0 0 0-.405-.405.41.41 0 0 0-.405.405.41.41 0 0 0 .405.405m4.677 3.321a.41.41 0 0 0-.405.405.41.41 0 0 0 .405.405.407.407 0 0 0 .405-.405.41.41 0 0 0-.405-.405m-.303-5.204a.41.41 0 0 0 .405-.405.406.406 0 0 0-.692-.286.41.41 0 0 0 0 .573.4.4 0 0 0 .287.118m-.651 1.886a.404.404 0 0 0 .573 0l2.673-2.672a.405.405 0 1 0-.573-.573L9.438 3.91a.405.405 0 0 0 0 .572m2.083.703L8.179 7.191a.405.405 0 0 0 .417.694l3.341-2.004a.405.405 0 1 0-.416-.695m-5.363.684a.403.403 0 0 0 .562-.112l2.673-4.01a.405.405 0 1 0-.674-.448L6.046 5.309a.405.405 0 0 0 .112.561m2.394-.607-.197-.398-.196.398-.44.064.318.31-.075.437.393-.206.393.206-.075-.437.318-.31zM13 4.118l-.44-.064-.195-.398-.197.398-.439.064.318.31-.075.437.393-.206.392.206-.075-.437zM6.023 2.733l.393-.207.393.207-.075-.437.317-.31-.439-.064-.196-.398-.197.398-.439.064.318.31zM3.768 9.709a.406.406 0 0 0-.287.69.41.41 0 0 0 .573 0 .407.407 0 0 0-.286-.691M4.78 9.64a.41.41 0 0 0 .405.405.41.41 0 0 0 .405-.405.41.41 0 0 0-.405-.405.406.406 0 0 0-.405.405m-.473-2.363a.41.41 0 0 0 .405.405.406.406 0 0 0 0-.81.41.41 0 0 0-.405.405m2.295 2.295a.41.41 0 0 0 .406-.405.406.406 0 0 0-.692-.286.41.41 0 0 0 0 .573.4.4 0 0 0 .286.118M4.24 8.291a.4.4 0 0 0-.286.118.41.41 0 0 0 0 .573.41.41 0 0 0 .573 0 .407.407 0 0 0 0-.573.4.4 0 0 0-.287-.118m1.418.337a.41.41 0 0 0 .405-.405.408.408 0 0 0-.691-.287.407.407 0 0 0 0 .574.4.4 0 0 0 .286.118m-.895-3.762a.405.405 0 0 0-.66.13l-3.071 7.323a.405.405 0 0 0 .53.53l7.323-3.071a.405.405 0 0 0 .13-.66zM2.16 11.72l2.455-5.855 3.4 3.4z"
				/>
			</svg>
			<p>Evenements</p>
		</a>
		<a href={resolve('/about')}>
			<svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M256 42.667C138.18 42.667 42.667 138.179 42.667 256c0 117.82 95.513 213.334 213.333 213.334 117.822 0 213.334-95.513 213.334-213.334S373.822 42.667 256 42.667m0 384c-94.105 0-170.666-76.561-170.666-170.667S161.894 85.334 256 85.334c94.107 0 170.667 76.56 170.667 170.666S350.107 426.667 256 426.667m26.714-256c0 15.468-11.262 26.667-26.497 26.667-15.851 0-26.837-11.2-26.837-26.963 0-15.15 11.283-26.37 26.837-26.37 15.235 0 26.497 11.22 26.497 26.666m-48 64h42.666v128h-42.666z"
				/>
			</svg>
			<p>A propos</p>
		</a>
	</nav>
</header>

{@render children()}

<div class="content-fade"></div>

<CloudCurtain />

<footer>
	<div class="footer-logo">
		<img src="/larecette.webp" alt="La Recette" class="logo" />
		<div>
			<h2>LaRecette</h2>
			<p>Pâtisseries artisanales dans l'Oise</p>
		</div>
	</div>
	<div class="footer-socials">
		<h3>Réseaux sociaux</h3>
		<div class="social-links">
			<a
				href="https://www.facebook.com/larecette60/"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Facebook"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
					<path
						d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z"
					/>
				</svg>
				<span>Facebook</span>
			</a>
			<a
				href="https://www.instagram.com/larecette_60"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Instagram"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
					<path
						d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
					/>
				</svg>
				<span>Instagram</span>
			</a>
			<a
				href="https://www.tiktok.com/@larecette60"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="TikTok"
			>
				<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
					<path
						d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.9 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.59 0 1.15.18 1.62.5V9.46a6.33 6.33 0 0 0-1.62-.23A6.34 6.34 0 0 0 2.92 15.6a6.34 6.34 0 0 0 6.35 6.36 6.34 6.34 0 0 0 6.35-6.36v-6.7a7.55 7.55 0 0 0 4.22 1.3V6.69h-.25Z"
					/>
				</svg>
				<span>TikTok</span>
			</a>
		</div>
	</div>
	<div class="footer-mentions">
		<a href={resolve('/mentions-legales')}>Mentions Légales</a>
		<a href={resolve('/cgu')}>Conditions Générales d'utilisations</a>
		<a href={resolve('/cgv')}>Conditions Générales de ventes</a>
	</div>
</footer>

<style>
	header {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding: 2em 3em;
		overflow: hidden;
	}
	.title {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 1.5em;
	}
	.logo {
		width: 120px;
		height: auto;
		border-radius: 50%;
	}
	nav {
		display: flex;
		flex-direction: row;
		gap: 4em;
		align-items: center;
	}
	nav > a {
		font-size: 0.8em;
		display: flex;
		flex-direction: column;
		align-items: center;
		font-weight: 500;
		gap: 0.5rem;
	}
	nav > a > svg {
		fill: currentColor;
		width: 45px;
	}
	.content-fade {
		height: 10vh;
		background: linear-gradient(to bottom, var(--bg), transparent);
	}
	footer {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: flex-start;
		padding: 4em 3em 2em;
		gap: 2em;
		flex-wrap: wrap;
		border-top: 2px solid var(--primary);
	}
	.footer-logo {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 1.5em;
	}
	.footer-logo .logo {
		width: 100px;
		height: auto;
		border-radius: 50%;
	}
	.footer-logo h2 {
		font-size: 3em;
		margin-bottom: 0.3em;
	}
	.footer-logo p {
		font-size: 1em;
		opacity: 0.8;
	}
	.footer-socials {
		text-align: center;
	}
	.footer-socials .social-links {
		justify-content: center;
	}
	.footer-socials h3 {
		font-size: 1.8em;
		margin-bottom: 0.8em;
	}
	.social-links {
		display: flex;
		flex-direction: row;
		gap: 1.5em;
	}
	.social-links a {
		display: flex;
		align-items: center;
		gap: 0.5em;
		font-size: 1em;
		padding: 0.5em 1em;
		border: 2px solid #ffffff;
		transition: all 0.2s ease;
	}
	.social-links a:hover {
		translate: -2px -2px;
		box-shadow: 3px 3px 0 0 var(--primary);
		border-color: var(--primary);
	}
	.social-links svg {
		flex-shrink: 0;
	}
	.footer-mentions {
		display: flex;
		flex-direction: column;
		gap: 0.6em;
	}
	.footer-mentions a {
		font-size: 0.9em;
		opacity: 0.7;
		transition: opacity 0.2s ease;
	}
	.footer-mentions a:hover {
		opacity: 1;
	}
</style>
