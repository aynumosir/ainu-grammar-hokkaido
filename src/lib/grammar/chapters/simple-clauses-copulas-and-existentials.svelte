<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Clause Architecture and Head-Final Constituent Order" id="clause-architecture-and-word-order">
	<p>
		Hokkaido Ainu is a strictly verb-final, head-final language with basic SOV (AOV in transitive
		clauses, SV in intransitive clauses) constituent order ‹consensus›
		<Ref k="shibatani1990" p="16" paren /> <Ref k="bugaeva2012" p="472–473" paren />
		<Ref k="bugaeva2015" p="43, 56" paren /> <Ref k="bugaeva2022" p="1.1, 1.4, 1.7" paren />.
		Consistent with head-finality, all nominal and clausal modifiers precede the head they modify,
		adverbs precede verbs, case and adverbial particles follow their noun phrases as postpositions,
		auxiliaries follow main verbs, and subordinate clauses precede main clauses ‹consensus›
		<Ref k="kindaichi1936" paren /> <Ref k="refsing1986" paren />
		<Ref k="bugaeva2012" p="472–473" paren /> <Ref k="bugaeva2014" paren />
		<Ref k="nakagawa2024" p="365" paren />.
	</p>

	<p>
		Within a clause, the verb phrase—optionally followed by a sentence-final phrase encoding
		evidential grounding or speaker attitude—occupies final position, while all noun-phrase arguments
		and adverbial phrases precede it <Ref k="nakagawa2024" p="361, 363, 371" paren />. Inside the
		verb phrase itself, the main verb stands at the left edge and auxiliary elements follow it, even
		in third-person clauses where personal affixes are zero <Ref k="nakagawa2024" p="371" paren />.
		Because person and number are indexed on the predicate (see <Xr ch="person-marking-and-alignment" />),
		overt subject and object noun phrases are freely omitted, and a single inflected verb such as
		<i lang="ain-Latn">mina</i> ‘(s/he) laughs’ or <i lang="ain-Latn">ku-inkar</i> ‘I look’
		constitutes a grammatically complete sentence ‹consensus› <Ref k="refsing1986" p="267, 271" paren />
		<Ref k="shibatani1990" p="18" paren /> <Ref k="sato2025a" paren />. In Nakagawa’s valency-based
		formulation, a sentence is complete when the total arity of its predicate and arguments sums to
		zero <Ref k="nakagawa2024" p="370" paren />.
	</p>

	<p>
		Simple clauses are classified by verbal valency into zero-valent (ambient), one-place
		(intransitive), two-place (monotransitive), three-place (ditransitive), and copular clauses
		‹consensus› <Ref k="sato2025a" paren /> (see <Xr ch="verb-structure-and-plurality" />).
		<Ref k="murasaki2025" p="90" /> adopts a closely parallel six-way classification for Sakhalin
		Ainu: complete-verb (0 NPs), designating (2 NPs + copula), existential (1 NP + existential verb),
		intransitive (1 NP + VP1), monotransitive (2 NPs + VP2), and ditransitive (3 NPs + VP3).
	</p>

	<Ex
		m="kamuy aynu rayke"
		g="bear person kill"
		tr="The bear killed the man."
		cite="shibatani1990:22"
		dial="HK"
	/>

	<Ex
		m="aynu kamuy rayke"
		g="person bear kill"
		tr="The man killed the bear."
		cite="shibatani1990:22"
		dial="HK"
	/>

	<Ex
		m="toan kur arikinne wen pe ne"
		g="that person very bad thing COP"
		tr="That person is a very bad one."
		cite="sato2008:20"
		dial="SAR"
	/>
</S>

<S t="Grammatical Relations, Word-Order Flexibility, and Pronominal Affixation" id="grammatical-relations-and-order-flexibility">
	<p>
		Ainu has no nominative or accusative case particles corresponding to Japanese <i lang="ja">ga</i>
		and <i lang="ja">o</i>, and core noun phrases carry no morphological case marking for subject,
		direct object, or indirect object ‹consensus› <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="22" paren /> <Ref k="sato2008" p="3, 21" paren />
		<Ref k="nakagawa2022pos" p="14.7" paren />. When both arguments are third-person noun phrases,
		default S–O–V order normally distinguishes agent from patient, as in the pair above
		<Ref k="shibatani1990" p="22" paren /> <Ref k="refsing1986" p="143–144, 271" paren />.
	</p>

	<p>
		At the same time, preverbal constituent order is substantially flexible ‹consensus›
		<Ref k="sato2008" p="21" paren /> <Ref k="bugaeva2022" p="1.4" paren />
		<Ref k="nakagawa2024" p="363–365" paren />. Scholars differ in how much grammatical weight they
		assign to canonical order: whereas <Ref k="shibatani1990" p="22" /> and
		<Ref k="refsing1986" p="143–144" /> treat S–O–V and S–IO–DO–V as the primary cues to grammatical
		relations, <Ref k="nakagawa2024" p="363–365" /> emphasizes that preverbal NP order is not
		grammatically fixed and that roles must often be inferred from discourse context and real-world
		knowledge ‹contested›. Topicalized constituents marked by particles such as
		<A w="anakne" /> or <i lang="ain-Latn">ka</i> tend to appear clause-initially regardless of
		whether they are subjects or objects, alongside temporal and locative setting expressions
		<Ref k="refsing1986" p="271" paren /> <Ref k="nakagawa2024" p="365" paren /> (see
		<Xr ch="information-structure-and-discourse" />).
	</p>

	<p>
		Two structural factors systematically reshape surface order:
	</p>
	<ul>
		<li>
			<strong>Bound subject prefixes:</strong> When a transitive subject is realized as a first-,
			second-, or fourth-person prefix directly on the verb, an overt nominal object precedes the
			verb-plus-subject complex, yielding surface O–S–V order (and IO–DO–S–V in three-place clauses)
			‹consensus› <Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="143–144" paren />.
		</li>
		<li>
			<strong>Ditransitive and oblique ordering:</strong> In three-place clauses with a verb such
			as <i lang="ain-Latn">e-pakasnu</i> ‘teach someone something’, the canonical order with overt
			noun phrases is S–IO–DO–V <Ref k="refsing1986" p="143–144" paren />, but indirect and direct
			objects can be swapped <Ref k="sato2008" p="21" paren /> and all three orders (IO–S–DO,
			IO–DO–S, S–IO–DO) are attested in natural Chitose speech
			<Ref k="nakagawa2022pos" p="14.6" paren /> <Ref k="nakagawa2024" p="364" paren />. In clauses
			with ablative obliques, the subject normally precedes the ablative phrase while the direct
			object follows it immediately before the verb <Ref k="shibatani1990" p="58" paren />.
			Although adverbial phrases may appear freely before the verb phrase
			<Ref k="nakagawa2024" p="361–362" paren />, they cannot be inserted freely between a direct
			object and its governing verb <Ref k="sato2016" paren />.
		</li>
	</ul>

	<table>
		<caption>Simple clause types and canonical preverbal constituent order</caption>
		<thead>
			<tr>
				<th>Clause type</th>
				<th>Overt NPs</th>
				<th>Canonical order (3rd-person NPs)</th>
				<th>With bound subject prefix</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Zero-valent (ambient)</td>
				<td>0</td>
				<td>V</td>
				<td>— (subjectless)</td>
			</tr>
			<tr>
				<td>Intransitive / existential</td>
				<td>1</td>
				<td>S – V</td>
				<td>S=V / V=S</td>
			</tr>
			<tr>
				<td>Copular (designating)</td>
				<td>2 (S, nominal complement)</td>
				<td>S – Comp – <i lang="ain-Latn">ne</i></td>
				<td>Comp – S=<i lang="ain-Latn">ne</i></td>
			</tr>
			<tr>
				<td>Monotransitive</td>
				<td>2 (A, O)</td>
				<td>A – O – V</td>
				<td>O – A=V</td>
			</tr>
			<tr>
				<td>Ditransitive</td>
				<td>3 (A, IO, DO)</td>
				<td>A – IO – DO – V (flexible)</td>
				<td>IO – DO – A=V</td>
			</tr>
		</tbody>
	</table>
</S>

<S t="The Copula ne and Nominal Predication" id="copula-ne-and-nominal-predication">
	<p>
		Hokkaido Ainu generally avoids sentences ending directly in a bare noun; equating or attributing
		a nominal predicate (‘A is B’) requires the copular verb <A w="ne" gl="be, become" /> following
		the nominal complement ‹consensus› <Ref k="nakagawa2022pos" p="14.2" paren />. The copula cannot
		form a complete sentence on its own and obligatorily takes a nominal complement—which may be a
		plain noun phrase, a noun modified by a relative clause, a nominalized clause, or a noun phrase
		accompanied by a restrictive postposition <Ref k="refsing1986" p="77, 273" paren />. In Sakhalin
		Ainu, by contrast, the cognate copula <i lang="ain-Latn">nee</i> (and inflected
		<i lang="ain-Latn">ku=nee</i>) is frequently omitted, with rising or high pitch on the preceding
		noun marking the clause boundary <Ref k="murasaki2025" p="8, 90" paren />.
	</p>

	<p>
		Morphosyntactically, <i lang="ain-Latn">ne</i> is a defective two-argument verb: it takes
		transitive subject (A-series) personal affixes (e.g., <i lang="ain-Latn">ku=ne</i> ‘I am’,
		<i lang="ain-Latn">e=ne</i> ‘you are’, <i lang="ain-Latn">a=ne</i> ‘4.A=COP’), but never takes
		object (O-series) personal affixes ‹consensus› <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="143–144, 273" paren /> <Ref k="shibatani1990" p="26" paren />
		<Ref k="bugaeva2012" p="470–473" paren /> <Ref k="bugaeva2015" p="44" paren />
		<Ref k="bugaeva2021poss" paren /> <Ref k="nakagawa2024" p="132" paren />
		<Ref k="sato2023b" paren /> <Ref k="sato2025a" paren />. Because of this distinctive inflection
		and its special negation pattern, <Ref k="sato2008" p="21" /> labels <i lang="ain-Latn">ne</i> a
		‘designator’ (copula). It cannot take verbal derivational prefixes or suffixes, though it may be
		followed by auxiliaries <Ref k="refsing1986" p="145–146" paren />. When a noun is incorporated
		into <i lang="ain-Latn">ne</i>—as in <i lang="ain-Latn">inne</i> ‘be many (people)’ from
		<i lang="ain-Latn">ir-ne</i>—its valency drops to 1 and it switches to intransitive personal
		inflection <Ref k="sato2023b" paren />. Rarely, <i lang="ain-Latn">ne</i> takes a second-person
		independent pronoun (<i lang="ain-Latn">eani</i>) as its complement without second-person
		indexing on the copula itself <Ref k="sato2025a" paren />.
	</p>

	<p>
		Copular negation uses the standard preverbal negator <A w="somo" /> before
		<i lang="ain-Latn">ne</i> (often accompanied by the focus/additive particle
		<i lang="ain-Latn">ka</i> on the complement; see <Xr ch="negation-and-polarity" />). In Sakhalin
		Ainu, copular negation is marked by <i lang="ain-Latn">ka hannehka (nee)</i>, with
		<i lang="ain-Latn">nee</i> frequently omitted <Ref k="murasaki2025" p="11, 15" paren />.
		Regional and register variants of the copula include the suppletive plural
		<i lang="ain-Latn">oray</i> in Ishikari Ainu <Ref k="shibatani1990" paren />, the elevated/verse
		copula <A w="tapan" /> (from <i lang="ain-Latn">tap-an</i>, replacing <i lang="ain-Latn">ne</i>
		in formal and poetic registers; <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="401" paren />), and the Sakhalin third-person plural
		<i lang="ain-Latn">ne=hci</i> (with stem vowel shortening from <i lang="ain-Latn">nee</i>;
		<Ref k="murasaki2025" p="9, 64, 66" paren />).
	</p>

	<Ex
		m="aynu ku=ne"
		g="Ainu 1SG.A=COP"
		tr="I am (an) Ainu."
		cite="nakagawa2024:132"
		dial="SAR"
	/>

	<Ex
		m="Taanpe seta ne"
		g="this dog COP"
		tr="This is a dog."
		cite="refsing1986:145"
		dial="SHI"
	/>

	<Ex
		m="Eani anak repunkur ne"
		g="2SG TOP foreigner COP"
		tr="You are a foreigner."
		cite="refsing1986:145"
		dial="SHI"
	/>

	<Ex
		m="Aynu ku=ne ru-we ne"
		g="Ainu 1SG.A=COP track-POSS COP"
		tr="I am an Ainu."
		cite="ainukoraci1991"
		dial="SAR"
		place="Yokoyama Hiroyuki, Ainu Times 51, p. 1"
	/>

	<Ex
		m="tan pe anak seta ka somo ne wa"
		g="this thing TOP dog even NEG COP CONJ"
		tr="This thing is not a dog, and …"
		cite="sato2008:22"
		dial="SAR"
	/>

	<Ex
		m="aynu patek somo ne"
		g="person only NEG COP"
		tr="It is not only humans."
		cite="nakagawa2024:365"
		dial="SAR"
	/>
</S>

<S t="Static, Dynamic, and Translative Uses of ne" id="static-dynamic-and-translative-uses-of-ne">
	<p>
		The copula <i lang="ain-Latn">ne</i> covers equative and attributive predication but does not
		distinguish lexically between static ‘be’ and dynamic/inchoative ‘become’ ‹consensus›
		<Ref k="refsing1986" p="29, 143–144" paren /> <Ref k="shibatani1990" paren />
		<Ref k="nakagawa2022pos" p="14.2" paren /> <Ref k="nakagawa2024" p="119" paren />. Unlike
		Japanese <i lang="ja">-da</i>, however, <i lang="ain-Latn">ne</i> enforces a strict equational
		relation between subject and complement: ‘eel sentences’ (<i lang="ja">unagi-bun</i>, where a
		topic is linked to a non-equational nominal such as ‘As for me, [I’ll have] eel’) are not
		permitted except in figurative speech <Ref k="sato2008" p="140" paren />.
	</p>

	<p>
		From its dynamic sense derives the translative (mutative) case postposition
		<i lang="ain-Latn">ne</i> ‘as, into’ <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="143–144" paren /> <Ref k="sato2008" p="36" paren />. Combined with the
		existential verb <i lang="ain-Latn">an</i>, <i lang="ain-Latn">ne an</i> likewise expresses ‘be
		(in a state of)’ <Ref k="nakagawa2024" p="300" paren />, while the clause-linked sequences
		<i lang="ain-Latn">ne hine an</i> and <i lang="ain-Latn">ne wa an</i> carry no aspectual value
		<Ref k="yoshikawa2022" p="19.3" paren />. In adnominal position, <i lang="ain-Latn">ne</i> links
		classifying nouns to head nouns (e.g., <i lang="ain-Latn">okkay ne po</i> ‘boy’,
		<i lang="ain-Latn">mat ne unma</i> ‘mare’). Clause-finally, <i lang="ain-Latn">ne</i> combines
		pervasively with the formal nouns <A w="ruwe" />, <A w="hawe" />, <A w="siri" />, and
		<A w="humi" /> (as in <i lang="ain-Latn">ruwe ne</i>) to form assertive and evidential
		constructions <Ref k="refsing1986" p="145–146" paren /> (see <Xr ch="modality-and-evidentiality" />).
	</p>

	<p>
		In content questions, <i lang="ain-Latn">ne</i> exhibits a systematic distributional restriction:
		with a third-person subject and an interrogative predicate (‘What is this?’, ‘Who is that?’),
		<i lang="ain-Latn">ne</i> is replaced by the existential verb <i lang="ain-Latn">an</i>
		(<i lang="ain-Latn">taanpe hemanta an?</i>, <i lang="ain-Latn">toan kur hunna an?</i>), and
		bare <i lang="ain-Latn">*taanpe hemanta ne?</i> or <i lang="ain-Latn">*toan kur hunna ne?</i>
		are unattested ‹corpus-confirmed› <Ref k="sato2008" p="140" paren />
		<Ref k="bugaeva2012" p="496–497" paren />. In evidential content questions, this replacement by
		<i lang="ain-Latn">an</i> is obligatory—though <i lang="ain-Latn">ne</i> remains before the
		formal noun <i lang="ain-Latn">ruwe</i> (<i lang="ain-Latn">tanpe hemanta ne ruwe an?</i> ‘What
		is this?’)—and with a second-person subject, <i lang="ain-Latn">ne</i> is retained
		(<i lang="ain-Latn">hunna e-ne?</i> ‘Who are you?’) <Ref k="sato2008" p="140" paren />
		<Ref k="bugaeva2012" p="496–497" paren />. In short Shizunai questions and answers where
		<i lang="ain-Latn">ruwe</i> is omitted, <i lang="ain-Latn">enta an ya</i> and
		<i lang="ain-Latn">esta an ne</i> serve directly as interrogative and assertive copulas
		<Ref k="refsing1986" p="237" paren />.
	</p>

	<Ex
		m="Tan-kur poro nispa ne"
		g="this-person big chief COP"
		tr="This person is / became a great chief."
		cite="shibatani1990:19"
		dial="ISH"
	/>

	<Ex
		m="okkay ne po"
		g="man COP child"
		tr="boy"
		lit="a child that is a man"
		cite="refsing1986:160"
		dial="SHI"
	/>

	<Ex
		m="mat ne unma"
		g="woman COP horse"
		tr="mare"
		lit="a horse that is a woman"
		cite="refsing1986:160"
		dial="SHI"
	/>

	<Ex
		m="unma ne kar"
		g="horse TRANSL make"
		tr="make (it) into a horse"
		cite="refsing1986:145"
		dial="SHI"
	/>

	<Ex
		m="sonno ku=pewre or ta ku=nu yukar ne ru-we ne"
		g="really 1SG.S=be.young place LOC 1SG.A=hear epic COP track-POSS COP"
		tr="It was when I was really young that I heard this epic."
		cite="nakagawa2024:118"
		dial="SAR"
	/>
</S>

<S t="Existential and Locative Predication (an / oka and isam)" id="existential-and-locative-predication">
	<p>
		Existential and locative meanings of ‘be’ are excluded from the copula <i lang="ain-Latn">ne</i>
		and are instead expressed by the suppletive intransitive verb pair <A w="an" gl="exist (SG)" />
		and <A w="oka" gl="exist (PL)" /> (plural <i lang="ain-Latn">okay</i> in dialects outside Saru
		and Chitose, including Sakhalin) ‹consensus› <Ref k="refsing1986" p="143–144" paren />
		<Ref k="bugaeva2012" p="500–501" paren /> <Ref k="nakagawafukazawa2022" p="8.3" paren />
		<Ref k="murasaki2025" p="62" paren />. Non-existence is expressed lexically by the suppletive
		negative verb <A w="isam" gl="not exist" /> <Ref k="bugaeva2015" p="53" paren />. Unlike
		Japanese <i lang="ja">iru</i>/<i lang="ja">aru</i>, Ainu <i lang="ain-Latn">an</i>,
		<i lang="ain-Latn">oka(y)</i>, and <i lang="ain-Latn">isam</i> make no animacy distinction
		between human and non-human referents ‹consensus› <Ref k="murasaki2025" p="17" paren />.
	</p>

	<p>
		Like <i lang="ain-Latn">ne</i>, the existential verb <i lang="ain-Latn">an</i> expresses both
		static existence and inchoative coming into existence; with temporal nouns it denotes the
		arrival of a season or time period, as in <i lang="ain-Latn">paykar an</i> ‘spring arrives’
		<Ref k="sato2008" p="34" paren /> <Ref k="nakagawa2022pos" p="14.2" paren />
		<Ref k="nakagawa2024" p="119" paren />. Combined with the locative or emphatic particle
		<i lang="ain-Latn">ta</i> / <i lang="ain-Latn">tap</i> (as <i lang="ain-Latn">ta-an</i>,
		<i lang="ain-Latn">tap-an</i>), <i lang="ain-Latn">an</i> also develops a copular function
		<Ref k="kindaichi1936" paren />, and it serves as the predicate in equative-type and
		content-question frames <Ref k="bugaeva2015" p="53" paren />. Locations in existential clauses
		are coded by locative adverbs, by the locative postposition <A w="ta" /> following a spatial
		noun such as <i lang="ain-Latn">or</i> ‘place’ (<i lang="ain-Latn">or ta</i>; Sakhalin
		<i lang="ain-Latn">'ohta</i>), or by <i lang="ain-Latn">-ta</i> on positional nouns
		<Ref k="murasaki2025" p="17" paren /> (see
		<Xr ch="pronouns-demonstratives-numerals-and-postpositions" />). For predicative possession with
		<i lang="ain-Latn">kor</i> ‘have’, see <Xr ch="possession-and-affiliative-morphology" />.
	</p>

	<table>
		<caption>Copular, existential, and locative predicates across Hokkaido and Sakhalin</caption>
		<thead>
			<tr>
				<th>Function</th>
				<th>Singular / General</th>
				<th>Plural</th>
				<th>Negation</th>
				<th>Dialect / register notes</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Equative / attributive / inchoative</td>
				<td><i lang="ain-Latn">ne</i></td>
				<td><i lang="ain-Latn">ne</i>; Ishikari <i lang="ain-Latn">oray</i></td>
				<td><i lang="ain-Latn">(ka) somo ne</i></td>
				<td>Takes A-series affixes only; verse/formal <i lang="ain-Latn">tapan</i></td>
			</tr>
			<tr>
				<td>Copula (Sakhalin)</td>
				<td><i lang="ain-Latn">nee</i> (omissible)</td>
				<td><i lang="ain-Latn">ne=hci</i></td>
				<td><i lang="ain-Latn">ka hannehka (nee)</i></td>
				<td><i lang="ain-Latn">e=nee</i> (2SG), <i lang="ain-Latn">eci=nee</i> (2PL)</td>
			</tr>
			<tr>
				<td>Existential / locative</td>
				<td><i lang="ain-Latn">an</i></td>
				<td><i lang="ain-Latn">oka</i> (SAR/CHI), <i lang="ain-Latn">okay</i> (other)</td>
				<td><i lang="ain-Latn">isam</i></td>
				<td>Intransitive; human and non-human alike</td>
			</tr>
			<tr>
				<td>Interrogative copula</td>
				<td><i lang="ain-Latn">an</i></td>
				<td><i lang="ain-Latn">oka</i></td>
				<td>—</td>
				<td>Replaces <i lang="ain-Latn">ne</i> in 3rd-person &amp; evidential wh-questions; Shizunai <i lang="ain-Latn">enta an ya</i></td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="poro cise an hine"
		g="big house exist CONJ"
		tr="There was a big house, and —"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 11 [aa-irc/013#85]"
	/>

	<Ex
		m="iwor or ta an wa"
		g="mountains inside.of LOC exist.S CONJ"
		tr="being in the mountains …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 8 [aa-irc/006#128]"
	/>

	<Ex
		m="orwano ku=cise or ta ku=an kor"
		g="then 1SG.POSS=house place LOC 1SG.S=exist while"
		tr="Then, while I was in my house, —"
		cite="nakagawa2024:166"
		dial="ISH"
		place="Sunazawa Kura 1983: 75"
	/>

	<Ex
		m="toma ka sinep ka isam"
		g="mat FOC one FOC not.exist"
		tr="There is not a single mat either."
		cite="nakagawa2024:383"
		dial="SAR"
	/>

	<Ex
		m="sinen ka isam ruwe ne"
		g="one even not.exist track-POSS COP"
		tr="There was not even one."
		cite="ainukoraci1991"
		dial="SAR"
		place="Kanzaki Masayoshi, Ainu Times [ainu-times/003/0#21]"
	/>
</S>

<S t="Property-Concept Predication" id="property-concept-predication">
	<p>
		Property concepts (‘be high’, ‘be big’, ‘be bad’, ‘be slow’) are lexicalized as stative
		intransitive verbs rather than as a distinct adjective class (see
		<Xr ch="word-classes-and-word-formation" />). In predicative function, property words serve
		directly as the clause predicate without a copula and take full intransitive person and number
		inflection (<i lang="ain-Latn">ku-</i>, <i lang="ain-Latn">e-</i>, <i lang="ain-Latn">eci-</i>,
		<i lang="ain-Latn">-an</i>, <i lang="ain-Latn">-as</i>, plural <i lang="ain-Latn">-pa</i>) in
		both colloquial and elevated registers ‹consensus› <Ref k="kindaichi1936" paren />.
	</p>

	<Ex
		m="toan nupuri ri"
		g="that mountain be.high"
		tr="That mountain is high."
		cite="kindaichi1936:123"
		dial="HK"
	/>

	<Ex
		m="opitta poro ru-we ne"
		g="everything be.big track-POSS COP"
		tr="Everything was big."
		cite="ainukoraci1991"
		dial="SAR"
		place="Maruya Kazuko, Ainu Times 15/1 [ainu-times/015/1#5]"
	/>

	<Ex
		m="tane pakno e=poro ru-we ne korka"
		g="now till 2SG.S=be.big track-POSS COP but"
		tr="You have grown big, but …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 18 [aa-irc/025#266]"
	/>

	<Ex
		m="ek moyre ru-we an na"
		g="come be.slow track-POSS exist FIN"
		tr="It is slow in coming."
		cite="nakagawa2024:121"
		dial="SAR"
	/>
</S>

<S t="Ambient Clauses, Oblique Adjuncts, and Non-Verbal Sentence Endings" id="ambient-verbless-and-adjunct-clauses">
	<p>
		Predicates denoting meteorological phenomena, ambient states, and sensory impressions are
		zero-valent and subjectless ‹consensus› <Ref k="shibatani1990" paren />. Many are lexicalized
		compounds of a bound noun root (<i lang="ain-Latn">sir-</i> ‘appearance/weather’,
		<i lang="ain-Latn">me-</i> ‘coldness’, <i lang="ain-Latn">haw-</i> ‘voice/sound’) with an
		intransitive verb (<i lang="ain-Latn">an</i>, <i lang="ain-Latn">as</i>,
		<i lang="ain-Latn">pirka</i>), saturating the single argument slot morphologically (see
		<Xr ch="verb-structure-and-plurality" /> and
		<Xr ch="noun-incorporation-and-quasi-incorporation" />).
	</p>

	<Ex
		m="me-an"
		g="coldness-exist"
		tr="It is cold."
		cite="nakagawa2024:126; shibatani1990:19"
		dial="SAR"
	/>

	<Ex
		m="sir-pirka"
		g="scene-be.good"
		tr="The weather is fine."
		cite="nakagawa2024:126"
		dial="HK"
	/>

	<Ex
		m="haw-as"
		g="voice-stand"
		tr="There is a sound; it is said (an utterance is occurring)."
		cite="nakagawa2024:127–128"
		dial="HK"
	/>

	<p>
		Oblique arguments are introduced by postpositions <Ref k="bugaeva2012" p="472–473" paren />.
		Adverbial adjuncts—comprising conjunctions, interjections, adverbs, or conjunctionalized
		clauses, optionally followed by a restrictive postposition—may occur in any number before the
		verb phrase regardless of verbal arity, and their mutual order with preverbal noun phrases is
		largely free <Ref k="refsing1986" p="268, 274" paren />
		<Ref k="nakagawa2024" p="361–362" paren /> <Ref k="murasaki2025" p="105" paren />.
	</p>

	<p>
		Although canonical declarative clauses close with a verbal or copular predicate, non-verbal
		sentence endings arise systematically in formal-noun constructions where the final copula
		<i lang="ain-Latn">ne</i> is omitted—yielding polar questions or exclamations ending directly in
		<i lang="ain-Latn">hawe</i> or <i lang="ain-Latn">ruwe</i>, or affirmative replies closed by a
		formal noun plus the final particle <i lang="ain-Latn">un</i>
		<Ref k="nakagawa2024" p="395–396, 409" paren /> (see
		<Xr ch="sentence-types-questions-and-commands" />).
	</p>

	<Ex
		m="e=eraman hawe"
		g="2SG.S=understand NMLZ"
		tr="You understood? / You understood!"
		cite="nakagawa2024:395, 409"
		dial="SAR"
	/>

	<Ex
		m="ku=nu ru-we un"
		g="1SG.A=hear track-POSS FIN"
		tr="Yes, I heard it."
		cite="nakagawa2024:396"
		dial="HK"
		place="Nakagawa ex. 794"
	/>
</S>
