<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Word-Class Inventory and Diagnostics" id="word-class-inventory">
	<p>
		Hokkaido Ainu lexical items divide fundamentally into two open, major classes—nouns and
		verbs—supplemented by closed classes of particles (or clitics), adverbs, adnominals, and
		interjections ‹consensus› <Ref k="nakagawa2024" p="117" paren />
		<Ref k="bugaeva2012" p="470–471" paren />. Unlike many Eurasian languages, Ainu has no
		conjugations or inflectional paradigms that alter a word’s stem shape
		<Ref k="refsing1986" p="23" paren />; word-class membership is therefore diagnosed primarily by
		syntactic distribution, personal-affix compatibility, and derivational behavior.
	</p>

	<p>
		Two major descriptive traditions frame the inventory slightly differently. In her grammar of
		Shizunai Ainu, <Ref k="refsing1986" p="45, 75, 77" /> (followed by
		<Ref k="majewicz2022" p="4.5" />) posits an initial tripartite division into
		<strong>nominals</strong> (free forms unable to function as predicates),
		<strong>verbals</strong> (forms capable of functioning as predicates), and
		<strong>clitics</strong> (bound forms unable to stand independently either as predicates or as
		isolated adjuncts to a predicate). In the Japanese descriptive tradition represented by
		<Ref k="nakagawa2022pos" p="14.3" /> and <Ref k="nakagawa2024" p="117, 214, 295" />,
		<strong>nouns</strong> are defined positively as elements that head noun phrases capable of
		serving as arguments (subject or object) to a predicate, while functional elements are grouped
		into five particle classes: case particles, conjunctive particles, adverbial particles,
		sentence-final particles, and auxiliary verbs.
	</p>

	<table>
		<caption>Major word-class diagnostics in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Class</th>
				<th>Predicative without copula</th>
				<th>NP argument without nominalizer</th>
				<th>Personal affixes</th>
				<th>Zero-conversion</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Common nouns</td>
				<td>No (requires <i lang="ain-Latn">ne</i>)</td>
				<td>Yes</td>
				<td>A-series on affiliative form only</td>
				<td>No</td>
			</tr>
			<tr>
				<td>Intransitive (1-place) verbs (incl. property verbs)</td>
				<td>Yes</td>
				<td>Yes (via zero-conversion)</td>
				<td>S-series</td>
				<td>Productive V → N</td>
			</tr>
			<tr>
				<td>Transitive (2-/3-place) verbs</td>
				<td>Yes</td>
				<td>No (requires nominalizer or detransitivization)</td>
				<td>A- and O-series</td>
				<td>Only after detransitivizing <i lang="ain-Latn">i-</i> or object incorporation</td>
			</tr>
			<tr>
				<td>Particles / clitics</td>
				<td>No</td>
				<td>No</td>
				<td>No</td>
				<td>No</td>
			</tr>
		</tbody>
	</table>

	<p>
		Because nouns cannot serve directly as clausal predicates, nominal predication requires the
		copula <A w="ne" gl="be" /> (see <Xr ch="simple-clauses-copulas-and-existentials" />):
	</p>

	<Ex
		m="okkayo ku=ne"
		g="man 1SG.A=COP"
		tr="I am a man."
		cite="nakagawa2024:132"
		dial="HK"
		place="Nakagawa ex. 23"
	/>

	<p>
		Conversely, one-argument (intransitive) verbs can in principle undergo zero-conversion to
		function grammatically as nouns without any morphological modification ‹consensus›
		<Ref k="bugaeva2016" paren /> <Ref k="nakagawa2024" p="120, 491" paren />
		<Ref k="sato2025a" paren />. Thus <i lang="ain-Latn">yukar</i> and
		<i lang="ain-Latn">uwepeker</i> (or <i lang="ain-Latn">uepeker</i>) are underlyingly
		intransitive verbs meaning ‘recite a heroic epic’ and ‘tell a folktale’—confirmed by the
		causative <i lang="ain-Latn">yukar-e</i> ‘cause someone to recite a <i lang="ain-Latn">yukar</i>’—yet
		they routinely appear as bare nominal arguments <Ref k="nakagawa2024" p="120, 491" paren />.
		Likewise, the intransitive verb <A w="ipe" gl="eat, have a meal" /> converts directly into a noun
		‘meal’, extending semantically to ‘food’, ‘kernel of a nut’, ‘blade of a sword’, and ‘contents
		of a song or speech’, whereas the transitive verb <A w="e" gl="eat" /> cannot undergo
		zero-conversion <Ref k="nakagawa2024" p="121" paren />.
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
		concepts (dimension, color, value, physical quality) belong to the class of intransitive verbs
		‹consensus› <Ref k="bugaeva2012" p="470–471" paren /> <Ref k="bugaeva2015" p="43" paren />
		<Ref k="nakagawa2024" p="117, 124" paren /> <Ref k="refsing1986" paren />
		<Ref k="shibatani1990" p="18–19" paren />. The same holds in Sakhalin Ainu
		<Ref k="murasaki2025" p="90" paren />.
	</p>

	<p>
		Three morphosyntactic properties establish the verbal status of property-concept words:
	</p>
	<ul>
		<li>
			<strong>Direct predication without a copula:</strong> Property words predicate directly of a
			subject NP just like any dynamic intransitive verb <Ref k="shibatani1990" p="19" paren />.
		</li>
		<li>
			<strong>Identical subject person marking:</strong> Property words take the exact same set of
			intransitive subject affixes (<i lang="ain-Latn">ku=</i>, <i lang="ain-Latn">=as</i>,
			<i lang="ain-Latn">e=</i>, <i lang="ain-Latn">es=</i>, <i lang="ain-Latn">eci=</i>,
			<i lang="ain-Latn">=an</i>) as other intransitive verbs
			<Ref k="nakagawa2022pos" p="14.2" paren /> <Ref k="nakagawa2024" p="119" paren />
			<Ref k="shibatani1990" paren />.
		</li>
		<li>
			<strong>Inherent stative–inchoative duality:</strong> Stative property verbs such as
			<A w="poro" gl="be big, grow up" />, <A w="hure" gl="be red, turn red" />, and
			<A w="pirka" gl="be good, get well" /> express both a state and an inchoative entry into that
			state without derivational morphology <Ref k="nakagawa2024" p="119, 124, 438" paren />
			<Ref k="shibatani1990" p="18" paren />. Because inchoative meaning is already encoded in the
			stem, property verbs cannot combine with the copula <i lang="ain-Latn">ne</i> to form an
			inchoative predicate <Ref k="nakagawa2022pos" p="14.2" paren />
			<Ref k="nakagawa2024" p="119" paren />.
		</li>
	</ul>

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

<S t="Nominal Derivation and the Diminutive Suffix" id="nominal-derivation">
	<p>
		Productive affixal derivation of nouns from nouns is sparse in Hokkaido Ainu. The most widely
		attested nominal derivational suffix is the diminutive <i lang="ain-Latn">-po</i> (etymologically
		related to <A w="po" gl="child" />), which attaches to nouns to derive forms meaning ‘small X’ or
		‘young X’ ‹consensus› <Ref k="kindaichi1936" paren /> <Ref k="sato2008" p="266" paren />: e.g.
		<i lang="ain-Latn">cep-po</i> ‘small fish’, <i lang="ain-Latn">cikap-po</i> ‘little bird’, and
		<i lang="ain-Latn">okkay-po</i> ‘young man’. In narratives, <i lang="ain-Latn">-po</i> frequently
		co-occurs with the prenominal property verb <i lang="ain-Latn">pon</i> ‘be small’ and the
		pluralizer <i lang="ain-Latn">utar</i> ‹corpus-confirmed›:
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
		m="okkay-po utar"
		g="man-DIM ASS"
		tr="young men"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak 1"
	/>

	<p>
		A small set of less productive, largely lexicalized nominal endings is recorded in
		<Ref k="kindaichi1936" />:
	</p>
	<ul>
		<li>
			<i lang="ain-Latn">-ke</i> (or <i lang="ain-Latn">-he</i>) on spatial and relational roots:
			<i lang="ain-Latn">ar-ke</i> ‘half’, <i lang="ain-Latn">kim-ke</i> ‘mountain’,
			<i lang="ain-Latn">or-ke</i> ‘place’, <i lang="ain-Latn">pan-ke</i> ‘downriver’,
			<i lang="ain-Latn">pen-ke</i> ‘upriver’, <i lang="ain-Latn">rep-ke</i> ‘offshore’.
		</li>
		<li>
			<i lang="ain-Latn">-ma</i> in artifact nouns such as <i lang="ain-Latn">nima</i> ‘wooden bowl’
			(&lt; <i lang="ain-Latn">ni</i> ‘tree’) and <i lang="ain-Latn">tesma</i> ‘snowshoes’.
		</li>
		<li>
			<i lang="ain-Latn">-ram</i> forming abstract nouns such as <i lang="ain-Latn">kemram</i>
			‘famine’ and <i lang="ain-Latn">ponram</i> ‘childhood, youth’.
		</li>
	</ul>

	<p>
		In principle, Hokkaido Ainu does not derive nouns by prefixing a derivational morpheme to a verb
		<Ref k="sato2008" p="266" paren />. The narrow exception is the prefix <i lang="ain-Latn">ci-</i>
		(<i lang="ain-Latn">c-</i> before vowels), historically a fourth-person/middle affix, which
		nominalizes or forms passive/resultative participles from transitive verbs—chiefly in elevated
		and poetic registers, with low synchronic productivity, as in <i lang="ain-Latn">ci-kuy-pas</i>
		‘chewed ash’ <Ref k="kindaichi1936" paren /> <Ref k="sato2008" p="207, 269, 304" paren /> (see
		<Xr ch="valency-decreasing-voice" />).
	</p>
</S>

<S t="Lexical Nominalizers and Deverbal Nouns" id="lexical-nominalizers">
	<p>
		Deverbal nouns are formed by two strategies: zero-conversion of intransitive verbs (including
		all verbs detransitivized by the antipassive prefix <i lang="ain-Latn">i-</i> or by object
		incorporation; <Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="120" paren />) and
		suffixation/cliticization of light head nouns that function simultaneously as lexical
		nominalizers and syntactic clausal nominalizers ‹consensus› <Ref k="shibatani1990" p="32, 34" paren />
		<Ref k="bugaeva2016" paren />. Diachronically, these lexical nominalizers arose from relative
		clauses headed by full nouns, which were successively reanalyzed as formal nominalizing words
		and then as nominalizing suffixes <Ref k="bugaeva2016" paren />.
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
				<td><i lang="ain-Latn">amip</i> ‘clothing’ (&lt; <i lang="ain-Latn">a-mi</i> ‘one wears’ + <i lang="ain-Latn">p</i>)</td>
				<td><Ref k="shibatani1990" p="32" />; <Ref k="sato2008" p="269" /></td>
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
				<td><i lang="ain-Latn">Sar un kur</i> ‘a Saru person’</td>
				<td><Ref k="bugaeva2016" />; <Ref k="nakagawa2024" p="234" /></td>
			</tr>
		</tbody>
	</table>

	<p>
		Synchronically, the boundary between a lexicalized noun and a productive relative-clause
		nominalization with <i lang="ain-Latn">p ~ pe</i> or <i lang="ain-Latn">kur</i> is fluid
		<Ref k="shibatani1990" p="34" paren /> (detailed in <Xr ch="nouns-and-the-noun-phrase" /> and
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
		nominalize specific, presupposed events in clausal nominalizations, adverbial clauses, and
		main-clause predicates, but unlike Hokkaido <i lang="ain-Latn">V + p/hi/kur</i>, Sakhalin
		<i lang="ain-Latn">V-hV</i> is not used for lexical nominalization
		<Ref k="bugaeva2016" paren /> <Ref k="murasaki2025" p="103" paren />
		<Ref k="tangiku2022" p="9.8" paren />.
	</p>
</S>

<S t="Nominal and Exocentric Compounding" id="compounding">
	<p>
		Compounding is a primary engine of lexical expansion in Hokkaido Ainu. Morphosyntactically, a
		true nominal compound is distinguished from a parallel two-word phrase by the placement of
		personal prefixes and affiliative suffixes ‹consensus› <Ref k="nakagawa2024" p="261–262" paren />.
		In a syntactic phrase, a possessive prefix attaches to the head noun while a prenominal modifier
		stays outside it, as in (12); in a lexicalized compound, the prefix attaches to the left edge of
		the entire compound, as in (13). Similarly, an affiliative suffix attaches to the head noun in a
		two-word phrase (14) but to the outermost right edge of a compound (15):
	</p>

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
		Nominal compounds fall into four recurrent structural types
		<Ref k="nakagawa2024" p="263, 269, 271" paren /> <Ref k="sato2008" p="275" paren />:
	</p>

	<table>
		<caption>Structural types of nominal compounds in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Pattern</th>
				<th>Semantic type</th>
				<th>Example</th>
				<th>Literal / lexical meaning</th>
				<th>Source</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>N + N</td>
				<td>Endocentric (modifier–head)</td>
				<td><i lang="ain-Latn">sik-kap</i></td>
				<td>‘eye-skin’ → ‘eyelid’</td>
				<td><Ref k="nakagawa2024" p="263" /></td>
			</tr>
			<tr>
				<td>N<sub>POSS</sub> + V<sub>INTR</sub></td>
				<td>Exocentric (bahuvrīhi)</td>
				<td><i lang="ain-Latn">ami-tanne</i>; <i lang="ain-Latn">teke-tanne</i></td>
				<td>‘claw-long’ → ‘crab’; ‘hand-long’ → ‘thief’</td>
				<td><Ref k="nakagawa2024" p="269" /></td>
			</tr>
			<tr>
				<td>N<sub>O</sub> + V<sub>TR</sub></td>
				<td>Agentive (object-incorporating)</td>
				<td><i lang="ain-Latn">cikap-koyki</i></td>
				<td>‘bird-catch’ → ‘hawk’</td>
				<td><Ref k="nakagawa2024" p="271" /></td>
			</tr>
			<tr>
				<td>N<sub>S</sub> + V<sub>INTR</sub></td>
				<td>Zero-converted S–V compound</td>
				<td><i lang="ain-Latn">sapa-kay</i></td>
				<td>‘head-breaks’ → ‘dried headless salmon’</td>
				<td><Ref k="sato2008" p="275" /></td>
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
		<i lang="ain-Latn">ne</i> ‘COP’, <i lang="ain-Latn">sak</i> ‘lack’) and derive lexicalized
		intransitive verbs in which the base noun serves as either the subject or the object of the
		formative’s verbal content; synchronically, these formatives are largely non-productive
		‹consensus› <Ref k="refsing1986" p="145–146" paren /> <Ref k="alonso2022" p="5.3" paren />.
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
				<td>‘possess quality of N’; on time nouns ‘become (that time/season)’</td>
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
				<td>‘possess, have N’</td>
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
				<td><i lang="ain-Latn">hap-ki</i> ‘thank’, <i lang="ain-Latn">tasum-ki</i> ‘fall ill’, <i lang="ain-Latn">hau-ki</i> ‘speak’</td>
				<td><Ref k="kindaichi1936" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-at, -ma, -nu, -o, -us</i></td>
				<td>Various</td>
				<td>Emission (<i lang="ain-Latn">-at</i>), depositing (<i lang="ain-Latn">-ma</i>), possession/sound (<i lang="ain-Latn">-nu</i>), enter/attach (<i lang="ain-Latn">-o</i>), attached to (<i lang="ain-Latn">-us</i>)</td>
				<td>Lexicalized denominal stems</td>
				<td><Ref k="kindaichi1936" />; <Ref k="refsing1986" p="145–149" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-se</i>, <i lang="ain-Latn">-ke</i></td>
				<td>Bound</td>
				<td>Onomatopoeic sound/state emission (<i lang="ain-Latn">-se</i>); mimetic/manufacturing/intransitive (<i lang="ain-Latn">-ke</i>)</td>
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
		polarity. Three phonologically conditioned suffixes express continuation of a state or action
		<Ref k="nakagawa2024" p="204–205" paren />: <i lang="ain-Latn">-natara</i> attaches to CVC
		roots to derive intransitive verbs (e.g. <i lang="ain-Latn">rim-natara</i> ‘for thumping sounds
		to continue’; <Ref k="sato2008" p="274" paren />), <i lang="ain-Latn">-itara</i> attaches to
		(C)VCVC stems (often independent words) to derive intransitive verbs, and
		<i lang="ain-Latn">-hitara</i> attaches to (C)VCV stems and frequently derives transitive verbs.
		Other expressive and degree suffixes include:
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
			‘be violent’; <Ref k="refsing1986" p="187" paren />), <i lang="ain-Latn">-no</i> (intensive
			‘thoroughly, well’ without valency change, e.g. <i lang="ain-Latn">cí-no</i> ‘ripen
			thoroughly’, <i lang="ain-Latn">nú-no</i> ‘listen well’, <i lang="ain-Latn">rayke-no</i> ‘kill
			thoroughly’; <Ref k="nakagawa2024" p="209" paren /> <Ref k="sato2008" p="274" paren />), and
			<i lang="ain-Latn">-ko</i> (forming the antonym of a stative verb;
			<Ref k="refsing1986" p="187" paren />).
		</li>
	</ul>

	<p>
		Complex verbs are also formed by prefixation and verb–verb compounding. A notable four-way
		body-part orientation system distinguishes <i lang="ain-Latn">he-</i> (‘face/head/tip’ of the
		subject) and <i lang="ain-Latn">ho-</i> (‘buttocks/rear/center of gravity’ of the subject,
		arity −1, deriving intransitives from transitives) from <i lang="ain-Latn">e-</i> (‘head/tip’ of
		the object) and <i lang="ain-Latn">o-</i> (‘bottom/rear’ of the object, arity 0)
		<Ref k="kindaichi1936" paren /> <Ref k="nakagawa2024" p="185–186, 191" paren />
		<Ref k="sato2008" p="273, 351" paren />. Thus <i lang="ain-Latn">hekiru</i> ‘turn around’ lacks a
		*<i lang="ain-Latn">ho-kiru</i> counterpart, and <i lang="ain-Latn">hoyupu</i> ‘run’
		(&lt; <i lang="ain-Latn">ho- + yupu</i>) and <i lang="ain-Latn">hotuye</i> ‘shout’
		(&lt; <i lang="ain-Latn">ho- + tuye</i>) are non-compositional
		<Ref k="nakagawa2024" p="186" paren />. In directional formations,
		<i lang="ain-Latn">he-/ho-</i> + positional noun + <i lang="ain-Latn">asi</i> (e.g.
		<i lang="ain-Latn">he-rep-asi</i>) contrasts with <i lang="ain-Latn">e-/o-</i> + positional noun
		+ <i lang="ain-Latn">ne</i> (e.g. <i lang="ain-Latn">e-kim-ne</i> ‘go hunting / to the
		mountains’); both are structurally intransitive verbs that convert to arity-0 adverbs
		<Ref k="nakagawa2024" p="192" paren /> <Ref k="sato2008" p="100" paren />. In dialects with
		initial <i lang="ain-Latn">h-</i> loss, <i lang="ain-Latn">he-/ho-</i> merge phonologically with
		<i lang="ain-Latn">e-/o-</i> <Ref k="nakagawa2024" p="191" paren />. Additional verbal prefixes
		include ambient/sudden <i lang="ain-Latn">sir-</i> (often with <i lang="ain-Latn">ko-</i>),
		violent <i lang="ain-Latn">ray-</i>, forceful <i lang="ain-Latn">toy-</i> and
		<i lang="ain-Latn">pit-</i> (with <i lang="ain-Latn">ko-</i>), and adverbial
		<i lang="ain-Latn">ru-</i> (<i lang="ain-Latn">ru-emina</i> ‘smile halfway’),
		<i lang="ain-Latn">sí-</i> (<i lang="ain-Latn">sí-poro</i> ‘really big’), and
		<i lang="ain-Latn">ar-</i> (<i lang="ain-Latn">ar-asitoma</i> ‘really terrifying’)
		<Ref k="refsing1986" paren /> <Ref k="shibatani1990" paren />
		<Ref k="sato2008" p="273" paren />. True verb–verb compounds are restricted: V<sub>INTR</sub>+V<sub>INTR</sub>
		is rare (<i lang="ain-Latn">oman-an</i> ‘walk around’), while V<sub>INTR</sub>+V<sub>TR</sub>
		compounds such as <i lang="ain-Latn">ahup-kar</i> ‘receive’, <i lang="ain-Latn">cis-kar</i>
		‘mourn, lament’, and <i lang="ain-Latn">hotuye-kar</i> ‘call’ form a limited, often euphemistic
		group <Ref k="sato2008" p="272, 276" paren />.
	</p>
</S>

<S t="Interjections, Exclamations, and Lexical Notes" id="interjections-and-lexicon">
	<p>
		The syntactic integration of interjections is analyzed differently across grammars ‹contested›:
		Nakagawa defines interjections as elements that never enter grammatical relations with other
		clause constituents, whereas <Ref k="refsing1986" p="131" /> observes that interjections may
		either stand as isolated exclamations or initiate and occasionally interpolate into full
		sentences.
	</p>

	<p>
		Hokkaido dialects attest a rich inventory of emotive, hortatory, and polite interjections
		<Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="132" paren />
		<Ref k="nakagawa2024" p="293, 427" paren />:
	</p>
	<ul>
		<li>
			<strong>Pain and distress:</strong> <i lang="ain-Latn">ayay</i> ‘ouch’ (Shizunai),
			<i lang="ain-Latn">ayo</i>, <i lang="ain-Latn">ayapo</i>, <i lang="ain-Latn">haí</i>, and
			<i lang="ain-Latn">oyoyo</i> (anguish).
		</li>
		<li>
			<strong>Surprise, disgust, pity, and strong emotion:</strong>
			<i lang="ain-Latn">iramkitta</i> (amazement/disgust), <i lang="ain-Latn">achikara</i>
			(disgust), <i lang="ain-Latn">irayapka</i>, <i lang="ain-Latn">inunukaski</i>,
			<i lang="ain-Latn">iyohaysitomare</i>, <i lang="ain-Latn">shipakar</i> (compassion),
			<i lang="ain-Latn">chopara</i> (derision), and <i lang="ain-Latn">ainupata / ainupotaun /
			ampotaun</i> (envy). The forms <i lang="ain-Latn">iokunnure</i>,
			<i lang="ain-Latn">iokunure</i>, and <i lang="ain-Latn">iokunnuka</i> bridge word classes,
			functioning both as interjections of surprise/pity and as verbs meaning ‘be surprised’
			<Ref k="nakagawa2024" p="293" paren />.
		</li>
		<li>
			<strong>Urging and invitation:</strong> <i lang="ain-Latn">hetak</i> ‘well, now’ (typically
			followed by a command), <i lang="ain-Latn">keke-hetak</i>, and <i lang="ain-Latn">hokure</i>
			‘hurry!’.
		</li>
		<li>
			<strong>Gratitude, praise, and greetings:</strong> <i lang="ain-Latn">iyayraykere</i> (a
			formal expression of thanks, literally ‘it makes me kill myself’),
			<i lang="ain-Latn">ononno</i> (happiness, gratitude, praise), <i lang="ain-Latn">hap</i>
			(gratitude for food), and <i lang="ain-Latn">oi oi</i> (gratitude on receiving a gift). In
			Sakhalin Ainu, the greeting <i lang="ain-Latn">'irankarahtee</i> is used at any time of day
			regardless of addressee <Ref k="murasaki2025" p="8" paren />.
		</li>
	</ul>

	<p>
		In spontaneous spoken discourse, filled pauses typically repeat the final vowel of vowel-final
		words, or the vowel preceding <i lang="ain-Latn">/r/</i> in <i lang="ain-Latn">r</i>-final words
		<Ref k="sato2008" p="291" paren />. Across the open lexicon, core cultural items exhibit broad
		semantic ranges shaped by Ainu cosmology and subsistence—for example, <A w="kamuy" gl="god, spirit" />
		<Ref k="bugaeva2012" p="462–463" paren /> <Ref k="shibatani1990" p="4" paren /> and the
		transitive verb <A w="kar" gl="make; gather wild plants" /> <Ref k="sato2008" p="95, 108" paren />.
	</p>
</S>
