<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import CheckIcon from 'phosphor-svelte/lib/Check';

	type Billing = 'monthly' | 'yearly';
	let billing = $state<Billing>('monthly');
	const activeItem =
		'px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:border-primary';

	const plans = [
		{
			name: 'Free',
			description: 'For trying Tidepool on one device.',
			price: { monthly: '$0', yearly: '$0' },
			features: ['Up to 200 notes', 'Search in plain words', 'One device'],
			cta: 'Start free',
			featured: false
		},
		{
			name: 'Pro',
			description: 'For people who live in their notes.',
			price: { monthly: '$4', yearly: '$40' },
			features: ['Unlimited notes', 'Sync across all your devices', 'Offline mode', 'Export anytime'],
			cta: 'Get Pro',
			featured: true
		}
	];
</script>

<div class="flex flex-col items-center gap-8">
	<div class="flex items-center gap-3">
		<ToggleGroup.Root
			type="single"
			variant="outline"
			value={billing}
			onValueChange={(v) => {
				// Ignore the deselect that happens when the active item is clicked again.
				if (v) billing = v as Billing;
			}}
			aria-label="Billing period"
			class="bg-background"
		>
			<ToggleGroup.Item value="monthly" class={activeItem}>Monthly</ToggleGroup.Item>
			<ToggleGroup.Item value="yearly" class={activeItem}>Yearly</ToggleGroup.Item>
		</ToggleGroup.Root>
		<Badge variant="secondary">2 months free yearly</Badge>
	</div>

	<div class="grid w-full max-w-3xl gap-6 md:grid-cols-2">
		{#each plans as plan (plan.name)}
			<Card.Root class={plan.featured ? 'ring-primary ring-2' : ''}>
				<Card.Header>
					<Card.Title class="flex items-center gap-2 text-sm">
						{plan.name}
						{#if plan.featured}<Badge>Most popular</Badge>{/if}
					</Card.Title>
					<Card.Description>{plan.description}</Card.Description>
				</Card.Header>
				<Card.Content class="flex flex-col gap-5">
					<p aria-live="polite">
						<span class="text-4xl font-semibold tracking-tight">{plan.price[billing]}</span>
						<span class="text-muted-foreground">/{billing === 'monthly' ? 'month' : 'year'}</span>
					</p>
					<ul class="flex flex-col gap-2">
						{#each plan.features as feature (feature)}
							<li class="flex items-center gap-2">
								<CheckIcon class="text-primary size-4 shrink-0" weight="bold" />
								{feature}
							</li>
						{/each}
					</ul>
				</Card.Content>
				<Card.Footer class="mt-auto border-t p-4">
					<Button
						href="#signup"
						class="w-full"
						size="lg"
						variant={plan.featured ? 'default' : 'outline'}
					>
						{plan.cta}
					</Button>
				</Card.Footer>
			</Card.Root>
		{/each}
	</div>
</div>
