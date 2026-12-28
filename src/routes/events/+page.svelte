<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Evenements | La Recette</title>
	<meta
		name="description"
		content="Les événements et animations à venir de La Recette, pâtisserie artisanale dans l'Oise."
	/>
</svelte:head>

<main>
	<section class="events-page">
		<h1>Evenements</h1>
		<p class="coming-soon">Prochainement — ateliers, marchés et dégustations à venir.</p>
		<a href={resolve('/menu')} class="cta cta-light">Decouvrir la carte</a>
	</section>
</main>

<style>
	.events-page {
		padding: 6em 3em;
		max-width: 700px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 2em;
		align-items: center;
		text-align: center;
	}
	.events-page h1 {
		font-size: 4em;
	}
	.coming-soon {
		font-size: 1.3em;
		opacity: 0.8;
	}
</style>
