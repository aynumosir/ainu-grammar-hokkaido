<script lang="ts">
	import { S } from '$lib/grammar/components';
	import apparatus from '$lib/grammar/data/apparatus.json';
	import { bibliography } from '$lib/grammar/bibliography';
	import { chapterNumber } from '$lib/grammar/toc';

	const constructed = apparatus.examples.filter((example) => example.constructed).length;

	function exampleLink(index: number) {
		const example = apparatus.examples[index];
		return `/grammar/${example.chapter}${example.id ? `#${example.id}` : ''}`;
	}
</script>

<S t="What the counts represent" id="scope">
	<p>
		This index covers {apparatus.totalExamples} displayed interlinear example occurrences across
		Chapters 1–25, including {constructed} labelled constructed. An occurrence is a displayed
		example within a chapter: the same published sentence may appear in more than one chapter when
		it illustrates distinct grammatical phenomena. These counts reflect the examples cited in this
		grammar rather than corpus frequencies.
	</p>
	<p>
		Source totals can overlap when a single example cites multiple works. Works cited only in
		running prose are outside these example counts; the complete bibliography is maintained on the
		<a href="/grammar/references">References</a> page.
	</p>
	<p>
		Each entry links to its chapter and local example number. Where an example carries an explicit
		anchor ID, the link navigates directly to it; otherwise it opens the chapter containing that
		numbered example. Source page locators and locality notes remain attached to each occurrence.
	</p>
</S>

{#snippet exampleList(indices: number[])}
	<ul class="example-list">
		{#each indices as index}
			{@const example = apparatus.examples[index]}
			{@const num = chapterNumber(example.chapter)}
			<li>
				<a href={exampleLink(index)}
					>{num ? `Chapter ${num}` : example.chapter}, example ({example.number})</a
				>
				{#if example.constructed}
					— constructed{/if}
				{#if example.citations.length > 0}
					— {#each example.citations as citation, i}{#if i > 0};
						{/if}{bibliography[citation.key]?.citeAuthor ?? citation.key}
						{bibliography[citation.key]?.year ?? ''}{citation.locator
							? `: ${citation.locator}`
							: ''}{/each}
				{/if}
				{#if example.place}<span class="provenance">{example.place}</span>{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<S t="Examples by cited source" id="sources">
	{#each apparatus.sources as source}
		{@const entry = bibliography[source.key]}
		<details>
			<summary
				>{entry?.citeAuthor ?? source.key}
				{entry?.year ?? ''} — {source.count}
				{source.count === 1 ? 'occurrence' : 'occurrences'}{source.constructedCount
					? ` (${source.constructedCount} constructed)`
					: ''}</summary
			>
			{#if entry}
				<p><a href={`/grammar/references#${source.key}`}>{entry.title}</a></p>
			{/if}
			{@render exampleList(source.exampleIndices)}
		</details>
	{/each}
</S>

<S t="Examples by dialect label" id="dialects">
	<p>
		These groups reproduce the dialect tags assigned to displayed examples. Hokkaido without a
		narrower regional label (<code>HK</code>) is kept distinct from examples whose dialect is
		unspecified. A dialect label may span multiple speakers or localities, and pedagogical dialogues
		differ in provenance from individually attributed oral-literature or spoken recordings.
	</p>
	{#each apparatus.dialects as dialect}
		<details>
			<summary
				>{dialect.label} — {dialect.count}
				{dialect.count === 1 ? 'occurrence' : 'occurrences'}</summary
			>
			{@render exampleList(dialect.exampleIndices)}
		</details>
	{/each}
</S>

<style>
	details {
		margin: 0.6rem 0;
	}
	summary {
		cursor: pointer;
	}
	.example-list {
		padding-left: 1.5rem;
	}
	.example-list li {
		margin-bottom: 0.5rem;
	}
	.provenance {
		display: block;
		font-size: 0.9em;
	}
</style>
