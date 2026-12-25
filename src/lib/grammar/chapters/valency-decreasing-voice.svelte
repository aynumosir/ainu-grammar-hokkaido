<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
</script>

<S t="Overview of Valency-Decreasing Voice" id="overview">
	<p>
		Hokkaido Ainu encodes valency reduction primarily through a set of derivational verbal prefixes
		that absorb, merge, or background core arguments inside the verbal complex (<Xr
			ch="verb-structure-and-plurality"
		/>). Five dedicated voice prefixes operate on transitive bases: the direct reflexive <i
			lang="ain-Latn">yay-</i
		>, the indirect reflexive and anticausative <i lang="ain-Latn">si-</i>, the reciprocal <i
			lang="ain-Latn">u-</i
		>, the antipassive <i lang="ain-Latn">i-</i>, and the middle/resultative <i lang="ain-Latn"
			>ci-</i
		>, alongside the lexically restricted anticausative suffix <i lang="ain-Latn">-ke</i> and the
		body-movement prefixes <i lang="ain-Latn">he-</i> and <i lang="ain-Latn">ho-</i>
		<Ref k="nakagawa2022" p="17.4" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren /> ‹consensus›. A sixth strategy, the impersonal or
		passive-like construction built on the fourth-person transitive subject prefix <i
			lang="ain-Latn">a=</i
		> (Northeastern <i lang="ain-Latn">an=</i>), defocuses the agent without morphological
		detransitivization (<Xr ch="person-marking-and-alignment" />).
	</p>
	<p>
		When a valency-decreasing prefix applies to a bivalent transitive verb, the resulting stem
		becomes a one-argument intransitive verb and shifts from transitive subject indexing (<i
			lang="ain-Latn">a=</i
		>, <i lang="ain-Latn">ci=</i>) to intransitive subject indexing (<i lang="ain-Latn">=an</i>, <i
			lang="ain-Latn">=as</i
		>) <Ref k="shibatani1990" p="46" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren /> ‹consensus›. Applied to a trivalent verb (inherent
		or applicativized), the same prefixes reduce arity from three to two, leaving the derived stem
		transitive <Ref k="bugaeva2012" p="486–489" paren />. By contrast, the homophonous nominal
		prefixes <i lang="ain-Latn">e-</i> ‘head of’ and <i lang="ain-Latn">o-</i> ‘bottom/rear of’
		attach to transitive verbs without reducing valency
		<Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="185" paren />.
	</p>

	<table>
		<caption>Valency-decreasing voice markers in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th scope="col">Marker</th>
				<th scope="col">Primary voice function</th>
				<th scope="col">Arity effect</th>
				<th scope="col">Agreement shift (2-arg base)</th>
				<th scope="col">Productivity</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">yay-</i></td>
				<td>Direct / volitional reflexive</td>
				<td>−1 (0 on nouns / <i lang="ain-Latn">yay-ko-</i>)</td>
				<td>A → S (or transitive if 3-arg base)</td>
				<td>High</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">si-</i></td>
				<td>Indirect reflexive, anticausative, autocausative, simulative (with caus.)</td>
				<td>−1</td>
				<td>A → S</td>
				<td>Lexically restricted</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">u-</i></td>
				<td>Reciprocal (subject-, object-, indirect-, quasi-possessive)</td>
				<td>−1 (0 in <i lang="ain-Latn">uko-</i>/<i lang="ain-Latn">uwe-</i>)</td>
				<td>A → S (except indirect / object-oriented)</td>
				<td>High</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">i-</i></td>
				<td>Antipassive / generalized object</td>
				<td>−1</td>
				<td>A → S; object blocked</td>
				<td>Low / lexicalized</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ci-</i></td>
				<td>Middle / object-resultative</td>
				<td>−1</td>
				<td>O → S (mostly 3rd person; no agent)</td>
				<td>Restricted; absent in Shizunai</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ke</i></td>
				<td>Anticausative (alternating with <i lang="ain-Latn">-V</i>)</td>
				<td>−1</td>
				<td>O → S; causer deleted</td>
				<td>Closed class</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">a=</i> / <i lang="ain-Latn">an=</i></td>
				<td>Impersonal / passive-like</td>
				<td>0 (morphologically transitive)</td>
				<td>Patient stays O; agent optional <i lang="ain-Latn">or(o) wa</i></td>
				<td>Fully productive</td>
			</tr>
		</tbody>
	</table>
</S>

<S t="Direct and Indirect Reflexives: yay- and si-" id="reflexives">
	<p>
		When the subject and an object of a transitive predicate are coreferential, Hokkaido Ainu
		prohibits pairing co-referential subject and object personal affixes and instead derives a
		reflexive verb with <i lang="ain-Latn">yay-</i> or <i lang="ain-Latn">si-</i>
		<Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="187" paren />
		<Ref k="sato2008" p="249" paren /> ‹consensus›. On a simple bivalent transitive verb, both
		prefixes fill the object slot and convert the verb into an intransitive stem taking intransitive
		person marking <Ref k="tamura1972" p="34" paren />
		<Ref k="shibatani1990" p="48" paren />. On a ditransitive or applicativized stem, <i
			lang="ain-Latn">yay-</i
		> may saturate one object while leaving the remaining object active, so that the derived verb
		stays transitive, as in <i lang="ain-Latn">yay-ko-ruska</i> ‘be angry at oneself about
		something’ from ditransitive <i lang="ain-Latn">ko-ruska</i>
		<Ref k="shibatani1990" p="48" paren />
		<Ref k="sato2023b" paren />.
	</p>

	<Ex
		m="aynu ne yay-kar wa kamuy ko-sunke wa an ru-we ne"
		g="human COP REFL-make CONJ deity APPL-lie CONJ exist track-POSS COP"
		tr="He had taken on human form and was deceiving the deity."
		cite="bugaevakobayashi2022:§4.1.1"
		dial="SAR"
		place="Nakagawa corpus K8007292UP; Bugaeva & Kobayashi ex. 4b"
	/>

	<Ex
		m="asinuma ka nusa sam ta yay-karkarse-re=an kor paraparak"
		g="1SG.EMPH even altar beside LOC REFL-roll-CAUS=4.S CONJ wail"
		tr="I too rolled about by the altar, wailing."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 民話11; ILCAA materials aa-irc/013#377"
	/>

	<p>
		The semantic division between <i lang="ain-Latn">yay-</i> and <i lang="ain-Latn">si-</i> is the
		subject of two competing analyses ‹contested›. The older tradition contrasts volitional or
		intentional action (<i lang="ain-Latn">yay-</i>) against non-volitional or spontaneous events
		(<i lang="ain-Latn">si-</i>), exemplified by the minimal pair <i lang="ain-Latn">yai-pusu</i>
		‘emerge deliberately’ versus <i lang="ain-Latn">si-pusu</i> ‘emerge involuntarily, float up by
		itself’ <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="48" paren />
		<Ref k="sato2008" p="249" paren />
		<Ref k="nakagawa2024" p="187" paren />. A second analysis, developed by Satō and adopted in the
		recent handbook literature, frames the contrast as <em>direct reflexivity</em> (<i
			lang="ain-Latn">yay-</i
		>, where the subject acts directly upon itself) versus <em>indirect reflexivity</em> (<i
			lang="ain-Latn">si-</i
		>, where the action relies on or presupposes an external or unexpressed agent)
		<Ref k="sato2008" p="250" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />
		<Ref k="nakagawa2024" p="188" paren />. Under this view, <i lang="ain-Latn">si-</i> encodes
		indirect reflexive events such as <i lang="ain-Latn">si-kiru</i> ‘turn oneself around’ and <i
			lang="ain-Latn">si-y-e-kimatek-ka</i
		> ‘threaten’ (lit. ‘make [someone] panic at oneself’), where the external participant need not be
		overtly expressed <Ref k="sato2008" p="144, 250, 310" paren />.
	</p>
	<p>
		Morphologically and functionally, the two prefixes diverge in scope. <i lang="ain-Latn">yay-</i>
		attaches productively to most transitive verbs as well as to intransitive verbs and common nouns
		(with arity 0), and combines with <i lang="ain-Latn">ko-</i> in an adverbial or self-directed
		sense (‘alone, intently’; <Xr ch="valency-increasing-voice" />)
		<Ref k="nakagawa2024" p="187" paren />
		<Ref k="sato2008" p="253" paren />. By contrast, <i lang="ain-Latn">si-</i> is lexically
		restricted and sits closer to the verbal root when both co-occur, as in <i lang="ain-Latn"
			>yay-si-turi-re</i
		>
		<Ref k="nakagawa2024" p="188" paren />. On transitive bases, <i lang="ain-Latn">si-</i>
		frequently derives unaccusative anticausatives whose subject corresponds to the affected object
		of the base verb—such as <i lang="ain-Latn">turi</i> ‘stretch (tr.)’ → <i lang="ain-Latn"
			>si-turi</i
		> ‘stretch (intr.)’, <i lang="ain-Latn">rutu</i> ‘slide (tr.)’ → <i lang="ain-Latn">si-rutu</i>
		‘slide (intr.)’, <i lang="ain-Latn">si-suye</i> ‘sway’, and <i lang="ain-Latn">si-yupu</i>
		‘tighten’—as well as autocausatives of self-initiated motion such as <i lang="ain-Latn"
			>si-etaye</i
		> ‘withdraw’ <Ref k="refsing1986" p="31" paren />
		<Ref k="bugaeva2012" p="488–489" paren />
		<Ref k="nakagawa2024" p="188" paren /> ‹consensus›. Attached to relational or common nouns, <i
			lang="ain-Latn">si-</i
		> marks reflexive possession (‘one’s own’) or lexical senses ‘true/real’ and ‘great/large’
		<Ref k="kindaichi1936" paren />
		<Ref k="bugaeva2012" p="488–489" paren />.
	</p>

	<Ex
		m="sunku anakne peka ta si-pusu wa mom pe ne"
		g="Ezo.pine TOP surface LOC ANTIC-float.up CONJ flow NMLZ COP"
		tr="The Ezo pine floats up to the water surface and flows along by itself."
		cite="sato2007"
		dial="CHI"
		place="Shirasawa Nabe; Satō ex. 4 (approx. p. 36)"
	/>

	<Ex
		m="i=nukar rok pe si-etaye wa isam"
		g="4.O=see PRF NMLZ AUTOC-withdraw CONJ not.exist"
		tr="The thing that had caught sight of me withdrew and was gone."
		cite="ilcaa1976"
		dial="SHI"
		place="Oda Suteno, ‘reyep kamuy’; ILCAA aa-irc/027#108"
	/>

	<Ex
		m="ci=kus kor si-corpok un inkar=as ko"
		g="1PL.EXCL.A=pass.through CONJ REFL.POSS-below toward look=1PL.EXCL.S CONJ"
		tr="While passing through, I gazed down below."
		cite="chiri1923"
		dial="HOR"
		place="Chiri Yukie, kamuy yukar 1, line 4 [yukie-kamuyyukar/001/0#4]"
	/>

	<p>
		Combining <i lang="ain-Latn">si-</i> with a causative verb or causative suffix (<i
			lang="ain-Latn">-re</i
		>, <i lang="ain-Latn">-te</i>, <i lang="ain-Latn">-e</i>, <i lang="ain-Latn">-ka</i>) produces a
		simulative or pretended-action construction (‘pretend to V’)
		<Ref k="kindaichi1936" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="188" paren /> ‹consensus›.
	</p>

	<Ex
		m="ku=ko-si-ranpewtek-ka wa ki=an"
		g="1SG.A=APPL-REFL-know-CAUS CONJ do=4.S"
		tr="I was pretending to know nothing about it."
		cite="sato2007"
		dial="CHI"
		place="Satō ex. 6; Chitose"
	/>
</S>

<S t="Reciprocal u- and Sociative Derivations" id="reciprocal">
	<p>
		The reciprocal prefix <i lang="ain-Latn">u-</i> expresses mutuality (‘each other’) and applies
		productively to inherent bivalent transitive verbs as well as derived applicatives and
		causatives <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="46" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren /> ‹consensus›. Intransitive verbs must first be
		transitivized—typically by an applicative or causative affix—before taking <i lang="ain-Latn"
			>u-</i
		>, and verbs lacking a personal object such as <i lang="ain-Latn">ruska</i> ‘be angry because of
		something’ cannot host <i lang="ain-Latn">u-</i> directly (<i lang="ain-Latn">*u-ruska</i>)
		<Ref k="kindaichi1936" paren />
		<Ref k="bugaeva2012" p="482–483" paren />. Canonical subject-oriented reciprocals reduce valency
		by one, take intransitive person indexing, apply to two or more participants, and occur in both
		singular and plural verbal-number forms (<i lang="ain-Latn">u-rayke</i>, <i lang="ain-Latn"
			>u-ronnu</i
		>) <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2022" p="17.4" paren />
		<Ref k="nakagawa2024" p="186, 211" paren />.
	</p>

	<Ex
		m="nea nispa utar u-koyki kor oka sir-i a=nukar"
		g="DEM chief ASS RECP-fight CONJ exist.PL appearance-POSS 4.A=see"
		tr="I saw the chiefs fighting each other."
		cite="bugaevakobayashi2022:§4.2.1"
		dial="SAR"
		place="Nakagawa corpus K8010281UP.168"
	/>

	<Ex
		m="u-w-e-pakasnu"
		g="RECP-EP-APPL-teach"
		tr="teach each other"
		cite="tamura1996:808"
		dial="SAR"
	/>

	<p>
		Beyond canonical subject-oriented reciprocals, <i lang="ain-Latn">u-</i> participates in four
		related constructions ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Indirect reciprocals</strong>: on trivalent verbs, <i lang="ain-Latn">u-</i>
			reciprocalizes the Recipient/Addressee or Location while leaving the Theme object intact,
			reducing arity from three to two. In <i lang="ain-Latn">u-korpare</i> (from plural <i
				lang="ain-Latn">korpare</i
			> ‘give’, often specialized as ‘take turns holding a child to dote on it’), the accusative
			person affix indexes the transferred Theme rather than the Recipient; in <i lang="ain-Latn"
				>a-u-w-omare</i
			> ‘we gather it together’ (from <i lang="ain-Latn">omare</i> ‘put into’), <i lang="ain-Latn"
				>u-</i
			> saturates the locative slot <Ref k="sato2008" p="355" paren />
			<Ref k="bugaevakobayashi2022" p="15.4" paren />
			<Ref k="sato2023b" paren />.
		</li>
		<li>
			<strong>Object-oriented reciprocals</strong>: <i lang="ain-Latn">u-</i> and especially <i
				lang="ain-Latn">uko-</i
			> derive transitive verbs of joining, mixing, or combining that require semantically plural
			or coordinated objects <Ref k="kindaichi1936" paren />
			<Ref k="bugaeva2012" p="488–489" paren />
			<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />.
		</li>
		<li>
			<strong>Quasi-possessive reciprocals and dyadic/nominal uses</strong>: <i lang="ain-Latn"
				>u-</i
			> prefixes to incorporated nouns as a reciprocal possessor (<i lang="ain-Latn"
				>u-oruspe-nu</i
			> ‘listen to each other’s stories’, <i lang="ain-Latn">u-itak-nu</i> ‘obey’), forms dyadic
			kinship predicates that do not require symmetry between participants (<i lang="ain-Latn"
				>u-tures-kor</i
			> ‘be brother and sister’, <i lang="ain-Latn">u-onakor</i> ‘be father and child’), and
			attaches to body-part, kinship, and locative nouns in an archaic dual/relational function (<i
				lang="ain-Latn">u-tek</i
			>, <i lang="ain-Latn">u-kema</i>, <i lang="ain-Latn">u-sik</i>, <i lang="ain-Latn"
				>u-irwak</i
			>) <Ref k="kindaichi1936" paren />
			<Ref k="bugaeva2012" p="488–489" paren />
			<Ref k="nakagawa2022" p="17.4" paren />
			<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />.
		</li>
		<li>
			<strong>Sociative derivations</strong>: the reanalyzed compound prefixes <i lang="ain-Latn"
				>uko-</i
			> (<i lang="ain-Latn">u-</i> + <i lang="ain-Latn">ko-</i>, net arity 0: −1 + 1) and <i
				lang="ain-Latn">uwe-</i
			> / <i lang="ain-Latn">ue-</i> (<i lang="ain-Latn">u-</i> + <i lang="ain-Latn">e-</i>)
			function as valency-retaining sociatives (‘together, as one, in a crowd’), with <i
				lang="ain-Latn">uko-</i
			> far more frequent than <i lang="ain-Latn">uwe-</i>; derivations from 1-argument verbs are
			exclusively subject-oriented, whereas those from 2-argument verbs may be subject- or
			object-oriented <Ref k="sato2008" p="298, 350" paren />
			<Ref k="bugaeva2012" p="488–489" paren />
			<Ref k="bugaevakobayashi2022" p="15.6" paren />
			<Ref k="nakagawa2024" p="211" paren />. A second sociative pattern combines <i lang="ain-Latn"
				>u-</i
			> with a causative suffix (<i lang="ain-Latn">-re/-e/-te</i> or <i lang="ain-Latn">-ka</i>)
			on an intransitive base, yielding an emotive collective reading (‘everyone performs the action
			together’) rather than a literal reciprocal causative, as in <i lang="ain-Latn">uminare</i>
			‘all laugh together’, <i lang="ain-Latn">uhopunpare</i> ‘all rise together’, and <i
				lang="ain-Latn">uhoyuppare</i
			> ‘all run together’ <Ref k="bugaeva2012" p="488–489" paren />
			<Ref k="bugaevakobayashi2022" p="15.6" paren />
			<Ref k="nakagawa2024" p="187" paren />.
		</li>
	</ul>

	<Ex
		m="u-oruspe-nu=an kor oka=an ayne"
		g="RECP-story-hear=4.S CONJ exist.PL=4.S CONJ"
		tr="listening to each other's stories, living on"
		cite="bugaevakobayashi2022:§4.2.1"
		dial="SAR"
		place="Nakagawa corpus K8010291UP.517"
	/>

	<Ex
		m="Iskar emko ta u-tures-kor okkaypo okay pe"
		g="Ishikari upper LOC RECP-sibling-have young.man exist.PL NMLZ"
		tr="A young man with a sister, up the Ishikari River."
		cite="nakagawa2024:187"
		dial="SAR"
	/>

	<Ex
		m="matkaci a=maci turano a=u-ko-kor hine oka=an wa"
		g="girl 4.POSS=wife together 4.A=RECP-APPL-have CONJ exist.PL=4.S CONJ"
		tr="Together with my wife, I had a daughter, and we went on living."
		cite="nakagawa2024:208"
		dial="SAR"
	/>

	<Ex
		m="kamuy-utar opitta uko-yay-kopuntek"
		g="spirit-ASS all RECP.APPL-REFL-rejoice"
		tr="All the spirits rejoiced together."
		cite="bugaevakobayashi2022:§4.3.2"
		dial="HK"
		place="Nakagawa corpus OI990423KY.066"
	/>
</S>

<S t="Antipassive and Detransitivizing i-" id="antipassive">
	<p>
		The prefix <i lang="ain-Latn">i-</i> eliminates an unspecified or generic object argument
		(Patient, Theme, or Recipient) from a transitive predicate, converting a bivalent transitive into
		an intransitive verb whose subject takes intransitive indexing (A → S)
		<Ref k="refsing1986" p="31, 141" paren />
		<Ref k="shibatani1990" p="46" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="190" paren /> ‹consensus›. Unlike antipassives in many other languages,
		Ainu <i lang="ain-Latn">i-</i> blocks any overt realization of the demoted object even as an
		oblique phrase <Ref k="bugaeva2012" p="486–487" paren />
		<Ref k="nam2021" paren />. On trivalent verbs, <i lang="ain-Latn">i-</i> reduces valency to two
		without intransitivizing the verb (antipassivizing either the Theme or, more rarely, the
		Recipient), though direct antipassives of trivalent verbs are far rarer than applicativizing an
		antipassive stem to restore a two-argument frame, as in <i lang="ain-Latn">e-i-kasuy</i> ‘help
		with (work)’ <Ref k="bugaeva2012" p="486–487" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>

	<Ex
		m="i-ri=an wa or-o wa sini=an na"
		g="ANTIP-skin=4.S CONJ place-POSS from rest=4.S FIN"
		tr="I will skin the catch and then rest."
		cite="bugaevakobayashi2022:§4.2.3"
		dial="SHI"
		place="Shizunai Board of Education 1991–1995, O0130054_6; Handbook ex. 24b"
	/>

	<Ex
		m="ene wa poka a=reka hi ka isam menoko i-huraye kor an na"
		g="thus CONJ even 4.A=praise NMLZ even not.exist woman ANTIP-wash while exist FIN"
		tr="A woman of incomparable beauty was doing the laundry."
		cite="nakagawa2024:190"
		dial="CHI"
		place="Nakagawa ex. 170"
	/>

	<Ex
		m="tokaci wa ek pewre kur monrayke e-i-kasuy"
		g="Tokachi from come young man matter APPL-ANTIP-help"
		tr="A young man who came from Tokachi helped with the work."
		cite="bugaevakobayashi2022:§4.2.3"
		dial="SAR"
		place="Sunazawa 1983: 160; Handbook ex. 25c"
	/>

	<p>
		Antipassive derivation is markedly less productive than causativization or applicativization
		<Ref k="bugaeva2012" p="486–487" paren />
		<Ref k="bugaevakobayashi2022" p="15.6" paren /> ‹consensus›. It applies chiefly to verbs of
		perception, cognition, ingestion, pursuit, interaction, communication, grooming, and traditional
		activities—as well as to direct causatives in <i lang="ain-Latn">-ka</i> or <i lang="ain-Latn"
			>-re/-e/-te</i
		> to background an indefinite causee—but never to highly transitive verbs of creation,
		transformation, contact by impact, or effective action, nor to direct causatives in <i
			lang="ain-Latn">-V</i
		> or <i lang="ain-Latn">-ke</i>
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />. Many <i lang="ain-Latn">i-</i> stems are
		phonologically fused or semantically specialized around culturally salient objects: <i
			lang="ain-Latn">ipe</i
		> ‘eat’ (etymologically <i lang="ain-Latn">*i-e</i>, synchronically opaque), <i lang="ain-Latn"
			>inkar</i
		> ‘look’ (<i lang="ain-Latn">*i-nukar</i>), <i lang="ain-Latn">iku</i> ‘drink alcohol’ (from <i
			lang="ain-Latn">ku</i
		> ‘drink’), <i lang="ain-Latn">inunpa</i> ‘strain sake’ (from <i lang="ain-Latn">nunpa</i>
		‘strain’), <i lang="ain-Latn">iyomare</i> ‘pour sake’ (<i lang="ain-Latn">i-y-oma-re</i>), <i
			lang="ain-Latn">i-omante</i
		> ‘send off a bear or deity spirit’, <i lang="ain-Latn">i-carpa</i> ‘make ancestral offerings’,
		<i lang="ain-Latn">i-ruska</i> ‘get angry’, and <i lang="ain-Latn">i-kaspaotte</i> ‘order people’
		<Ref k="refsing1986" p="141–142" paren />
		<Ref k="shibatani1990" p="46" paren />
		<Ref k="sato2008" p="95, 300, 303" paren />
		<Ref k="sato2023b" paren />
		<Ref k="nakagawa2024" p="191" paren />. In addition, <i lang="ain-Latn">i-</i> can convey
		honorific deference by leaving a respected addressee unspecified (e.g., <i lang="ain-Latn"
			>k-eypakasnu</i
		> showing greater deference than <i lang="ain-Latn">eci-epakasnu</i>)
		<Ref k="sato2008" p="211" paren />, and it serves as an unspecified-possessor (‘absolutive’)
		prefix on obligatorily possessed nouns incorporated with a non-coreferential possessor, as in <i
			lang="ain-Latn">i-rekut-tuye</i
		> ‘cut someone’s throat’ (contrast the fourth-person possessive <i lang="ain-Latn">a-sik-ihi</i>
		‘someone’s eye(s)’) <Ref k="bugaeva2021poss" paren />
		<Ref k="bugaeva2022" p="1.5" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>

	<Ex
		m="tapne tapne i-nu=an wa kusu"
		g="thus thus ANTIP-hear=4.S CONJ CONJ"
		tr="Since I had heard (the story) thus, in this very way,"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 民話 8(2) [aa-irc/007#64]"
	/>

	<Ex
		m="ipe=as kaki, iku=as ka ki wa"
		g="eat=1PL.EXCL.S also ANTIP-drink=1PL.EXCL.S also do CONJ"
		tr="We ate and also drank."
		cite="ainukoraci1991"
		dial="SAR"
		place="Hamada Takashi, Ainu Times no. 40 [ainu-times/040/0#16]"
	/>

	<p>
		The analytical classification and diachronic origin of <i lang="ain-Latn">i-</i> have been
		debated ‹contested›. Earlier grammars treat <i lang="ain-Latn">i-</i> as an indefinite or
		generalized object marker, and Kindaichi and Chiri place it among the pronominal affixes rather
		than verbal derivational prefixes <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="31" paren />
		<Ref k="shibatani1990" p="46" paren />; contemporary typological descriptions analyze it as an
		antipassive voice prefix because it removes the object from syntactic argument status
		<Ref k="bugaeva2012" p="486–487" paren />
		<Ref k="nakagawa2024" p="191" paren />. Diachronically, Bugaeva derives antipassive <i
			lang="ain-Latn">i-</i
		> from the pronominal indefinite object marker (or argues that fourth-person bound <i
			lang="ain-Latn">i-</i
		> later grew out of patient-defocusing antipassive <i lang="ain-Latn">i-</i>), whereas Nam
		reconstructs both antipassive <i lang="ain-Latn">i-</i> (which never surfaces as <i
			lang="ain-Latn">*hi-</i
		>) and nominalizing <i lang="ain-Latn">-i</i> from object incorporation and phonological
		reduction of the generic noun <i lang="ain-Latn">(i)hi</i> ‘thing, place, time’
		<Ref k="bugaeva2012" p="486–487" paren />
		<Ref k="nam2021" paren />.
	</p>
</S>

<S t="Middle ci- and Anticausative Morphology" id="middle-anticausative">
	<p>
		The prefix <i lang="ain-Latn">ci-</i> derives middle or object-resultative intransitive verbs
		that present an event from the standpoint of the affected patient
		<Ref k="shibatani1990" p="40" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="189" paren /> ‹consensus›. In contrast to the impersonal <i
			lang="ain-Latn">a=</i
		> construction, <i lang="ain-Latn">ci-</i> promotes the affected entity to grammatical subject
		and forbids expressing an overt agent with <i lang="ain-Latn">or(o) wa</i>
		<Ref k="nakagawa2024" p="189, 430" paren />. Verbs derived with <i lang="ain-Latn">ci-</i> occur
		almost exclusively in the third person and rarely host personal prefixes: in Chitose, <i
			lang="ain-Latn">*ku=cimontapire</i
		> ‘I was startled’ is rejected in favor of impersonal <i lang="ain-Latn">a=en=montapire</i>
		<Ref k="nakagawa2024" p="189" paren />. In Saru and Chitose, <i lang="ain-Latn">ci-</i>
		frequently elides its vowel before <i lang="ain-Latn">a, u, e, o</i> (<i lang="ain-Latn"
			>ca-, cu-, ce-, co-</i
		>) <Ref k="nakagawa2024" p="190" paren />, whereas Refsing’s Shizunai corpus records neither <i
			lang="ain-Latn">ci-</i
		> nor <i lang="ain-Latn">a-</i> in a middle-voice function <Ref k="refsing1986" p="31" paren />.
		Prenominally, <i lang="ain-Latn">ci-</i> forms passive/resultative attributives modifying head
		nouns <Ref k="shibatani1990" p="40" paren />.
	</p>

	<Ex
		m="aynu kam ka upas ka ta ci-cari kamuyasi kam ka ci-cari kor"
		g="human flesh even snow even LOC RES-scatter evil.spirit flesh even RES-scatter while"
		tr="Human flesh and snow lay scattered on the ground; the evil spirit's flesh too lay scattered, and …"
		cite="nakagawa2024:189"
		dial="CHI"
		place="Nakagawa ex. 167"
	/>

	<Ex
		m="kem-ihi ci-car-i uske-he"
		g="blood-POSS RES-scatter-POSS place-POSS"
		tr="the place where blood lay scattered"
		cite="bugaevakobayashi2022:§4.2.4"
		dial="SAR"
		place="Handbook ex. 28, after Tamura 1996: 48"
	/>

	<p>
		In verse and elevated oral literature (<Xr ch="registers-oral-poetics-and-pragmatics" />), <i
			lang="ain-Latn">ci-</i
		> combines with causative suffixes (and directional <i lang="ain-Latn">-na</i> on monosyllabic
		motion roots) to create five-syllable periphrastic equivalents of simple motion verbs—such as <i
			lang="ain-Latn">ci-ran-a-ran-ke</i
		> ‘descend’ (from <i lang="ain-Latn">ran</i>), <i lang="ain-Latn">ci-maknaraye</i> ‘go
		backward’, <i lang="ain-Latn">ci-sanasanke</i> ‘step forward’, and <i lang="ain-Latn"
			>ci-riknapuni</i
		> ‘go upward’—a reflexive-causative pattern that is impossible with indefinite <i
			lang="ain-Latn">a=</i
		>, where <i lang="ain-Latn">a=ranaranke</i> necessarily denotes an agent distinct from the
		descending entity <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="40" paren />
		<Ref k="nakagawa2024" p="430, 590" paren />.
	</p>
	<p>
		Two further morphological patterns derive intransitive anticausative or body-movement verbs
		without productive voice prefixes. First, the intransitive suffix <i lang="ain-Latn">-ke</i>
		functions as an anticausative marker on bound stems alternating with causative <i lang="ain-Latn"
			>-V</i
		> (<Xr ch="verb-structure-and-plurality" />), and can apply to <i lang="ain-Latn">-V</i> direct
		causatives to delete the causer subject <Ref k="bugaeva2012" p="488–489" paren />
		<Ref k="bugaeva2014" paren />. Second, the body-part prefixes <i lang="ain-Latn">he-</i> ‘head’
		and <i lang="ain-Latn">ho-</i> ‘buttocks’ derive intransitive body-movement verbs (e.g., <i
			lang="ain-Latn">he-puni</i
		> ‘raise one’s head’), contrasting with valency-retaining <i lang="ain-Latn">e-</i> and <i
			lang="ain-Latn">o-</i
		> on transitive stems (<i lang="ain-Latn">e-puni</i> ‘lift someone’s head’)
		<Ref k="nakagawa2022" p="17.4" paren />
		<Ref k="nakagawa2024" p="185, 192" paren />.
	</p>

	<Ex
		m="he-puni=an kor somo a=nu wa kusu"
		g="head-rise=4.S while NEG 4.A=hear CONJ because"
		tr="When [I] raised my head, [the sound] could no longer be heard."
		cite="nakagawa2024:192"
		dial="SAR"
		place="Nakagawa ex. 171, partial"
	/>

	<Ex
		m="a=unuhu a=e-puni ruwe ne akusu"
		g="4.A=mother.POSS 4.A=head.of-rise track-POSS COP when"
		tr="[I] lifted my mother's head, and then —"
		cite="nakagawa2024:192"
		dial="SAR"
		place="Nakagawa ex. 172, partial"
	/>
</S>

<S t="Impersonal and Passive-Like Constructions (a=/an=)" id="impersonal-passive">
	<p>
		The primary functional equivalent of a passive in Hokkaido Ainu is an impersonal transitive
		construction marked by the fourth-person (indefinite) transitive subject prefix <i
			lang="ain-Latn">a=</i
		> in Southwestern dialects and <i lang="ain-Latn">an=</i> in Northeastern dialects (with
		portmanteau <i lang="ain-Latn">enci=</i> / <i lang="ain-Latn">unci=</i> for 4.A→1.O in Ishikari
		and Tokachi, and rarely Kushiro and Shizunai; <i lang="ain-Latn">a-un-</i> in <i lang="ain-Latn"
			>kamuy yukar</i
		>) <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" paren />
		<Ref k="shibatani1990" p="56–58" paren />
		<Ref k="nakagawa2024" p="172–173, 428" paren /> ‹consensus›. The verb invariably takes the
		transitive subject prefix, which never agrees in person or number with any overt agent nominal;
		the patient is indexed by transitive object affixes (such as <i lang="ain-Latn">en=</i> ‘me’)
		and, when realized as a full NP, typically precedes the agent or stands clause-initially
		<Ref k="tamura1972" p="34" paren />
		<Ref k="shibatani1990" p="56–58" paren />
		<Ref k="sato2008" p="205–206" paren />. Most clauses omit the agent; when expressed, the agent is
		marked as an ablative oblique with <i lang="ain-Latn">or(o) wa</i> or <i lang="ain-Latn"
			>or(o)wano</i
		> ‘from (the place of)’, a strategy that Bugaeva suggests may reflect Japanese passive influence
		<Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="34, 58" paren />
		<Ref k="bugaeva2012" paren />
		<Ref k="nakagawa2024" p="429" paren />. (By contrast, Sakhalin Ainu also employs an adverbial
		passive marker <i lang="ain-Latn">’anno</i>
		<Ref k="murasaki2025" p="106" paren />.)
	</p>

	<Ex
		m="seta or wa aynu a=kupapa"
		g="dog place from person 4.A=bite"
		tr="A person was bitten by a dog."
		cite="nakagawa2024:428"
		dial="SAR"
		place="Nakagawa ex. 945″"
	/>

	<Ex
		m="nikekke wenkur sekor aynu or wa a=reko kor an yakka"
		g="wood-break poor.person QUOT people place from 4.A=call while exist.SG even.though"
		tr="Even though [he] was called 'the wood-breaking pauper' by people —"
		cite="nakagawa2024:429"
		dial="SAR"
		place="Nakagawa ex. 946, after Tamura 1985: 42"
	/>

	<Ex
		m="sonno nispa or wa an=omap"
		g="very respected.man place from 4.A=love"
		tr="[He] was greatly loved by a respected man."
		cite="nakagawa2024:429"
		dial="ISH"
		place="Nakagawa ex. 948, after Sunazawa 1983: 73"
	/>

	<p>
		Whether this construction constitutes a true syntactic passive is a longstanding point of
		contention ‹contested›. Tamura, Satō, and Nakagawa argue that Ainu lacks a true passive with
		object-to-subject promotion: the patient retains object indexing (<i lang="ain-Latn">en=</i>,
		not <i lang="ain-Latn">ku=</i>), and embedding under the desiderative auxiliary <i
			lang="ain-Latn">rusuy</i
		> (which requires subject control) forces nominalization with <i lang="ain-Latn">hi</i> plus <i
			lang="ain-Latn">ku=ki rusuy</i
		> ‘I want to do [the being loved]’ <Ref k="tamura1972" p="34" paren />
		<Ref k="sato2008" p="205–206" paren />
		<Ref k="nakagawa2024" p="428" paren />. Shibatani instead analyzes the construction as the
		outcome of a historical reanalysis from an indefinite-person transitive clause into an
		intransitive passive: in Classical Ainu, the agent is frequently definite and recoverable from
		context or an <i lang="ain-Latn">orowa</i> phrase, the patient fronts to topic/subject position,
		plural verb forms can honorifically agree with the patient, and <i lang="ain-Latn">a-</i> also
		marks spontaneous “middle passive” clauses (e.g., <i lang="ain-Latn">hawehe a-nu</i> ‘its voice
		is audible’) <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="56–60" paren />.
	</p>

	<Ex
		m="huci oro wa a=en=omap hi ku=ki rusuy"
		g="grandmother place from 4.A=1SG.O=love NMLZ 1SG.A=do DES"
		tr="I want to be loved by grandmother."
		cite="sato2008:205"
		dial="CHI"
	/>
</S>

<S t="Voice Stacking, Ordering, and Cross-Valency Interactions" id="voice-stacking">
	<p>
		Valency-decreasing prefixes combine freely with applicatives, causatives, and noun incorporation
		within the polysynthetic verbal template (<Xr ch="valency-increasing-voice" />, <Xr
			ch="noun-incorporation-and-quasi-incorporation"
		/>). When multiple voice prefixes co-occur, their relative order reflects both morphological
		layering and cyclic valency adjustments: <i lang="ain-Latn">si-</i> sits closer to the root than
		<i lang="ain-Latn">yay-</i> (<i lang="ain-Latn">yay-si-turi-re</i>), antipassive <i
			lang="ain-Latn">i-</i
		> regularly feeds applicativization (<i lang="ain-Latn">e-i-kasuy</i>), and reciprocal <i
			lang="ain-Latn">u-</i
		> can even appear twice in distinct morphological positions (<i lang="ain-Latn"
			>u-u-ekarpa-re</i
		> ‘gather’) <Ref k="sato2023b" paren />
		<Ref k="nakagawa2024" p="188" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren /> ‹consensus›. In elevated verse, stacking
		applicatives, reflexives, and incorporated nouns produces highly complex predicates.
	</p>

	<table>
		<caption>Common multi-marker voice combinations and net arity effects</caption>
		<thead>
			<tr>
				<th scope="col">Combination</th>
				<th scope="col">Example</th>
				<th scope="col">Net arity</th>
				<th scope="col">Function</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">u-</i> + <i lang="ain-Latn">ko-</i> / <i lang="ain-Latn">e-</i></td>
				<td><i lang="ain-Latn">uko-kor</i>, <i lang="ain-Latn">u-w-e-pakasnu</i></td>
				<td>0 (−1 + 1)</td>
				<td>Sociative ‘together’ or reciprocal of applicative</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">u-</i> + <i lang="ain-Latn">-re/-ka</i></td>
				<td><i lang="ain-Latn">u-mina-re</i>, <i lang="ain-Latn">u-hopun-pa-re</i></td>
				<td>0 (−1 + 1)</td>
				<td>Emotive collective sociative</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">si-</i> + <i lang="ain-Latn">-re/-ka</i></td>
				<td><i lang="ain-Latn">ko-si-ranpewtek-ka</i></td>
				<td>0 (−1 + 1)</td>
				<td>Simulative ‘pretend to V’</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">e-</i> + <i lang="ain-Latn">i-</i></td>
				<td><i lang="ain-Latn">e-i-kasuy</i></td>
				<td>0 (+1 − 1)</td>
				<td>Applicativized antipassive (oblique promoted after O deletion)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ko-</i> + <i lang="ain-Latn">yay-</i></td>
				<td><i lang="ain-Latn">ko-yay-irayke</i></td>
				<td>0 (+1 − 1)</td>
				<td>Applicative targeting an addressee/goal of a reflexive verb</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ci-</i> + <i lang="ain-Latn">-ke/-re</i></td>
				<td><i lang="ain-Latn">ci-ran-a-ran-ke</i></td>
				<td>0 (−1 + 1)</td>
				<td>Poetic five-syllable periphrastic motion verb</td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="petkorkamuy kamuy katkemat a=ko-yay-irayke hi a=ye a a=ye a kor"
		g="river.deity deity woman 4.A=APPL-REFL-be.grateful NMLZ 4.A=say PFV 4.A=say PFV CONJ"
		tr="Again and again giving thanks to the river-deity woman, as she was telling it …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 民話9; ILCAA materials aa-irc/009#289"
	/>

	<Ex
		m="usa-oruspe a=e-yay-ko-tuyma-si-ram-suy-pa"
		g="various-rumor 4.A=APPL-REFL-APPL-far-REFL.POSS-heart-sway-PL"
		tr="We keep swaying our hearts afar over various rumours."
		cite="shibatani1990:73; bugaeva2014"
		dial="HK"
		place="after Chiri 1936: 169; Shibatani ex. 131 / Bugaeva ex. 1"
	/>
</S>
