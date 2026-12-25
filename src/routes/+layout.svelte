<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { page } from '$app/state';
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
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="shortcut icon" href={favicon} />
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
		<div>
			<h1>LaRecette</h1>
			<p>Bienvenue dans un monde de douceur<br /> et de gourmandises</p>
		</div>
	</div>
	<nav>
		<a href="/menu">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
				<path
					d="M262.912 267.307c0-24.064 9.899-49.835 23.381-74.368 13.696-24.832 32.086-50.048 51.072-73.43l2.347-2.389a16 16 0 0 1 21.419 1.195c13.013 13.141 29.269 30.464 44.16 48.64 14.762 17.962 28.928 37.76 37.034 55.765a15.957 15.957 0 1 1-29.184 13.099c-6.314-14.08-18.346-31.232-32.597-48.64-9.643-11.734-20.053-23.083-29.653-33.238-13.995 18.176-26.752 36.694-36.566 54.486-12.586 22.784-19.413 42.88-19.413 58.88 0 12.074 2.603 19.285 5.547 23.68a24.9 24.9 0 0 0 12.373 9.386c12.032 4.694 26.581 3.755 40.064 3.755 15.019 0 29.91-.725 42.112-2.688 6.101-.981 11.179-2.219 15.061-3.627a19 19 0 0 0 6.4-3.328 16 16 0 0 1 22.528 22.656c-5.12 5.12-11.733 8.491-17.962 10.752-6.4 2.347-13.654 4.011-20.907 5.206a310 310 0 0 1-47.232 2.986c-9.941 0-32.427 1.536-51.541-5.845a56.83 56.83 0 0 1-27.52-21.504c-7.254-10.88-10.923-24.704-10.923-41.43"
				/>
				<path
					d="M411.179 267.307c0-24.064 9.898-49.835 23.381-74.368 13.696-24.832 32.085-50.048 51.072-73.43l2.39-2.389a16 16 0 0 1 21.418 1.195c26.368 26.666 63.104 72.661 78.55 107.648a16 16 0 0 1-29.227 12.97c-11.094-25.173-36.822-59.434-59.734-84.864a437 437 0 0 0-36.437 54.358c-12.587 22.784-19.413 42.88-19.413 58.88 0 10.538 2.474 17.152 5.461 21.461 2.987 4.395 7.296 7.595 12.97 10.027 12.118 5.12 27.307 5.333 39.553 5.333 15.018 0 30.506-1.024 43.306-3.328 6.4-1.152 11.734-2.56 15.872-4.181a20.7 20.7 0 0 0 6.742-3.627 16 16 0 1 1 23.04 22.187 50.35 50.35 0 0 1-18.347 11.306c-6.57 2.56-13.995 4.438-21.59 5.803-15.274 2.773-32.81 3.84-49.023 3.84-11.222 0-33.024.213-52.054-7.893a60.67 60.67 0 0 1-26.88-21.334c-7.253-10.538-11.093-23.765-11.093-39.594z"
				/>
				<path
					d="M707.755 267.307c0-20.267-8.192-42.027-21.931-64.171-10.624-17.11-24.107-33.707-38.4-49.195-13.995 18.176-26.752 36.694-36.565 54.486-12.587 22.784-19.414 42.88-19.414 58.88 0 12.501 2.688 19.882 5.632 24.32a23.9 23.9 0 0 0 12.16 9.301c12.075 4.48 26.326 3.2 40.192 3.2 12.886 0 23.126-.384 31.403-1.536 8.277-1.195 13.525-2.987 16.939-5.12 4.992-3.072 9.941-9.13 9.984-30.165m32 0c0 25.344-6.144 45.696-25.216 57.429a75.35 75.35 0 0 1-29.227 9.515c-10.539 1.493-22.613 1.877-35.84 1.877-9.557 0-32.341 1.877-51.456-5.248a55.77 55.77 0 0 1-27.648-21.547c-7.253-11.008-10.923-25.002-10.923-42.026 0-24.064 9.899-49.835 23.424-74.368 13.654-24.832 32.043-50.048 51.03-73.43l2.389-2.389a16 16 0 0 1 21.419 1.195c19.626 19.882 39.893 43.05 55.338 67.925 15.36 24.747 26.71 52.48 26.71 81.067"
				/>
				<path
					d="M810.667 437.248c0-42.667-42.667-85.333-85.334-85.333v-32c31.744 0 60.8 15.53 81.28 36.053 20.48 20.48 36.054 49.493 36.054 81.28v128a32 32 0 0 1-32 32H213.333a32 32 0 0 1-32-32v-128c0-31.744 15.531-60.8 36.054-81.28 20.48-20.48 49.536-36.053 81.28-36.053v32c-42.667 0-85.334 42.666-85.334 85.333v128h597.334zm-85.334-117.333v32H298.667v-32z"
				/>
				<path
					d="M619.264 419.925c46.933 5.035 63.232 45.782 93.867 54.571 32.682 9.344 97.536-3.115 97.536-37.248 0-42.667-42.667-85.333-85.334-85.333v-32c31.744 0 60.8 15.53 81.28 36.053 20.48 20.48 36.054 49.493 36.054 81.28 0 19.883-9.814 35.2-21.462 45.483a102.1 102.1 0 0 1-37.674 20.053c-25.003 7.68-55.808 9.173-79.19 2.517a95.8 95.8 0 0 1-33.536-18.389 293 293 0 0 1-11.776-10.07c-3.669-3.285-6.826-6.143-10.069-8.874-12.245-10.325-22.912-16.555-39.51-16.555-17.365 0-27.733 6.016-43.775 16.299-16.214 10.41-39.68 26.368-75.435 25.685-30.72-.554-56.49-9.77-78.805-17.109-22.87-7.51-45.355-14.421-75.52-16.043-27.734-1.493-52.992 7.04-76.8 14.464a242 242 0 0 1-17.579 4.907 71.3 71.3 0 0 1-20.907 2.005 41.64 41.64 0 0 1-29.44-14.762 45.82 45.82 0 0 1-9.856-29.611c0-31.744 15.531-60.8 36.054-81.28 20.48-20.48 49.536-36.053 81.28-36.053v32c-42.667 0-85.334 42.666-85.334 85.333 0 34.133 55.211-12.715 124.331-8.96 64.768 3.499 98.816 28.757 143.957 32.64l9.216.512c49.963.939 64-42.027 118.614-42.027zm106.07-100.01v32H298.666v-32zM896 682.667c0-42.667-42.667-85.334-85.333-85.334v-32c31.744 0 60.8 15.531 81.28 36.054 20.48 20.48 36.053 49.536 36.053 81.28V896a32 32 0 0 1-32 32H128a32 32 0 0 1-32-32V682.667c0-31.744 15.53-60.8 36.053-81.28 20.48-20.48 49.536-36.054 81.28-36.054v32C170.667 597.333 128 640 128 682.667V896h768zm-85.333-117.334v32H213.333v-32z"
				/>
				<path
					d="M511.573 714.965c43.606 0 78.507 21.035 104.022 36.608 13.738 8.363 24.405 15.019 34.858 19.883 10.07 4.65 17.579 6.4 23.894 6.187l.896 32-4.907-.043c-50.219-2.432-93.781-62.635-158.72-62.635-67.115 0-67.115 61.91-143.787 68.566-74.24 6.4-53.76-48.043-125.44-51.414l-7.253-.17C154.88 763.947 128 853.333 128 896h768c0-41.301-28.672-121.643-73.387-126.635l-4.352-.256c-42.666 0-90.666 39.04-143.018 40.534l-.896-32c19.328-.555 39.082-8.107 63.701-18.347 21.675-9.088 51.03-22.187 80.213-22.187 21.931 0 39.979 9.899 53.462 22.016 13.312 12.032 23.68 27.478 31.573 42.795C918.826 832.213 928 868.907 928 896a32 32 0 0 1-32 32H128a32 32 0 0 1-32-32c0-26.453 7.979-65.365 28.075-98.603 20.778-34.304 56.661-65.45 111.104-65.45 24.106 0 42.965 4.437 58.709 12.672 15.232 7.978 25.344 18.56 31.787 25.088 6.954 7.082 9.984 9.728 13.866 11.52 3.414 1.578 10.326 3.754 25.558 2.432 27.306-2.39 39.808-13.27 56.704-28.587 18.346-16.64 43.093-40.107 89.77-40.107m-299.05-102.997a16 16 0 1 1 3.968 31.744 38.9 38.9 0 0 0-10.582 3.84c-5.034 2.56-10.666 6.059-16 10.24-11.392 8.96-18.602 18.603-20.053 26.112a16 16 0 1 1-31.403-6.059c3.627-19.029 18.347-34.816 31.702-45.226a128.4 128.4 0 0 1 21.546-13.696 68.3 68.3 0 0 1 20.822-6.955"
				/>
			</svg>
			<p>Carte</p>
		</a>
		<a href="/events">
			<svg viewBox="0 0 14 14" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
				<path
					d="M5.715 4.48a.41.41 0 0 0 .405-.404.41.41 0 0 0-.405-.405.41.41 0 0 0-.405.405.41.41 0 0 0 .405.405m4.677 3.321a.41.41 0 0 0-.405.405.41.41 0 0 0 .405.405.407.407 0 0 0 .405-.405.41.41 0 0 0-.405-.405m-.303-5.204a.41.41 0 0 0 .405-.405.406.406 0 0 0-.692-.286.41.41 0 0 0 0 .573.4.4 0 0 0 .287.118m-.651 1.886a.404.404 0 0 0 .573 0l2.673-2.672a.405.405 0 1 0-.573-.573L9.438 3.91a.405.405 0 0 0 0 .572m2.083.703L8.179 7.191a.405.405 0 0 0 .417.694l3.341-2.004a.405.405 0 1 0-.416-.695m-5.363.684a.403.403 0 0 0 .562-.112l2.673-4.01a.405.405 0 1 0-.674-.448L6.046 5.309a.405.405 0 0 0 .112.561m2.394-.607-.197-.398-.196.398-.44.064.318.31-.075.437.393-.206.393.206-.075-.437.318-.31zM13 4.118l-.44-.064-.195-.398-.197.398-.439.064.318.31-.075.437.393-.206.392.206-.075-.437zM6.023 2.733l.393-.207.393.207-.075-.437.317-.31-.439-.064-.196-.398-.197.398-.439.064.318.31zM3.768 9.709a.406.406 0 0 0-.287.69.41.41 0 0 0 .573 0 .407.407 0 0 0-.286-.691M4.78 9.64a.41.41 0 0 0 .405.405.41.41 0 0 0 .405-.405.41.41 0 0 0-.405-.405.406.406 0 0 0-.405.405m-.473-2.363a.41.41 0 0 0 .405.405.406.406 0 0 0 0-.81.41.41 0 0 0-.405.405m2.295 2.295a.41.41 0 0 0 .406-.405.406.406 0 0 0-.692-.286.41.41 0 0 0 0 .573.4.4 0 0 0 .286.118M4.24 8.291a.4.4 0 0 0-.286.118.41.41 0 0 0 0 .573.41.41 0 0 0 .573 0 .407.407 0 0 0 0-.573.4.4 0 0 0-.287-.118m1.418.337a.41.41 0 0 0 .405-.405.408.408 0 0 0-.691-.287.407.407 0 0 0 0 .574.4.4 0 0 0 .286.118m-.895-3.762a.405.405 0 0 0-.66.13l-3.071 7.323a.405.405 0 0 0 .53.53l7.323-3.071a.405.405 0 0 0 .13-.66zM2.16 11.72l2.455-5.855 3.4 3.4z"
				/>
			</svg>
			<p>Evenements</p>
		</a>
		<a href="/about">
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
		<a href="/mentions-legales">Mentions Légales</a>
		<a href="/cgu">Conditions Générales d'utilisations</a>
		<a href="/cgv">Conditions Générales de ventes</a>
	</div>
</footer>

<style>
	header {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		padding: 2em 3em;
	}
	.title {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 1.5em;
	}
	.logo {
		width: 80px;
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
		fill: var(--text);
		width: 80px;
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
		margin-top: 6em;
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
		color: var(--text);
		opacity: 0.8;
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
		border: 2px solid var(--text);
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
