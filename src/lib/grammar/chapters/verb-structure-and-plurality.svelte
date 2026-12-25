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
				<td>Verbal number (plural suffix <i lang="ain-Latn">pa¹</i>)</td>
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
				<td>Intransitive S suffix; plural clitic (<i lang="ain-Latn">pa² / ci / -hci</i>); auxiliaries</td>
				<td><i lang="ain-Latn">=as</i>, <i lang="ain-Latn">=an</i>; <i lang="ain-Latn">pa</i>, <i lang="ain-Latn">ci</i>, <i lang="ain-Latn">=(a)hci</i>; auxiliaries</td>
			</tr>
		</tbody>
	</table>

	<p>
		In the suffixal domain, the lexicalized verbal number suffix <i lang="ain-Latn">-pa</i>
		(<i lang="ain-Latn">pa¹</i>) precedes the causative suffix (<i lang="ain-Latn">-re/-e/-te</i>),
		which in turn precedes the iterative suffix at the outer edge of the derived verb stem
		<Ref k="kindaichi1936" paren />; <Ref k="shibatani1990" p="54" paren />;
		<Ref k="nakagawa2022" p="17.5" paren /> ‹consensus›. The productive causative
		<i lang="ain-Latn">-re/-e/-te</i> can occupy either transitivizing Slot V or indirect causative
		Slot VI <Ref k="bugaeva2014" paren /> (see <Xr ch="valency-increasing-voice" />). In the
		prefixal domain, up to five prefixes can stack before a single stem in Shizunai, though two or
		three are typical; <i lang="ain-Latn">i-</i>, <i lang="ain-Latn">e-</i>, and
		<i lang="ain-Latn">ko-</i> may each appear twice in a cluster, whereas
		<i lang="ain-Latn">yay-</i> and <i lang="ain-Latn">u-</i> occur at most once, with multi-prefix
		ordering largely fixed and lexicalized <Ref k="refsing1986" p="176, 183" paren />. Derivational
		verb suffixes attach tightly without pause or interpolation, whereas postverbal plural clitics
		and auxiliary verbs follow any suffixed pronominal marker <Ref k="refsing1986" p="191" paren />.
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
		<Xr ch="tense-aspect-and-auxiliaries" />), as well as eligibility for Type-C verbal number
		alternation, which concentrates in transitive achievement and accomplishment predicates
		<Ref k="nakagawa2022" p="17.2–17.3" paren />. The copula <i lang="ain-Latn">ne</i> behaves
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

	<Ex
		m="upas tum a=oma wa karkarse=an"
		g="snow inside 4.A=enter CONJ roll=4.S"
		tr="I sank into the snow and rolled."
		cite="nakagawa2024:212"
		dial="CHI"
	/>

	<Ex
		m="kim ta arpa=an akusu"
		g="mountains LOC go=4.S when"
		tr="When (I) went to the mountains…"
		cite="nakagawa2024:246"
		dial="CHI"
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
		<Ref k="bugaeva2012" p="470–471" paren />; <Ref k="nakagawa2024" p="129" paren />. Because
		complete verbs take no syntactic argument, they never participate in singular/plural stem
		alternation <Ref k="refsing1986" p="140" paren />.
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
		m="kani ku=respa p anakne"
		g="1SG 1SG.A=raise.PL NMLZ TOP"
		tr="As for those (children) I raised…"
		cite="nakagawa2024:214"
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
				<td>Direct causation of states and processes (often pairing with plural <i lang="ain-Latn">-pa</i>)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ka</i></td>
				<td>38</td>
				<td>Disyllabic or longer non-action intransitives and bound roots</td>
				<td>Spontaneous processes/actions and internal states (e.g., <i lang="ain-Latn">isam-ka</i> ‘lose/make disappear’, <i lang="ain-Latn">rikin-ka</i> ‘raise’)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ke</i></td>
				<td>9</td>
				<td>Disyllabic or longer intransitives only (no transitives; no plural motion verbs)</td>
				<td>States/processes and singular motion verbs in <i lang="ain-Latn">-n</i>; also detransitivizer on violent-change verbs</td>
			</tr>
		</tbody>
	</table>

	<p>
		The suffix <i lang="ain-Latn">-ke</i> is unusual in two respects: first, it operates
		bidirectionally, deriving direct causatives from state/process intransitives and singular
		<i lang="ain-Latn">-n</i> motion verbs while also serving as the sole valency-reducing suffix
		on a small set of verbs denoting violent change <Ref k="refsing1986" p="189" paren />;
		<Ref k="bugaeva2012" p="500–501" paren />; <Ref k="bugaeva2014" paren />. Second, direct
		causatives in <i lang="ain-Latn">-ke</i> cannot be derived from plural stems of motion verbs;
		instead, the productive causative <i lang="ain-Latn">-re/-e/-te</i> supplies both direct and
		indirect causatives for plural motion stems <Ref k="bugaeva2014" paren />. Regional lexical
		distribution also varies within specific pairs: for ‘raise’, most Hokkaido regions (Saru,
		Chitose, Horobetsu, Bihoro) use <i lang="ain-Latn">rikinka</i>, whereas
		<i lang="ain-Latn">rikinke</i> is concentrated in northern Hokkaido (Nayoro, Sōya) and
		Sakhalin <Ref k="nakagawa2024" p="149" paren />. At the macro-dialectal level, the status of
		<i lang="ain-Latn">-ka</i> is contested ‹contested›: <Ref k="bugaeva2014" /> identifies
		<i lang="ain-Latn">-ka</i> as more frequent in Northeastern Hokkaido and Sakhalin than in
		Southwestern Hokkaido, whereas <Ref k="nakagawa2024" p="202" /> argues that
		<i lang="ain-Latn">-ka</i> attaches sporadically without semantic coherence and does not
		constitute a coherent areal dialect feature.
	</p>

	<Ex
		m="sinep ka a=isamka ka somo ki ru-we ne kusu"
		g="one even 4.A=lose even NEG do track-POSS COP because"
		tr="Since I did not lose even a single one,"
		cite="nakagawa2024:393"
		dial="SAR"
	/>
</S>

<S t="Verbal Number: The Three Stem-Alternation Types" id="verbal-number-and-suppletion">
	<p>
		The vast majority of Hokkaido Ainu verbs are number-neutral (e.g., <A w="mina" gl="laugh" />,
		<A w="itak" gl="speak" />) <Ref k="refsing1986" p="31, 149" paren />;
		<Ref k="nakagawa2022" p="17.3, 17.6" paren />; <Ref k="nakagawa2024" p="141" paren />
		‹consensus›. Rather than nominal number agreement, Ainu expresses verbal number through two
		distinct formal mechanisms: (i) stem alternation in a closed, semantically restricted lexical
		subset, and (ii) optional postverbal plural clitics (<i lang="ain-Latn">pa</i>,
		<i lang="ain-Latn">ci</i>, <i lang="ain-Latn">-(a)hci</i>), supplemented by verbal
		reduplication <Ref k="refsing1986" p="149" paren />; <Ref k="nakagawa2022" p="17.1, 17.6" paren />;
		<Ref k="nakagawa2024" p="151" paren /> ‹consensus›. Stem alternations show remarkably little
		dialect variation across Ainu <Ref k="nakagawa2022" p="17.1" paren /> and fall into three
		morphological types whose boundaries align closely with transitivity and event structure
		<Ref k="nakagawa2022" p="17.2" paren /> ‹consensus›:
	</p>

	<ul>
		<li>
			<strong>Type A — Suppletion:</strong> Completely distinct singular and plural stems,
			confined to a small core of high-frequency verbs of existence, posture, motion, and basic
			manipulation (<i lang="ain-Latn">an / oka(y)</i>, <i lang="ain-Latn">arpa, oman / paye</i>,
			<i lang="ain-Latn">ek / arki</i>, <i lang="ain-Latn">a / rok</i>,
			<i lang="ain-Latn">as / roski</i>, <i lang="ain-Latn">asi / roski</i>,
			<i lang="ain-Latn">omanan / payeoka</i>, <i lang="ain-Latn">rayke / ronnu</i>,
			<i lang="ain-Latn">uk / uyna</i>, <i lang="ain-Latn">anu / ari</i>)
			<Ref k="kindaichi1936" paren />; <Ref k="refsing1986" paren />;
			<Ref k="sato2008" p="102" paren />; <Ref k="nakagawa2022" p="17.2–17.3" paren />;
			<Ref k="nakagawa2024" p="146–148" paren />. In dialects such as Saru where the plural
			existential is normally <i lang="ain-Latn">oka</i>, it surfaces as
			<i lang="ain-Latn">okay</i> before <i lang="ain-Latn">pe</i> ‘thing’ or
			<i lang="ain-Latn">pa p</i> ‘things’ <Ref k="sato2008" p="102" paren />;
			<Ref k="nakagawa2024" p="147" paren />. Regional lexical variants include Yakumo/Obihiro
			<i lang="ain-Latn">ama / are</i> for Saru/Chitose <i lang="ain-Latn">anu / ari</i> ‘put’,
			Tokachi <i lang="ain-Latn">ronno</i> (invariant, lacking singular <i lang="ain-Latn">rayke</i>),
			and Sakhalin <i lang="ain-Latn">numa / payki</i> ‘wake up’ contrasting with Hokkaido Type-C
			<i lang="ain-Latn">hopun-i / hopun-pa</i> <Ref k="nakagawa2024" p="147–148" paren />;
			<Ref k="tangiku2022" p="9.6" paren />; <Ref k="murasaki2025" p="27, 93" paren />. The
			directional auxiliary <i lang="ain-Latn">earpa</i> ‘go to do’ has suppletive
			<i lang="ain-Latn">epaye</i>, whereas <i lang="ain-Latn">eek</i> ‘come to do’ has no
			attested plural <i lang="ain-Latn">*earki</i> <Ref k="sato2008" p="80–81" paren />. A few
			verbs—such as <i lang="ain-Latn">at</i> and <i lang="ain-Latn">ot</i> (‘many are present’),
			alongside <i lang="ain-Latn">us</i> and <i lang="ain-Latn">as</i> with uncountable mass or
			abstract nouns—are inherently plural-only and largely restricted to third-person subjects
			<Ref k="kindaichi1936" paren />.
		</li>
		<li>
			<strong>Type B — Stem-final <i lang="ain-Latn">-n / -p</i> alternation:</strong> Exclusively
			intransitive directional and topographical motion verbs whose singular ends in
			<i lang="ain-Latn">-n</i> and whose plural ends in <i lang="ain-Latn">-p</i> (Sakhalin
			<i lang="ain-Latn">-h, -p</i>): <i lang="ain-Latn">ahun / ahup</i> ‘enter’,
			<i lang="ain-Latn">asin / asip</i> ‘go out’ (replaced in Saru by Type-C
			<i lang="ain-Latn">soyne / soyenpa</i>), <i lang="ain-Latn">rikin / rikip</i> ‘ascend’,
			<i lang="ain-Latn">san / sap</i> ‘descend / go forward’, <i lang="ain-Latn">ran / rap</i>
			‘descend’, <i lang="ain-Latn">yan / yap</i> ‘go ashore’, <i lang="ain-Latn">makan / makap</i>
			‘go inland’ (Saru, Samani, Kushiro, Sakhalin; <i lang="ain-Latn">makap</i> unattested in
			Saru), and <i lang="ain-Latn">repun / repup</i> ‘go out to sea’ (<i lang="ain-Latn">repup</i>
			attested in Shiranuka and Sakhalin <i lang="ain-Latn">repuh/-p</i>)
			<Ref k="kindaichi1936" paren />; <Ref k="refsing1986" p="31" paren />;
			<Ref k="nakagawa2022" p="17.2" paren />; <Ref k="nakagawa2024" p="148" paren />;
			<Ref k="murasaki2025" p="85" paren />. <Ref k="refsing1986" /> derives this alternation
			diachronically from suffixation of <i lang="ain-Latn">/-pa/</i> followed by loss of
			stem-final <i lang="ain-Latn">-n</i> and final <i lang="ain-Latn">-a</i>. Transitives
			derived from Type-B verbs alternate according to the number of the moving causee/object
			<Ref k="nakagawa2024" p="148" paren />.
		</li>
		<li>
			<strong>Type C — Stem-final <i lang="ain-Latn">-V / -pa</i> alternation:</strong> The largest
			alternating class, consisting primarily of transitive achievement and accomplishment verbs
			denoting a change of state in the patient (e.g., <i lang="ain-Latn">tuye / tuypa</i> ‘cut’,
			<i lang="ain-Latn">res-u, res-ka / res-pa</i> ‘raise’ [vs. Sakhalin invariant
			<i lang="ain-Latn">res-ke</i> <Ref k="tangiku2022" p="9.6" paren />]), where
			<i lang="ain-Latn">-pa</i> (<i lang="ain-Latn">pa¹</i>) replaces a non-independent transitivizing
			vowel formant and thus functions simultaneously as a plural and transitive formant
			<Ref k="kindaichi1936" paren />; <Ref k="refsing1986" p="149" paren />;
			<Ref k="nakagawa2022" p="17.2" paren />; <Ref k="nakagawa2024" p="149, 199" paren />. Root
			vowels in monosyllabic or indivisible stems are retained before <i lang="ain-Latn">-pa</i>
			(so <i lang="ain-Latn">kari</i> ‘turn’ yields <i lang="ain-Latn">kar-pa</i> when segmented as
			<i lang="ain-Latn">kar-i</i>, but <i lang="ain-Latn">kari-pa / kari-m-pa</i> when treated as
			monomorphemic <Ref k="kindaichi1936" paren />). Intransitives of Type C are normally derived
			from Type-C transitives via prefixes such as <i lang="ain-Latn">si-</i> ‘self’,
			<i lang="ain-Latn">he-</i> ‘head’, or <i lang="ain-Latn">ho-</i> ‘buttocks’ (e.g.,
			<i lang="ain-Latn">hopun-i / hopun-pa</i> ‘rise’, <i lang="ain-Latn">hosipi / hosippa</i>
			‘return’) and agree with their derived subject; the sole major underived intransitive
			exception is <i lang="ain-Latn">soyne / soyenpa</i> (<i lang="ain-Latn">soyonpa, soyunpa</i>)
			‘go outside’, where epenthetic <i lang="ain-Latn">-e-</i> resolves phonotactically illicit
			<i lang="ain-Latn">*soyn-pa</i> (and Saru/Shizunai back-formed singular
			<i lang="ain-Latn">soyene</i>) <Ref k="bugaeva2022" p="20.6" paren />;
			<Ref k="nakagawa2022" p="17.4" paren />; <Ref k="nakagawa2024" p="149–150" paren />.
			Valency-neutral prefixes <i lang="ain-Latn">e-</i> (‘head’) and <i lang="ain-Latn">o-</i>
			(‘rear’) preserve Type-C transitivity and event-number readings
			<Ref k="nakagawa2022" p="17.4" paren />. In Saru, <i lang="ain-Latn">hotuypa</i> has
			lexicalized as the number-neutral verb ‘shout’ while <i lang="ain-Latn">hotuye</i> serves
			exclusively as a noun; similarly, the pair <i lang="ain-Latn">-kosanu / -kosanpa</i> shows
			little functional difference <Ref k="nakagawa2024" p="151, 204" paren />.
		</li>
	</ul>

	<p>
		Derivational inheritance of verbal number follows transparent principles: transitives derived
		from alternating intransitives via causative <i lang="ain-Latn">-re</i> alternate with the
		number of the causee/object (<i lang="ain-Latn">hopuni-re / hopunpa-re</i>), while transitives
		derived from intransitives via applicativization/incorporation—most famously
		<i lang="ain-Latn">eram(u)an / eramuoka(y)</i> ‘understand’ (from <i lang="ain-Latn">e-ramu-an /
		oka</i>, forming a number pair in Saru, Chitose, and Shizunai)—exceptionally alternate
		according to the <em>subject</em> rather than the object <Ref k="sato2008" p="115" paren />;
		<Ref k="nakagawa2024" p="142–143, 146–147" paren />. Outside Type C, a small group of verbs
		accepts direct suffixation of <i lang="ain-Latn">-pa</i> (<i lang="ain-Latn">easkay-pa</i>,
		<i lang="ain-Latn">ku-pa</i>, <i lang="ain-Latn">mi-pa</i>, <i lang="ain-Latn">o-pa</i>,
		<i lang="ain-Latn">teyne-pa</i>, <i lang="ain-Latn">yaynu-pa</i>, <i lang="ain-Latn">cis-pa</i>,
		<i lang="ain-Latn">ipe-pa</i> <Ref k="sato2008" p="103, 346–347" paren />), and four
		high-frequency verbs—<i lang="ain-Latn">kor</i> ‘have’, <i lang="ain-Latn">kar</i> ‘make’,
		<i lang="ain-Latn">kus</i> ‘pass through’, and <i lang="ain-Latn">iki</i> ‘do’—admit
		<i lang="ain-Latn">-pa</i> inside causative <i lang="ain-Latn">-re</i> or personal
		<i lang="ain-Latn">=an</i> (<i lang="ain-Latn">kor-pa-re</i> ‘give (PL)’,
		<i lang="ain-Latn">kar-pa-re</i>, <i lang="ain-Latn">kus-pa-re</i>,
		<i lang="ain-Latn">iki-pa=an</i>) despite lacking Type-C morphology
		<Ref k="sato2008" p="120" paren />; <Ref k="nakagawa2022" p="17.5" paren />;
		<Ref k="nakagawa2024" p="159" paren />.
	</p>

	<table>
		<caption>Comprehensive overview of Hokkaido and Sakhalin verbal stem-alternation types</caption>
		<thead>
			<tr>
				<th>Type</th>
				<th>Default (SG)</th>
				<th>Plural (PL)</th>
				<th>Valence &amp; gloss</th>
				<th>Dialectal / structural note</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">an</i></td>
				<td><i lang="ain-Latn">oka(y)</i></td>
				<td>INTR ‘exist, be’</td>
				<td><i lang="ain-Latn">okay</i> before <i lang="ain-Latn">pe</i>; Iburi <i lang="ain-Latn">okai</i>; Sakh. <i lang="ain-Latn">'okay</i></td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">arpa</i> / <i lang="ain-Latn">oman</i></td>
				<td><i lang="ain-Latn">paye</i></td>
				<td>INTR ‘go’</td>
				<td>Saru/Chitose <i lang="ain-Latn">arpa</i>; Shiz./Sakh. <i lang="ain-Latn">(')oman</i></td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">ek</i></td>
				<td><i lang="ain-Latn">arki</i></td>
				<td>INTR ‘come’</td>
				<td>Sakhalin <i lang="ain-Latn">'eh / 'ariki</i></td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">a</i>; <i lang="ain-Latn">as</i></td>
				<td><i lang="ain-Latn">rok</i>; <i lang="ain-Latn">roski</i></td>
				<td>INTR ‘sit’; ‘stand’</td>
				<td>TR ‘erect’: <i lang="ain-Latn">asi / roski</i></td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">omanan</i></td>
				<td><i lang="ain-Latn">payeoka</i> (<i lang="ain-Latn">payoka</i>)</td>
				<td>INTR ‘wander’</td>
				<td>Dialectal <i lang="ain-Latn">payeka(y) / payokay</i></td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">rayke</i> (<i lang="ain-Latn">rayki</i>)</td>
				<td><i lang="ain-Latn">ronnu</i> (<i lang="ain-Latn">ronno</i>)</td>
				<td>TR ‘kill’</td>
				<td>Tokachi has invariant <i lang="ain-Latn">ronno</i> only</td>
			</tr>
			<tr>
				<td>Type A (Suppletion)</td>
				<td><i lang="ain-Latn">uk</i>; <i lang="ain-Latn">anu</i></td>
				<td><i lang="ain-Latn">uyna</i>; <i lang="ain-Latn">ari</i></td>
				<td>TR ‘take’; ‘put’</td>
				<td>Yakumo/Obihiro <i lang="ain-Latn">ama / are</i> ‘put’</td>
			</tr>
			<tr>
				<td>Type A (Derived)</td>
				<td><i lang="ain-Latn">eram(u)an</i></td>
				<td><i lang="ain-Latn">eramuoka(y)</i></td>
				<td>TR ‘understand’</td>
				<td>Agrees with <strong>subject</strong> (Saru/Chitose/Shiz.)</td>
			</tr>
			<tr>
				<td>Type B (<i lang="ain-Latn">-n/-p</i>)</td>
				<td><i lang="ain-Latn">ahun</i>, <i lang="ain-Latn">rikin</i>, <i lang="ain-Latn">san</i>, <i lang="ain-Latn">ran</i>, <i lang="ain-Latn">yan</i></td>
				<td><i lang="ain-Latn">ahup</i>, <i lang="ain-Latn">rikip</i>, <i lang="ain-Latn">sap</i>, <i lang="ain-Latn">rap</i>, <i lang="ain-Latn">yap</i></td>
				<td>INTR directional motion</td>
				<td>Sakhalin <i lang="ain-Latn">-h/-p</i>; Shiranuka <i lang="ain-Latn">repun / repup</i></td>
			</tr>
			<tr>
				<td>Type C (<i lang="ain-Latn">-V/-pa</i>)</td>
				<td><i lang="ain-Latn">tuye</i>, <i lang="ain-Latn">res-u/-ka</i></td>
				<td><i lang="ain-Latn">tuypa</i>, <i lang="ain-Latn">res-pa</i></td>
				<td>TR ‘cut’; ‘raise’</td>
				<td>Sakhalin invariant <i lang="ain-Latn">res-ke</i></td>
			</tr>
			<tr>
				<td>Type C (INTR)</td>
				<td><i lang="ain-Latn">hopuni</i>, <i lang="ain-Latn">hosipi</i>, <i lang="ain-Latn">soyne</i></td>
				<td><i lang="ain-Latn">hopunpa</i>, <i lang="ain-Latn">hosippa</i>, <i lang="ain-Latn">soyenpa</i></td>
				<td>INTR ‘rise’; ‘return’; ‘go out’</td>
				<td>Sakhalin suppletive <i lang="ain-Latn">numa / payki</i> ‘rise’</td>
			</tr>
		</tbody>
	</table>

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
		m="uomano eci=eramuoka ya"
		g="all 2PL.A=understand.PL Q"
		tr="Do you all understand?"
		cite="nakagawa2024:142"
		dial="SAR"
	/>

	<Ex
		m="kiwkode paye=an wa ne yakun wakkata=an ka eaykap kusu"
		g="express.train go.PL=4.S CONJ COP COND draw.water=4.S even be.unable because"
		tr="If we go by express train, we cannot even draw water."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak monologue 2"
	/>
</S>

<S t="Postverbal Plural Clitics (pa, ci, -(a)hci) and Dialect Geography" id="postverbal-plural-clitics">
	<p>
		In addition to stem-internal pluralization, Ainu dialects employ optional postverbal plural
		clitics/auxiliaries that attach outside the verb stem and outside suffixed personal markers
		<Ref k="nakagawa2022" p="17.5–17.6" paren />; <Ref k="nakagawafukazawa2022" p="8.4" paren />;
		<Ref k="nakagawa2024" p="155–159" paren /> ‹consensus›. In Saru, Chitose, Ishikari, and
		Tokachi, this slot is filled by the postverbal plural clitic/auxiliary
		<i lang="ain-Latn">pa</i> (<i lang="ain-Latn">pa²</i>), which is etymologically related to
		the Type-C suffix <i lang="ain-Latn">-pa</i> (<i lang="ain-Latn">pa¹</i>) but synchronically
		distinct from it along four axes <Ref k="nakagawa2022" p="17.5" paren />;
		<Ref k="nakagawa2024" p="156–159" paren /> ‹consensus›:
	</p>

	<ol>
		<li>
			<strong>Morphosyntactic position:</strong> Suffix <i lang="ain-Latn">pa¹</i> occurs inside
			causative <i lang="ain-Latn">-re</i> and personal suffixes
			(<i lang="ain-Latn">kor-pa-re</i>, <i lang="ain-Latn">kar-pa-re</i>,
			<i lang="ain-Latn">iki-pa=an</i>), whereas clitic <i lang="ain-Latn">pa²</i> follows
			derivational suffixes and personal enclitics alike (<i lang="ain-Latn">hotke=an pa</i>,
			<i lang="ain-Latn">kor-e pa</i>, and even stacked <i lang="ain-Latn">korpare pa</i>).
			Uniquely, <i lang="ain-Latn">iki</i> ‘do’ allows <i lang="ain-Latn">iki-pa=an</i> and
			<i lang="ain-Latn">iki=an pa</i> in free variation without discernible semantic difference.
		</li>
		<li>
			<strong>Lexical and aspectual freedom:</strong> Unlike Type-C <i lang="ain-Latn">pa¹</i>,
			which is restricted to achievement and accomplishment verbs, clitic
			<i lang="ain-Latn">pa²</i> has no lexical restrictions and follows non-alternating
			intransitives and transitives of any aspectual class.
		</li>
		<li>
			<strong>Interaction with alternating stems:</strong> Clitic <i lang="ain-Latn">pa²</i> never
			follows the singular stem of an alternating intransitive verb, but it freely follows
			singular stems of alternating transitives (<i lang="ain-Latn">rayke pa</i>) as well as
			already-plural stems (<i lang="ain-Latn">osur-pa pa</i>, <i lang="ain-Latn">sinew-pa pa</i>,
			<i lang="ain-Latn">a=ronnu pa</i>).
		</li>
		<li>
			<strong>Semantic division of labor:</strong> On non-alternating intransitives and singular
			transitives, <i lang="ain-Latn">pa²</i> marks subject (agent) plurality (or object plurality
			on non-alternating transitives). When stacked onto an already-plural stem, it shifts
			function: it marks emphasis or pluractionality if the stem already encodes subject
			plurality, and subject plurality if the stem encodes object/event plurality.
		</li>
	</ol>

	<table>
		<caption>Dialect geography of postverbal plural markers across Hokkaido and Sakhalin <Ref k="nakagawa2022" p="17.5–17.6" paren />; <Ref k="nakagawa2024" p="155–159" paren />; <Ref k="tangiku2022" p="9.2, 9.6" paren /></caption>
		<thead>
			<tr>
				<th>Dialect area</th>
				<th>Postverbal marker</th>
				<th>Morphosyntactic &amp; semantic profile</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Saru, Chitose, Ishikari, Tokachi</td>
				<td><i lang="ain-Latn">pa</i> (<i lang="ain-Latn">pa²</i>)</td>
				<td>Productive optional clitic/auxiliary; innovated by analogy with <i lang="ain-Latn">pa¹</i>, replacing older <i lang="ain-Latn">ci</i> (<i lang="ain-Latn">ci</i> completely absent in Saru/Chitose).</td>
			</tr>
			<tr>
				<td>Shizunai, Shiranuka, Abuta</td>
				<td><i lang="ain-Latn">ci</i></td>
				<td>Productive optional clitic/auxiliary in near-complementary distribution with <i lang="ain-Latn">pa²</i>; marks subject/object plurality or repetition (in Shiranuka, also surprise/unexpectedness).</td>
			</tr>
			<tr>
				<td>Horobetsu / Iburi</td>
				<td><i lang="ain-Latn">-ci / -ici</i> (rare <i lang="ain-Latn">-chi</i>)</td>
				<td>Mostly fossilized inside personal affixes on a tiny lexical set (<i lang="ain-Latn">iki-ci</i>, <i lang="ain-Latn">kar-ici</i>, <i lang="ain-Latn">kor-ici</i>) <Ref k="kindaichi1936" paren />.</td>
			</tr>
			<tr>
				<td>Sakhalin (Karafuto)</td>
				<td><i lang="ain-Latn">=(a)hci / =(a)hsi</i></td>
				<td><i lang="ain-Latn">-hci</i> after vowels and epenthetic-vowel <i lang="ain-Latn">r</i>-stems (<i lang="ain-Latn">koro-hci</i>), <i lang="ain-Latn">-ahci</i> after other consonants; attaches to auxiliaries; agrees with plural A, S, or O; barred with 2PL <i lang="ain-Latn">eci-</i>; disambiguates 1PL <i lang="ain-Latn">-an ahci</i> from 1SG <i lang="ain-Latn">-an</i>.</td>
			</tr>
		</tbody>
	</table>

	<p>
		Diachronically, <Ref k="nakagawa2022" p="17.6" /> and <Ref k="nakagawafukazawa2022" p="8.4" />
		reconstruct <i lang="ain-Latn">ci</i> (cognate with Sakhalin <i lang="ain-Latn">-(a)hci</i>)
		as the older pan-Ainu postverbal plural stratum, which was replaced in Southwestern and
		Central Hokkaido (Saru, Chitose, Ishikari) by the analogically innovated clitic
		<i lang="ain-Latn">pa²</i> ‹consensus›. In Sakhalin Ainu, <i lang="ain-Latn">-(a)hci</i>
		corresponds to the nominal plural suffix <i lang="ain-Latn">-(a)hcin</i> and is used far more
		consistently for plural subjects (both A and S) and plural objects than Hokkaido
		<i lang="ain-Latn">pa²</i>; <Ref k="murasaki2025" p="85" /> notes its obligatory use for two
		or more third-person subjects in conversational Sakhalin, whereas
		<Ref k="nakagawa2022" p="17.5" /> emphasizes its overall optionality in texts (noting that it
		is omitted after 2PL <i lang="ain-Latn">eci-</i> where plurality is already unambiguous, but
		added as <i lang="ain-Latn">-an ahci</i> to separate true 1PL from singular
		<i lang="ain-Latn">-an</i>).
	</p>

	<Ex
		m="rus patek a=mi wa hotke=an pa"
		g="fur only 4.A=wear CONJ sleep=4.S PL"
		tr="We wore only furs and slept."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7"
	/>

	<Ex
		m="a=utárihi hokure poronno túnas suke pa wa ipe pa kironnu pa"
		g="4.POSS=companions come.on a.lot quickly cook PL CONJ eat PL be.full PL"
		tr="My companions, hurry, cook plenty, eat, and eat your fill."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 8 (part 2)"
	/>

	<Ex
		m="Orohko-utah ariki=hci"
		g="Orok-ASS come.PL=PL"
		tr="The Oroks came."
		cite="shibatani1990:53"
		dial="SA"
	/>
</S>

<S t="Semantics, Pluractionality, Honorifics, and Agreement Debates" id="verbal-number-semantics-and-debates">
	<p>
		Because singular stems frequently occur with semantically plural participants,
		<Ref k="nakagawa2022" p="17.3, 17.6" /> analyzes Ainu verbal number as a privative
		<em>default vs. plural</em> opposition rather than a symmetric singular/plural contrast
		‹consensus›. Across the verb lexicon, stem alternation displays an ergative-like orientation:
		intransitive plural stems index the semantic number of S, whereas transitive plural stems
		(apart from derived subject-agreeing exceptions such as <i lang="ain-Latn">eramuoka</i>)
		index the number of O or the multiplicity/duration of completed state changes (event number /
		pluractionality) <Ref k="refsing1986" p="149" paren />; <Ref k="shibatani1990" p="52" paren />;
		<Ref k="sato2008" p="100–101" paren />; <Ref k="bugaeva2012" p="470–471" paren />;
		<Ref k="bugaeva2022" p="1.4" paren />; <Ref k="nakagawa2022" p="17.3" paren />;
		<Ref k="tangiku2022" p="9.6" paren /> ‹consensus›. The two classes diverge sharply
		on pluractionality: an intransitive plural stem never marks event repetition (a singular
		subject with habitual <i lang="ain-Latn">ranke</i> takes <i lang="ain-Latn">arpa</i> or
		<i lang="ain-Latn">ek</i>, never <i lang="ain-Latn">paye</i> or <i lang="ain-Latn">arki</i>),
		whereas a transitive plural stem like <i lang="ain-Latn">tuypa</i> can denote multiple cutting
		actions performed on a single object, and conversely the default stem
		<i lang="ain-Latn">rayke</i> ‘kill’ remains grammatical even with a plural object or the 2PL
		object prefix <i lang="ain-Latn">a=eci=</i> <Ref k="sato2008" p="100–101" paren />;
		<Ref k="nakagawa2022" p="17.3" paren />; <Ref k="nakagawa2024" p="144–145" paren />. By
		contrast, plural intransitive subject affixes never co-occur with singular intransitive stems
		<Ref k="nakagawa2022" p="17.3" paren />. In Karafuto Ainu, <Ref k="tangiku2022" p="9.6" />
		observes that existential/motion stem suppletion typically triggers above roughly four or five
		participants, whereas <Ref k="murasaki2025" p="85" /> notes a strict ≥2 threshold for
		<i lang="ain-Latn">=hci</i>.
	</p>

	<p>
		Alongside participant plurality and pluractionality, verbal plurality serves a systematic
		<strong>honorific</strong> function restricted strictly to deference toward the subject
		(never object honorificity) <Ref k="refsing1986" p="31, 149" paren />;
		<Ref k="shibatani1990" p="54, 58" paren /> ‹consensus›. Plural verb stems are obligatory in
		plural imperatives, in polite imperatives with <i lang="ain-Latn">yan</i> even when addressing
		a single person (<i lang="ain-Latn">arki yan</i> ‘please come’), and in colloquial
		fourth-person second-person honorific clauses (<i lang="ain-Latn">arki=an</i>)
		<Ref k="sato2008" p="129, 211" paren />; <Ref k="nakagawa2024" p="160" paren />. Outside Saru,
		Chitose, and Horobetsu, fourth-person narrative protagonists also trigger plural verb stems
		even for a single narrator, whereas classical Saru/Chitose combines <i lang="ain-Latn">=an</i>
		with singular stems for a singular narrator <Ref k="sato2008" p="263" paren />;
		<Ref k="nakagawa2024" p="160" paren />. When plural <i lang="ain-Latn">-pa</i> and honorific
		<i lang="ain-Latn">-pa</i> co-occur as <i lang="ain-Latn">-pa-pa</i>, the second
		<i lang="ain-Latn">-pa</i> carries the honorific sense <Ref k="kindaichi1936" paren />.
		Occasional third-person uses of plural stems with singular kin (such as
		<i lang="ain-Latn">arki</i> with <i lang="ain-Latn">a=onaha</i> ‘my father’) remain an open
		descriptive issue <Ref k="sato2008" p="352" paren />.
	</p>

	<p>
		Two major theoretical debates surround Ainu verbal number ‹contested›:
	</p>

	<ol>
		<li>
			<strong>Agreement vs. lexical selectional restriction:</strong>
			<Ref k="nakagawa2022" p="17.3, 17.6" /> and <Ref k="nakagawa2024" p="145" /> treat
			intransitive stem alternations as grammatical number agreement with nominative personal
			affixes (noting that plural 1st/2nd-person S affixes obligatorily select plural stems).
			<Ref k="shibatani1990" p="52" /> counters that verbal number is a lexical selectional
			restriction choosing a plural nominal argument rather than inflectional agreement, pointing
			to its restriction to a closed lexical subclass, its optionality with plural nominals, and
			its semantic orientation toward S and O (while also appearing in imperatives lacking
			personal affixes).
		</li>
		<li>
			<strong>Numeral- and quantifier-modified subjects:</strong> Classical descriptions
			(Kindaichi, Chiri, Tamura) state as an absolute rule that a subject quantified by an exact
			numeral takes the default (singular) verb stem, as in Saru <i lang="ain-Latn">re cise as wa
			an</i> ‘three houses are standing’, <i lang="ain-Latn">ine nispa ek</i> ‘four rich men
			came’, and even with sacred <i lang="ain-Latn">iwan</i> ‘six’ (<i lang="ain-Latn">iwan
			a=yupi an</i>), while non-specific quantifiers like <i lang="ain-Latn">poronno</i> ‘many’
			and <i lang="ain-Latn">inne</i> ‘many’ allow both singular and plural stems across Saru,
			Chitose, Ishikari, and Shizunai <Ref k="shibatani1990" p="52" paren />;
			<Ref k="sato2008" p="101" paren />; <Ref k="nakagawa2022" p="17.3, 17.6" paren />;
			<Ref k="nakagawa2024" p="161–162" paren />. For Shizunai, however,
			<Ref k="refsing1986" /> demonstrates that while exact-numeral subjects often take singular
			stems, a plural verb is obligatory whenever a plural pronominal affix is present and occurs
			variably even without pronominal affixes, directly refuting an absolute pan-Hokkaido ban.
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
		m="iwan a=yupi an iwan a=saha an"
		g="six 4.POSS=elder.brother exist.SG six 4.POSS=elder.sister exist.SG"
		tr="I had six elder brothers and six elder sisters."
		cite="nakagawa2024:161"
		dial="SAR"
	/>

	<Ex
		m="hokure hokure ape sam ta arki yan"
		g="come.on come.on fire side LOC come.PL IMP.POL"
		tr="Please come, come near the fire."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 18"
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
			<strong>Direct postverbal auxiliaries:</strong> <Ref k="sato2008" p="78–90, 297" />,
			<Ref k="shibatani1990" />, <Ref k="bugaeva2012" p="492–493" />, and
			<Ref k="takahashi2022" p="18.2" /> define auxiliaries as postverbal elements following a
			main verb directly without <i lang="ain-Latn">wa</i> and bearing <em>no</em> personal
			affixes: <A w="rusuy" gl="want" />, <i lang="ain-Latn">easkay</i> ‘can’,
			<i lang="ain-Latn">eaykap</i> ‘cannot’, <i lang="ain-Latn">okere</i> ‘finish; extremely’
			(also independent verb), <i lang="ain-Latn">oman</i> ‘go (doing)’,
			<i lang="ain-Latn">moyre</i> ‘be slow to’, <i lang="ain-Latn">tunas</i> ‘be quick to’,
			<i lang="ain-Latn">kaspa</i> (rare variant <i lang="ain-Latn">kasu</i>) ‘overdo’,
			<i lang="ain-Latn">niwkes</i> ‘give up, fail to finish’ (originally a verb),
			<i lang="ain-Latn">etoranne</i> ‘lack motivation’, <i lang="ain-Latn">nukuri</i> ‘find
			burdensome / reluctant’, <i lang="ain-Latn">koyaykus</i> ‘be prevented by circumstances’,
			<i lang="ain-Latn">maka</i> (Shizunai negative auxiliary),
			<i lang="ain-Latn">eramiskari / eramuskari</i> ‘have never done’,
			<i lang="ain-Latn">amkir</i> ‘have experience of’, <i lang="ain-Latn">kopan</i> ‘dislike
			doing’, <i lang="ain-Latn">emonasap</i> ‘be too busy to’, and habitual/intermittent
			<i lang="ain-Latn">ranke</i> (as in <i lang="ain-Latn">somo ranke</i>
			<Ref k="sato2008" p="339" paren />; hapax <i lang="ain-Latn">anki</i> ‘about to’ may
			instead be a conjunctive particle <Ref k="sato2008" p="80" paren />).
			<Ref k="sato2025a" /> analyzes such constructions (such as <i lang="ain-Latn">rusuy</i>) as
			a form of pseudo-incorporation. Half of the negative auxiliaries also function as
			independent verbs and permit interpolation of the focus particle
			<i lang="ain-Latn">ka</i> (<i lang="ain-Latn">V ka eaykap</i>), whereas inherent
			auxiliaries that never occur independently (<i lang="ain-Latn">koyaykus</i>,
			<i lang="ain-Latn">maka</i>, <i lang="ain-Latn">nukuri</i>) strictly bar
			<i lang="ain-Latn">ka</i>-interpolation <Ref k="refsing1986" p="211" paren />;
			<Ref k="nakagawa2024" p="314" paren />.
		</li>
		<li>
			<strong><i lang="ain-Latn">wa</i>-linked pair-verb auxiliaries:</strong>
			<Ref k="nakagawa2024" p="450–455" /> defines auxiliary verb constructions as biclausal-like
			VP combinations <i lang="ain-Latn">[VP wa + V<sub>aux</sub>]</i> in which the auxiliary verb
			takes nominative personal affixes and carries grammaticalized meanings distinct from its
			independent lexical use: <i lang="ain-Latn">wa isam</i> (completion/depletion or undesirable
			state), <i lang="ain-Latn">wa okere</i> (exhaustion; ‘extremely’ with statives),
			<i lang="ain-Latn">wa anu / wa ari</i> (preparatory ‘do in advance and leave’),
			<i lang="ain-Latn">wa inkar</i> (tentative ‘try’, visually verifiable) vs.
			<i lang="ain-Latn">wa inu</i> (tentative ‘try’, non-visual/mental/gustatory, rare
			<Ref k="sato2008" p="88, 306" paren />), <i lang="ain-Latn">wa kore</i> (benefactive ‘do for
			someone’), <i lang="ain-Latn">wa túnas</i> (‘be fast at doing’
			<Ref k="sato2008" p="89" paren />), and directional <i lang="ain-Latn">wa ek / wa arki</i>
			(‘come doing’; also inchoative onset, rare <Ref k="refsing1986" paren />;
			<Ref k="sato2008" p="88" paren />) vs. <i lang="ain-Latn">wa arpa / wa oman / wa paye</i>
			(‘go doing’) <Ref k="bugaeva2012" p="494–495" paren />;
			<Ref k="nakagawa2024" p="450–455" paren />.
		</li>
	</ul>

	<p>
		The two-argument verb <A w="ki" gl="do" /> (Sakhalin <i lang="ain-Latn">kii</i>, which
		verbalizes verbal nouns <Ref k="murasaki2025" p="30" paren />) plays a central structural role
		across five non-lexical functions <Ref k="nakagawa2024" p="366, 371–378, 599–600" paren />
		‹consensus›:
	</p>

	<ol>
		<li>
			<strong>Main light verb bearing personal affixes:</strong> Personal affixes attach to
			<i lang="ain-Latn">ki</i> rather than to the preceding verb, treating a preceding
			one-argument verb—or a transitive verb accompanied by an overt object NP (making the whole
			VP equivalent to a one-place predicate)—as a nominal object of <i lang="ain-Latn">ki</i>
			(e.g., <i lang="ain-Latn">itasaytak ku=ki</i> ‘I will reply’). In Saru, an intransitive verb
			followed by <i lang="ain-Latn">ka</i> requires person marking on <i lang="ain-Latn">ki</i>
			in this frame, and in oral verse the construction is widely exploited to split a verb (or a
			parallel couplet of verbs) from its personal marker across metrical lines—complementing the
			<i lang="ain-Latn">ci- … ekarkar</i> periphrasis, which is restricted to transitive verbs
			<Ref k="nakagawa2024" p="372–373, 599–600" paren />.
		</li>
		<li>
			<strong>Formal support verb (arity 0):</strong> Because a verb phrase extended by adverbial
			particles such as <i lang="ain-Latn">ka</i>, <i lang="ain-Latn">hene</i>, or
			<i lang="ain-Latn">somo</i> cannot stand as a complete predicate on its own, unindexed
			<i lang="ain-Latn">ki</i> (taking <em>no</em> personal affixes while the main verb retains
			its own, as in <i lang="ain-Latn">ku=caranke ka somo ki</i> or
			<i lang="ain-Latn">eci=yayeymontasa somo ki yakka</i>) closes the predicate
			<Ref k="sato2008" p="83" paren />; <Ref k="nakagawa2024" p="366, 371–373, 407" paren />.
			In third-person clauses lacking overt affixes, functions (1) and (2) are surface-identical,
			but formal <i lang="ain-Latn">ki</i> after <i lang="ain-Latn">ka</i> cannot be replaced by
			repeating the preceding verb stem <Ref k="nakagawa2024" p="374, 378" paren />.
		</li>
		<li>
			<strong>Metrical expletive:</strong> Adjusts syllable count and rhythm in sung verse without
			substantive lexical content <Ref k="sato2008" p="287, 301" paren />;
			<Ref k="nakagawa2024" p="372" paren />.
		</li>
		<li>
			<strong>Assertive auxiliary (Shizunai):</strong> Emphasizes the verbal expression itself
			(unlike sentence-final assertive particles, which evaluate the whole clause), often
			reinforced by interpolated <i lang="ain-Latn">ka</i>; without <i lang="ain-Latn">ka</i>,
			pronominal affixes may attach to <i lang="ain-Latn">ki</i> or to both verbs, whereas with
			<i lang="ain-Latn">ka</i> (and in emphasized negation with <i lang="ain-Latn">ka somo ki</i>)
			the affix invariably attaches to the main verb <Ref k="refsing1986" p="208, 211" paren />.
		</li>
		<li>
			<strong>Anaphoric pro-verb (‘do so’):</strong> Because <i lang="ain-Latn">ki</i> retains
			higher lexical independence than ordinary auxiliaries, it can refer back across clause or
			sentence boundaries to avoid repeating a preceding predicate
			<Ref k="sato2008" p="297" paren />; <Ref k="nakagawa2024" p="377" paren />.
		</li>
	</ol>

	<Ex
		m="kira=an ka apkas=an ka eaykap no cis patek a=ki kor"
		g="flee=4.S even walk=4.S even cannot ADV cry only 4.A=do while"
		tr="Unable to flee or to walk, doing nothing but cry,"
		cite="nakagawa2024:315"
		dial="SAR"
	/>

	<Ex
		m="e=itak haw-e ku=nu hi renkayne itasaytak ku=ki kusu ne na"
		g="2SG.S=speak voice-POSS 1SG.A=hear NMLZ following reply 1SG.A=do PURP COP FIN"
		tr="I will listen to what you say and answer accordingly."
		cite="nakagawa2024:435"
		dial="CHI"
	/>

	<Ex
		m="ku=caranke ka somo ki no ku=hosipi"
		g="1SG.S=complain even NEG do ADV 1SG.S=return"
		tr="I went home without complaining."
		cite="sato2008:44"
		dial="SAR"
	/>

	<Ex
		m="eci=yayeymontasa somo ki yakka"
		g="2PL.S=take.revenge NEG do CONC"
		tr="Even if you do not take revenge,"
		cite="nakagawa2024:407"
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
