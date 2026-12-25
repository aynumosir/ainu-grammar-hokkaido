<script lang="ts">
	import { S, Xr } from '$lib/grammar/components';
	import { chapters } from '$lib/grammar/toc';

	type Entry = { form: string; topic: string; chapters: number[] };

	const person: Entry[] = [
		{
			form: 'ku=, k=, en=',
			topic: 'First-person singular subject (ku=, prevocalic k=), object (en=), and possessive prefix',
			chapters: [6, 9, 12, 25]
		},
		{
			form: 'ci=, c=, =as, un=',
			topic: 'First-person plural exclusive (TR A, INTR S, O) and divine-epic narrative uses',
			chapters: [12, 23, 25]
		},
		{
			form: 'e=, eci=',
			topic: 'Second-person singular (e=), second plural, and 1→2 portmanteau (eci=)',
			chapters: [9, 12]
		},
		{
			form: 'es=',
			topic: 'Regional second-person plural / 1→2 variant in eastern and northern Hokkaido',
			chapters: [12, 24]
		},
		{
			form: 'a=, an=, =an, i=',
			topic: 'Fourth-person series: inclusive, indefinite/passive, honorific, and logophoric',
			chapters: [12, 13, 22, 23, 24, 25]
		},
		{
			form: 'e=...=an',
			topic: 'Second-person object with fourth-person subject circumfixation in speech-act combinations',
			chapters: [12, 25]
		},
		{
			form: '∅, -hci',
			topic: 'Third-person zero indexing and optional plural suffix -hci (contrasted with Sakhalin)',
			chapters: [11, 12, 24, 25]
		},
		{
			form: 'kani, eani, coka, aoka',
			topic: 'Independent personal pronouns and regional paradigms',
			chapters: [10, 12, 24]
		},
		{
			form: 'sinuma, oka',
			topic: 'Third-person independent pronouns',
			chapters: [10, 12]
		},
		{
			form: 'si- (possessive)',
			topic: 'Reflexive-possessive prefix on bound locative nouns (e.g. si-corpok)',
			chapters: [9, 13, 25]
		},
		{
			form: 'yay- (possessive)',
			topic: 'Reflexive-possessive prefix on nouns (‘one’s own’)',
			chapters: [9, 13]
		}
	];

	const nominal: Entry[] = [
		{
			form: '-V, -hV, -VhV',
			topic: 'Affiliative (possessed) noun stem suffixes and stem alternations',
			chapters: [6, 9, 25]
		},
		{
			form: 'kor',
			topic: 'Possessive verb (‘have’) and alienable possessive constructions',
			chapters: [9, 19, 25]
		},
		{
			form: '-po',
			topic: 'Diminutive and affective nominal derivation',
			chapters: [7]
		},
		{
			form: '-p/-pe, -i/-hi, -kur',
			topic: 'Lexical nominalizers and formal-noun heads',
			chapters: [7, 8, 21, 25]
		},
		{
			form: 'utar, utari',
			topic: 'Associative and human group plural marker (concept utar, affiliative utari)',
			chapters: [8, 25]
		},
		{
			form: 'tan, tapan, toan, taan',
			topic: 'Proximal and distal spatial demonstratives and regional variants',
			chapters: [10, 24, 25]
		},
		{
			form: 'nea, nean, ne',
			topic: 'Anaphoric discourse-tracking demonstratives',
			chapters: [10, 22]
		},
		{
			form: 'ene, nekon',
			topic: 'Manner demonstrative (ene ‘thus’) and interrogative (nekon ‘how’)',
			chapters: [10, 20, 25]
		},
		{
			form: '-n/-iw, -p/-pe, hotne',
			topic: 'Human and non-human numeral classifiers and vigesimal base-20 numerals',
			chapters: [10]
		},
		{
			form: 'ikasma, e-',
			topic: 'Additive (ikasma ‘exceed’) and subtractive (e-) vigesimal numeral linkers',
			chapters: [10]
		},
		{
			form: 'hemanta, hunna, nen, nep',
			topic: 'Interrogative and indefinite pronouns',
			chapters: [10, 18, 20]
		},
		{
			form: 'hunak, ney',
			topic: 'Locative interrogative and indefinite pro-forms (‘where’)',
			chapters: [10, 20]
		},
		{
			form: 'or, oro',
			topic: 'General bound locative noun (‘place, inside’) hosting case postpositions',
			chapters: [8, 10, 25]
		},
		{
			form: 'ka, pok, sam, osmak, corpok',
			topic: 'Bound spatial and relational nouns (‘top, underneath, side, behind, below’)',
			chapters: [8, 10, 25]
		},
		{
			form: 'ta',
			topic: 'Static locative postposition (‘at, in, on’)',
			chapters: [10, 25]
		},
		{
			form: 'un, en',
			topic: 'Allative/directional postposition (‘to, toward’; en in Tokachi and eastern Hokkaido)',
			chapters: [10, 24]
		},
		{
			form: 'wa, or wa',
			topic: 'Ablative postposition (‘from’) and oblique-agent marker in impersonal passives',
			chapters: [10, 13, 25]
		},
		{
			form: 'ani',
			topic: 'Instrumental postposition (‘with, by means of’)',
			chapters: [10, 25]
		},
		{
			form: 'tura, turano',
			topic: 'Comitative postposition and adverbial (‘with, together with’)',
			chapters: [10, 25]
		},
		{
			form: 'peka',
			topic: 'Perlative postposition (‘along, through, across’)',
			chapters: [10]
		},
		{
			form: 'pakno',
			topic: 'Terminative and extent postposition (‘up to, until, as far as’)',
			chapters: [10, 19]
		},
		{
			form: 'kasuno',
			topic: 'Comparative standard marker (‘more than, surpassing’)',
			chapters: [19]
		},
		{
			form: '-no',
			topic: 'Adverbializing suffix deriving manner adverbs from property verbs and clauses',
			chapters: [7, 10, 25]
		}
	];

	const valency: Entry[] = [
		{
			form: '-pa, -hci, ci',
			topic: 'Verbal plurality, pluractionality (-pa), and Shizunai outer plural ci',
			chapters: [11, 24]
		},
		{
			form: 'an/oka, ek/arki, arpa/paye, rayke/ronnu',
			topic: 'Suppletive singular/plural verb stem pairs',
			chapters: [11, 16, 25]
		},
		{
			form: '-a/-e, -i/-e, -ke/-ka, -u/-e',
			topic: 'Root-final intransitive/transitive lexical stem pairs',
			chapters: [11]
		},
		{
			form: '-re/-e/-te',
			topic: 'Productive morphological causative and phonologically conditioned allomorphy',
			chapters: [6, 14]
		},
		{
			form: '-ka, -ke',
			topic: 'Lexicalized causative (-ka) and anticausative (-ke) suffixes',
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
			chapters: [14, 25]
		},
		{
			form: 'ko-',
			topic: 'Applicative prefix (recipient, addressee, comitative, malefactive, goal)',
			chapters: [14, 25]
		},
		{
			form: 'o-',
			topic: 'Applicative prefix (location, goal, source)',
			chapters: [14]
		},
		{
			form: 'e-ko-, o-ko-',
			topic: 'Stacked applicative prefixes promoting multiple obliques',
			chapters: [14, 25]
		},
		{
			form: 'yay-',
			topic: 'Productive reflexive voice prefix',
			chapters: [13]
		},
		{
			form: 'si-',
			topic: 'Reflexive and autocausative voice prefix (more lexicalized than yay-)',
			chapters: [13]
		},
		{
			form: 'u-',
			topic: 'Reciprocal voice prefix',
			chapters: [13, 25]
		},
		{
			form: 'i-',
			topic: 'Antipassive / unspecified-object prefix (distinct from 4.O person prefix i=)',
			chapters: [13, 25]
		},
		{
			form: 'ci-',
			topic: 'Middle / resultative prefix (distinct from 1PL.EXCL person prefix ci=)',
			chapters: [13]
		},
		{
			form: 'a=/an= (+ or wa)',
			topic: 'Impersonal / indefinite-agent passive construction',
			chapters: [12, 13, 25]
		},
		{
			form: 'N + V (incorporation)',
			topic: 'Morphological noun incorporation and possessor stranding',
			chapters: [9, 15, 25]
		},
		{
			form: 'N V (quasi-incorporation)',
			topic: 'Tightly bonded object–verb complexes (Tamura’s linked transitives / Satō 2021)',
			chapters: [15]
		},
		{
			form: 'ki',
			topic: 'Pro-verb / light verb (‘do’) and metrical filler in chanted verse',
			chapters: [11, 23, 25]
		},
		{
			form: 'kore',
			topic: 'Lexical ditransitive verb (‘give’) and benefactive serialization',
			chapters: [11, 12, 25]
		},
		{
			form: 'CVC-CVC (reduplication)',
			topic: 'Full and partial reduplication for iterative, distributive, or intensive meaning',
			chapters: [6, 11]
		}
	];

	const tamNeg: Entry[] = [
		{
			form: 'ne',
			topic: 'Copula (‘be’) and equational / nominal predication',
			chapters: [19, 25]
		},
		{
			form: 'an, oka(y)',
			topic: 'Existential/locative verbs (SG/PL) and aspectual auxiliaries',
			chapters: [11, 16, 19, 25]
		},
		{
			form: 'kor an, kor oka',
			topic: 'Progressive and durative aspectual construction',
			chapters: [16]
		},
		{
			form: 'wa an, wa oka',
			topic: 'Resultative and attained-state aspectual construction',
			chapters: [16]
		},
		{
			form: 'kan an, kan oka',
			topic: 'Tokachi and Ishikari progressive / resultative aspectual construction',
			chapters: [16, 24, 25]
		},
		{
			form: 'a, rok, awan',
			topic: 'Perfect / anterior auxiliaries (SG a, PL rok) and Horobetsu mirative awan',
			chapters: [16, 24]
		},
		{
			form: 'oasi, okere, wa isam',
			topic: 'Phasal aspect constructions (inceptive, completive, exhaustive disappearance)',
			chapters: [16]
		},
		{
			form: 'rusuy',
			topic: 'Desiderative auxiliary (‘want to’)',
			chapters: [17, 25]
		},
		{
			form: 'kusu ne',
			topic: 'Prospective and intentional future modal construction',
			chapters: [17, 25]
		},
		{
			form: 'nankor',
			topic: 'Epistemic probability auxiliary (‘probably, will’)',
			chapters: [17]
		},
		{
			form: 'kuni',
			topic: 'Deontic/purposive modal and complementizer (‘should, in order that’)',
			chapters: [17, 21, 25]
		},
		{
			form: 'easkay, eaykap',
			topic: 'Dynamic ability (easkay ‘can’) and suppletive inability (eaykap ‘cannot’)',
			chapters: [17, 18, 25]
		},
		{
			form: 'ruwe (ne/an)',
			topic: 'Formal-noun inferential, explanatory, and personal-assertion evidential',
			chapters: [8, 17, 25]
		},
		{
			form: 'hawe (ne/an)',
			topic: 'Formal-noun auditory and reportative evidential',
			chapters: [8, 17]
		},
		{
			form: 'siri (ne/an)',
			topic: 'Formal-noun visual and direct-appearance evidential',
			chapters: [8, 17, 25]
		},
		{
			form: 'humi (ne/an)',
			topic: 'Formal-noun non-visual sensory and tactile/auditory-feeling evidential',
			chapters: [8, 17]
		},
		{
			form: 'somo',
			topic: 'Standard preverbal clausal negator',
			chapters: [18, 25]
		},
		{
			form: 'isam, sak',
			topic: 'Lexical negative existential (isam) and privative predicate (sak)',
			chapters: [18, 19, 25]
		},
		{
			form: 'eramiskari, erampewtek',
			topic: 'Suppletive negative cognition verbs (‘not know’)',
			chapters: [18]
		},
		{
			form: 'iteki, iteke, eciki',
			topic: 'Prohibitive negator (‘do not’) across Saru (iteki), Shizunai (iteke), and Ishikari (eciki)',
			chapters: [18, 20, 24, 25]
		},
		{
			form: 'ka hannehka nee',
			topic: 'Sakhalin analytic copular negation (cited for cross-branch contrast)',
			chapters: [18, 24, 25]
		}
	];

	const clauseDiscourse: Entry[] = [
		{
			form: 'ya, he',
			topic: 'Polar-interrogative and focus-question particles',
			chapters: [20]
		},
		{
			form: 'yan, ya (imperative)',
			topic: 'Imperative softeners (standard yan; northern/central colloquial ya)',
			chapters: [20, 24, 25]
		},
		{
			form: 'ro',
			topic: 'Hortative sentence-final particle (‘let us’)',
			chapters: [20]
		},
		{
			form: 'na, wa (final), so',
			topic: 'Assertive (na), conversational (wa), and performance-frame (so) final particles',
			chapters: [20, 22, 25]
		},
		{
			form: 'wa, hine',
			topic: 'Same-subject favouring clause-chaining conjunctives',
			chapters: [21, 25]
		},
		{
			form: 'akusu, akus, awa',
			topic: 'Switch-reference and narrative-transition conjunctives (Shizunai akus, verse awa)',
			chapters: [21, 23, 25]
		},
		{
			form: 'kor, kane, ainne',
			topic: 'Simultaneous and durative clause linkers (‘while, as’)',
			chapters: [16, 21, 25]
		},
		{
			form: 'tek, konno',
			topic: 'Regional sequential (Tokachi tek) and durative (Shizunai konno) linkers',
			chapters: [21, 24, 25]
		},
		{
			form: 'yak, yakne, yakun, cik',
			topic: 'Conditional subordinators (‘if, when’; regional cik in eastern Hokkaido)',
			chapters: [21, 24]
		},
		{
			form: 'yakka, hike',
			topic: 'Concessive (‘even if, although’) and adversative subordinators',
			chapters: [21, 25]
		},
		{
			form: 'kusu',
			topic: 'Causal (‘because’) and purposive (‘in order to’) subordinator',
			chapters: [17, 21, 25]
		},
		{
			form: 'newa, ka ... ka',
			topic: 'Nominal coordination (newa) and paired verbal/clausal coordination (ka ... ka)',
			chapters: [21, 25]
		},
		{
			form: 'sekor, ari',
			topic: 'Quotative and speech/thought complementizer particles (eastern/northern ari)',
			chapters: [21, 22, 24, 25]
		},
		{
			form: 'anak, anakne',
			topic: 'Topic-marking particles',
			chapters: [22, 25]
		},
		{
			form: 'ka, patek, poka',
			topic: 'Additive (ka), restrictive (patek ‘only’), and scalar (poka ‘at least’) focus particles',
			chapters: [18, 22, 25]
		},
		{
			form: 'tap, tapan',
			topic: 'Emphatic focus particle (tap) and formal respectful predicate (tapan)',
			chapters: [22, 23, 25]
		},
		{
			form: 'nen ka, nep ka',
			topic: 'Negative polarity indefinites (‘anyone/no one, anything/nothing’)',
			chapters: [18, 25]
		},
		{
			form: 'u (metrical)',
			topic: 'Verse-register metrical syllable filler in yukar',
			chapters: [23, 25]
		},
		{
			form: 'sakehe',
			topic: 'Fixed recurring vocal refrain framing kamuy yukar lines',
			chapters: [23, 25]
		}
	];
</script>

<S t="Using this index" id="using-index">
	<p>
		This curated finding aid links core Hokkaido Ainu grammatical affixes, particles, auxiliaries,
		and syntactic constructions to the chapters (1–25) where they are analysed. Homophonous forms
		with distinct grammatical functions—such as fourth-person object <i lang="ain-Latn">i=</i>
		versus antipassive <i lang="ain-Latn">i-</i>, first-person plural exclusive
		<i lang="ain-Latn">ci=</i> versus middle <i lang="ain-Latn">ci-</i>, or clause-chaining
		<i lang="ain-Latn">wa</i> versus sentence-final <i lang="ain-Latn">wa</i>—receive separate
		entries.
	</p>
	<p>
		In normalized notation, <code>=</code> marks personal-affix boundaries and <code>-</code> marks
		derivational or inflectional word-internal boundaries. Multi-word constructions (such as
		<i lang="ain-Latn">kor an</i>, <i lang="ain-Latn">e-ko-</i>, and <i lang="ain-Latn">N + V</i>)
		are included alongside bound morphemes for ease of lookup. For transcription and glossing
		conventions, see <Xr ch="orthography-and-conventions" /> and the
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
<S t="Nominal, numeral, and spatial morphology" id="nominal">{@render table(nominal)}</S>
<S t="Verbal valency, plurality, and voice" id="valency">{@render table(valency)}</S>
<S t="TAM, evidentiality, and negation" id="tam-neg">{@render table(tamNeg)}</S>
<S t="Clause linkage, sentence types, and discourse" id="clause-discourse">{@render table(clauseDiscourse)}</S>
