<script lang="ts">
	// Island: no JS until the first tap/hover/focus on the menu button.
	import MobileMenu from '#lib/MobileMenu.svelte' with { wake: 'interaction' };
	import { Button } from '#lib/components/ui/button/index.js';
	import WavesIcon from 'phosphor-svelte/lib/Waves';

	const nav = [
		{ href: '#features', label: 'Features' },
		{ href: '#pricing', label: 'Pricing' },
		{ href: '#faq', label: 'FAQ' }
	];
</script>

<a
	href="#main"
	class="bg-primary text-primary-foreground sr-only z-50 px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
>
	Skip to content
</a>

<header class="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
	<div class="container mx-auto flex h-14 items-center justify-between px-4">
		<a href="/" class="flex items-center gap-2 text-sm font-semibold">
			<WavesIcon class="text-primary size-5" weight="bold" />
			tidepool
		</a>
		<nav class="hidden items-center gap-6 md:flex" aria-label="Main">
			{#each nav as link (link.href)}
				<a href={link.href} class="text-muted-foreground hover:text-foreground text-xs transition-colors">
					{link.label}
				</a>
			{/each}
			<Button href="#signup" size="sm">Join the waiting list</Button>
		</nav>
		<MobileMenu />
	</div>
</header>
