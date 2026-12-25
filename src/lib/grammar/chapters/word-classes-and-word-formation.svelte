<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Word-Class Inventory and Diagnostics" id="word-class-inventory">
	<p>
		Hokkaido Ainu lexical items divide fundamentally into two open, major classes—nouns and
		verbs—supplemented by closed classes of particles (or clitics), adverbs, adnominals
		(prenominals), auxiliary verbs, and interjections ‹consensus›
		<Ref k="nakagawa2022pos" p="14.1" paren /> <Ref k="nakagawa2024" p="116–117" paren />
		<Ref k="bugaeva2012" p="470–471" paren />. Unlike many Eurasian languages, Ainu has no
		conjugations or inflectional paradigms that alter a word’s stem shape
		<Ref k="refsing1986" p="23" paren />, nor does it possess articles
		<Ref k="majewicz2022" p="4.5" paren />, grammatical gender, or case inflection on nouns
		<Ref k="shibatani1990" paren />. Word-class membership is therefore diagnosed primarily by
		syntactic distribution, personal-affix compatibility, arity (valency), and derivational
		behavior.
	</p>

	<p>
		Descriptive traditions organize the inventory along three closely related axes. Kindaichi
		originally proposed a bipartite division separating words that combine with personal affixes
		from those that do not <Ref k="refsing1986" p="20–21" paren />. In her grammar of Shizunai
		Ainu, <Ref k="refsing1986" p="45, 75, 77" /> (followed by <Ref k="majewicz2022" p="4.5" />)
		posits an initial tripartite division into <strong>nominals</strong> (free forms unable to
		function as predicates), <strong>verbals</strong> (forms capable of functioning as predicates),
		and <strong>clitics</strong> (bound forms unable to stand independently either as predicates or
		as isolated adjuncts to a predicate), while treating conjunctions, interjections, and adverbs as
		free forms serving as adverbial adjuncts that cannot act as relational adjuncts
		<Ref k="refsing1986" p="77, 273" paren />. Many seemingly bound forms—case postpositions, noun
		prefixes, and auxiliaries—arose historically from independent words that assumed dependent
		roles <Ref k="refsing1986" p="20" paren />. In the Japanese descriptive tradition represented by
		<Ref k="nakagawa2022pos" p="14.1, 14.3" />, <Ref k="nakagawa2024" p="116–117, 214, 295" />, and
		<Ref k="sato2008" p="2" /> (who notes the broad structural parallel with Japanese part-of-speech
		inventories), words are grouped on syntactic grounds into six or seven parts of speech:
		<strong>nouns</strong> (elements heading noun phrases that serve as verb arguments and take at
		most one personal affix), <strong>verbs</strong> (elements occupying predicate position and
		taking one or two personal affixes), <strong>adverbs</strong>, <strong>adnominals
		(prenominals)</strong>, <strong>interjections</strong>, <strong>auxiliary verbs</strong>, and
		<strong>particles</strong> (subdivided into case, conjunctive, adverbial, and sentence-final
		particles). Within the particle domain, Tamura’s model defines adverbial particles as elements
		that combine with verbal, nominal, or adverbial hosts without changing their syntactic category,
		whereas Refsing groups focus particles, restrictives, quasi-restrictives, comparators, and
		distributives under <em>restrictive postpositions</em> <Ref k="refsing1986" p="48" paren />.
	</p>

	<table>
		<caption>Major word-class diagnostics and arity values in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Class</th>
				<th>Predicative without copula</th>
				<th>NP argument without nominalizer</th>
				<th>Personal affixes</th>
				<th>Arity (Nakagawa)</th>
				<th>Zero-conversion</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Common nouns (concept form)</td>
				<td>No (requires <i lang="ain-Latn">ne</i>)</td>
				<td>Yes</td>
				<td>None on concept form; A-series on affiliative form only</td>
				<td>&minus;1 (concept) / 0 (affiliative)</td>
				<td>No</td>
			</tr>
			<tr>
				<td>Intransitive (1-place) verbs (incl. property verbs)</td>
				<td>Yes</td>
				<td>Yes (via zero-conversion)</td>
				<td>S-series</td>
				<td>+1</td>
				<td>Productive V → N</td>
			</tr>
			<tr>
				<td>Transitive (2-/3-place) verbs</td>
				<td>Yes</td>
				<td>No (requires nominalizer or detransitivization)</td>
				<td>A- and O-series</td>
				<td>+2 / +3</td>
				<td>Only after detransitivizing <i lang="ain-Latn">i-</i> or object incorporation</td>
			</tr>
			<tr>
				<td>Adverbs</td>
				<td>No</td>
				<td>No</td>
				<td>O-series only (if any)</td>
				<td>0 (postpositional adverbs: +1)</td>
				<td>No</td>
			</tr>
			<tr>
				<td>Adnominals (prenominals)</td>
				<td>No</td>
				<td>No</td>
				<td>None</td>
				<td>0</td>
				<td>Some overlap with adverbs</td>
			</tr>
			<tr>
				<td>Auxiliary verbs</td>
				<td>Heads VP with lexical V</td>
				<td>No</td>
				<td>Varies by auxiliary</td>
				<td>0</td>
				<td>No</td>
			</tr>
			<tr>
				<td>Particles / clitics</td>
				<td>No</td>
				<td>No</td>
				<td>None</td>
				<td>0 (case particles: +1)</td>
				<td>No</td>
			</tr>
			<tr>
				<td>Interjections</td>
				<td>Independent utterance</td>
				<td>No</td>
				<td>None</td>
				<td>0</td>
				<td>Rare overlap with verbs</td>
			</tr>
		</tbody>
	</table>

	<p>
		The predicate slot of a clause is invariably occupied by a verb phrase headed by a verb or
		auxiliary verb <Ref k="nakagawa2022pos" p="14.2" paren />. Unlike Japanese verbs, Ainu verbs
		make no inflectional distinction between conclusive (sentence-final) and conjunctive or
		adnominal forms <Ref k="nakagawa2024" p="515" paren />; the smallest verbal form capable of
		standing as an independent word is termed the <strong>basic form</strong> (e.g.
		<i lang="ain-Latn">komke</i>, <i lang="ain-Latn">komo</i>, <i lang="ain-Latn">tuye</i>,
		<i lang="ain-Latn">tuy</i>; <Ref k="nakagawa2024" p="136" paren />). A small but high-frequency
		class of <strong>separable verbs</strong> exhibits semantic unity while behaving grammatically
		as two words, including <i lang="ain-Latn">kes anpa</i>, <i lang="ain-Latn">ka opas</i>,
		<i lang="ain-Latn">ka opiwki</i>, <i lang="ain-Latn">ka ose</i>, <i lang="ain-Latn">ka oyki</i>,
		and <i lang="ain-Latn">par oyki</i> <Ref k="sato2008" p="230" paren />. Because nouns cannot
		serve directly as clausal predicates, nominal predication requires the copula
		<A w="ne" gl="be" /> (see <Xr ch="simple-clauses-copulas-and-existentials" />):
	</p>

	<Ex
		m="okkayo ku=ne"
		g="man 1SG.A=COP"
		tr="I am a man."
		cite="nakagawa2024:132"
		dial="HK"
		place="Nakagawa ex. 23"
	/>

	<Ex
		m="inkar=an akus e=an ru-we a=nukar"
		g="look=4.S then 2SG.S=exist track-POSS 4.A=see"
		tr="When I looked, I saw that you were there."
		cite="nakagawa2024:131"
		dial="SAR"
		place="Nakagawa ex. 18"
		note="Intransitive inkar takes the 4.S suffix =an, whereas transitive nukar takes the 4.A prefix a=."
	/>

	<Ex
		m="upas tum a=oma wa karkarse=an"
		g="snow midst 4.A=enter CONJ roll=4.S"
		tr="I sank into the snow and rolled."
		cite="nakagawa2024:212"
		dial="CHI"
		place="Nakagawa ex. 221"
	/>

	<p>
		The minor classes of <strong>adnominals</strong> and <strong>adverbs</strong> are distinguished
		sharply from verbs and from one another <Ref k="nakagawa2024" p="117, 286, 366–367" paren />
		<Ref k="refsing1986" paren /> <Ref k="murasaki2025" p="23, 105" paren />:
	</p>
	<ul>
		<li>
			<strong>Adnominals (adnouns / prenominals)</strong> precede nouns (and occasionally
			nominalizers), take no personal affixes, have arity 0, and cannot occur in predicate
			position—separating adnominal <i lang="ain-Latn">sino</i> ‘real, true’ from the stative verb
			<i lang="ain-Latn">pirka</i> ‘be good’ <Ref k="refsing1986" paren />
			<Ref k="nakagawa2024" p="117, 367" paren />. Several items straddle the adnominal and adverb
			classes: <i lang="ain-Latn">oar</i> (‘one of a pair / completely’, as in
			<i lang="ain-Latn">oar tek</i> vs. <i lang="ain-Latn">oar isam</i>),
			<i lang="ain-Latn">sonno</i>, and <i lang="ain-Latn">sino</i> function in both roles, while
			<i lang="ain-Latn">usa</i> is basically an adverb used adnominally in repetitive coordination
			<Ref k="nakagawa2024" p="286" paren />.
		</li>
		<li>
			<strong>Adverbs</strong> modify verb phrases and take no nominative personal affixes
			(contrasting e.g. adverb <i lang="ain-Latn">sonno</i> with intransitive verb
			<i lang="ain-Latn">sunke</i> in Sakhalin Ainu; <Ref k="murasaki2025" p="105" paren />).
			Ordinary adverbs such as <i lang="ain-Latn">pirkano</i> ‘well’, <i lang="ain-Latn">eytasa</i>
			‘too much’, and the negative/prohibitive adverbs <i lang="ain-Latn">somo</i> and
			<i lang="ain-Latn">iteki</i> have arity 0 <Ref k="nakagawa2024" p="366–367" paren />.
			<strong>Postpositional adverbs</strong> such as <i lang="ain-Latn">ani</i> ‘with’ and
			<i lang="ain-Latn">tura</i> ‘together with’ have arity +1 (like case particles), express
			meanings akin to case particles while remaining capable of independent adverbial use, and
			take only objective personal affixes if any <Ref k="nakagawa2024" p="117, 123, 367" paren />
			<Ref k="sato2008" p="3" paren />.
		</li>
	</ul>

	<Ex
		m="en=sam un tup kor oka."
		g="1SG.O=beside ALLAT move.across CONJ exist"
		tr="(She) has come over to my side."
		cite="nakagawa2024:241"
		dial="CHI"
		place="Nakagawa ex. 281"
		note="Locational noun sam takes the O-series prefix en=, distinguishing it from A-series possessive prefixes on common nouns."
	/>

	<p>
		Conversely, one-argument (intransitive) verbs and one-valence verb phrases can in principle
		undergo <strong>zero-conversion</strong> to function grammatically as nouns expressing a general
		concept without any morphological modification, in both Hokkaido and Sakhalin Ainu ‹consensus›
		<Ref k="bugaeva2016" paren /> <Ref k="nakagawa2024" p="120, 491" paren />
		<Ref k="sato2025a" paren /> <Ref k="tangiku2022" p="9.8" paren />
		<Ref k="murasaki2025" p="30" paren />. Thus <i lang="ain-Latn">yukar</i>,
		<i lang="ain-Latn">uwepeker</i> (<i lang="ain-Latn">uepeker</i>), and
		<i lang="ain-Latn">iomante</i> are underlyingly intransitive verbs meaning ‘recite a heroic
		epic’, ‘tell a folktale’, and ‘send the spirit of a <i lang="ain-Latn">kamuy</i>’—confirmed by
		the causative <i lang="ain-Latn">yukar-e</i> ‘cause someone to recite a
		<i lang="ain-Latn">yukar</i>’—yet they routinely appear as bare nominal arguments
		<Ref k="nakagawa2024" p="120, 491" paren />. Similarly, <i lang="ain-Latn">sukup</i> ‘grow up’
		converts directly to ‘life, living’ <Ref k="sato2008" p="363" paren />, Saru
		<i lang="ain-Latn">tokapipe</i> functions both as a noun ‘lunch’ and as a one-place verb
		<Ref k="nakagawa2024" p="270" paren />, and <i lang="ain-Latn">ekimne</i> ‘go to the mountains /
		go hunting’ functions both as an intransitive verb and as an adverb
		<Ref k="bugaeva2022" p="20.2" paren />. Likewise, the intransitive verb
		<A w="ipe" gl="eat, have a meal" /> converts directly into a noun ‘meal’, extending semantically
		to ‘food’, ‘kernel of a nut’, ‘blade of a sword’, and ‘contents of a song or speech’, whereas
		the transitive verb <A w="e" gl="eat" /> cannot undergo zero-conversion
		<Ref k="nakagawa2024" p="121" paren />.
	</p>

	<Ex
		m="sonno ku=pewre or ta ku=nu yukar ne ru-we ne"
		g="truly 1SG.S=be.young inside LOC 1SG.A=hear yukar COP track-POSS COP"
		tr="That is truly a yukar I heard back when I was young."
		cite="nakagawa2024:118"
		dial="SAR"
	/>

	<p>
		For nominal subclasses and formal nouns see <Xr ch="nouns-and-the-noun-phrase" />; for verbal
		valence classes and the verbal template see <Xr ch="verb-structure-and-plurality" />.
	</p>
</S>

<S t="Property Verbs and the No-Adjective Thesis" id="property-verbs">
	<p>
		Hokkaido Ainu lacks an independent lexical class of adjectives; words expressing property
		concepts (dimension, color, value, physical quality, such as <i lang="ain-Latn">pirka</i> ‘be
		good’, <i lang="ain-Latn">pon</i> ‘be small’, and <i lang="ain-Latn">méan</i> ‘be cold’) belong
		to the class of intransitive verbs ‹consensus› <Ref k="bugaeva2012" p="470–471" paren />
		<Ref k="bugaeva2014" paren /> <Ref k="bugaeva2015" p="43" paren />
		<Ref k="bugaeva2021poss" paren /> <Ref k="nakagawa2022pos" p="14.2" paren />
		<Ref k="nakagawa2024" p="117, 124" paren /> <Ref k="refsing1986" p="77, 140" paren />
		<Ref k="sato2008" p="3" paren /> <Ref k="shibatani1990" p="18–19" paren />. The same holds in
		Sakhalin Ainu <Ref k="murasaki2025" p="90" paren />. Historically, Chiri Mashiho’s 1942 study was
		the first to propose that Ainu requires no separate adjective class
		<Ref k="nakagawa2024" p="83" paren />; earlier, <Ref k="kindaichi1936" /> still labeled property
		words “adjectives” with attributive and predicative uses, while acknowledging that their
		personal inflection matched that of Class II (intransitive) verbs completely.
	</p>

	<p>
		Five morphosyntactic diagnostics confirm that property-concept words are intransitive verbs:
	</p>
	<ul>
		<li>
			<strong>Direct predication without a copula:</strong> Property words predicate directly of a
			subject NP just like any dynamic intransitive verb, with no formal or distributional
			difference between attributive and predicative positions
			<Ref k="nakagawa2022pos" p="14.2" paren /> <Ref k="refsing1986" p="140" paren />
			<Ref k="shibatani1990" p="18–19" paren />.
		</li>
		<li>
			<strong>Identical subject person marking:</strong> Property words take the exact same set of
			intransitive subject affixes (<i lang="ain-Latn">ku=</i>, <i lang="ain-Latn">=as</i>,
			<i lang="ain-Latn">e=</i>, <i lang="ain-Latn">es=</i>, <i lang="ain-Latn">eci=</i>,
			<i lang="ain-Latn">=an</i>) as other intransitive verbs
			<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2022pos" p="14.2" paren />
			<Ref k="nakagawa2024" p="119" paren /> <Ref k="shibatani1990" p="18" paren />.
		</li>
		<li>
			<strong>Valency-changing derivation:</strong> Causative suffixes
			(<i lang="ain-Latn">-re</i>, <i lang="ain-Latn">-ka</i>, <i lang="ain-Latn">-te</i>),
			applicative prefixes (<i lang="ain-Latn">e-</i>, shifting Class II stems to transitive Class I
			verbs), and reflexive prefixes (<i lang="ain-Latn">yay-</i>) attach freely to property words
			whenever semantically compatible: e.g. <i lang="ain-Latn">wen</i> ‘be bad’ &rarr;
			<i lang="ain-Latn">wente</i> ‘destroy’, <i lang="ain-Latn">pirka</i> ‘be good’ &rarr;
			<i lang="ain-Latn">pirkare</i> ‘make good’, <i lang="ain-Latn">askay</i> ‘be able’ &rarr;
			<i lang="ain-Latn">easkay</i> ‘be able to do’, and <i lang="ain-Latn">peker</i> ‘be bright’
			&rarr; <i lang="ain-Latn">yaykouepekere</i> <Ref k="kindaichi1936" paren />
			<Ref k="nakagawa2022pos" p="14.2" paren /> <Ref k="refsing1986" p="141" paren />.
		</li>
		<li>
			<strong>Auxiliary <i lang="ain-Latn">ki</i> ‘do’ in asserted forms:</strong> In both Hokkaido
			and Sakhalin Ainu, asserted (emphatic/negative-support) forms of property verbs are formed
			with the auxiliary <i lang="ain-Latn">ki</i> ‘do’, identically to dynamic verbs
			<Ref k="refsing1986" p="27" paren />.
		</li>
		<li>
			<strong>Inherent stative–inchoative duality:</strong> Stative property verbs such as
			<A w="poro" gl="be big, grow up" />, <A w="hure" gl="be red, turn red" />,
			<A w="pirka" gl="be good, get well" />, and <i lang="ain-Latn">rupne</i> ‘be big (among the
			same kind) / become an adult, grow old’ (as in <i lang="ain-Latn">rupne mat</i> ‘old woman’)
			express both a state and entry into that state without derivational morphology
			<Ref k="nakagawa2024" p="119, 124, 438" paren /> <Ref k="sato2008" p="20, 352, 357, 359" paren />
			<Ref k="shibatani1990" p="18" paren />. Because inchoative meaning is already encoded in the
			stem, property verbs cannot combine with the copula <i lang="ain-Latn">ne</i> to form an
			inchoative predicate <Ref k="nakagawa2022pos" p="14.2" paren />
			<Ref k="nakagawa2024" p="119" paren />.
		</li>
	</ul>

	<p>
		Degree modification on stative property verbs is achieved by prefixation:
		<i lang="ain-Latn">ar-</i> and <i lang="ain-Latn">si-</i> intensify the property, whereas
		<i lang="ain-Latn">ru-</i> marks a slight or partial degree (e.g. <i lang="ain-Latn">sesek</i>
		‘be warm’ &rarr; <i lang="ain-Latn">rusesek</i> ‘be lukewarm’; <Ref k="refsing1986" paren />).
		Core property verbs also carry regular social and evaluative extensions, such as
		<i lang="ain-Latn">poro</i> ‘big; adult, full-fledged’ <Ref k="sato2008" p="352" paren /> and
		<i lang="ain-Latn">páse</i> ‘heavy; noble, great’ <Ref k="sato2008" p="309" paren />.
	</p>

	<Ex
		m="toan nupuri ri"
		g="that mountain be.tall"
		tr="That mountain is high."
		cite="shibatani1990:19"
		dial="HK"
	/>

	<Ex
		m="rera ruy"
		g="wind be.strong"
		tr="The wind is strong."
		cite="shibatani1990:19"
		dial="HK"
	/>

	<Ex
		m="oka=an ayne tane asinuma ka poro=an"
		g="exist=4.S then now 4.SG also grow.up=4.S"
		tr="As we lived on, I too had now quite grown up."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 10"
	/>

	<p>
		In adnominal position, property verbs precede the head noun directly with no linking morpheme,
		identical in structure to gap-strategy relative clauses (see
		<Xr ch="nouns-and-the-noun-phrase" /> and
		<Xr ch="clause-linkage-subordination-and-nominalization" />):
	</p>

	<Ex
		m="pon hekaci"
		g="be.small child"
		tr="a small child"
		cite="nakagawa2022pos:475"
		dial="HK"
	/>

	<p>
		Many lexicalized property verbs are historically derived from nouns, roots, or verbs via a
		closed set of stative formatives documented by <Ref k="kindaichi1936" />:
	</p>

	<table>
		<caption>Historical property-verb (stative) derivational suffixes</caption>
		<thead>
			<tr>
				<th>Suffix</th>
				<th>Historical source</th>
				<th>Semantic function / examples</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-an</i></td>
				<td><i lang="ain-Latn">an</i> ‘exist’</td>
				<td>Derives property verbs from nouns; also demonstrative/interrogative statives from pronouns</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ash</i></td>
				<td><i lang="ain-Latn">as</i> ‘stand’</td>
				<td>Physical or personal attributes from body-part and related nouns</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-o</i>; <i lang="ain-Latn">-ush</i></td>
				<td><i lang="ain-Latn">o</i> ‘be inside/attached’; <i lang="ain-Latn">-ush</i> (historical PL of <i lang="ain-Latn">-un</i>)</td>
				<td>Presence or attachment of a nominal quality</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-nu</i> / <i lang="ain-Latn">-ashnu</i></td>
				<td>Bound</td>
				<td>‘Abundant in N’; intensifies <i lang="ain-Latn">-ash</i> statives</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ne</i></td>
				<td><i lang="ain-Latn">ne</i> ‘COP’</td>
				<td>‘-shaped, like N’ &rarr; general stative formative</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-kor</i>; <i lang="ain-Latn">-sak ~ -nak</i></td>
				<td><i lang="ain-Latn">kor</i> ‘have’; <i lang="ain-Latn">sak</i> ‘lack’</td>
				<td>Possessive (‘having quality N’) vs. privative (‘lacking N’; <i lang="ain-Latn">-nak</i> &lt; <i lang="ain-Latn">-sak</i>)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ke</i>; <i lang="ain-Latn">-ma</i>; <i lang="ain-Latn">-tek</i></td>
				<td>Bound</td>
				<td>From noun/onomatopoeic roots (<i lang="ain-Latn">-ke</i>); <i lang="ain-Latn">tuima</i> ‘distant’, <i lang="ain-Latn">ramma</i> ‘constant’, <i lang="ain-Latn">moshma</i> ‘other’; <i lang="ain-Latn">kuttek</i> ‘black’, <i lang="ain-Latn">sattek</i> ‘emaciated’, <i lang="ain-Latn">rettek</i> ‘aged’, <i lang="ain-Latn">yautek</i> ‘cooled down’</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-no</i>; <i lang="ain-Latn">-ko</i></td>
				<td>Bound</td>
				<td>‘Well, proficiently’ on verbs (<i lang="ain-Latn">-no</i>); antonym of a stative verb (<i lang="ain-Latn">-ko</i>)</td>
			</tr>
		</tbody>
	</table>

	<p>
		Earlier grammars proposed one narrow functional split ‹contested›:
		<Ref k="kindaichi1936" /> and <Ref k="refsing1986" /> observe that stative property words
		typically lack an imperative form, treating this as the sole distinction separating them from
		dynamic verbs. However, because their stems inherently admit an inchoative reading, property
		verbs such as <i lang="ain-Latn">pirka</i> ‘be good / get well’ do occur in directive
		utterances <Ref k="shibatani1990" p="19" paren /> <Ref k="nakagawa2024" p="119" paren />:
	</p>

	<Ex
		m="tunasno pirka"
		g="quickly be.good"
		tr="Get well quickly!"
		cite="nakagawa2024:119"
		dial="SAR"
	/>
</S>

<S t="Nominal Derivation: Prefixes, Diminutives, and Gender Marking" id="nominal-derivation">
	<p>
		Productive affixal derivation of nouns from nouns is relatively sparse in Hokkaido Ainu. Unlike
		adnouns, <strong>noun prefixes</strong> are strictly adjacent to their head nouns (no element
		may interpolate between prefix and noun) and are restricted to specific nominal subclasses
		<Ref k="refsing1986" p="77, 155" paren />. Under a narrow definition excluding verb formatives
		and postpositions, <Ref k="refsing1986" p="77, 159" /> identifies only three <strong>noun
		suffixes</strong> in Shizunai Ainu—<i lang="ain-Latn">-ke</i> (following positionals),
		<i lang="ain-Latn">-po</i>, and <i lang="ain-Latn">-utar</i> (following general nouns)—all of
		which extend a nominal without altering its syntactic status.
	</p>

	<table>
		<caption>Nominal derivational prefixes in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Prefix</th>
				<th>Semantic domain</th>
				<th>Notes / attested examples</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">e- / o-</i>; <i lang="ain-Latn">he- / ho-</i></td>
				<td>Directional (‘towards’ vs. ‘away from’)</td>
				<td>Analyzed as noun prefixes by Refsing; also verbal orientation prefixes</td>
				<td><Ref k="refsing1986" p="29, 159" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">si-</i> (<i lang="ain-Latn">shi-</i>)</td>
				<td>‘Genuine, original, real/true, great’; reflexive</td>
				<td>Attaches to both nouns and stative verbs</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="159" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ar-</i>, <i lang="ain-Latn">ear-</i>, <i lang="ain-Latn">oar-</i></td>
				<td>‘One, half, one of a pair, opposite’; intensive ‘completely’</td>
				<td><i lang="ain-Latn">ear-</i> and <i lang="ain-Latn">oar-</i> parallel <i lang="ain-Latn">ar-</i> in ‘half/completely’</td>
				<td><Ref k="kindaichi1936" />; <Ref k="sato2008" p="289" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">am-</i>; <i lang="ain-Latn">kan-</i>; <i lang="ain-Latn">san-</i></td>
				<td>Spatial shape: ‘broad/spacious’ (planar objects), ‘upper/surface’, ‘projecting part’</td>
				<td>Lexically restricted nominal prefixes</td>
				<td><Ref k="kindaichi1936" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ir-</i>; <i lang="ain-Latn">pi-</i>; <i lang="ain-Latn">ru-</i>; <i lang="ain-Latn">mo-</i></td>
				<td>‘Continuous/in a row’, ‘minute/tiny’, ‘half/incomplete’, ‘small’</td>
				<td><i lang="ain-Latn">mo-</i> ‘small’ restricted to a few stems such as <i lang="ain-Latn">mo-rew</i> ‘small curve’</td>
				<td><Ref k="kindaichi1936" />; <Ref k="nakagawa2024" p="492" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">no-</i>; <i lang="ain-Latn">sem-</i></td>
				<td>Eulogistic/honorific (<i lang="ain-Latn">no-</i>); privative or pejorative/emotional (<i lang="ain-Latn">sem-</i>)</td>
				<td>Expressive and register-sensitive prefixes</td>
				<td><Ref k="kindaichi1936" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">mat-</i></td>
				<td>Feminine natural sex</td>
				<td><i lang="ain-Latn">ainu ~ matainu</i>, <i lang="ain-Latn">karku ~ matkarku</i>, <i lang="ain-Latn">ak ~ matak</i>, <i lang="ain-Latn">hekachi ~ matkachi</i></td>
				<td><Ref k="kindaichi1936" /></td>
			</tr>
		</tbody>
	</table>

	<p>
		Although Ainu has no grammatical gender, natural sex is marked lexically on human and deity
		nouns via prefixal <i lang="ain-Latn">mat-</i> ‘female’ and on personal and deity names via
		suffixal <i lang="ain-Latn">-kur</i> (male) versus <i lang="ain-Latn">-mat</i> (female)
		<Ref k="kindaichi1936" paren /> (for animal sex prefixes <i lang="ain-Latn">pinne</i> /
		<i lang="ain-Latn">matne</i>, see <Xr ch="nouns-and-the-noun-phrase" />).
	</p>

	<p>
		The most widely attested nominal derivational suffix is the diminutive
		<i lang="ain-Latn">-po</i> (etymologically derived from the independent noun
		<A w="po" gl="child" />), which attaches to nouns to derive forms meaning ‘small X’ or ‘young X’
		‹consensus› <Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="159" paren />
		<Ref k="sato2008" p="266" paren />: e.g. <i lang="ain-Latn">cep-po</i> ‘small fish’,
		<i lang="ain-Latn">cikap-po</i> ‘little bird’, <i lang="ain-Latn">okkay-po</i> ‘young man’, and
		<i lang="ain-Latn">menopoko</i> ‘girl’ (&lt; <i lang="ain-Latn">menoko</i> ‘woman’ +
		<i lang="ain-Latn">-po</i>; <Ref k="sato2008" paren />). On kinship stems,
		<i lang="ain-Latn">-po</i> serves as an affectionate or familiar ending
		(<i lang="ain-Latn">achipo</i> ‘dad’, <i lang="ain-Latn">hapo</i> ‘mom’,
		<i lang="ain-Latn">yupo</i> ‘older brother’, <i lang="ain-Latn">kakapo</i> ‘older sister’);
		in distribution, <i lang="ain-Latn">ak-po</i> is restricted to epic poetry, whereas in colloquial
		Horobetsu speech attaching <i lang="ain-Latn">-po</i> to a possessed kinship term denotes a
		deceased loved one (<i lang="ain-Latn">ku-aki-po</i>, <i lang="ain-Latn">ku-kor oper-po</i>;
		<Ref k="kindaichi1936" paren />). In narratives, <i lang="ain-Latn">-po</i> frequently co-occurs
		with the prenominal property verb <i lang="ain-Latn">pon</i> ‘be small’ and the pluralizer
		<i lang="ain-Latn">utar</i> ‹corpus-confirmed›:
	</p>

	<Ex
		m="pon cep-po utar pirasa wa"
		g="be.small fish-DIM ASS spread.out CONJ"
		tr="spreading out the small fish"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 14"
	/>

	<Ex
		m="pon cikap-po utar hene euesayne"
		g="be.small bird-DIM ASS even flock.together"
		tr="even small birds flocking together"
		cite="chiba2015"
		dial="HOR"
		place="Kanenari Matsu"
	/>

	<Ex
		m="hinak wa arki wen cikap-po utar"
		g="where from come.PL bad bird-DIM ASS"
		tr="the bad little birds that came from somewhere"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 15"
	/>

	<Ex
		m="okkay-po utar"
		g="man-DIM ASS"
		tr="young men"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak 1"
	/>

	<p>
		A small set of less productive, largely lexicalized nominal endings is recorded in
		<Ref k="kindaichi1936" /> and <Ref k="nakagawa2024" p="248" />:
	</p>
	<ul>
		<li>
			<i lang="ain-Latn">-ke</i> (or <i lang="ain-Latn">-he</i>) on spatial, relational, and
			abstract roots, converting abstract notions into concrete entities:
			<i lang="ain-Latn">ar-ke</i> ‘half’, <i lang="ain-Latn">kim-ke</i> ‘mountain’,
			<i lang="ain-Latn">or-ke</i> ‘place’, <i lang="ain-Latn">pan-ke</i> ‘downriver’,
			<i lang="ain-Latn">pen-ke</i> ‘upriver’, <i lang="ain-Latn">rep-ke</i> ‘offshore’,
			<i lang="ain-Latn">hike</i>, and <i lang="ain-Latn">sa-ke</i>
			<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="248" paren />.
		</li>
		<li>
			<i lang="ain-Latn">-ma</i> in artifact nouns such as <i lang="ain-Latn">nima</i> ‘wooden bowl’
			(&lt; <i lang="ain-Latn">ni</i> ‘tree’) and <i lang="ain-Latn">tesma</i> ‘snowshoes’
			<Ref k="kindaichi1936" paren />.
		</li>
		<li>
			<i lang="ain-Latn">-ram</i> forming abstract nouns such as <i lang="ain-Latn">kemram</i>
			‘famine’ and <i lang="ain-Latn">ponram</i> ‘childhood, youth’
			<Ref k="kindaichi1936" paren />.
		</li>
	</ul>

	<p>
		In principle, Hokkaido Ainu does not derive nouns by prefixing a derivational morpheme to a verb
		<Ref k="sato2008" p="266" paren />. The narrow exception is the prefix <i lang="ain-Latn">ci-</i>
		(<i lang="ain-Latn">c-</i> before vowels), historically a fourth-person/middle affix, which
		derives spontaneous intransitive verbs or nominalized passive/resultative participles (chiefly
		past participles, rarely present) from transitive verbs—primarily in elevated and poetic
		registers, with low synchronic productivity, as in <i lang="ain-Latn">ci-kuy-pas</i> ‘chewed
		ash’ <Ref k="kindaichi1936" paren /> <Ref k="sato2008" p="207, 269, 304" paren /> (see
		<Xr ch="valency-decreasing-voice" />).
	</p>
</S>

<S t="Lexical Nominalizers and Deverbal Nouns" id="lexical-nominalizers">
	<p>
		Deverbal nouns are formed by two strategies: zero-conversion of intransitive verbs (including
		all Class I transitive verbs converted to intransitive Class II stems by the detransitivizing
		antipassive prefix <i lang="ain-Latn">i-</i> or by object incorporation;
		<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="120" paren />) and
		suffixation/cliticization of light head nouns that function simultaneously as lexical
		nominalizers and syntactic clausal nominalizers ‹consensus›
		<Ref k="shibatani1990" p="32, 34" paren /> <Ref k="bugaeva2016" paren />. Diachronically, these
		lexical nominalizers arose from relative clauses headed by full nouns, which were successively
		reanalyzed as formal nominalizing words and then as nominalizing suffixes
		<Ref k="bugaeva2016" paren />.
	</p>

	<table>
		<caption>Core lexical nominalizers in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Form</th>
				<th>Domain / meaning</th>
				<th>Illustrative derivation or usage</th>
				<th>Primary source</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-p</i> / <i lang="ain-Latn">-pe</i></td>
				<td>Thing or person characterized by V</td>
				<td><i lang="ain-Latn">amip</i> ‘clothing’ (&lt; <i lang="ain-Latn">a-mi</i> + <i lang="ain-Latn">p</i>); <i lang="ain-Latn">cikoykip</i> ‘beast’ (&lt; <i lang="ain-Latn">ci-koyki-p</i>); <i lang="ain-Latn">húnpe</i> ‘whale’ (&lt; onomatopoeia <i lang="ain-Latn">hún</i> + <i lang="ain-Latn">pe</i>)</td>
				<td><Ref k="shibatani1990" p="32" />; <Ref k="sato2008" p="269" />; <Ref k="vovin2022" p="6.1" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-i</i> / <i lang="ain-Latn">hi</i></td>
				<td>Place, time, or abstract matter of V</td>
				<td>Lexicalized place/time nouns and event nominalizations</td>
				<td><Ref k="shibatani1990" p="32" />; <Ref k="bugaeva2016" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ike</i></td>
				<td>Thing or person (selected one)</td>
				<td>Nominal expressions from predicates</td>
				<td><Ref k="shibatani1990" p="32" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-kur</i></td>
				<td>Person, man characterized by V or place</td>
				<td><i lang="ain-Latn">Sar un kur</i> ‘a Saru person’; <i lang="ain-Latn">rep-ún-kur</i> ‘Sea People / Okhotsk people’</td>
				<td><Ref k="bugaeva2016" />; <Ref k="nakagawa2024" p="234" />; <Ref k="janhunen2022" p="2.3" /></td>
			</tr>
		</tbody>
	</table>

	<p>
		Synchronically, the boundary between a lexicalized noun and a productive relative-clause
		nominalization with <i lang="ain-Latn">p ~ pe</i>, <i lang="ain-Latn">usi</i>, or
		<i lang="ain-Latn">kur</i> is fluid <Ref k="shibatani1990" p="34" paren /> (detailed in
		<Xr ch="nouns-and-the-noun-phrase" /> and
		<Xr ch="clause-linkage-subordination-and-nominalization" />):
	</p>

	<Ex
		m="hoka e=o p ne na"
		g="fire 2SG.A=put.in NMLZ COP FIN"
		tr="It is the thing to put on the fire!"
		cite="nakagawa2024:505"
		dial="SAR"
	/>

	<Ex
		m="kani ku=respa p anakne"
		g="1SG 1SG.A=raise NMLZ TOP"
		tr="those whom I raised"
		cite="nakagawa2024:214"
		dial="SAR"
		place="Nakagawa ex. 230"
	/>

	<Ex
		m="huci na ipe yakne pirka p"
		g="grandmother FIN eat COND good NMLZ"
		tr="Grandmother, it would be nice if you ate more!"
		cite="sato2008:177"
		dial="SAR"
	/>

	<Ex
		m="ratcitara rok=an pe ne na"
		g="quietly sit.PL=4.S NMLZ COP FIN"
		tr="One ought to sit quietly."
		cite="sato2008:177"
		dial="SAR"
	/>

	<Ex
		m="nanu memke usi ku=oman wa ek ruwe ne"
		g="face shave place 1SG.S=go CONJ come track-POSS COP"
		tr="I went (and came back) to the face-shaving place."
		cite="nakagawa2024:258"
		dial="HK"
		place="Kushiro"
	/>

	<Ex
		m="Sar un kur"
		g="Saru ALLAT person"
		tr="a Saru person"
		cite="nakagawa2024:234"
		dial="SAR"
	/>

	<Ex
		m="tan-pe anak su sekor a=ye p ne."
		g="DEM-NMLZ TOP pot QUOT 4.A=say NMLZ COP"
		tr="This is what is called a pot."
		cite="nakagawa2024:287"
		dial="SAR"
	/>

	<p>
		A major dialectal contrast separates Hokkaido from Sakhalin Ainu: Sakhalin Ainu attaches the
		possessive-derived suffix <i lang="ain-Latn">-hV</i> (<i lang="ain-Latn">-ha, -he, -hi, -ho, -hu</i>
		after open syllables; <i lang="ain-Latn">-ihi</i> after closed syllables) directly to verbs to
		nominalize specific, presupposed events (‘the fact that, the thing that’) in clausal
		nominalizations, adverbial clauses, modal/evidential sentences, and main-clause predicates, but
		unlike Hokkaido <i lang="ain-Latn">V + p/hi/kur</i>, Sakhalin <i lang="ain-Latn">V-hV</i> is not
		used for lexical nominalization <Ref k="bugaeva2016" paren />
		<Ref k="murasaki2025" p="103" paren /> <Ref k="tangiku2022" p="9.8" paren />.
	</p>
</S>

<S t="Nominal and Exocentric Compounding" id="compounding">
	<p>
		Compounding is a primary engine of lexical expansion in Hokkaido Ainu. Morphosyntactically,
		<Ref k="nakagawa2024" p="261–266, 381" /> diagnoses a true nominal compound against a parallel
		two-word syntactic phrase by four criteria ‹consensus›:
	</p>
	<ol>
		<li>
			<strong>Personal affix placement:</strong> In a syntactic phrase, a possessive prefix attaches
			to the head noun while a prenominal modifier stays outside it (e.g.
			<i lang="ain-Latn">poro a=yupi</i>), whereas in a lexicalized compound the prefix attaches to
			the left edge of the entire compound (<i lang="ain-Latn">a=poro-yupi</i>).
		</li>
		<li>
			<strong>Affiliative suffix placement:</strong> Because the affiliative suffix attaches only to
			the absolute end of a word (and only the head element of a compound noun takes the affiliative
			form; <Ref k="kindaichi1936" paren />), its placement on the head noun diagnoses a two-word
			phrase (<i lang="ain-Latn">a=mac-i utar</i>), whereas placement on the outer right edge
			diagnoses a compound (<i lang="ain-Latn">a=mat-utar-i</i>).
		</li>
		<li>
			<strong>Lexicalization and particle omission:</strong> True compounds omit grammatical
			relators such as instrumental <i lang="ain-Latn">ani</i> that are required in corresponding
			relative clauses—for example <i lang="ain-Latn">wakkakukuttar</i>,
			<i lang="ain-Latn">tureptani</i>, <i lang="ain-Latn">ikupasuy</i>, and
			<i lang="ain-Latn">ipepasuy</i> <Ref k="nakagawa2024" p="269, 507" paren />. Moreover, verbs
			inside compound nouns in principle do not take personal inflection, unlike verbs inside
			relative clauses <Ref k="sato2008" p="268" paren />.
		</li>
		<li>
			<strong>The concept + concept configuration:</strong> Any sequence of two common nouns in the
			concept form (<i lang="ain-Latn">menokoru</i>, <i lang="ain-Latn">setarus</i>,
			<i lang="ain-Latn">apehucikamuy</i>) formally constitutes a single compound noun—whose first
			noun cannot be extracted to head a relative clause—whereas concept form + affiliative form
			(<i lang="ain-Latn">sar</i> vs. <i lang="ain-Latn">saraha</i>) forms a syntactic noun phrase
			from which the possessor NP can be extracted <Ref k="nakagawa2024" p="266, 381" paren />.
			In Sakhalin Ainu as well, the conceptual form is used in both compounding and incorporation
			<Ref k="tangiku2022" p="9.4" paren />.
		</li>
	</ol>

	<Ex
		m="poro a=yupi"
		g="big 4.A=elder.brother"
		tr="his distinguished elder brother"
		cite="nakagawa2024:261"
		dial="HK"
		note="Two separate words: the modifier poro precedes the possessed noun a=yupi."
	/>

	<Ex
		m="a=poro-yupi"
		g="4.A=big-elder.brother"
		tr="his/one's great elder brother"
		cite="nakagawa2024:261"
		dial="HK"
		note="Lexicalized compound title: the possessive prefix a= scopes over poro-yupi."
	/>

	<Ex
		m="a=mac-i utar"
		g="4.A=woman-POSS people"
		tr="his wife's companions / his wives"
		cite="nakagawa2024:262"
		dial="HK"
		note="Two words: the affiliative suffix -i attaches to the head mac before utar."
	/>

	<Ex
		m="a=mat-utar-i"
		g="4.A=woman-people-POSS"
		tr="his wives"
		cite="nakagawa2024:262"
		dial="HK"
		note="Compound: the affiliative suffix -i attaches to the outer edge of mat-utar."
	/>

	<p>
		All N+N compounds in Hokkaido Ainu are modifier–head (endocentric) structures with no coordinate
		or appositive compounds <Ref k="kindaichi1936" paren />, and the modifier directly precedes the
		head in its concept form with no linking postposition <Ref k="refsing1986" p="161" paren />. The
		semantic link between the two nouns is loose—expressing material, location, attribute, or
		association rather than strictly possession—as in <i lang="ain-Latn">ní-tay</i> ‘forest’,
		<i lang="ain-Latn">ape-sam</i> ‘hearth-side’, <i lang="ain-Latn">kamuykotan</i> ‘difficult place
		(for travel)’ (&lt; <i lang="ain-Latn">kamuy</i> ‘god’ + <i lang="ain-Latn">kotan</i> ‘village’),
		<i lang="ain-Latn">ni-pu</i> ‘wooden storehouse’ (also a Bihoro toponym;
		<Ref k="vovin2022" p="6.5" paren />), <i lang="ain-Latn">kamuy cep</i>,
		<i lang="ain-Latn">ape huci</i>, <i lang="ain-Latn">sinotca</i> (&lt; <i lang="ain-Latn">sinot</i>
		‘play’ + <i lang="ain-Latn">sa</i> ‘melody’), and the Asahikawa neologism
		<i lang="ain-Latn">tunas-kampi</i> ‘telegram’ (lit. ‘fast letters’;
		<Ref k="ono2022" p="12.8" paren /> <Ref k="nakagawa2024" p="267, 381, 576" paren />
		<Ref k="sato2008" p="265" paren /> <Ref k="refsing1986" paren />). Across dialects, lexical
		compounding produces systematic variants such as the four words for ‘lip’ combining mouth stems
		<i lang="ain-Latn">ca-</i> / <i lang="ain-Latn">pa-</i> with <i lang="ain-Latn">pus</i> ‘head of
		grain’ or <i lang="ain-Latn">toy</i> ‘field’: <i lang="ain-Latn">capus</i> (Sakhalin
		<i lang="ain-Latn">caapus</i>), <i lang="ain-Latn">papus</i>, <i lang="ain-Latn">patoy</i>, and
		<i lang="ain-Latn">catoy</i> (Shumshu <i lang="ain-Latn">chātoi</i>;
		<Ref k="nakagawafukazawa2022" p="8.5" paren />). Formations with the diminutive suffix
		<i lang="ain-Latn">-po</i> are excluded from compounds: in Saru and Chitose, where
		<i lang="ain-Latn">okkay</i> is not used independently, <i lang="ain-Latn">okkay-po</i> ‘young
		man’ (diminutive) contrasts with the compound <i lang="ain-Latn">okkayo-po</i> ‘son’ (containing
		the noun <i lang="ain-Latn">po</i> ‘child’), whereas in many other dialects
		<i lang="ain-Latn">okkay</i> stands alone and <i lang="ain-Latn">okkaypo</i> is polysemous
		between both senses <Ref k="nakagawa2024" p="268" paren />.
	</p>

	<p>
		At a structural level, <Ref k="nakagawa2024" p="268–272" /> shows that every compound noun in
		Ainu reduces either to the N+N pattern (via zero-conversion of one-place verbs, including
		V<sub>INTR</sub>+N and V<sub>INTR</sub>+V<sub>INTR</sub>) or to bringing a verbal constituent’s
		total arity to +1 and converting it to a noun. In V+N compounds, argument structure is tightly
		constrained: object + V<sub>TR</sub> + N compounds are common, whereas subject + V<sub>TR</sub>
		+ N compounds do not occur <Ref k="bugaeva2022" p="20.6" paren />; verbs generally match their
		argument slots, though <Ref k="sato2008" p="267" /> notes a “pseudo-modifying structure” in
		which a zero-converted intransitive verb modifies a non-subject head, as in
		<i lang="ain-Latn">pe-ta-ru</i> ‘pier for drawing water’. When a noun serves as the subject of a
		following intransitive verb, it takes the affiliative form (arity 0), yielding an arity +1 verb
		that converts into an exocentric (bahuvrīhi) or agentive noun (though N+V compounds like
		<i lang="ain-Latn">sapa-kay</i> are relatively rare overall; <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="271" paren /> <Ref k="sato2008" p="266, 275" paren />). Compounds of
		concept-form N + V<sub>INTR</sub> often retain verbal properties alongside nominal use
		<Ref k="nakagawa2024" p="271" paren />, and attributive verbs can also incorporate into head
		nouns or other attributive verbs <Ref k="shibatani1990" p="16" paren />.
	</p>

	<table>
		<caption>Structural types of nominal compounds in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Pattern</th>
				<th>Semantic / arity type</th>
				<th>Example</th>
				<th>Literal / lexical meaning</th>
				<th>Source</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>N + N</td>
				<td>Endocentric (modifier–head)</td>
				<td><i lang="ain-Latn">sik-kap</i>; <i lang="ain-Latn">ní-tay</i>; <i lang="ain-Latn">ni-pu</i></td>
				<td>‘eye-skin’ &rarr; ‘eyelid’; ‘forest’; ‘wooden storehouse’</td>
				<td><Ref k="nakagawa2024" p="263" />; <Ref k="sato2008" p="265" />; <Ref k="vovin2022" p="6.5" /></td>
			</tr>
			<tr>
				<td>V<sub>INTR</sub> / [O+V<sub>TR</sub>] + N</td>
				<td>Arity +1 modifier + head N</td>
				<td><i lang="ain-Latn">pe-ta-ru</i>; <i lang="ain-Latn">tunas-kampi</i></td>
				<td>‘pier for drawing water’; ‘telegram’</td>
				<td><Ref k="sato2008" p="267" />; <Ref k="ono2022" p="12.8" /></td>
			</tr>
			<tr>
				<td>N<sub>POSS</sub> + V<sub>INTR</sub></td>
				<td>Exocentric (bahuvrīhi; arity 0 + 1 &rarr; N)</td>
				<td><i lang="ain-Latn">ami-tanne</i>; <i lang="ain-Latn">teke-tanne</i></td>
				<td>‘claw-long’ &rarr; ‘crab’; ‘hand-long’ &rarr; ‘thief’</td>
				<td><Ref k="nakagawa2024" p="269, 271" /></td>
			</tr>
			<tr>
				<td>N<sub>O</sub> + V<sub>TR</sub></td>
				<td>Agentive (O-incorporating; arity &minus;1 + 2 = +1 &rarr; N)</td>
				<td><i lang="ain-Latn">cikap-koyki</i></td>
				<td>‘bird-catch’ &rarr; ‘hawk’</td>
				<td><Ref k="nakagawa2024" p="271–272" /></td>
			</tr>
			<tr>
				<td>N<sub>S</sub> + V<sub>INTR</sub></td>
				<td>Zero-converted S–V compound</td>
				<td><i lang="ain-Latn">sapa-kay</i></td>
				<td>‘head-breaks’ &rarr; ‘dried headless salmon’</td>
				<td><Ref k="sato2008" p="266, 275" /></td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="sik-kap"
		g="eye-skin"
		tr="eyelid"
		cite="nakagawa2024:263"
		dial="HK"
	/>

	<Ex
		m="ami-tanne"
		g="claw.POSS-be.long"
		tr="crab"
		lit="the one whose claw is long"
		cite="nakagawa2024:269"
		dial="HK"
	/>

	<Ex
		m="teke-tanne"
		g="hand.POSS-be.long"
		tr="thief"
		lit="the one whose hand reaches far"
		cite="nakagawa2024:269"
		dial="HK"
	/>

	<Ex
		m="cikap-koyki"
		g="bird-catch"
		tr="hawk"
		lit="one that catches birds"
		cite="nakagawa2024:271"
		dial="HK"
	/>

	<p>
		Compound accent rules are treated in <Xr ch="prosody-and-pitch-accent" />, and productive
		clausal noun incorporation is examined in <Xr ch="noun-incorporation-and-quasi-incorporation" />.
	</p>
</S>

<S t="Denominal and Deverbal Verb Formation" id="verb-derivation">
	<p>
		Many bare verbal stems can be analyzed into a nominal or bound root plus a monosyllabic
		<strong>verb formative</strong> <Ref k="refsing1986" p="140, 145–146" paren />
		<Ref k="shibatani1990" paren />. Most denominal verb formatives grammaticalized from independent
		verbs (<i lang="ain-Latn">an</i> ‘exist’, <i lang="ain-Latn">as</i> ‘stand’,
		<i lang="ain-Latn">kar</i> ‘make’, <i lang="ain-Latn">kor</i> ‘have’,
		<i lang="ain-Latn">ne</i> ‘COP’, <i lang="ain-Latn">sak</i> ‘lack’, <i lang="ain-Latn">o</i>
		‘enter/attach’, <i lang="ain-Latn">ki</i> ‘do’) and derive lexicalized intransitive verbs in
		which the base noun serves as either the subject or the object of the formative’s verbal
		content; synchronically, these formatives are largely non-productive ‹consensus›
		<Ref k="refsing1986" p="145–146" paren /> <Ref k="alonso2022" p="5.3" paren />.
	</p>

	<table>
		<caption>Major denominal verb formatives in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Formative</th>
				<th>Verbal source</th>
				<th>Derived meaning</th>
				<th>Examples / notes</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-an</i></td>
				<td><i lang="ain-Latn">an</i> ‘exist’</td>
				<td>‘Possess quality of N’; on time nouns ‘become/arrive (of a time/season)’</td>
				<td><i lang="ain-Latn">me-an</i> ‘be cold’</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="145–146" />; <Ref k="alonso2022" p="5.3" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-as</i></td>
				<td><i lang="ain-Latn">as</i> ‘stand’</td>
				<td>Non-agentive, weather, or spontaneous events</td>
				<td>Weather and unexplained sounds</td>
				<td><Ref k="refsing1986" p="145–146" />; <Ref k="alonso2022" p="5.3" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-kar</i></td>
				<td><i lang="ain-Latn">kar</i> ‘make’</td>
				<td>Action involving N; also pleonastic on V<sub>TR</sub></td>
				<td><i lang="ain-Latn">nukar</i> ‘see’ (&lt; <i lang="ain-Latn">nu</i> ‘eye’); <i lang="ain-Latn">nuinakar</i> = <i lang="ain-Latn">nuina</i> ‘hide’</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="145–147" />; <Ref k="nakagawa2024" p="208" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-kor</i></td>
				<td><i lang="ain-Latn">kor</i> ‘have’</td>
				<td>‘Possess, have N’</td>
				<td><i lang="ain-Latn">mokor</i> ‘sleep’ (&lt; <i lang="ain-Latn">mo-kor</i> ‘have quietness’)</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="147" />; <Ref k="alonso2022" p="5.3" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-sak</i> ~ <i lang="ain-Latn">-nak</i></td>
				<td><i lang="ain-Latn">sak</i> ‘lack’</td>
				<td>Absence of N</td>
				<td><i lang="ain-Latn">siknak</i> ‘be blind’</td>
				<td><Ref k="refsing1986" p="147" />; <Ref k="alonso2022" p="5.3" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ne</i></td>
				<td><i lang="ain-Latn">ne</i> ‘COP’</td>
				<td>Dynamic verbs or attributive-only statives</td>
				<td><i lang="ain-Latn">ekimne</i> ‘go hunting’ (&lt; <i lang="ain-Latn">e-kim-ne</i>)</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="147" />; <Ref k="bugaeva2022" p="20.2" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ki</i></td>
				<td><i lang="ain-Latn">ki</i> ‘do’</td>
				<td>Perform action associated with N</td>
				<td><i lang="ain-Latn">hap-ki</i> ‘thank’, <i lang="ain-Latn">saimon-ki</i> ‘undergo boiling-water ordeal’, <i lang="ain-Latn">tasum-ki</i> ‘fall ill’, <i lang="ain-Latn">hau-ki</i> ‘speak’</td>
				<td><Ref k="kindaichi1936" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-at, -ma, -nu, -o, -us</i></td>
				<td>Various</td>
				<td>Emission (<i lang="ain-Latn">-at</i>), depositing/nominal base (<i lang="ain-Latn">-ma</i>), nouns/sound words (<i lang="ain-Latn">-nu</i>), enter/attach/ride (<i lang="ain-Latn">-o</i>), attached to (<i lang="ain-Latn">-us</i>)</td>
				<td>Lexicalized denominal stems</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="145–149" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-se</i>, <i lang="ain-Latn">-ke</i></td>
				<td>Bound</td>
				<td>Onomatopoeic phonomimes &amp; phenomimes (<i lang="ain-Latn">-se</i>); mimetic/manufacturing/intransitive (<i lang="ain-Latn">-ke</i>)</td>
				<td><i lang="ain-Latn">wó-se</i> ‘howl’, <i lang="ain-Latn">cak-ke</i> ‘open’</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="147" />; <Ref k="sato2008" p="274" /></td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="me-an cuk ne pe me-rayke=an ka somo ki no"
		g="coldness-exist autumn COP NMLZ coldness-kill=4.S even NEG do CONJ"
		tr="It was a cold autumn, but I did not feel cold."
		cite="nakagawa2024:130"
		dial="SAR"
		place="Nakagawa ex. 15, after Kayano 1974a"
	/>

	<p>
		Deverbal and root-based suffixes encode aspectual contour, mimetic repetition, degree, and
		polarity; reduplication also combines with transitivity suffixes, as in
		<i lang="ain-Latn">satsatu</i> ‘dry (food)’ (reduplicated <i lang="ain-Latn">sat-sat-</i> +
		transitive <i lang="ain-Latn">-u</i>; <Ref k="sato2008" p="325" paren />). Three phonologically
		conditioned suffixes express continuation of a state or action
		<Ref k="nakagawa2024" p="204–205" paren />: <i lang="ain-Latn">-natara</i> attaches to CVC
		roots to derive intransitive verbs (e.g. <i lang="ain-Latn">rim-natara</i> ‘for thumping sounds
		to continue’; <Ref k="sato2008" p="274" paren />), <i lang="ain-Latn">-itara</i> attaches to
		(C)VCVC stems (often independent words) to derive intransitive verbs, and
		<i lang="ain-Latn">-hitara</i> attaches to (C)VCV stems and frequently derives transitive verbs.
		These aspectual and repetitive suffixes attach productively to onomatopoeic and mimetic roots
		such as <i lang="ain-Latn">hum</i>, <i lang="ain-Latn">kit</i>, <i lang="ain-Latn">pat</i>,
		<i lang="ain-Latn">put</i>, <i lang="ain-Latn">rim</i>, <i lang="ain-Latn">shiu</i>,
		<i lang="ain-Latn">mai</i>, <i lang="ain-Latn">nai</i>, and <i lang="ain-Latn">ser</i> (in
		<i lang="ain-Latn">-kosanu</i> derivatives; <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="207" paren />), alongside ideophones such as
		<i lang="ain-Latn">kiriri</i> (the creaking sound of rowing an oar;
		<Ref k="nakagawa2024" p="541" paren />). The quotative particle <i lang="ain-Latn">sekór</i>
		itself derives etymologically from <i lang="ain-Latn">se-kor</i> ‘saying’, containing the
		ideophonic verbal root <i lang="ain-Latn">se</i> <Ref k="tamura1972" p="20" paren />. Other
		expressive and degree suffixes include:
	</p>
	<ul>
		<li>
			<strong>Repetition and suddenness:</strong> <i lang="ain-Latn">-rototke</i> (consecutive
			repetition of a violent sound/action, e.g. <i lang="ain-Latn">kew-rototke</i>) and
			<i lang="ain-Latn">-rototo</i> (repeated many times; <Ref k="nakagawa2024" p="206" paren />
			<Ref k="sato2008" p="274" paren />); <i lang="ain-Latn">-atki</i> (repeated action on a small
			set of intransitive stems, e.g. <i lang="ain-Latn">pun-un-atki</i>;
			<Ref k="nakagawa2024" p="207" paren /> <Ref k="sato2008" p="274" paren />);
			<i lang="ain-Latn">-kosanpa</i> (rare) and <i lang="ain-Latn">-ekatta</i> (suddenness and
			observer surprise, e.g. <i lang="ain-Latn">soy-ekatta</i> ‘put out abruptly’;
			<Ref k="refsing1986" p="187" paren /> <Ref k="sato2008" p="273–274" paren />); and
			<i lang="ain-Latn">-tektek</i> (instantaneous action, etymologically linked to the auxiliary
			<i lang="ain-Latn">tek</i>; <Ref k="nakagawa2024" p="207" paren />).
		</li>
		<li>
			<strong>Degree and polarity:</strong> <i lang="ain-Latn">-tek</i> (‘slight degree / lightly /
			short duration’, termed the “trivial aspect” by Chiri; <Ref k="refsing1986" p="187, 246" paren />),
			<i lang="ain-Latn">-ruy</i> (‘extraordinary degree’, related to <i lang="ain-Latn">ruy</i>
			‘be violent/intense’; <Ref k="refsing1986" p="187" paren />
			<Ref k="sato2008" p="302" paren />), <i lang="ain-Latn">-no</i> (intensive ‘thoroughly, well’
			without valency change, e.g. <i lang="ain-Latn">cí-no</i> ‘ripen thoroughly’,
			<i lang="ain-Latn">nú-no</i> ‘listen well’, <i lang="ain-Latn">rayke-no</i> ‘kill thoroughly’;
			<Ref k="nakagawa2024" p="209" paren /> <Ref k="sato2008" p="274" paren />), and
			<i lang="ain-Latn">-ko</i> (forming the antonym of a stative verb;
			<Ref k="refsing1986" p="187" paren />).
		</li>
	</ul>

	<p>
		Complex verbs are also formed by prefixation and verb–verb compounding. A four-way body-part
		orientation system distinguishes <i lang="ain-Latn">he-</i> (‘face/head/tip’ of the subject) and
		<i lang="ain-Latn">ho-</i> (‘buttocks/rear/center of gravity’ of the subject, arity &minus;1,
		deriving intransitives from transitives) from <i lang="ain-Latn">e-</i> (‘head/tip’ of the
		object) and <i lang="ain-Latn">o-</i> (‘bottom/rear’ of the object, arity 0)
		<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="185–186, 191" paren />
		<Ref k="sato2008" p="273, 351" paren />. Thus <i lang="ain-Latn">hekiru</i> ‘turn around’ lacks
		a *<i lang="ain-Latn">ho-kiru</i> counterpart, and <i lang="ain-Latn">hoyupu</i> ‘run’
		(&lt; <i lang="ain-Latn">ho- + yupu</i>) and <i lang="ain-Latn">hotuye</i> ‘shout’
		(&lt; <i lang="ain-Latn">ho- + tuye</i>) are non-compositional
		<Ref k="nakagawa2024" p="186" paren />. In directional formations,
		<i lang="ain-Latn">he-/ho-</i> + positional noun + <i lang="ain-Latn">asi</i> (e.g.
		<i lang="ain-Latn">he-rep-asi</i>) requires an arity &minus;1 prefix, contrasting with
		<i lang="ain-Latn">e-/o-</i> + positional noun + <i lang="ain-Latn">ne</i> (e.g.
		<i lang="ain-Latn">e-kim-ne</i> ‘go hunting / to the mountains’), which requires an arity 0
		prefix; both are structurally intransitive verbs (arity +1) that convert to arity-0 adverbs
		<Ref k="nakagawa2024" p="192" paren /> <Ref k="sato2008" p="100" paren />. In dialects with
		initial <i lang="ain-Latn">h-</i> loss, <i lang="ain-Latn">he-/ho-</i> merge phonologically with
		<i lang="ain-Latn">e-/o-</i> <Ref k="nakagawa2024" p="191" paren />. Additional verbal prefixes
		include meteorological/ambient <i lang="ain-Latn">sir-</i> (&lt; ‘land, place’, often with
		<i lang="ain-Latn">ko-</i>; <Ref k="shibatani1990" paren />), violent
		<i lang="ain-Latn">ray-</i>, forceful <i lang="ain-Latn">toy-</i> and
		<i lang="ain-Latn">pit-</i> (with <i lang="ain-Latn">ko-</i>), and adverbial
		<i lang="ain-Latn">ru-</i> (<i lang="ain-Latn">ru-emina</i> ‘smile halfway’),
		<i lang="ain-Latn">sí-</i> (<i lang="ain-Latn">sí-poro</i> ‘really big’), and
		<i lang="ain-Latn">ar-</i> (<i lang="ain-Latn">ar-asitoma</i> ‘really terrifying’)
		<Ref k="refsing1986" paren /> <Ref k="sato2008" p="273" paren />. True verb–verb compounds are
		restricted: V<sub>INTR</sub>+V<sub>INTR</sub> is rare (<i lang="ain-Latn">oman-an</i> ‘walk
		around’), while V<sub>INTR</sub>+V<sub>TR</sub> compounds such as
		<i lang="ain-Latn">ahup-kar</i> ‘receive’, <i lang="ain-Latn">cis-kar</i> ‘mourn, lament’, and
		<i lang="ain-Latn">hotuye-kar</i> ‘call’ form a limited, often euphemistic group
		<Ref k="sato2008" p="272, 276" paren />.
	</p>
</S>

<S t="Interjections, Exclamations, and Lexical-Semantic Notes" id="interjections-and-lexicon">
	<p>
		The syntactic integration of interjections is analyzed differently across grammars ‹contested›:
		<Ref k="nakagawa2024" p="117, 290, 405" /> defines interjections as elements that inherently
		carry clause-terminating modality (after which nothing can follow) and never enter grammatical
		relations with other clause constituents, whereas <Ref k="refsing1986" p="131" /> observes that
		interjections—used to call attention, respond to conversational turns, or express emotion, with
		approximately fifty documented by Chiri (1936)—may either stand as isolated exclamations or
		initiate and occasionally interpolate into full sentences. For Sakhalin Ainu,
		<Ref k="murasaki2025" p="109" /> similarly defines interjections as words of opaque internal
		structure that constitute an entire sentence by themselves.
	</p>

	<p>
		Morphologically, a recurring subgroup of Hokkaido interjections has the structure
		<i lang="ain-Latn">i-</i> + intransitive verb stem + causative suffix (e.g.
		<i lang="ain-Latn">irayapka</i>, <i lang="ain-Latn">iyairaykere</i>,
		<i lang="ain-Latn">iyaykipte</i>); such derived forms are normally restricted to interjectional
		use, while verbal predication stays on the base stem (<i lang="ain-Latn">yairayke</i>;
		<Ref k="nakagawa2024" p="292" paren />). Conversely, <i lang="ain-Latn">iokunnure</i>,
		<i lang="ain-Latn">iokunure</i>, and <i lang="ain-Latn">iokunnuka</i> bridge word classes,
		functioning both as interjections of surprise/pity and as verbs meaning ‘be surprised’
		<Ref k="nakagawa2024" p="293" paren />. The suffix <i lang="ain-Latn">-po</i> also serves as an
		exclamatory element in interjections such as <i lang="ain-Latn">ayapo!</i>,
		<i lang="ain-Latn">oyoyo(po)!</i>, and <i lang="ain-Latn">wakkapo!</i>
		<Ref k="kindaichi1936" paren />, and the postposition <i lang="ain-Latn">pakno</i> can stand
		alone in reduplicated interjectional form <i lang="ain-Latn">pakno pakno</i> ‘enough! enough!’
		<Ref k="refsing1986" p="167" paren />.
	</p>

	<ul>
		<li>
			<strong>Pain and distress:</strong> <i lang="ain-Latn">ayay</i> ‘ouch’ (Shizunai),
			<i lang="ain-Latn">ayo</i>, <i lang="ain-Latn">ayapo</i>, <i lang="ain-Latn">haí</i>, and
			<i lang="ain-Latn">oyoyo</i> (anguish; <Ref k="kindaichi1936" paren />
			<Ref k="refsing1986" p="132" paren />).
		</li>
		<li>
			<strong>Surprise, disgust, pity, and strong emotion:</strong>
			<i lang="ain-Latn">iramkitta</i> (amazement/disgust/annoyance),
			<i lang="ain-Latn">achikara</i> (disgust), <i lang="ain-Latn">irayapka</i>,
			<i lang="ain-Latn">inunukaski</i>, <i lang="ain-Latn">iyohaysitomare</i>,
			<i lang="ain-Latn">shipakar</i> (affection/compassion), <i lang="ain-Latn">chopara</i>
			(derision/gloating), <i lang="ain-Latn">ainupata / ainupotaun / ampotaun</i> (envy), and Saru
			<i lang="ain-Latn">hesto hesto</i> ‘there, didn’t I tell you? / see?’
			<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="427" paren />
			<Ref k="sato2008" p="299" paren />.
		</li>
		<li>
			<strong>Urging and invitation:</strong> <i lang="ain-Latn">hetak</i> ‘well, now’ (typically
			followed by a command), <i lang="ain-Latn">keke-hetak</i>, and <i lang="ain-Latn">hokure</i>
			‘hurry!’ <Ref k="kindaichi1936" paren />.
		</li>
		<li>
			<strong>Gratitude, praise, and greetings:</strong> <i lang="ain-Latn">iyayraykere</i>
			(<i lang="ain-Latn">iyairaikere</i>, formal expression of thanks),
			<i lang="ain-Latn">ononno</i> (praise/triumph/gratitude), <i lang="ain-Latn">hap</i>
			(gratitude for food), and <i lang="ain-Latn">oi oi</i> (gratitude on receiving a gift;
			<Ref k="kindaichi1936" paren />).
		</li>
		<li>
			<strong>Sakhalin Ainu contrasts:</strong> <i lang="ain-Latn">'irankarahtee</i> (universal
			greeting at any time of day regardless of addressee; <Ref k="murasaki2025" p="8" paren />),
			<i lang="ain-Latn">'a'ii</i> (pain), <i lang="ain-Latn">hee</i> (mild surprise, both men and
			women), <i lang="ain-Latn">'uwa 'uwa</i> (negation/dissent),
			<i lang="ain-Latn">hore'aynoo</i> (admiration at a beautiful woman),
			<i lang="ain-Latn">ta'aa</i> (discovery), <i lang="ain-Latn">'acakampahsee</i> (shock),
			<i lang="ain-Latn">yaykistee</i> (exasperation), and <i lang="ain-Latn">kee kee kee</i>
			(urging; <Ref k="murasaki2025" p="109" paren />).
		</li>
	</ul>

	<p>
		In spontaneous spoken discourse, filled pauses typically repeat the final vowel of vowel-final
		words, or the vowel preceding <i lang="ain-Latn">/r/</i> in <i lang="ain-Latn">r</i>-final words
		<Ref k="sato2008" p="291" paren />. Across the open lexicon, semantic boundaries reflect Ainu
		cosmology, subsistence, and ecological taxonomy:
	</p>

	<table>
		<caption>Selected lexical-semantic contrasts in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Domain</th>
				<th>Forms and semantic differentiation</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>People &amp; habitation</td>
				<td><i lang="ain-Latn">'áynu</i> ‘person, human; Ainu endonym’ (<i lang="ain-Latn">'áynu 'iták</i> ‘Ainu language’, <i lang="ain-Latn">'áynu mo-sír</i> ‘Ainu land’); <i lang="ain-Latn">kotan</i> ‘village’; <i lang="ain-Latn">uni</i> ‘house as habitat’ vs. <i lang="ain-Latn">cise</i> ‘house as physical building’; <i lang="ain-Latn">sar</i> ‘field of reeds’; insult <i lang="ain-Latn">aynu osarkes</i> ‘pauper’</td>
				<td><Ref k="janhunen2022" p="2.2" />; <Ref k="vovin2022" p="6.4–6.5" />; <Ref k="ono2022" p="12.8" />; <Ref k="sato2008" p="293" /></td>
			</tr>
			<tr>
				<td>Fauna, body &amp; cosmology</td>
				<td><A w="kamuy" gl="god, spirit" /> / <i lang="ain-Latn">kim un kamuy</i> ‘god in the mountain &rarr; bear’ (also generic for animals); <i lang="ain-Latn">kema</i> ‘human leg/foot’ vs. <i lang="ain-Latn">cikir</i> ‘non-human leg (crabs, spiders, horses, utensils)’; <i lang="ain-Latn">tontone</i> ‘hairless animal’; <i lang="ain-Latn">ocakaype</i> ‘salmon with a thin tail’; <i lang="ain-Latn">riká</i> ‘whale meat’ (Saru) / <i lang="ain-Latn">rika</i> ‘white whale blubber’ (Hokkaido/Sōya/Sakhalin) / ‘whale’ (Kuril) / Sakhalin <i lang="ain-Latn">'irika</i> ‘dolphin’</td>
				<td><Ref k="sato2008" p="18, 255, 292" />; <Ref k="shibatani1990" p="4" />; <Ref k="shiraishitangiku2022" p="7.3" />; <Ref k="vovin2022" p="6.1" /></td>
			</tr>
			<tr>
				<td>Flora &amp; food</td>
				<td><i lang="ain-Latn">kina</i> ‘edible grass’ vs. <i lang="ain-Latn">mun</i> ‘inedible grass’; <i lang="ain-Latn">epuyke</i> ‘flower / bud / fruit’; <i lang="ain-Latn">ipe</i> ‘edible plant fruit/root’ (rarely animal meat); <A w="kar" gl="make; gather wild plants" /></td>
				<td><Ref k="bugaeva2022" p="20.6" />; <Ref k="sato2008" p="19, 95, 108, 324" /></td>
			</tr>
			<tr>
				<td>Tools, labor &amp; actions</td>
				<td><i lang="ain-Latn">túri</i> ‘boat pole (normal depth)’ vs. <i lang="ain-Latn">assap</i> ‘oar (deep water)’; <i lang="ain-Latn">satsatu</i> ‘dry (food only)’ vs. <i lang="ain-Latn">satke</i> ‘dry (food or laundry)’; <i lang="ain-Latn">nepki</i> ‘work (general)’ vs. <i lang="ain-Latn">monrayke</i> ‘work (oral literature, often nominal)’; <i lang="ain-Latn">nise</i> ‘scoop with a tool’; <i lang="ain-Latn">ʔarke</i> ‘one of a pair’</td>
				<td><Ref k="sato2008" p="196, 240, 297, 324" />; <Ref k="kirikae1997" p="11" /></td>
			</tr>
			<tr>
				<td>Sensation, speech &amp; spirit</td>
				<td><i lang="ain-Latn">pan</i> ‘weak in taste / spiritually weak’ vs. <i lang="ain-Latn">nupur</i> ‘strong in taste / spiritually powerful’ (<i lang="ain-Latn">nupur kur</i> ‘person with divinatory power’); <i lang="ain-Latn">maw</i> ‘wind; omen, presence’; <i lang="ain-Latn">ramuriten</i> ‘rejoice’ vs. <i lang="ain-Latn">eyaykopuntek</i> / <i lang="ain-Latn">ukoeyaykopuntek</i> ‘rejoice (over gifts/game)’; <i lang="ain-Latn">etunne</i> ‘hate, dislike’; <i lang="ain-Latn">isoytak</i> ‘narrate what one heard/seen’; <i lang="ain-Latn">itakkasi</i> ‘disobey’; <i lang="ain-Latn">nuwap</i> ‘groan in childbirth/pain’</td>
				<td><Ref k="sato2008" p="248, 300, 302, 307, 313, 350" />; <Ref k="vovin2022" p="6.4" /></td>
			</tr>
		</tbody>
	</table>
</S>
