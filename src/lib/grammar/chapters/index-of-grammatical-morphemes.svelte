<script lang="ts">
	import { S, Xr } from '$lib/grammar/components';
	import { chapters } from '$lib/grammar/toc';

	type Entry = { form: string; topic: string; chapters: number[] };

	const person: Entry[] = [
		{
			form: 'ku=, en=',
			topic: 'First-person singular subject (ku=), object (en=), and possessive prefix',
			chapters: [9, 12]
		},
		{
			form: 'ci=, =as, un=',
			topic: 'First-person plural exclusive (TR A, INTR S, O) and narrative uses',
			chapters: [12, 23]
		},
		{
			form: 'e=, eci=',
			topic: 'Second-person singular (e=), second plural, and 1→2 portmanteau (eci=)',
			chapters: [9, 12]
		},
		{
			form: 'a=, an=, =an, i=',
			topic: 'Fourth-person series: inclusive, indefinite/passive, honorific, and logophoric',
			chapters: [12, 13, 22, 23, 24]
		},
		{
			form: '∅, -hci',
			topic: 'Third-person zero indexing and optional third-person plural suffix -hci',
			chapters: [11, 12]
		},
		{
			form: 'kani, eani, coka, aoka',
			topic: 'Independent personal pronouns and regional paradigms',
			chapters: [10, 12, 24]
		}
	];

	const nominal: Entry[] = [
		{
			form: '-V, -hV, -VhV',
			topic: 'Affiliative (possessed) noun stem suffixes and stem alternations',
			chapters: [6, 9]
		},
		{
			form: 'kor',
			topic: 'Possessive verb (‘have’) and alienable possessive constructions',
			chapters: [9, 19]
		},
		{
			form: '-po',
			topic: 'Diminutive and affective nominal derivation',
			chapters: [7]
		},
		{
			form: '-p/-pe, -i/-hi, -kur',
			topic: 'Lexical nominalizers and formal-noun heads',
			chapters: [7, 8, 21]
		},
		{
			form: 'utar',
			topic: 'Associative and group plural marker',
			chapters: [8]
		},
		{
			form: 'tan, toan, nea',
			topic: 'Demonstratives, spatial deixis, and anaphoric determiners',
			chapters: [10, 22]
		},
		{
			form: '-n/-iw, -p/-pe, hotne',
			topic: 'Human and non-human numeral classifiers and vigesimal numerals',
			chapters: [10]
		},
		{
			form: 'hemanta, hunna, nen, nep',
			topic: 'Interrogative and indefinite pronouns',
			chapters: [10, 20]
		},
		{
			form: 'or, ka, pok, sam',
			topic: 'Bound locative and spatial nouns',
			chapters: [8, 10]
		},
		{
			form: 'ta, un, wa, ani, tura, peka',
			topic: 'Case and oblique postpositions (LOC, ALLAT, ABL, INS, COMIT, PERL)',
			chapters: [10]
		},
		{
			form: '-no',
			topic: 'Adverbializing suffix',
			chapters: [7, 10]
		}
	];

	const valency: Entry[] = [
		{
			form: '-pa, -hci',
			topic: 'Verbal plurality, pluractionality, and stem suppletion',
			chapters: [11]
		},
		{
			form: '-re/-e/-te',
			topic: 'Productive morphological causative and allomorphy',
			chapters: [6, 14]
		},
		{
			form: '-ka, -ke',
			topic: 'Lexicalized causative and transitivity-pair suffixes',
			chapters: [11, 14]
		},
		{
			form: '-yar',
			topic: 'Indirect, permissive, and sociative causative',
			chapters: [14]
		},
		{
			form: 'e-',
			topic: 'Applicative prefix (instrument, location, content/theme)',
			chapters: [14]
		},
		{
			form: 'ko-',
			topic: 'Applicative prefix (recipient, addressee, comitative, malefactive)',
			chapters: [14]
		},
		{
			form: 'o-',
			topic: 'Applicative prefix (location, goal, source)',
			chapters: [14]
		},
		{
			form: 'yay-, si-',
			topic: 'Reflexive and autocausative voice prefixes',
			chapters: [13]
		},
		{
			form: 'u-',
			topic: 'Reciprocal voice prefix',
			chapters: [13]
		},
		{
			form: 'i-',
			topic: 'Antipassive / unspecified-object prefix (distinct from person i=)',
			chapters: [13]
		},
		{
			form: 'ci-',
			topic: 'Middle / resultative prefix (distinct from person ci=)',
			chapters: [13]
		},
		{
			form: 'a=/an= (+ or wa)',
			topic: 'Impersonal / indefinite-agent passive construction',
			chapters: [12, 13]
		},
		{
			form: 'N + V',
			topic: 'Noun incorporation, possessor stranding, and quasi-incorporation',
			chapters: [9, 15]
		}
	];

	const tamNeg: Entry[] = [
		{
			form: 'ne',
			topic: 'Copula (‘be’) and equational / nominal predication',
			chapters: [19]
		},
		{
			form: 'an, oka(y)',
			topic: 'Existential/locative verbs (SG/PL) and aspectual auxiliaries',
			chapters: [11, 16, 19]
		},
		{
			form: 'kor an, wa an',
			topic: 'Progressive (kor an) and resultative (wa an) aspectual constructions',
			chapters: [16]
		},
		{
			form: 'a, rok',
			topic: 'Perfect / past-reference and experiential auxiliaries',
			chapters: [16]
		},
		{
			form: 'rusuy',
			topic: 'Desiderative auxiliary (‘want to’)',
			chapters: [17]
		},
		{
			form: 'kusu ne, nankor, kuni',
			topic: 'Prospective, epistemic, and deontic modal constructions',
			chapters: [17, 21]
		},
		{
			form: 'easkay, eaykap',
			topic: 'Dynamic ability (easkay) and suppletive inability (eaykap)',
			chapters: [17, 18]
		},
		{
			form: 'ruwe, hawe, siri, humi',
			topic: 'Formal-noun evidential constructions (inferential, reportative, visual, sensory)',
			chapters: [8, 17]
		},
		{
			form: 'somo',
			topic: 'Standard clausal negation',
			chapters: [18]
		},
		{
			form: 'isam, sak, eramiskari',
			topic: 'Lexical and suppletive negatives (non-existence, privative, ignorance)',
			chapters: [18, 19]
		},
		{
			form: 'iteki',
			topic: 'Prohibitive negator (‘do not’)',
			chapters: [18, 20]
		}
	];

	const clauseDiscourse: Entry[] = [
		{
			form: 'ya, he',
			topic: 'Polar-interrogative and focus-question particles',
			chapters: [20]
		},
		{
			form: 'yan, ro',
			topic: 'Imperative softener (yan) and hortative/optative finals (ro)',
			chapters: [20]
		},
		{
			form: 'wa, hine, akusu',
			topic: 'Clause-chaining conjunctives and switch-reference tendencies',
			chapters: [21]
		},
		{
			form: 'yak, yakne, yakun, yakka',
			topic: 'Conditional and concessive subordinators',
			chapters: [21]
		},
		{
			form: 'kusu',
			topic: 'Causal (‘because’) and purposive (‘in order to’) subordinator',
			chapters: [17, 21]
		},
		{
			form: 'sekor',
			topic: 'Quotative and complementizer particle',
			chapters: [21, 22]
		},
		{
			form: 'anak, anakne',
			topic: 'Topic-marking particles',
			chapters: [22]
		},
		{
			form: 'ka, patek, tap',
			topic: 'Additive, restrictive, and focus/emphatic discourse particles',
			chapters: [18, 22]
		}
	];
</script>

<S t="Using this index" id="using-index">
	<p>
		This curated finding aid links core Hokkaido Ainu grammatical affixes, particles, auxiliaries,
		and syntactic constructions to the chapters (1–25) where they are analysed. Homophonous forms
		with distinct grammatical functions—such as fourth-person object <i lang="ain-Latn">i=</i>
		versus antipassive <i lang="ain-Latn">i-</i>, or first-person plural exclusive
		<i lang="ain-Latn">ci=</i> versus middle <i lang="ain-Latn">ci-</i>—receive separate entries.
	</p>
	<p>
		In normalized notation, <code>=</code> marks personal-affix boundaries and <code>-</code> marks
		derivational or inflectional word-internal boundaries. Multi-word constructions (such as
		<i lang="ain-Latn">kor an</i> and <i lang="ain-Latn">N + V</i>) are included alongside bound
		morphemes for ease of lookup. For transcription and glossing conventions, see
		<Xr ch="orthography-and-conventions" /> and the
		<a href="/grammar/abbreviations">Abbreviations</a> appendix.
	</p>
</S>

{#snippet table(entries: Entry[])}
	<table>
		<thead>
			<tr>
				<th>Form</th>
				<th>Grammatical function / discussion</th>
				<th>Chapters</th>
			</tr>
		</thead>
		<tbody>
			{#each entries as entry}
				<tr>
					<td><i lang="ain-Latn">{entry.form}</i></td>
					<td>{entry.topic}</td>
					<td>
						{#each entry.chapters as number, i}{#if i > 0},
							{/if}<a
								href={`/grammar/${chapters[number - 1].slug}`}
								title={chapters[number - 1].title}>{number}</a
							>{/each}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/snippet}

<S t="Person marking" id="person">{@render table(person)}</S>
<S t="Nominal and spatial morphology" id="nominal">{@render table(nominal)}</S>
<S t="Verbal valency and voice" id="valency">{@render table(valency)}</S>
<S t="TAM, evidentiality, and negation" id="tam-neg">{@render table(tamNeg)}</S>
<S t="Clause linkage and discourse" id="clause-discourse">{@render table(clauseDiscourse)}</S>
