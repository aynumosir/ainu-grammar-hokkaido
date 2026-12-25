<script lang="ts">
	import { S, Xr } from '$lib/grammar/components';
	import apparatus from '$lib/grammar/data/apparatus.json';
	import { chapterBySlug, chapterNumber } from '$lib/grammar/toc';
</script>

<S t="Finding a discussion" id="using-index">
	<p>
		This index lists chapter and section titles across Chapters 1–25 in alphabetical order. A
		heading may point to more than one location; section links open the specific section within the
		target chapter.
	</p>
	<p>
		For definitions of grammatical terms, see <Xr ch="glossary-of-grammatical-terms" />. For Ainu
		affixes, particles, and constructions, use <Xr ch="index-of-grammatical-morphemes" />; for
		example provenance by source and dialect, use <Xr ch="index-of-examples-sources-dialects" />.
	</p>
</S>

<S t="Chapter and section topics" id="topics">
	<dl class="topics">
		{#each apparatus.subjects as entry}
			<dt>{entry.term}</dt>
			<dd>
				{#each entry.targets as target, i}
					{@const num = chapterNumber(target.chapter)}
					{@const meta = chapterBySlug(target.chapter)}
					{#if i > 0};
					{/if}
					<a href={`/grammar/${target.chapter}${target.section ? `#${target.section}` : ''}`}>
						{num ? `${num}. ` : ''}{meta?.title ?? target.chapter}{target.section
							? ' (section)'
							: ''}
					</a>
				{/each}
			</dd>
		{/each}
	</dl>
</S>

<style>
	.topics dt {
		margin-top: 0.8rem;
		font-weight: 600;
	}
	.topics dd {
		margin-left: 1.2rem;
	}
</style>
