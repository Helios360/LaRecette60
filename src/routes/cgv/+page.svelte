<script lang="ts">
	let { data }: { data: Record<string, never> } = $props();
</script>

<svelte:head>
	<title>Conditions Générales de Vente | La Recette</title>
	<meta
		name="description"
		content="Conditions générales de vente de La Recette, pâtisserie artisanale dans l'Oise."
	/>
</svelte:head>

<main>
	<section class="legal">
		<h1>Conditions Générales de Vente</h1>

		<h2>1. Champ d'application</h2>
		<p>
			Les présentes Conditions Générales de Vente (CGV) régissent les ventes de produits pâtissiers
			réalisées par La Recette auprès de ses clients. Toute commande implique l'acceptation sans
			réserve des présentes CGV.
		</p>

		<h2>2. Produits et prix</h2>
		<p>
			Les produits proposés à la vente sont ceux présentés sur le site. Les prix sont indiqués en
			euros, toutes taxes comprises. La Recette se réserve le droit de modifier ses prix à tout
			moment, les produits étant facturés au tarif en vigueur lors de la validation de la commande.
		</p>

		<h2>3. Commande</h2>
		<p>
			La commande est validée après acceptation du paiement. Un email de confirmation est envoyé au
			client. La Recette se réserve le droit d'annuler toute commande en cas de litige ou
			d'impossibilité de réaliser la prestation.
		</p>

		<h2>4. Paiement</h2>
		<p>
			Le paiement s'effectue au moment de la commande. Les moyens de paiement acceptés sont ceux
			indiqués lors du processus de commande. Les transactions sont sécurisées.
		</p>

		<h2>5. Livraison et retrait</h2>
		<p>
			Les modalités de livraison ou de retrait des produits sont précisées lors de la commande. La
			Recette s'engage à respecter les délais annoncés, mais ne saurait être tenue responsable des
			retards indépendants de sa volonté.
		</p>

		<h2>6. Droit de rétractation</h2>
		<p>
			Conformément à l'article L221-28 du Code de la consommation, le droit de rétractation ne
			s'applique pas aux biens périssables (produits alimentaires). Les produits commandés sont
			fabriqués sur commande et ne peuvent être repris ou échangés, sauf défaut constaté.
		</p>

		<h2>7. Réclamations</h2>
		<p>
			Toute réclamation concernant une commande doit être adressée par email dans les 24 heures
			suivant la réception ou le retrait des produits. La Recette s'engage à traiter les
			réclamations dans les meilleurs délais.
		</p>

		<h2>8. Données personnelles</h2>
		<p>
			Les informations collectées lors de la commande sont nécessaires au traitement de celle-ci.
			Conformément au RGPD, le client dispose d'un droit d'accès, de rectification et de suppression
			de ses données.
		</p>

		<h2>9. Droit applicable</h2>
		<p>
			Les présentes CGV sont régies par le droit français. Tout litige relève des tribunaux
			compétents de l'Oise.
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
</style>
