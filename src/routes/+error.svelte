<script lang="ts">
    import { page } from "$app/state";
    import Hero from "$lib/components/hero.svelte";
    let data = $props();
</script>
<svelte:head>
    <title>{page.status} — La Recette</title>
    <meta name="robots" content="noindex">
</svelte:head>
<Hero title={String(page.status)} subtitle={page.error?.message ?? ''}/>
