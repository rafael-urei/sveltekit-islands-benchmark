<script lang="ts">
	import SiteHeader from '#lib/SiteHeader.svelte';
	import SiteFooter from '#lib/SiteFooter.svelte';
	// Islands: the only components that ship JS on this page.
	import PricingToggle from '#lib/PricingToggle.svelte' with { wake: 'visible' };
	import SignupForm from '#lib/SignupForm.svelte' with { wake: 'interaction' };
	import * as Card from '#lib/components/ui/card/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import LightningIcon from 'phosphor-svelte/lib/Lightning';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlass';
	import WifiSlashIcon from 'phosphor-svelte/lib/WifiSlash';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRight';

	const features = [
		{
			icon: LightningIcon,
			title: 'Capture quickly',
			text: 'Open the app and start typing. Tidepool saves as you go, so a half-formed thought is never lost.'
		},
		{
			icon: MagnifyingGlassIcon,
			title: 'Search in plain words',
			text: 'Type what you remember about a note. The closest matches show up first, no folders or tags needed.'
		},
		{
			icon: WifiSlashIcon,
			title: 'Work offline',
			text: 'Notes stay on your device and sync quietly when you are back online.'
		}
	];

	const notes = [
		{ title: 'Ideas for the trip to Lisbon', meta: '3 weeks ago', match: true },
		{ title: 'Book list from Ana', meta: '2 months ago', match: false },
		{ title: 'Lisbon: cafés near the river', meta: '5 days ago', match: true }
	];

	const faqs = [
		{
			q: 'When does the beta open?',
			a: 'We are inviting people in small groups. Join the list and you will get one email when your spot is ready.'
		},
		{
			q: 'Where are my notes stored?',
			a: 'On your device first. If you turn on sync, an encrypted copy is kept so your other devices stay up to date.'
		},
		{
			q: 'Can I export my notes?',
			a: 'Yes. Export everything as plain Markdown files at any time, on any plan.'
		}
	];
</script>

<svelte:head>
	<title>Tidepool, a quiet place for your notes</title>
	<meta
		name="description"
		content="Tidepool is a simple note app that keeps your ideas easy to find."
	/>
</svelte:head>

<SiteHeader />

<main id="main">
	<!-- Hero -->
	<section class="container mx-auto grid items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
		<div class="flex flex-col items-start gap-6">
			<Badge variant="outline">Private beta · opening spring 2027</Badge>
			<h1 class="text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
				Your ideas, still there when the tide goes out.
			</h1>
			<p class="text-muted-foreground max-w-prose text-sm leading-relaxed text-pretty md:text-base">
				Write a note in seconds. Find it again weeks later, without folders or tags.
			</p>
			<div class="flex flex-wrap gap-3">
				<Button href="#signup" size="lg">
					Join the waiting list
					<ArrowRightIcon data-icon="inline-end" />
				</Button>
				<Button href="#features" size="lg" variant="outline">See how it works</Button>
			</div>
		</div>

		<!-- Static product preview: plain HTML, no interactivity needed -->
		<Card.Root class="shadow-xl" aria-hidden="true">
			<Card.Header class="border-b pb-4">
				<div class="flex items-center gap-2 border px-3 py-2">
					<MagnifyingGlassIcon class="text-muted-foreground size-4" />
					<span>lisbon trip</span>
					<span class="bg-primary ml-px h-4 w-px animate-pulse"></span>
				</div>
			</Card.Header>
			<Card.Content>
				<ul class="flex flex-col">
					{#each notes as note (note.title)}
						<li
							class="flex items-center justify-between border-b py-3 last:border-0 {note.match
								? ''
								: 'opacity-40'}"
						>
							<span>{note.title}</span>
							<span class="text-muted-foreground">{note.meta}</span>
						</li>
					{/each}
				</ul>
			</Card.Content>
		</Card.Root>
	</section>

	<Separator />

	<!-- Features -->
	<section id="features" class="container mx-auto px-4 py-16 md:py-24">
		<div class="mb-10 max-w-xl">
			<h2 class="text-2xl font-semibold tracking-tight">What you can do</h2>
			<p class="text-muted-foreground mt-2">Three things, done well. Nothing to set up.</p>
		</div>
		<div class="grid gap-6 md:grid-cols-3">
			{#each features as feature (feature.title)}
				<Card.Root>
					<Card.Header>
						<div class="bg-primary/10 text-primary mb-2 flex size-9 items-center justify-center">
							<feature.icon class="size-5" weight="duotone" />
						</div>
						<Card.Title class="text-sm">{feature.title}</Card.Title>
						<Card.Description>{feature.text}</Card.Description>
					</Card.Header>
				</Card.Root>
			{/each}
		</div>
	</section>

	<!-- Pricing -->
	<section id="pricing" class="bg-muted/40 border-y">
		<div class="container mx-auto px-4 py-16 md:py-24">
			<div class="mb-10 text-center">
				<h2 class="text-2xl font-semibold tracking-tight">Simple pricing</h2>
				<p class="text-muted-foreground mt-2">Start free. Upgrade when your notes outgrow it.</p>
			</div>
			<PricingToggle />
		</div>
	</section>

	<!-- FAQ: native <details>, works without JavaScript -->
	<section id="faq" class="container mx-auto max-w-2xl px-4 py-16 md:py-24">
		<h2 class="mb-8 text-2xl font-semibold tracking-tight">Questions</h2>
		<div class="border-t">
			{#each faqs as item (item.q)}
				<details class="group border-b py-4">
					<summary class="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
						{item.q}
						<span class="text-muted-foreground transition-transform group-open:rotate-45">+</span>
					</summary>
					<p class="text-muted-foreground mt-3 leading-relaxed">{item.a}</p>
				</details>
			{/each}
		</div>
	</section>

	<!-- Signup -->
	<section id="signup" class="border-t">
		<div class="container mx-auto px-4 py-16 md:py-24">
			<div class="mb-8 text-center">
				<h2 class="text-2xl font-semibold tracking-tight">Get early access</h2>
				<p class="text-muted-foreground mt-2">Be one of the first to try Tidepool.</p>
			</div>
			<SignupForm />
		</div>
	</section>
</main>

<SiteFooter />
