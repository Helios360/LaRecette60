<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>A propos | La Recette</title>
	<meta
		name="description"
		content="Découvrez La Recette, pâtisserie artisanale dans l'Oise. Faits main, ingrédients de qualité, décors sur mesure."
	/>
</svelte:head>

<main>
	<section class="about-page">
		<h1>A propos</h1>
		<p>
			À La Recette, chaque pâtisserie est faite avec passion et souci du détail. J'accorde une
			attention particulière aux décors faits main, la partie la plus créative et joyeuse de mon
			travail. Je choisis des ingrédients de qualité, adaptables à vos envies, pour vous garantir
			des saveurs qui vous ressemblent.
		</p>
		<p>
			Toujours à l'écoute, je prends le temps de comprendre vos demandes afin de créer des douceurs
			uniques, pour vos occasions spéciales ou simplement pour le plaisir.
		</p>
		<a href={resolve('/menu')} class="cta cta-light">Decouvrir la carte</a>
	</section>
</main>

<style>
	.about-page {
		padding: 6em 3em;
		max-width: 700px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2em;
		align-items: center;
		text-align: center;
	}
	.about-page h1 {
		font-size: 4em;
	}
	.about-page p {
		font-size: 1.2em;
		line-height: 1.8;
	}
</style>
