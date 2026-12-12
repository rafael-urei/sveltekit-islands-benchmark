<script lang="ts">
	// The "big" variant: the same landing page plus the long-form content real marketing
	// pages tend to grow. Almost everything here is static; the only interactive parts are
	// the mobile menu, the pricing toggle, the search demo and the signup form.
	import SiteHeader from '#lib/SiteHeader.svelte';
	import SiteFooter from '#lib/SiteFooter.svelte';
	// Islands: the only components that ship JS on this page.
	import PricingToggle from '#lib/PricingToggle.svelte' with { wake: 'visible' };
	import SignupForm from '#lib/SignupForm.svelte' with { wake: 'interaction' };
	import NoteSearchDemo from '#lib/NoteSearchDemo.svelte' with { wake: 'visible' };
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Avatar from '#lib/components/ui/avatar/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import LightningIcon from 'phosphor-svelte/lib/Lightning';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlass';
	import WifiSlashIcon from 'phosphor-svelte/lib/WifiSlash';
	import ArrowRightIcon from 'phosphor-svelte/lib/ArrowRight';
	import CheckIcon from 'phosphor-svelte/lib/Check';
	import MinusIcon from 'phosphor-svelte/lib/Minus';
	import StarIcon from 'phosphor-svelte/lib/Star';
	import { logos, stats, testimonials, comparison, posts, changelog, faqs } from '#lib/data/big.js';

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

	const initials = (name: string) =>
		name
			.split(' ')
			.map((p) => p[0])
			.join('')
			.slice(0, 2);
</script>

<svelte:head>
	<title>Tidepool, a quiet place for your notes (long page)</title>
	<meta
		name="description"
		content="Tidepool is a simple note app that keeps your ideas easy to find."
	/>
</svelte:head>

<SiteHeader />

<main id="main">
	<!-- Hero -->
	<section class="container mx-auto flex flex-col items-center gap-6 px-4 py-16 text-center md:py-24">
		<Badge variant="outline">Private beta · opening spring 2027</Badge>
		<h1 class="max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
			Your ideas, still there when the tide goes out.
		</h1>
		<p class="text-muted-foreground max-w-prose text-sm leading-relaxed text-pretty md:text-base">
			Write a note in seconds. Find it again weeks later, without folders or tags.
		</p>
		<div class="flex flex-wrap justify-center gap-3">
			<Button href="#signup" size="lg">
				Join the waiting list
				<ArrowRightIcon data-icon="inline-end" />
			</Button>
			<Button href="#demo" size="lg" variant="outline">Try the search</Button>
		</div>
	</section>

	<!-- Logos -->
	<section class="border-y" aria-label="Teams on the beta">
		<div class="container mx-auto px-4 py-8">
			<p class="text-muted-foreground mb-6 text-center">People at these teams are already on the beta</p>
			<ul class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
				{#each logos as logo (logo)}
					<li class="text-muted-foreground text-center text-sm font-semibold tracking-tight opacity-70">
						{logo}
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Stats -->
	<section class="container mx-auto px-4 py-16">
		<dl class="grid grid-cols-2 gap-6 md:grid-cols-4">
			{#each stats as stat (stat.label)}
				<div class="flex flex-col gap-1 border-l-2 border-primary pl-4">
					<dt class="text-muted-foreground order-2">{stat.label}</dt>
					<dd class="order-1 text-3xl font-semibold tracking-tight">{stat.value}</dd>
				</div>
			{/each}
		</dl>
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

	<!-- Interactive demo: the one heavy island, far below the fold -->
	<section id="demo" class="bg-muted/40 border-y">
		<div class="container mx-auto px-4 py-16 md:py-24">
			<div class="mb-10 text-center">
				<h2 class="text-2xl font-semibold tracking-tight">Try the search</h2>
				<p class="text-muted-foreground mt-2">
					50 sample notes. Type what you remember, not what you wrote.
				</p>
			</div>
			<NoteSearchDemo />
		</div>
	</section>

	<!-- Comparison table -->
	<section class="container mx-auto max-w-4xl px-4 py-16 md:py-24">
		<div class="mb-10">
			<h2 class="text-2xl font-semibold tracking-tight">How it compares</h2>
			<p class="text-muted-foreground mt-2">Against a shared docs app and a folder of text files.</p>
		</div>
		<Table.Root>
			<Table.Header>
				<Table.Row>
					<Table.Head>Feature</Table.Head>
					<Table.Head class="text-center">Tidepool</Table.Head>
					<Table.Head class="text-center">Docs app</Table.Head>
					<Table.Head class="text-center">Text files</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each comparison as row (row.feature)}
					<Table.Row>
						<Table.Cell>{row.feature}</Table.Cell>
						{#each [row.tidepool, row.docs, row.folders] as has, i (i)}
							<Table.Cell class="text-center">
								{#if has}
									<CheckIcon class="text-primary inline size-4" weight="bold" aria-label="Yes" />
								{:else}
									<MinusIcon class="text-muted-foreground inline size-4" aria-label="No" />
								{/if}
							</Table.Cell>
						{/each}
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</section>

	<!-- Testimonials -->
	<section class="bg-muted/40 border-y">
		<div class="container mx-auto px-4 py-16 md:py-24">
			<div class="mb-10 text-center">
				<h2 class="text-2xl font-semibold tracking-tight">Loved by early testers</h2>
				<p class="text-muted-foreground mt-2">What people say after a few weeks with Tidepool.</p>
			</div>
			<div class="columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4">
				{#each testimonials as t (t.name)}
					<Card.Root class="mb-6 break-inside-avoid">
						<Card.Content class="flex flex-col gap-4">
							<div class="text-primary flex gap-0.5" aria-label="5 out of 5 stars">
								{#each { length: 5 } as _, i (i)}<StarIcon class="size-3.5" weight="fill" />{/each}
							</div>
							<blockquote class="leading-relaxed">“{t.quote}”</blockquote>
							<div class="flex items-center gap-3">
								<Avatar.Root class="size-8">
									<Avatar.Fallback class="text-[10px]">{initials(t.name)}</Avatar.Fallback>
								</Avatar.Root>
								<div>
									<p class="font-medium">{t.name}</p>
									<p class="text-muted-foreground">{t.role}</p>
								</div>
							</div>
						</Card.Content>
					</Card.Root>
				{/each}
			</div>
		</div>
	</section>

	<!-- Pricing -->
	<section id="pricing" class="container mx-auto px-4 py-16 md:py-24">
		<div class="mb-10 text-center">
			<h2 class="text-2xl font-semibold tracking-tight">Simple pricing</h2>
			<p class="text-muted-foreground mt-2">Start free. Upgrade when your notes outgrow it.</p>
		</div>
		<PricingToggle />
	</section>

	<!-- Blog -->
	<section class="border-t">
		<div class="container mx-auto px-4 py-16 md:py-24">
			<div class="mb-10 flex items-end justify-between gap-4">
				<div>
					<h2 class="text-2xl font-semibold tracking-tight">From the blog</h2>
					<p class="text-muted-foreground mt-2">How we think about notes, search and building small.</p>
				</div>
				<Button variant="outline" href="#main">All posts</Button>
			</div>
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each posts as post (post.title)}
					<Card.Root class="hover:ring-primary transition-shadow">
						<Card.Header>
							<div class="text-muted-foreground mb-1 flex items-center gap-2">
								<Badge variant="secondary">{post.tag}</Badge>
								<time>{post.date}</time>
							</div>
							<Card.Title class="text-sm">{post.title}</Card.Title>
							<Card.Description class="leading-relaxed">{post.excerpt}</Card.Description>
						</Card.Header>
						<Card.Footer class="mt-auto">
							<a href="#main" class="text-primary inline-flex items-center gap-1 hover:underline">
								Read more <ArrowRightIcon class="size-3" />
							</a>
						</Card.Footer>
					</Card.Root>
				{/each}
			</div>
		</div>
	</section>

	<!-- Changelog -->
	<section class="bg-muted/40 border-y">
		<div class="container mx-auto max-w-3xl px-4 py-16 md:py-24">
			<h2 class="mb-10 text-2xl font-semibold tracking-tight">What's new</h2>
			<ol class="border-l">
				{#each changelog as release (release.version)}
					<li class="relative pb-10 pl-6 last:pb-0">
						<span class="bg-primary absolute top-1 -left-[5px] size-2.5"></span>
						<div class="mb-2 flex items-center gap-3">
							<Badge>v{release.version}</Badge>
							<span class="text-muted-foreground">{release.date}</span>
						</div>
						<ul class="flex list-disc flex-col gap-1 pl-4">
							{#each release.items as item (item)}<li>{item}</li>{/each}
						</ul>
					</li>
				{/each}
			</ol>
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
