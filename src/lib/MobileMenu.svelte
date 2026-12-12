<script lang="ts">
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import ListIcon from 'phosphor-svelte/lib/List';

	const links = [
		{ href: '#features', label: 'Features' },
		{ href: '#pricing', label: 'Pricing' },
		{ href: '#faq', label: 'FAQ' }
	];

	let open = $state(false);
</script>

<Sheet.Root bind:open>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="ghost" size="icon" class="md:hidden" aria-label="Open menu">
				<ListIcon class="size-5" />
			</Button>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Content side="right" class="w-72">
		<Sheet.Header>
			<Sheet.Title>Tidepool</Sheet.Title>
			<Sheet.Description>A quiet place for your notes.</Sheet.Description>
		</Sheet.Header>
		<nav class="flex flex-col px-4" aria-label="Mobile">
			{#each links as link (link.href)}
				<a
					href={link.href}
					onclick={() => (open = false)}
					class="hover:bg-muted -mx-2 px-2 py-3 text-sm transition-colors"
				>
					{link.label}
				</a>
			{/each}
		</nav>
		<Separator class="my-2" />
		<div class="px-4">
			<Button href="#signup" class="w-full" size="lg" onclick={() => (open = false)}>
				Join the waiting list
			</Button>
		</div>
	</Sheet.Content>
</Sheet.Root>
