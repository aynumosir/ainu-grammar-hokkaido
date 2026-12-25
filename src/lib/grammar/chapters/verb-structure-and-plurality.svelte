<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="The Polysynthetic Verb Template" id="verb-word-template">
	<p>
		Ainu verbs do not inflect for tense, mood, or finite/non-finite status; outside of singular
		and plural stem alternations in a closed subset of verbs, verbal morphology consists of
		derivational voice and valency affixes surrounded by personal cross-reference markers
		<Ref k="refsing1986" p="31, 140" paren /> ‹consensus›. In Saru Ainu, the derivational core
		comprises six affix slots around the verb root—three prefix slots and three suffix slots—as
		summarized below, although no single attested verb fills all six voice slots simultaneously
		while also incorporating a noun <Ref k="bugaeva2012" p="480–481" paren /> ‹consensus›.
	</p>

	<table>
		<caption>Derivational and inflectional verb-word template in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Slot</th>
				<th>Position</th>
				<th>Category</th>
				<th>Representative morphemes</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Pers.A / Pers.O</td>
				<td>Outer prefixes</td>
				<td>Subject (A/S) and Object (O) indexing</td>
				<td><i lang="ain-Latn">ku=</i>, <i lang="ain-Latn">e=</i>, <i lang="ain-Latn">ci=</i>, <i lang="ain-Latn">a=</i>; <i lang="ain-Latn">en=</i>, <i lang="ain-Latn">un=</i>, <i lang="ain-Latn">i=</i></td>
			</tr>
			<tr>
				<td>Slot I</td>
				<td>Prefix</td>
				<td>Outer applicative</td>
				<td><i lang="ain-Latn">e-</i>, <i lang="ain-Latn">ko-</i>, <i lang="ain-Latn">o-</i></td>
			</tr>
			<tr>
				<td>Slot II</td>
				<td>Prefix</td>
				<td>Valency-decreasing voice / generalized O</td>
				<td><i lang="ain-Latn">yay-</i>, <i lang="ain-Latn">si-</i> (REFL), <i lang="ain-Latn">u-</i> (RECP), <i lang="ain-Latn">i-</i> (ANTIP)</td>
			</tr>
			<tr>
				<td>Slot III</td>
				<td>Prefix</td>
				<td>Inner applicative / noun incorporation</td>
				<td><i lang="ain-Latn">e-</i>, <i lang="ain-Latn">ko-</i>, <i lang="ain-Latn">o-</i>; incorporated N</td>
			</tr>
			<tr>
				<td>Root</td>
				<td>Nucleus</td>
				<td>Verb root / stem</td>
				<td>Lexical root</td>
			</tr>
			<tr>
				<td>Slot IV</td>
				<td>Suffix</td>
				<td>Verbal number (plural)</td>
				<td><i lang="ain-Latn">-pa</i></td>
			</tr>
			<tr>
				<td>Slot V</td>
				<td>Suffix</td>
				<td>Transitivizer / direct causative</td>
				<td><i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ka</i>, <i lang="ain-Latn">-ke</i>, <i lang="ain-Latn">-re/-e/-te</i></td>
			</tr>
			<tr>
				<td>Slot VI</td>
				<td>Suffix</td>
				<td>Indirect causative / iterative</td>
				<td><i lang="ain-Latn">-re/-e/-te</i>, <i lang="ain-Latn">-yar</i>; iterative</td>
			</tr>
			<tr>
				<td>Pers.S / Post-V</td>
				<td>Outer suffixes / clitics</td>
				<td>Intransitive S suffix; plural clitic; auxiliaries</td>
				<td><i lang="ain-Latn">=as</i>, <i lang="ain-Latn">=an</i>; <i lang="ain-Latn">pa</i>; auxiliaries</td>
			</tr>
		</tbody>
	</table>

	<p>
		In the suffixal domain, verbal number (<i lang="ain-Latn">-pa</i>) precedes the causative
		suffix (<i lang="ain-Latn">-re/-e/-te</i>), which in turn precedes the iterative suffix at the
		outer edge of the derived verb stem <Ref k="kindaichi1936" paren />;
		<Ref k="shibatani1990" p="54" paren /> ‹consensus›. The productive causative
		<i lang="ain-Latn">-re/-e/-te</i> can occupy either transitivizing Slot V or indirect causative
		Slot VI <Ref k="bugaeva2014" paren /> (see <Xr ch="valency-increasing-voice" />). In the
		prefixal domain, up to five prefixes can stack before a single stem in Shizunai, though two or
		three are typical; <i lang="ain-Latn">i-</i>, <i lang="ain-Latn">e-</i>, and
		<i lang="ain-Latn">ko-</i> may each appear twice in a cluster, whereas
		<i lang="ain-Latn">yay-</i> and <i lang="ain-Latn">u-</i> occur at most once, with multi-prefix
		ordering largely fixed and lexicalized <Ref k="refsing1986" p="176, 183" paren />. Verb
		suffixes attach tightly without pause or interpolation, whereas auxiliary verbs follow any
		pronominal suffix <Ref k="refsing1986" p="191" paren />.
	</p>

	<Ex
		m="ku=ko-si-ranpewtek-ka wa k=an"
		g="1SG.A=APPL-REFL-know.nothing-CAUS CONJ 1SG.S=exist"
		tr="I pretended not to know about it."
		cite="sato2007"
		dial="CHI"
	/>
</S>

<S t="Verbal Subclasses and Aspectual Taxonomy" id="verbal-subclasses">
	<p>
		Hokkaido Ainu verbs are classified into four major syntactic-morphological classes: complete
		(zero-argument) verbs, intransitive (one-argument) verbs, transitive (two- and three-argument)
		verbs, and the copula <A w="ne" gl="be" /> <Ref k="refsing1986" paren />;
		<Ref k="sato2008" p="21" paren />; <Ref k="nakagawa2024" p="117" paren /> ‹consensus›.
		Transitive and intransitive verbs are distinguished both syntactically (by the number of
		argument slots) and morphologically (by their personal affix sets: intransitive verbs cannot
		combine with objective personal prefixes and take suffixed <i lang="ain-Latn">=as</i> /
		<i lang="ain-Latn">=an</i> rather than prefixed <i lang="ain-Latn">ci=</i> /
		<i lang="ain-Latn">a=</i>) <Ref k="refsing1986" p="77, 140" paren />;
		<Ref k="bugaeva2006" p="185" paren />; <Ref k="bugaeva2008" paren /> ‹consensus›. Because Ainu
		lacks an independent lexical class of adjectives, property concepts such as
		<A w="ri" gl="be tall/high" /> or <A w="pirka" gl="be good" /> belong to the intransitive
		verb class (see <Xr ch="word-classes-and-word-formation" />).
	</p>

	<p>
		Orthogonal to valence is a three-way aspectual classification into activity (action) verbs,
		change-of-state verbs, and stative verbs <Ref k="nakagawa2024" p="438" paren />. This aspectual
		tripartition governs compatibility with progressive and resultative auxiliaries such as
		<i lang="ain-Latn">kor an</i> and <i lang="ain-Latn">wa an</i> (see
		<Xr ch="tense-aspect-and-auxiliaries" />). The copula <i lang="ain-Latn">ne</i> behaves
		morphologically like a transitive verb in taking A-series subject prefixes
		(<i lang="ain-Latn">ku=ne</i>, <i lang="ain-Latn">ci=ne</i>, <i lang="ain-Latn">a=ne</i>)
		together with an unmarked nominal complement (see
		<Xr ch="simple-clauses-copulas-and-existentials" />).
	</p>

	<Ex
		m="toan nupuri ri"
		g="DEM mountain be.tall"
		tr="That mountain is high."
		cite="shibatani1990:19"
		dial="HK"
	/>

	<Ex
		m="okkayo ku=ne"
		g="man 1SG.A=COP"
		tr="I am a man."
		cite="nakagawa2024:132"
		dial="SAR"
	/>
</S>

<S t="Zero-Argument (Complete) Verbs" id="zero-argument-complete-verbs">
	<p>
		Complete (zero-argument, <i lang="ain-Latn">v0</i>) verbs constitute a full clause on their
		own without taking an external or dummy subject <Ref k="bugaeva2012" p="470–471" paren />;
		<Ref k="nakagawa2024" p="129" paren />; <Ref k="murasaki2025" paren /> ‹consensus›. They
		predominantly denote meteorological, temporal, or ambient states, and many are formed by
		incorporating the noun <A w="sir" gl="appearance, land, weather" /> as a subject prefix onto a
		one-argument verb (e.g., <i lang="ain-Latn">sir-sesek</i> ‘the weather is hot’)
		<Ref k="bugaeva2012" p="470–471" paren />; <Ref k="nakagawa2024" p="129" paren />.
	</p>

	<p>
		In Saru, temperature predicates form systematic zero-argument vs. one-argument pairs: the
		zero-argument member describes ambient weather (<A w="mean" gl="be cold weather" />), while
		the one-argument member describes the subjective sensation of an experiencer
		(<A w="merayke" gl="feel cold" />) <Ref k="nakagawa2024" p="130" paren />. Similarly, the
		zero-argument verb <i lang="ain-Latn">hawas</i> ‘there is word/sound that…’ takes no subject
		when the speaker is unspecified, contrasting with one-argument <i lang="ain-Latn">hawean</i>
		‘say’ <Ref k="nakagawa2024" p="131" paren />. Lexicographical boundaries for this class are
		partly analytic: <Ref k="refsing1986" /> treats expressions such as
		<i lang="ain-Latn">sirsesek</i>, <i lang="ain-Latn">aptoas</i> (‘it rains’),
		<i lang="ain-Latn">asuras</i> (‘rumor spreads’), and <i lang="ain-Latn">mean</i> as single
		0-place Closed Verbs, whereas Tamura’s Saru dictionary segments <i lang="ain-Latn">apto as</i>
		and <i lang="ain-Latn">asur as</i> as two words (subject noun + one-place verb)
		<Ref k="nakagawa2024" p="493" paren /> ‹contested›.
	</p>

	<Ex
		m="mean cuk ne pe merayke=an ka somo ki no"
		g="be.cold.weather autumn COP NMLZ feel.cold=4.S even NEG do ADV"
		tr="It was a cold autumn, but I did not feel cold."
		cite="nakagawa2024:130"
		dial="SAR"
		place="after Kayano 1974a"
	/>
</S>

<S t="Transitivity, Ditransitives, and Strict Valency" id="transitivity-and-valence">
	<p>
		Ainu exhibits rigid lexical transitivity: verbs do not alternate freely between intransitive
		and transitive frames without explicit morphological derivation (such as causativization,
		applicativization, antipassivization, or noun incorporation) <Ref k="sato2008" p="97" paren />;
		<Ref k="sato2023b" paren /> ‹consensus›. Semantic pairs that correspond to a single ambitransitive
		verb in English are lexically split in Ainu, such as one-argument <A w="inkar" gl="look" />
		(undetermined target) vs. two-argument <A w="nukar" gl="see" /> (specified object), or
		one-argument <i lang="ain-Latn">ikka</i> ‘steal (in general)’ vs. two-argument
		<i lang="ain-Latn">e-ikka</i> ‘steal X’ <Ref k="nakagawa2024" p="131–132" paren />. Only a
		handful of Shizunai cognitive transitives—<i lang="ain-Latn">oyra</i> ‘forget’,
		<i lang="ain-Latn">eranpetek</i> ‘not understand’, and <i lang="ain-Latn">eramuan</i>
		‘understand’—regularly appear without an overt surface object
		<Ref k="refsing1986" p="141–142" paren />.
	</p>

	<p>
		<Ref k="sato2023b" /> distinguishes three intersecting dimensions of verbal valency: (i) the
		number of syntactic argument slots, (ii) semantic-role valency (M-transitivity), and (iii)
		morphological valency (the personal affix series selected). Two-place transitives form the
		overwhelming majority of transitive verbs, while underived lexical three-place (ditransitive)
		verbs are very few—most three-place verbs being derived via causatives or applicatives
		<Ref k="refsing1986" p="143–144" paren /> ‹consensus›. In ditransitive verbs such as
		<A w="kore" gl="give" />, direct and indirect objects receive no case marking; both objects
		cannot be indexed simultaneously on the verb, so object personal prefixes index the recipient
		(primary object), while the theme stands outside verbal indexing as an unmarked core argument
		<Ref k="sato2023b" paren />; <Ref k="sato2025a" paren /> ‹consensus›.
	</p>

	<Ex
		m="inkar=an akus e=an ru-we a=nukar hi kusu"
		g="look=4.S then 2SG.S=exist track-POSS 4.A=see NMLZ because"
		tr="When I looked, since I saw that you were there, …"
		cite="nakagawa2024:131"
		dial="SAR"
	/>

	<Ex
		m="topenpe hekattar ku=kore"
		g="sweets children 1SG.A=give"
		tr="I gave the children sweets."
		cite="nakagawa2024:127"
		dial="SAR"
	/>
</S>

<S t="Root-Final Transitivity Pairs (-V, -ka, -ke)" id="direct-causative-valency-pairs">
	<p>
		Alongside the productive causative <i lang="ain-Latn">-re/-e/-te</i> (treated in
		<Xr ch="valency-increasing-voice" />), Hokkaido Ainu retains three non-productive
		transitivizing / direct-causative suffixes: <i lang="ain-Latn">-V</i>,
		<i lang="ain-Latn">-ka</i>, and <i lang="ain-Latn">-ke</i>
		<Ref k="bugaeva2012" p="484–485" paren />; <Ref k="bugaeva2014" paren />;
		<Ref k="bugaevakobayashi2022" p="15.6" paren /> ‹consensus›. In Bugaeva’s 387-verb sample of
		Saru causatives, these three suffixes form a closed lexical set of 158 items: 111 in
		<i lang="ain-Latn">-V</i>, 38 in <i lang="ain-Latn">-ka</i>, and 9 in
		<i lang="ain-Latn">-ke</i> <Ref k="bugaeva2014" paren />.
	</p>

	<table>
		<caption>Non-productive transitivizing / direct-causative suffixes <Ref k="bugaeva2014" paren />; <Ref k="refsing1986" p="189" paren /></caption>
		<thead>
			<tr>
				<th>Suffix</th>
				<th>Sample count</th>
				<th>Input base &amp; prosodic constraint</th>
				<th>Semantic domain</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-V</i> (<i lang="ain-Latn">-a/-i/-u/-e/-o</i>)</td>
				<td>111</td>
				<td>Non-action intransitives (all 5 vowels) and bound verb roots (<i lang="ain-Latn">-i/-u/-e/-o</i>, no <i lang="ain-Latn">-a</i>)</td>
				<td>Direct causation of states and processes</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ka</i></td>
				<td>38</td>
				<td>Disyllabic or longer non-action intransitives and bound roots</td>
				<td>Spontaneous processes/actions and internal states (e.g., <i lang="ain-Latn">isam-ka</i> ‘lose/make disappear’)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ke</i></td>
				<td>9</td>
				<td>Disyllabic or longer intransitives only (no transitives)</td>
				<td>States/processes and singular motion verbs in <i lang="ain-Latn">-n</i>; also detransitivizer on violent-change verbs</td>
			</tr>
		</tbody>
	</table>

	<p>
		The suffix <i lang="ain-Latn">-ke</i> is unusual in operating bidirectionally: it derives
		direct causatives from state/process intransitives and singular <i lang="ain-Latn">-n</i>
		motion verbs, yet also serves as the sole valency-reducing suffix on a small set of verbs
		denoting violent change <Ref k="refsing1986" p="189" paren />;
		<Ref k="bugaeva2012" p="500–501" paren />; <Ref k="bugaeva2014" paren />. The dialect
		geography of <i lang="ain-Latn">-ka</i> is debated ‹contested›: <Ref k="bugaeva2014" /> reports
		that <i lang="ain-Latn">-ka</i> is more frequent in Northeastern Hokkaido and Sakhalin than in
		Southwestern Hokkaido, whereas <Ref k="nakagawa2024" p="202" /> rejects treating
		<i lang="ain-Latn">-ka</i> as a coherent areal dialect feature, viewing its attachment as
		sporadic across the lexicon.
	</p>

	<Ex
		m="sinep ka a=isamka ka somo ki ru-we ne kusu"
		g="one even 4.A=lose even NEG do track-POSS COP because"
		tr="Since I did not lose even a single one,"
		cite="nakagawa2024:393"
		dial="SAR"
	/>
</S>

<S t="Verbal Number: Suppletion, -pa, and Postverbal pa / -hci" id="verbal-number-and-suppletion">
	<p>
		The vast majority of Ainu verbs are number-neutral <Ref k="nakagawa2022" p="17.3" paren />;
		<Ref k="nakagawa2024" p="141" paren /> ‹consensus›. A closed set of high-frequency verbs—mostly
		intransitive motion, posture, and existential predicates, plus a small number of transitives—
		distinguish default (singular) and plural stems via suppletion, root-final alternation, or the
		plural suffix <i lang="ain-Latn">-pa</i> <Ref k="refsing1986" p="31" paren />;
		<Ref k="nakagawa2024" p="141–151" paren /> ‹consensus›.
	</p>

	<table>
		<caption>Representative singular (default) vs. plural verb stem pairs</caption>
		<thead>
			<tr>
				<th>Formation type</th>
				<th>Default (SG)</th>
				<th>Plural (PL)</th>
				<th>Gloss</th>
				<th>Dialect / source</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">arpa</i></td>
				<td><i lang="ain-Latn">paye</i></td>
				<td>go</td>
				<td>Saru / Chitose <Ref k="nakagawa2024" p="141" paren />; <Ref k="sato2008" p="311" paren /></td>
			</tr>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">'oman</i></td>
				<td><i lang="ain-Latn">paye</i></td>
				<td>go</td>
				<td>Sakhalin <Ref k="murasaki2025" p="21, 52" paren /></td>
			</tr>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">ek</i></td>
				<td><i lang="ain-Latn">arki</i></td>
				<td>come</td>
				<td>Hokkaido (Sakhalin <i lang="ain-Latn">'eh / 'ariki</i>) <Ref k="nakagawa2024" p="142" paren />; <Ref k="murasaki2025" p="21" paren /></td>
			</tr>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">an</i></td>
				<td><i lang="ain-Latn">oka</i></td>
				<td>exist, be located</td>
				<td>Hokkaido <Ref k="nakagawa2024" p="142" paren /></td>
			</tr>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">rayke</i></td>
				<td><i lang="ain-Latn">ronnu</i></td>
				<td>kill (TR)</td>
				<td>Saru <Ref k="ilcaa1976" paren />; <Ref k="nakagawa2022" p="17.3" paren /></td>
			</tr>
			<tr>
				<td>Suppletion</td>
				<td><i lang="ain-Latn">numa</i></td>
				<td><i lang="ain-Latn">payki</i></td>
				<td>wake up, get up</td>
				<td>Sakhalin <Ref k="murasaki2025" p="27, 93" paren /></td>
			</tr>
			<tr>
				<td>Root-final alternation</td>
				<td><i lang="ain-Latn">yan</i></td>
				<td><i lang="ain-Latn">yap</i></td>
				<td>go ashore, land</td>
				<td>Chitose <Ref k="sato2008" p="289, 318" paren /></td>
			</tr>
			<tr>
				<td>Suffix <i lang="ain-Latn">-pa</i></td>
				<td><i lang="ain-Latn">hopuni</i></td>
				<td><i lang="ain-Latn">hopunpa</i></td>
				<td>rise, get up</td>
				<td>Saru <Ref k="nakagawa2024" p="151" paren /></td>
			</tr>
			<tr>
				<td>Suffix <i lang="ain-Latn">-pa</i></td>
				<td><i lang="ain-Latn">cis</i>, <i lang="ain-Latn">ipe</i></td>
				<td><i lang="ain-Latn">cispa</i>, <i lang="ain-Latn">ipepa</i></td>
				<td>cry; eat</td>
				<td>Chitose <Ref k="sato2008" p="346–347" paren /></td>
			</tr>
		</tbody>
	</table>

	<p>
		Hokkaido Ainu distinguishes two positions for <i lang="ain-Latn">pa</i>: the lexicalized
		derivational suffix <i lang="ain-Latn">-pa</i> occurs inside derivational affixes such as
		causative <i lang="ain-Latn">-re</i> and before suffixed personal markers
		(<i lang="ain-Latn">iki-pa=an</i>), whereas the postverbal plural clitic/auxiliary
		<i lang="ain-Latn">pa</i> follows both derivational affixes and suffixed personal markers
		(<i lang="ain-Latn">hotke=an pa</i> ‘we slept’, <i lang="ain-Latn">a=ronnu pa</i>)
		<Ref k="nakagawa2022" p="17.5" paren />; <Ref k="nakagawa2024" p="156" paren /> ‹consensus›.
		In Sakhalin Ainu, productive verbal plurality is marked by the enclitic
		<i lang="ain-Latn">=hci</i> (<i lang="ain-Latn">ariki=hci</i>), which attaches to the
		auxiliary rather than the main verb in auxiliary constructions
		<Ref k="shibatani1990" p="53" paren />; <Ref k="tangiku2022" p="9.6" paren />.
	</p>

	<Ex
		m="a=yupi hopuni"
		g="4.POSS=elder.brother rise.SG"
		tr="My elder brother got up."
		cite="nakagawa2024:151"
		dial="SAR"
	/>

	<Ex
		m="a=yuputari ka hopunpa"
		g="4.POSS=elder.brothers also rise.PL"
		tr="My elder brothers also got up."
		cite="nakagawa2024:151"
		dial="SAR"
	/>

	<Ex
		m="rus patek a=mi wa hotke=an pa"
		g="fur only 4.A=wear CONJ sleep=4.S PL"
		tr="We wore only furs and slept."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7"
	/>

	<Ex
		m="Orohko-utah ariki=hci"
		g="Orok-ASS come.PL=PL"
		tr="The Oroks came."
		cite="shibatani1990:53"
		dial="SA"
	/>
</S>

<S t="Semantics, Pluractionality, and Agreement Debates" id="verbal-number-semantics-and-debates">
	<p>
		Because singular stems frequently occur with semantically plural participants,
		<Ref k="nakagawa2022" p="17.3, 17.6" /> analyzes Ainu verbal number as a privative
		<em>default vs. plural</em> opposition rather than a symmetric singular/plural contrast
		‹consensus›. For intransitive verbs, the plural stem reflects strictly the semantic number of
		the subject and is not triggered by event repetition (e.g., habitual
		<i lang="ain-Latn">ranke</i> with a singular subject takes <i lang="ain-Latn">arpa</i> or
		<i lang="ain-Latn">ek</i>, never <i lang="ain-Latn">paye</i> or <i lang="ain-Latn">arki</i>)
		<Ref k="nakagawa2022" p="17.3" paren />; <Ref k="nakagawa2024" p="145" paren />. Transitive
		plural stems can denote either plural objects or repeated/distributed actions (pluractionality),
		yet even with plural objects or plural objective prefixes (<i lang="ain-Latn">eci-</i>) the
		default stem remains grammatical <Ref k="refsing1986" p="31" paren />;
		<Ref k="nakagawa2022" p="17.3" paren />.
	</p>

	<p>
		Two major theoretical debates surround Ainu verbal number ‹contested›:
	</p>

	<ol>
		<li>
			<strong>Agreement vs. lexical selectional restriction:</strong>
			<Ref k="nakagawa2022" p="17.3" /> and <Ref k="nakagawa2024" p="145" /> treat intransitive
			stem alternations as grammatical number agreement with nominative personal affixes.
			<Ref k="shibatani1990" p="52" /> counters that verbal number is a lexical selectional
			restriction choosing a plural nominal argument rather than inflectional agreement, pointing
			to its restriction to a small lexical subclass and its semantic orientation toward S and O.
		</li>
		<li>
			<strong>Numeral-modified subjects:</strong> Classical descriptions (Chiri, Tamura) state as
			an absolute rule that a subject quantified by an exact numeral takes the default (singular)
			verb stem, as in Saru <i lang="ain-Latn">re cise as wa an</i> ‘three houses are standing’
			and <i lang="ain-Latn">ine nispa ek</i> ‘four rich men came’
			<Ref k="nakagawa2024" p="161" paren />. For Shizunai, however, <Ref k="refsing1986" />
			demonstrates that while exact-numeral subjects often take singular stems, a plural verb is
			obligatory when a plural pronominal affix is present and occurs variably even without
			pronominal affixes, directly refuting an absolute pan-Hokkaido ban.
		</li>
	</ol>

	<Ex
		m="re cise as wa an"
		g="three house stand.SG CONJ exist.SG"
		tr="Three houses are standing."
		cite="nakagawa2024:161"
		dial="SAR"
		place="after Tamura 1988a"
	/>

	<Ex
		m="ine nispa ek ru-we ne"
		g="four rich.man come track-POSS COP"
		tr="Four rich men came."
		cite="nakagawa2024:161"
		dial="SAR"
	/>

	<Ex
		m="a=onáha a=unúhu a=ronnu pa wa ora"
		g="4.POSS=father 4.POSS=mother 4.A=kill.PL PL CONJ then"
		tr="My father and my mother were killed, and then …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 8 (part 2)"
	/>
</S>

<S t="Auxiliary Verbs, Pair-Verb Constructions, and the Light Verb ki" id="auxiliaries-and-light-verb-ki">
	<p>
		Postverbal auxiliaries modify a preceding main verb for aspect, modality, Aktionsart, or
		direction (see <Xr ch="tense-aspect-and-auxiliaries" /> and
		<Xr ch="modality-and-evidentiality" />). Hokkaido Ainu exhibits two distinct structural
		frames, and scholars disagree on which frame defines the category ‘auxiliary verb’
		‹contested›:
	</p>

	<ul>
		<li>
			<strong>Direct postverbal auxiliaries:</strong> <Ref k="sato2008" p="78, 89, 297" />,
			<Ref k="shibatani1990" />, and <Ref k="bugaeva2012" p="492–493" /> define auxiliaries as
			postverbal elements following a main verb directly without <i lang="ain-Latn">wa</i> and
			bearing <em>no</em> personal affixes (e.g., <A w="rusuy" gl="want" />,
			<i lang="ain-Latn">easkay</i> ‘can’, <i lang="ain-Latn">eaykap</i> ‘cannot’,
			<i lang="ain-Latn">okere</i> ‘finish; extremely’, <i lang="ain-Latn">moyre</i> ‘be slow to’,
			<i lang="ain-Latn">tunas</i> ‘be quick to’, <i lang="ain-Latn">kaspa</i> ‘overdo’,
			<i lang="ain-Latn">niwkes</i> ‘be unable to finish’, <i lang="ain-Latn">etoranne</i> ‘lack
			motivation’, <i lang="ain-Latn">nukuri</i> ‘find burdensome’, <i lang="ain-Latn">koyaykus</i>
			‘be prevented by circumstances’, <i lang="ain-Latn">eramiskari</i> ‘have never done’,
			<i lang="ain-Latn">amkir</i> ‘have experience of’). <Ref k="sato2025a" /> analyzes such
			constructions (such as <i lang="ain-Latn">rusuy</i>) as a form of pseudo-incorporation.
			Transitive-derived auxiliaries allow interpolation of the focus particle
			<i lang="ain-Latn">ka</i> (<i lang="ain-Latn">V ka eaykap</i>), whereas inherent auxiliaries
			such as <i lang="ain-Latn">koyaykus</i> and <i lang="ain-Latn">nukuri</i> do not
			<Ref k="refsing1986" p="211" paren />; <Ref k="nakagawa2024" p="314" paren />.
		</li>
		<li>
			<strong><i lang="ain-Latn">wa</i>-linked pair-verb auxiliaries:</strong>
			<Ref k="nakagawa2024" p="450–455" /> defines auxiliary verb constructions as biclausal-like
			VP combinations <i lang="ain-Latn">[VP wa + V<sub>aux</sub>]</i> in which the auxiliary verb
			takes nominative personal affixes and carries grammaticalized meanings distinct from its
			independent lexical use: <i lang="ain-Latn">wa isam</i> (completion/depletion or undesirable
			state), <i lang="ain-Latn">wa okere</i> (exhaustion; ‘extremely’ with statives),
			<i lang="ain-Latn">wa anu / wa ari</i> (preparatory ‘do and leave’),
			<i lang="ain-Latn">wa inkar</i> (tentative ‘try’, visually verifiable) vs.
			<i lang="ain-Latn">wa inu</i> (tentative ‘try’, non-visual/mental/gustatory),
			<i lang="ain-Latn">wa kore</i> (benefactive ‘do for someone’), and directional
			<i lang="ain-Latn">wa ek / wa arki</i> (‘come doing’) vs.
			<i lang="ain-Latn">wa arpa / wa oman / wa paye</i> (‘go doing’)
			<Ref k="refsing1986" paren />; <Ref k="bugaeva2012" p="494–495" paren />;
			<Ref k="nakagawa2024" p="450–455" paren />.
		</li>
	</ul>

	<p>
		The two-argument verb <A w="ki" gl="do" /> plays a central structural role across five
		non-lexical functions <Ref k="nakagawa2024" p="372–378, 599–600" paren /> ‹consensus›:
		(1) main light verb bearing personal affixes after a nominalized one-place verb (or transitive
		VP with overt O), especially in verse where a verb and its person marker are split across
		lines; (2) formal support verb (arity 0, taking no personal affixes) required to close a verb
		phrase extended by adverbial particles such as <i lang="ain-Latn">ka</i> or
		<i lang="ain-Latn">somo</i> (<i lang="ain-Latn">ku=caranke ka somo ki</i>); (3) metrical
		expletive adjusting rhythm in sung verse <Ref k="sato2008" p="287, 301" paren />; (4) assertive
		auxiliary (in Shizunai, often reinforced by <i lang="ain-Latn">ka</i>)
		<Ref k="refsing1986" p="208, 211" paren />; and (5) anaphoric pro-verb (‘do so’) avoiding
		repetition of a preceding predicate <Ref k="sato2008" p="297" paren />.
	</p>

	<Ex
		m="kira=an ka apkas=an ka eaykap no cis patek a=ki kor"
		g="flee=4.S even walk=4.S even cannot ADV cry only 4.A=do while"
		tr="Unable to flee or to walk, doing nothing but cry,"
		cite="nakagawa2024:315"
		dial="SAR"
	/>

	<Ex
		m="ku=caranke ka somo ki no ku=hosipi"
		g="1SG.S=complain even NEG do ADV 1SG.S=return"
		tr="I went home without complaining."
		cite="sato2008:44"
		dial="SAR"
	/>

	<Ex
		m="nep a=nukar ka somo ki korka"
		g="something 4.A=see even NEG do although"
		tr="Although I did not see anything,"
		cite="nakagawa2024:407"
		dial="SAR"
	/>
</S>
