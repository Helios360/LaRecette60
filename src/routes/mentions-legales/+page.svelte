<script lang="ts">
	let { data }: { data: Record<string, never> } = $props();
</script>

<svelte:head>
	<title>Mentions Légales | La Recette</title>
	<meta
		name="description"
		content="Mentions légales de La Recette, pâtisserie artisanale dans l'Oise."
	/>
</svelte:head>

<main>
	<section class="legal">
		<h1>Mentions Légales</h1>

		<h2>Éditeur du site</h2>
		<p>
			<strong>La Recette</strong><br />
			Pâtisserie artisanale<br />
			Canny-sur-Matz, Oise<br />
			Email : contact@larecette60.com
		</p>

		<h2>Directeur de la publication</h2>
		<p>Le responsable de la publication est la personne morale ou physique qui édite le site.</p>

		<h2>Hébergement</h2>
		<p>
			Le site est hébergé par Infomaniak Network SA<br />
			Rue Eugène-Marziano 25, 1227 Genève, Suisse<br />
			Site web :
			<a href="https://www.infomaniak.com" target="_blank" rel="noopener noreferrer">
				www.infomaniak.com
			</a>
		</p>

		<h2>Propriété intellectuelle</h2>
		<p>
			L'ensemble du contenu du site (textes, images, vidéos, logos, etc.) est la propriété exclusive
			de La Recette, sauf mention contraire. Toute reproduction, distribution, modification ou
			utilisation sans autorisation préalable est interdite.
		</p>

		<h2>Données personnelles</h2>
		<p>
			Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un
			droit d'accès, de rectification et de suppression des données vous concernant. Pour exercer
			ces droits, contactez-nous à l'adresse email indiquée ci-dessus.
		</p>

		<h2>Cookies</h2>
		<p>
			Ce site peut utiliser des cookies nécessaires à son fonctionnement. Aucun cookie publicitaire
			ou de traçage tiers n'est utilisé sans votre consentement explicite.
		</p>
	</section>
</main>

<style>
	main {
		padding: 6em 3em;
		max-width: 800px;
		margin: 0 auto;
	}
	.legal h1 {
		font-size: 4em;
		margin-bottom: 1em;
	}
	.legal h2 {
		font-size: 2em;
		margin-top: 2em;
		margin-bottom: 0.5em;
	}
	.legal p {
		font-size: 1.2em;
		line-height: 1.6;
		margin-bottom: 1em;
	}
	.legal a {
		color: var(--primary);
		text-decoration: underline;
	}
	.legal a:hover {
		opacity: 0.8;
	}
</style>
