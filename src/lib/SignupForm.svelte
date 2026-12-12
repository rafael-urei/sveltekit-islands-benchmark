<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import CheckCircleIcon from 'phosphor-svelte/lib/CheckCircle';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRight';

	let email = $state('');
	let error = $state('');
	let sent = $state(false);

	function join(event: SubmitEvent) {
		event.preventDefault();
		const input = (event.currentTarget as HTMLFormElement).elements.namedItem('email') as HTMLInputElement;
		if (!input.checkValidity()) {
			error = 'Enter a valid email address, like you@example.com.';
			input.focus();
			return;
		}
		error = '';
		sent = true;
	}
</script>

<Card.Root class="mx-auto w-full max-w-lg">
	<Card.Content>
		{#if sent}
			<div role="status" class="flex flex-col items-center gap-3 py-4 text-center">
				<CheckCircleIcon class="text-primary size-10" weight="duotone" />
				<p class="text-sm font-medium">You're on the list.</p>
				<p class="text-muted-foreground">
					We'll write to <strong class="text-foreground">{email}</strong> when your invite is ready.
					<br />(Demo only: nothing was sent.)
				</p>
			</div>
		{:else}
			<form onsubmit={join} novalidate class="flex flex-col gap-2">
				<Label for="email">Email</Label>
				<div class="flex flex-col gap-2 sm:flex-row">
					<Input
						id="email"
						name="email"
						type="email"
						required
						autocomplete="email"
						placeholder="you@example.com"
						bind:value={email}
						oninput={() => (error = '')}
						aria-invalid={error ? true : undefined}
						aria-describedby="email-hint"
						class="h-9 flex-1"
					/>
					<Button type="submit" size="lg">
						Join the list
						<ArrowRightIcon data-icon="inline-end" />
					</Button>
				</div>
				<p id="email-hint" class={error ? 'text-destructive' : 'text-muted-foreground'}>
					{error || 'One email when your invite is ready. No newsletter.'}
				</p>
			</form>
		{/if}
	</Card.Content>
</Card.Root>
