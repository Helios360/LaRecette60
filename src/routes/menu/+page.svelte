<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Carte | La Recette</title>
	<meta
		name="description"
		content="La carte de La Recette : number cakes, gâteaux à thèmes, petits fours sucrés et salés dans l'Oise."
	/>
</svelte:head>

<main>
	<section class="menu-page">
		<h1>Notre Carte</h1>
		<p class="coming-soon">
			La carte arrive bientôt. En attendant, découvrez nos créations sur les reseaux.
		</p>
		<a
			href="https://instagram.com/larecette_60"
			target="_blank"
			rel="noopener noreferrer"
			class="cta cta-light"
		>
			Voir sur Instagram
		</a>
	</section>
</main>

<style>
	.menu-page {
		padding: 6em 3em;
		max-width: 700px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2em;
		align-items: center;
		text-align: center;
	}
	.menu-page h1 {
		font-size: 4em;
	}
	.coming-soon {
		font-size: 1.3em;
		opacity: 0.8;
	}
</style>
