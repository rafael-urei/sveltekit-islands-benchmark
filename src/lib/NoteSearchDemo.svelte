<script lang="ts">
	import * as Card from '#lib/components/ui/card/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import MagnifyingGlassIcon from 'phosphor-svelte/lib/MagnifyingGlass';
	import { demoNotes, type DemoNote } from '#lib/data/demo-notes.js';

	const suggestions = ['lisbon trip', 'retry payments', 'gift mom', 'sourdough', 'hiring designer'];

	let query = $state('lisbon');
	let activeTag = $state<string | null>(null);

	const allTags = [...new Set(demoNotes.flatMap((n) => n.tags))].sort();

	function score(note: DemoNote, words: string[]): number {
		const title = note.title.toLowerCase();
		const text = `${title} ${note.body.toLowerCase()} ${note.tags.join(' ')}`;
		let s = 0;
		for (const w of words) {
			if (title.includes(w)) s += 3;
			else if (text.includes(w)) s += 1;
			else return 0; // every word must match somewhere
		}
		return s;
	}

	const results = $derived.by(() => {
		const words = query.toLowerCase().split(/\s+/).filter(Boolean);
		return demoNotes
			.filter((n) => !activeTag || n.tags.includes(activeTag))
			.map((n) => ({ note: n, s: words.length ? score(n, words) : 1 }))
			.filter((r) => r.s > 0)
			.sort((a, b) => b.s - a.s);
	});

	// Wrap matching words in <mark>. Text is escaped first, so this is safe to render as HTML.
	function highlight(text: string): string {
		const escaped = text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
		const words = query
			.toLowerCase()
			.split(/\s+/)
			.filter((w) => w.length > 1)
			.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
		if (!words.length) return escaped;
		return escaped.replace(new RegExp(`(${words.join('|')})`, 'gi'), '<mark class="bg-primary/20 text-foreground">$1</mark>');
	}
</script>

<Card.Root class="mx-auto w-full max-w-3xl shadow-xl">
	<Card.Header class="gap-3 border-b pb-4">
		<label for="demo-search" class="sr-only">Search the sample notes</label>
		<div class="relative">
			<MagnifyingGlassIcon class="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
			<Input
				id="demo-search"
				type="search"
				bind:value={query}
				placeholder="Type what you remember…"
				autocomplete="off"
				class="h-10 pl-9 text-sm"
			/>
		</div>
		<div class="flex flex-wrap items-center gap-2">
			<span class="text-muted-foreground">Try:</span>
			{#each suggestions as s (s)}
				<Button size="xs" variant="outline" onclick={() => (query = s)}>{s}</Button>
			{/each}
		</div>
		<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by tag">
			<Button size="xs" variant={activeTag === null ? 'default' : 'ghost'} onclick={() => (activeTag = null)}>
				all
			</Button>
			{#each allTags as tag (tag)}
				<Button
					size="xs"
					variant={activeTag === tag ? 'default' : 'ghost'}
					aria-pressed={activeTag === tag}
					onclick={() => (activeTag = activeTag === tag ? null : tag)}
				>
					{tag}
				</Button>
			{/each}
		</div>
	</Card.Header>
	<Card.Content>
		<p class="text-muted-foreground mb-2" aria-live="polite">
			{results.length} of {demoNotes.length} notes
		</p>
		{#if results.length}
			<ul class="flex max-h-96 flex-col overflow-y-auto">
				{#each results.slice(0, 12) as { note } (note.title)}
					<li class="border-b py-3 last:border-0">
						<div class="flex items-baseline justify-between gap-4">
							<span class="font-medium">{@html highlight(note.title)}</span>
							<span class="text-muted-foreground shrink-0">{note.age}</span>
						</div>
						<p class="text-muted-foreground mt-1">{@html highlight(note.body)}</p>
						<div class="mt-2 flex gap-1">
							{#each note.tags as tag (tag)}<Badge variant="secondary">{tag}</Badge>{/each}
						</div>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="py-8 text-center">No notes match "{query}". Try fewer words.</p>
		{/if}
	</Card.Content>
</Card.Root>
