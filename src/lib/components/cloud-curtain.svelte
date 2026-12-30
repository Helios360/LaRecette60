<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { onMount } from 'svelte';

	interface CurtainCloud {
		id: number;
		src: string;
		x: number;
		y: number;
		size: number;
		rotation: number;
		side: 'left' | 'right';
		delay: number;
		opacity: number;
	}

	const cloudSrcs = [
		'/images/clouds/1.png',
		'/images/clouds/2.png',
		'/images/clouds/3.png',
		'/images/clouds/4.webp',
		'/images/clouds/5.webp',
		'/images/clouds/6.webp',
		'/images/clouds/7.webp'
	];

	let showCurtain = $state(true);
	let curtainOpen = $state(false);
	let navigating = $state(false);
	let initial = $state(true);

	function generateClouds(): CurtainCloud[] {
		const clouds: CurtainCloud[] = [];
		const cols = 6;
		const rows = 6;
		const cellW = 100 / cols;
		const cellH = 100 / rows;
		let id = 0;
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (r > 0 && r < rows - 1 && c > 0 && c < cols - 1 && Math.random() > 0.9) continue;
				clouds.push({
					id: id++,
					src: cloudSrcs[Math.floor(Math.random() * cloudSrcs.length)],
					x: c * cellW + Math.random() * cellW,
					y: r * cellH + Math.random() * cellH,
					size: 150 + Math.random() * 1600,
					rotation: (Math.random() - 0.5) * 30,
					side: Math.random() < 0.5 ? 'left' : 'right',
					delay: Math.random() * 120,
					opacity: 0.4 + Math.random() * 0.4
				});
			}
		}
		return clouds;
	}

	let curtainClouds = $state<CurtainCloud[]>([]);

	// Initial load: generate clouds, animate open after a delay
	onMount(() => {
		curtainClouds = generateClouds();
	});

	onNavigate(() => {
		initial = false;
		navigating = true;
		curtainClouds = generateClouds();
		showCurtain = true;
		curtainOpen = false;

		// Return a cleanup — SvelteKit calls this after navigation completes,
		// avoiding any deadlock from awaiting navigation.complete inside the callback.
		return () => {
			// Double rAF: first paints the new page + initial translate: 0 0,
			// second triggers the CSS transition to scatter the clouds.
			requestAnimationFrame(() => {
				requestAnimationFrame(() => {
					curtainOpen = true;
				});
			});
		};
	});
</script>

{#if showCurtain}
	<div
		class={{ 'curtain-overlay': true, open: curtainOpen, initial }}
		onanimationend={() => {
			initial = false;
			if (!navigating) {
				showCurtain = false;
				curtainOpen = false;
			}
		}}
		ontransitionend={() => {
			if (navigating) {
				showCurtain = false;
				curtainOpen = false;
				navigating = false;
			}
		}}
	>
		{#each curtainClouds as cloud (cloud.id)}
			<div
				class={{
					'curtain-cloud': true,
					left: cloud.side === 'left',
					right: cloud.side === 'right',
					open: curtainOpen,
					initial
				}}
				style="
					left: {cloud.x}%;
					top: {cloud.y}%;
					width: {cloud.size}px;
					height: {cloud.size * 0.55}px;
					rotate: {cloud.rotation}deg;
					opacity: {cloud.opacity};
					transition-delay: {cloud.delay}ms;
					background-image: url('{cloud.src}');
				"
			></div>
		{/each}
	</div>
{/if}

<style>
	.curtain-overlay {
		position: fixed;
		inset: 0;
		z-index: 9999;
		pointer-events: none;
		background-image: url('/images/cloud-background.png');
		background-size: cover;
		background-position: center;
		opacity: 1;
		transition: opacity 1.2s ease-out;
	}
	.curtain-overlay.open {
		opacity: 0;
	}
	.curtain-overlay.initial {
		animation: curtain-fade 1.2s ease-out 0.5s forwards;
	}

	@keyframes curtain-fade {
		0% { opacity: 1; }
		100% { opacity: 0; }
	}

	.curtain-cloud {
		position: absolute;
		background-size: contain;
		background-position: center;
		background-repeat: no-repeat;
		filter: blur(0.8px);
		transition: translate 1.2s cubic-bezier(0.4, 0, 0.2, 1);
		will-change: translate;
	}

	.curtain-cloud.left { translate: 0 0; }
	.curtain-cloud.left.open { translate: -120vw 0; }
	.curtain-cloud.right { translate: 0 0; }
	.curtain-cloud.right.open { translate: 120vw 0; }

	.curtain-cloud.left.initial {
		animation: cloud-scatter-left 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards;
	}
	.curtain-cloud.right.initial {
		animation: cloud-scatter-right 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards;
	}

	@keyframes cloud-scatter-left {
		0% { translate: 0 0; }
		100% { translate: -120vw 0; }
	}
	@keyframes cloud-scatter-right {
		0% { translate: 0 0; }
		100% { translate: 120vw 0; }
	}
</style>