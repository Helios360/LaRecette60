<script lang="ts">
	let { data }: { data: Record<string, never> } = $props();
</script>

<svelte:head>
	<title>Conditions Générales d'Utilisation | La Recette</title>
	<meta
		name="description"
		content="Conditions générales d'utilisation du site La Recette, pâtisserie artisanale dans l'Oise."
	/>
</svelte:head>

<main>
	<section class="legal">
		<h1>Conditions Générales d'Utilisation</h1>

		<h2>1. Objet</h2>
		<p>
			Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation du
			site internet <a href="https://www.larecette60.com">www.larecette60.com</a> édité par La Recette.
			En utilisant ce site, vous acceptez pleinement et sans réserve les présentes CGU.
		</p>

		<h2>2. Accès au site</h2>
		<p>
			Le site est accessible gratuitement à tout utilisateur disposant d'un accès à internet. La
			Recette se réserve le droit de modifier, interrompre ou suspendre l'accès au site pour des
			raisons de maintenance ou pour toute autre raison, sans préavis.
		</p>

		<h2>3. Contenu du site</h2>
		<p>
			Les informations présentées sur ce site sont fournies à titre indicatif et peuvent être
			modifiées à tout moment. La Recette s'efforce de garantir l'exactitude des informations, mais
			ne saurait être tenue responsable des erreurs, omissions ou inexactitudes.
		</p>

		<h2>4. Responsabilité</h2>
		<p>
			La Recette ne peut être tenue responsable des dommages directs ou indirects résultant de
			l'utilisation du site ou de l'impossibilité d'y accéder. L'utilisateur est seul responsable de
			l'usage qu'il fait des informations disponibles sur le site.
		</p>

		<h2>5. Liens hypertextes</h2>
		<p>
			Le site peut contenir des liens vers des sites tiers. La Recette n'exerce aucun contrôle sur
			ces sites et décline toute responsabilité quant à leur contenu ou à leurs pratiques.
		</p>

		<h2>6. Modification des CGU</h2>
		<p>
			La Recette se réserve le droit de modifier les présentes CGU à tout moment. Les utilisateurs
			sont invités à les consulter régulièrement.
		</p>

		<h2>7. Droit applicable</h2>
		<p>
			Les présentes CGU sont régies par le droit français. Tout litige relatif à leur interprétation
			ou exécution relève des tribunaux compétents de l'Oise.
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
