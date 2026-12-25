/**
 * Table of contents for the reference grammar.
 *
 * GENERATED FILE — produced by scripts/gen-grammar.ts from toc-final.json.
 * Do not edit by hand; edit toc-final.json and re-run the script instead.
 *
 * Chapter numbers are derived from array order (1-based). Each chapter is a
 * Svelte component at `$lib/grammar/chapters/<slug>.svelte`. The two appendix
 * pages (abbreviations, references) are rendered from data modules instead.
 */

export interface ChapterMeta {
	slug: string;
	/** Full chapter title as shown on the page. */
	title: string;
	/** Shorter label for navigation, defaults to title. */
	short?: string;
	/** One-sentence summary for the table of contents. */
	summary: string;
}

export interface Part {
	title: string;
	chapters: ChapterMeta[];
}

export const parts: Part[] = [
	{
		title: "Part I — Introduction, Sources, and Conventions",
		chapters: [
			{
				slug: "introduction-and-typological-profile",
				title: "The Hokkaido Ainu Language: Setting, History, Classification, and Typological Profile",
				summary: "Ethnonym, homeland, sociolinguistic status and revitalization, isolate classification and macro-comparison controversies, history of description, and typological overview."
			},
			{
				slug: "sources-dialects-and-corpora",
				title: "Documentary Sources, Dialects, Oral Literature, and Corpus Methodology",
				summary: "Reference grammars, dictionaries, early records, oral-literature genres and spoken corpora, Hokkaido dialect groupings, and corpus-evidence methodology."
			},
			{
				slug: "orthography-and-conventions",
				title: "Writing Systems, Transcription, Glossing, and Analytical Conventions",
				summary: "Latin phonemic transcription, katakana small-kana codas, historical orthographies, word division, Leipzig interlinear glossing, citations, and evidence grades."
			}
		]
	},
	{
		title: "Part II — Phonology, Prosody, and Morphophonology",
		chapters: [
			{
				slug: "segmental-phonology-and-phonotactics",
				title: "Segmental Phonology, Syllable Structure, and Phonotactics",
				summary: "Consonants, vowels, /s/ palatalization, /r/ and coda-r, laryngeals (/ʔ/, /h/), glides and hiatus, the (C)V(C) syllable template, coda constraints, and loanword adaptation."
			},
			{
				slug: "prosody-and-pitch-accent",
				title: "Pitch Accent, Word Prosody, and Utterance Intonation",
				summary: "The pitch-accent placement rule, accented versus accentless dialects, prosodic unit and accent-versus-tone analyses, minimal pairs, compound/affixal accent, and intonation."
			},
			{
				slug: "morphophonology-and-sandhi",
				title: "Morphophonology, Sandhi, Stem Alternations, and Reduplication",
				summary: "Coda-r and nasal assimilation, cluster simplification, glide epenthesis, citation versus combining stem shapes, personal-affix junctural sandhi, casual reduction, and reduplication."
			}
		]
	},
	{
		title: "Part III — Word Classes and the Nominal System",
		chapters: [
			{
				slug: "word-classes-and-word-formation",
				title: "Word Classes, Compounding, Derivation, and Lexical Categories",
				summary: "The noun/verb bipartition and diagnostics, property verbs and the no-adjective thesis, nominal derivation (-po), noun-noun compounding, and lexical nominalizers (-p/-pe, -i/-hi, -kur)."
			},
			{
				slug: "nouns-and-the-noun-phrase",
				title: "Nominal Subclasses, Formal Nouns, Number, and Noun Phrase Structure",
				summary: "Common, proper, and bound nouns, the formal-noun set (ruwe, hawe, siri, humi, hi, pe, kur), transnumerality and -utar, and NP-internal constituent order and modification."
			},
			{
				slug: "possession-and-affiliative-morphology",
				title: "Possession, the Concept/Affiliative Opposition, and Possessive Constructions",
				summary: "Alienable versus inalienable possession, concept versus affiliative stem forms (-V/-hV), possessive person marking, kor possessive constructions, and external possession."
			},
			{
				slug: "pronouns-demonstratives-numerals-and-postpositions",
				title: "Pronouns, Demonstratives, Numerals, Quantifiers, and Postpositions",
				summary: "Independent pronouns, demonstratives and spatial deixis, vigesimal numerals and classifiers, quantifiers, locative nouns, and case/adverbial postpositions."
			}
		]
	},
	{
		title: "Part IV — The Verb, Person Marking, and Valency",
		chapters: [
			{
				slug: "verb-structure-and-plurality",
				title: "The Verbal Template, Valence Classes, and Verbal Number",
				summary: "The verb-word template, zero-valent, intransitive, transitive, and ditransitive subclasses, root-final transitivity pairs, and verbal plurality/pluractionality (-pa, suppletion, -hci)."
			},
			{
				slug: "person-marking-and-alignment",
				title: "Person Marking, Fourth Person / Clusivity, and Alignment",
				summary: "Subject and object personal affixes, prefix/suffix asymmetry, transitive indexing hierarchies, fourth-person functions (inclusive, indefinite, honorific, logophoric), and alignment."
			},
			{
				slug: "valency-decreasing-voice",
				title: "Valency-Decreasing Voice: Reflexive, Reciprocal, Antipassive, and Impersonal/Passive",
				summary: "Reflexives (yay-, si-), reciprocal (u-), antipassive/detransitive (i-), middle (ci-), indefinite-agent/passive constructions (a=/an=), and voice-stacking constraints."
			},
			{
				slug: "valency-increasing-voice",
				title: "Valency-Increasing Voice: Causatives and Applicatives",
				summary: "Morphological causatives (-re/-e/-te, -ka, -yar), analytical causatives, the applicative prefixes (e-, ko-, o-) with corpus distributions, and valence-stacking rules."
			},
			{
				slug: "noun-incorporation-and-quasi-incorporation",
				title: "Noun Incorporation, Possessor Stranding, and Quasi-Incorporation",
				summary: "Object, subject, and adverbial incorporation, possessor stranding, Sato (2021) quasi-incorporation and Tamura's linked transitives, and typological/diachronic framing."
			}
		]
	},
	{
		title: "Part V — Predicate Semantics: TAM, Evidentiality, and Polarity",
		chapters: [
			{
				slug: "tense-aspect-and-auxiliaries",
				title: "Tenselessness, Aspectual Auxiliaries, and Motion/Directional Constructions",
				summary: "Tenselessness and temporal reference, progressive and resultative auxiliaries (kor an, wa an), phasal/iterative/habitual aspect, and directional/motion verbs."
			},
			{
				slug: "modality-and-evidentiality",
				title: "Modality, Mood, and the Formal-Noun Evidential System",
				summary: "Desiderative, epistemic, deontic, and dynamic modality (rusuy, kusu ne, nankor, kuni, easkay), formal-noun evidentials (ruwe, hawe, siri, humi), and genre patterning."
			},
			{
				slug: "negation-and-polarity",
				title: "Clausal, Constituent, Lexical, and Prohibitive Negation",
				summary: "Standard negation (somo), lexical and suppletive negatives (isam, sak, eramiskari, eaykap), negative polarity and concord, constituent negation, and prohibitives (iteki)."
			}
		]
	},
	{
		title: "Part VI — Clause Structure, Complex Sentences, and Information Structure",
		chapters: [
			{
				slug: "simple-clauses-copulas-and-existentials",
				title: "Simple Clauses, Copulas, Existentials, and Non-Verbal Predication",
				summary: "Head-final SOV constituent order, grammatical relations, copular predication (ne), existential/locative/possessive predicates (an/oka, kor), and comparatives."
			},
			{
				slug: "sentence-types-questions-and-commands",
				title: "Sentence Types: Questions, Commands, Wishes, and Exclamations",
				summary: "Polar and content interrogatives, sentence-final particles (ya, he), imperatives, prohibitives, hortatives and optatives (ro, yan), and exclamatives."
			},
			{
				slug: "clause-linkage-subordination-and-nominalization",
				title: "Clause Linkage, Subordination, Complementation, and Relativization",
				summary: "Clause chaining (wa, hine, akusu) and switch-reference, coordination, adverbial clauses (yakne, yakka, kusu), complementation (sekor, formal nouns), and relative clauses."
			},
			{
				slug: "information-structure-and-discourse",
				title: "Information Structure, Reference Tracking, and Discourse Particles",
				summary: "Topic marking (anakne), focus and clefting, word-order variation, zero anaphora and participant tracking, quotation/reported speech, and discourse particles."
			}
		]
	},
	{
		title: "Part VII — Variation, Registers, History, and Connected Texts",
		chapters: [
			{
				slug: "registers-oral-poetics-and-pragmatics",
				title: "Registers, Oral Poetics, Parallelism, and Pragmatic Formulae",
				summary: "Prose versus verse (yukar, kamuy yukar, uwepeker), poetic parallelism and couplets, archaic/elevated forms, gendered and honorific/taboo registers, and ritual formulae."
			},
			{
				slug: "dialect-variation-and-comparative-ainu",
				title: "Hokkaido Dialect Geography and Sakhalin/Kuril Structural Contrast",
				summary: "Southwest versus Northeast/Central Hokkaido isoglosses, Sakhalin and Kuril structural contrasts, and contact/diachronic overview."
			},
			{
				slug: "annotated-texts",
				title: "Annotated Texts Across Hokkaido Genres and Dialects",
				summary: "Curated, source-attributed, interlinearly glossed Hokkaido Ainu texts and excerpts across genres and dialects, respecting source provenance and rights."
			}
		]
	},
	{
		title: "Part VIII — Reference Apparatus",
		chapters: [
			{
				slug: "glossary-of-grammatical-terms",
				title: "Glossary of Grammatical Terms",
				summary: "Definitions of key descriptive and typological terms as used in this reference grammar, with cross-references to the main chapters."
			},
			{
				slug: "index-of-grammatical-morphemes",
				title: "Index of Grammatical Morphemes",
				summary: "Curated finding aid linking Hokkaido Ainu grammatical affixes, particles, auxiliaries, and constructions to the chapters where they are analysed."
			},
			{
				slug: "index-of-examples-sources-dialects",
				title: "Index of Examples, Sources, and Dialects",
				summary: "Index of displayed interlinear examples grouped by cited source and dialect label."
			},
			{
				slug: "index-of-subjects",
				title: "Index of Subjects",
				summary: "Alphabetical index of chapter and section topics across the reference grammar."
			}
		]
	}
];

/** Unnumbered front-matter chapters; chapterNumber() yields 0 for these. */
const FRONT_MATTER = new Set<string>([]);

const allChapters: ChapterMeta[] = parts.flatMap((p) => p.chapters);

/**
 * The numbered chapters, in order; array index + 1 is the chapter number.
 * Front matter is excluded so that adding it never renumbers anything.
 */
export const chapters: ChapterMeta[] = allChapters.filter((c) => !FRONT_MATTER.has(c.slug));

export function chapterNumber(slug: string): number {
	return chapters.findIndex((c) => c.slug === slug) + 1;
}

export function chapterBySlug(slug: string): ChapterMeta | undefined {
	return allChapters.find((c) => c.slug === slug);
}

/** Back-matter pages rendered from data rather than chapter files. */
export const appendices = [
	{ slug: 'abbreviations', title: 'Abbreviations and conventions' },
	{ slug: 'references', title: 'References' }
] as const;
