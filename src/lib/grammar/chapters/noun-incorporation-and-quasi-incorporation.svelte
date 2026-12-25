<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
</script>

<S t="Overview and Diagnostics of Noun Incorporation" id="overview">
	<p>
		Noun incorporation (NI) combines a nominal stem directly with a verb stem inside a single
		morphological verb word (<Xr ch="verb-structure-and-plurality" />). In Hokkaido Ainu, NI is a
		signature feature of polysynthetic word formation, though its text frequency is strongly skewed
		by register: incorporated predicates occur densely in classical verse (<i lang="ain-Latn"
			>yukar</i
		>, <i lang="ain-Latn">kamuy yukar</i>) and far more sparingly in colloquial speech and prose
		tales—in Kura Sunazawa’s Ishikari memoirs, only a single parallel pair of incorporated and
		unincorporated clauses (<i lang="ain-Latn">cise-kar-as</i> vs. <i lang="ain-Latn">cise ci-kar</i
		> ‘build a house’) appears <Ref k="shibatani1990" p="60" paren />
		<Ref k="nakagawa2024" p="480" paren /> ‹consensus›.
	</p>
	<p>
		Because Hokkaido Ainu lacks accusative case marking and shows no established accentual or
		intonational boundary test separating an incorporated noun from a bare preverbal object, a
		third-person sequence such as <i lang="ain-Latn">cep koyki</i> vs. <i lang="ain-Latn"
			>cep-koyki</i
		> ‘catch fish’ is structurally ambiguous on its own <Ref k="nakagawa2024" p="482" paren />.
		Three morphological diagnostics distinguish single-word NI from two-word <i lang="ain-Latn"
			>[NP V]</i
		> phrases ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Personal affix placement</strong>: subjective person prefixes attach to the outermost
			left edge of the verb word and cannot attach to a bare common noun in its concept form. Thus <i
				lang="ain-Latn">cep ku=koyki</i
			> and <i lang="ain-Latn">aynu ku=hunara</i> are two-word phrases, whereas <i lang="ain-Latn"
				>ku=cep-koyki</i
			> and <i lang="ain-Latn">k=aynu-hunara</i> are single incorporated words
			<Ref k="nakagawa2024" p="480, 482" paren />
			<Ref k="satoni2022" p="16.2" paren />.
		</li>
		<li>
			<strong>Transitive versus intransitive subject agreement</strong>: in the fourth person (and
			first-person plural exclusive), transitive subject marking is prefixal (<i lang="ain-Latn"
				>a=</i
			>, <i lang="ain-Latn">ci=</i>) whereas intransitive subject marking is suffixal (<i
				lang="ain-Latn">=an</i
			>, <i lang="ain-Latn">=as</i
			>). A form like <i lang="ain-Latn">pukusa-ta=an</i> or <i lang="ain-Latn">cep-koyki=an</i>
			can only be a single intransitive incorporated verb, since transitive <i lang="ain-Latn">ta</i>
			and <i lang="ain-Latn">koyki</i> cannot independently take <i lang="ain-Latn">=an</i>
			<Ref k="shibatani1990" p="62" paren />
			<Ref k="nakagawa2024" p="482" paren />.
		</li>
		<li>
			<strong>Verbal derivational prefixes</strong>: strictly verbal prefixes such as applicative <i
				lang="ain-Latn">e-</i
			> establish single-word unity even in the third person (e.g., <i lang="ain-Latn">e-kotan-kor</i
			>). By contrast, prefixes that can attach to both nouns and verbs—specifically <i
				lang="ain-Latn">yay-</i
			> and <i lang="ain-Latn">si-</i>—remain ambiguous in the third person (<i lang="ain-Latn"
				>yay-kotan-esina</i
			>) until tested with person affixes (<i lang="ain-Latn">yaykotan a=esina</i> [phrase] vs. <i
				lang="ain-Latn">yaykotanesina=an</i
			> [incorporated]) <Ref k="nakagawa2024" p="483" paren />.
		</li>
	</ul>

	<table>
		<caption>Classification and Chitose corpus distribution of NI and quasi-incorporation (Satō 2016, 2022)</caption>
		<thead>
			<tr>
				<th scope="col">Type</th>
				<th scope="col">Base verb</th>
				<th scope="col">Valency change</th>
				<th scope="col">Chitose share</th>
				<th scope="col">Example</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Object NI (O-NI)</td>
				<td>Transitive</td>
				<td>−1 (tr. → intr.)</td>
				<td>85.9%</td>
				<td><i lang="ain-Latn">pukusa-ta=an</i> ‘dig lily bulbs’</td>
			</tr>
			<tr>
				<td>Intransitive S-NI (natural force)</td>
				<td>Intransitive</td>
				<td>−1 (intr. → 0-place)</td>
				<td>6.8%</td>
				<td><i lang="ain-Latn">sir-pirka</i> ‘weather is fine’</td>
			</tr>
			<tr>
				<td>Intransitive S-NI (possessor-requiring)</td>
				<td>Stative intransitive</td>
				<td>0 (possessor → S)</td>
				<td>5.6%</td>
				<td><i lang="ain-Latn">ku=tek-e-pase</i> ‘my hands feel heavy’</td>
			</tr>
			<tr>
				<td>Transitive A-NI (natural force / insect)</td>
				<td>Transitive</td>
				<td>−1 (O → S)</td>
				<td>1.7%</td>
				<td><i lang="ain-Latn">apto-kar=an</i> ‘be rained on’</td>
			</tr>
			<tr>
				<td>Quasi-incorporation (possessor-requiring O)</td>
				<td>Transitive</td>
				<td>0 (remains tr. phrase)</td>
				<td>Substitutes blocked O-NI</td>
				<td><i lang="ain-Latn">ka opas</i> ‘save’, <i lang="ain-Latn">par oyki</i> ‘feed’</td>
			</tr>
		</tbody>
	</table>
</S>

<S t="Object Noun Incorporation" id="object-incorporation">
	<p>
		Object incorporation (O-NI) accounts for the overwhelming majority of NI tokens in Hokkaido Ainu
		(85.9% in Satō’s Chitose sample) <Ref k="bugaeva2012" p="490–491" paren />
		<Ref k="sato2016" paren /> ‹consensus›. In Mithun’s (1984) typology, Ainu O-NI belongs to Type I
		(lexical compounding): the incorporated noun stem operates exclusively inside the verb word and
		establishes no external syntactic relation <Ref k="satoni2022" p="16.3" paren />. Incorporating a
		common noun in its bare (concept) form into a bivalent transitive verb reduces valency by one
		and turns the verb intransitive (<i lang="ain-Latn">cip</i> + <i lang="ain-Latn">o</i> → <i
			lang="ain-Latn">cipo</i
		> ‘row a boat’, <i lang="ain-Latn">rur</i> + <i lang="ain-Latn">kar</i> → <i lang="ain-Latn"
			>rurkar</i
		> ‘prepare soup’, <i lang="ain-Latn">toy</i> + <i lang="ain-Latn">ta</i> → <i lang="ain-Latn"
			>toyta</i
		> ‘cultivate a field’) <Ref k="refsing1986" p="143" paren />
		<Ref k="sato2008" p="183, 240–241" paren />
		<Ref k="nakagawa2024" p="262, 481" paren />.
	</p>

	<Ex
		m="pukusa a=ta"
		g="lily.bulb 4.A=dig"
		tr="Someone digs lily bulbs."
		cite="satoni2022:§2"
		dial="HK"
	/>

	<Ex
		m="pukusa-ta=an"
		g="lily.bulb-dig=4.S"
		tr="Someone digs lily bulbs."
		cite="satoni2022:§2"
		dial="HK"
	/>

	<Ex
		m="toy ku=hok wa or-o ta ku=cise-kar wa k=an ruwe ne wa"
		g="land 1SG.A=buy CONJ place-POSS LOC 1SG.S=house-build CONJ 1SG.S=exist track-POSS COP CONJ"
		tr="I bought land, built a house there, and lived on."
		cite="satoni2022:§3.1"
		dial="CHI"
	/>

	<Ex
		m="pet or ta ran=an wa suy cep-koyki=an rok ayne"
		g="river place LOC descend.SG=4.S CONJ again fish-catch=4.S PL.PRF then"
		tr="I went down to the river and caught fish again, and at last …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 13; ILCAA aa-irc/016#14"
	/>

	<p>
		O-NI is governed by two primary semantic constraints and one morphological constraint
		<Ref k="shibatani1990" p="62" paren />
		<Ref k="sato2008" p="225–226" paren />
		<Ref k="bugaeva2012" p="490–491" paren />
		<Ref k="satoni2022" p="16.1–16.3" paren /> ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Specificity constraint</strong>: incorporated objects must be generic or low in
			specificity; proper nouns (such as <i lang="ain-Latn">Sikotpet</i>) and objects that are
			simultaneously animate, specific, and referential cannot be incorporated.
		</li>
		<li>
			<strong>Low agentivity</strong>: the incorporated nominal must carry low or zero agentivity;
			incorporated nouns cluster in the semantic domains of space, body parts (including lexicalized
			<i lang="ain-Latn">he</i> ‘head’ and <i lang="ain-Latn">ho</i> ‘buttock’ in <i lang="ain-Latn"
				>henoye</i
			>, <i lang="ain-Latn">honoye</i
			>), plants, tools/dwellings, and fire <Ref k="nam2021" paren />
			<Ref k="satoni2022" p="16.3" paren />.
		</li>
		<li>
			<strong>Bare (concept) stem requirement</strong>: possessed (affiliative) forms are never
			incorporated in O-NI <Ref k="shibatani1990" p="62" paren />
			<Ref k="bugaeva2021poss" paren />.
		</li>
	</ul>
	<p>
		On trivalent verbs, O-NI reduces arity from three to two, leaving the derived stem transitive:
		theme incorporation in <i lang="ain-Latn">hoku-kore</i> ‘give a husband to’, locative-slot
		incorporation in <i lang="ain-Latn">kane k-upsor-omare</i> ‘I put money into my bosom’, or
		theme incorporation into <i lang="ain-Latn">itak-omare</i> (<i lang="ain-Latn">a-itakomare</i>)
		<Ref k="sato2023b" paren />. Combining NI with another valency-decreasing prefix can saturate
		all remaining internal slots, turning a three-place verb into a one-place intransitive, as in <i
			lang="ain-Latn">konkane-u-w-oma-re-an</i
		> ‘we gather gold together’ <Ref k="sato2023b" paren />
		<Ref k="sato2025a" paren />. Similarly, in Chiri’s Iburi record, <i lang="ain-Latn"
			>wakka-ta-re-an</i
		> ‘we make someone dip water’ inflects as a one-place intransitive even though the underlying
		causative <i lang="ain-Latn">ta-re</i> is three-place, retaining the causee pragmatically
		<Ref k="sato2023b" paren />.
	</p>
	<p>
		Compound nouns (<i lang="ain-Latn">N+N</i> or <i lang="ain-Latn">V+N</i>) may incorporate as a
		single unit <Ref k="nakagawa2024" p="487" paren />, whereas incorporating two separate nouns
		into one verb is rare and appears restricted to a patient plus a type-2 locational noun
		<Ref k="nakagawa2024" p="480, 488" paren />. With causative verbs, direct causatives in <i
			lang="ain-Latn">-V</i
		> and <i lang="ain-Latn">-ke</i
		> block NI, whereas productive <i lang="ain-Latn">-re/-e/-te</i> permits incorporating the base
		object or (in direct causatives only) the causee; apparent VP-incorporation under desiderative <i
			lang="ain-Latn">rusuy</i
		> (e.g., <i lang="ain-Latn">wakka-ku-rusuy-an</i>) is analyzed by Shibatani as object
		incorporation into an already compounded verb <i lang="ain-Latn">ku-rusuy</i>
		<Ref k="shibatani1990" p="62" paren />
		<Ref k="bugaeva2012" p="490–493" paren />
		<Ref k="bugaeva2014" paren />.
	</p>
</S>

<S t="Applicative-Fed Incorporation and Oblique Constraints" id="oblique-incorporation">
	<p>
		Hokkaido Ainu prohibits direct incorporation of oblique adjuncts (instruments, comitatives,
		locations) into a verb stem; particles and adnominals cannot be incorporated either
		<Ref k="shibatani1990" p="62, 66" paren />
		<Ref k="bugaeva2022" p="1.4" paren />
		<Ref k="nakagawa2024" p="484" paren /> ‹consensus›. To incorporate an oblique participant, the
		verb must first undergo applicative promotion (<i lang="ain-Latn">e-</i>, <i lang="ain-Latn"
			>ko-</i
		>, or <i lang="ain-Latn">o-</i>; <Xr ch="valency-increasing-voice" />), advancing the oblique to
		direct object status before incorporation applies <Ref k="shibatani1990" p="66–68" paren />
		<Ref k="satoni2022" p="16.1" paren />. Recipient and beneficiary applicative objects are never
		incorporated, whereas instrumental, comitative, and locative applicative objects incorporate
		readily <Ref k="bugaeva2012" p="490–493" paren />.
	</p>
	<p>
		Morpheme ordering reflects this cyclic derivation: when an applied oblique object is
		incorporated, the applicative prefix sits closer to the verb root and the incorporated noun
		precedes it (<i lang="ain-Latn">[N-APPL-V]</i>, as in <i lang="ain-Latn">pone-ko-kuykuy</i>
		‘bone-bite’, <i lang="ain-Latn">mun-ko-tata</i> ‘grass-chop’, <i lang="ain-Latn">sik-e-rayke</i
		> ‘glare at [lit. eye-APPL-kill]’) <Ref k="shibatani1990" p="66–68" paren />
		<Ref k="sato2008" p="294" paren />
		<Ref k="bugaeva2022" p="1.4" paren />. Conversely, when the base verb’s original patient object
		is incorporated and an oblique is promoted to object, the incorporated patient occurs inside the
		applicative prefix (<i lang="ain-Latn">[APPL-N-V]</i>, e.g., <i lang="ain-Latn">e-toy-ta</i>
		‘plant [lit. APPL-soil-dig]’, <i lang="ain-Latn">e-kotan-kor</i>)
		<Ref k="shibatani1990" p="68" paren />
		<Ref k="bugaeva2012" p="480–481" paren />. Only a small set of irregular <i lang="ain-Latn"
			>o-</i
		> forms cited from Chiri (1936)—<i lang="ain-Latn">o-ni-pici</i>, <i lang="ain-Latn"
			>o-sik-poso</i
		>, <i lang="ain-Latn">o-cip-ika</i>—reverse the expected <i lang="ain-Latn">N-o-V</i> order
		<Ref k="shibatani1990" p="68" paren />.
	</p>

	<Ex
		m="nea cep a=pone-ko-kuykuy"
		g="that fish 4.A=bone-APPL-bite"
		tr="I bit the fish with its bones."
		cite="shibatani1990:67"
		dial="HK"
	/>

	<Ex
		m="a=mun-ko-tata a=toy-ko-tata ayne"
		g="4.A=grass-APPL-chop 4.A=earth-APPL-chop CONJ"
		tr="(I) chopped it with grass and chopped it with earth — "
		cite="nakagawa2024:197"
		dial="CHI"
		place="Nakagawa ex. 190"
	/>

	<Ex
		m="te ta ku=sirkopeker ruwe ne"
		g="here LOC 1SG.S=weather-APPL-brighten track-POSS COP"
		tr="and here I spent the night (lit. the weather brightened for me)"
		cite="ainukoraci1991"
		dial="SAR"
		place="Hamada Takashi, Ainu Times [ainu-times/046/2#20]"
	/>

	<Ex
		m="tane sirkokunne an no iwak=an pe"
		g="now weather-APPL-dark exist ADV return=4.S NMLZ"
		tr="when I returned, it was already getting dark"
		cite="biratori1969"
		dial="SAR"
		place="Kaizawa Turushino, uwepeker [biratori/001/002#32]"
	/>
</S>

<S t="Subject Incorporation (Intransitive and Transitive)" id="subject-incorporation">
	<p>
		Subject incorporation is far rarer than object incorporation, accounting for just over 14% of
		NI types in Chitose, and splits into three distinct subtypes
		<Ref k="bugaeva2012" p="490–493" paren />
		<Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.1–16.5" paren /> ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Intransitive natural-force / phenomenon S-NI</strong> (6.8%): incorporates a
			meteorological or ambient noun—exclusively <i lang="ain-Latn">sir</i> ‘weather, atmosphere’
			and <i lang="ain-Latn">me</i> ‘cold’ in Chitose—into an unaccusative intransitive verb,
			yielding an avalent (zero-argument) verb that takes no subject NP (<i lang="ain-Latn"
				>sir-pirka</i
			> ‘the weather is fine’, <i lang="ain-Latn">sir-wen</i> ‘weather is bad’, <i lang="ain-Latn"
				>sir-uhuy</i
			> ‘a wildfire breaks out’, <i lang="ain-Latn">me-an</i> ‘be cold’). Unlike O-NI, this subtype
			is obligatory and has no unincorporated phrasal counterpart
			<Ref k="shibatani1990" p="62" paren />
			<Ref k="sato2016" paren />
			<Ref k="satoni2022" p="16.3, 16.5" paren />
			<Ref k="sato2023b" paren />.
		</li>
		<li>
			<strong>Intransitive possessor-requiring S-NI</strong> (5.6%): incorporates the
			<em>affiliative (possessed)</em> form of a body-part or relational noun into a stative
			intransitive verb, stranding and promoting the possessor to grammatical subject (S) so that
			valency remains 1 (<i lang="ain-Latn">ku=tek-e-pase</i> ‘my hands feel heavy’, <i
				lang="ain-Latn">tas-u-tuy</i
			> ‘be short of breath’) <Ref k="bugaeva2012" p="490–491" paren />
			<Ref k="bugaeva2022" p="1.4" paren />
			<Ref k="nakagawa2024" p="489" paren />. These one-place compounds also function directly as
			plant and animal names <Ref k="nakagawa2024" p="489" paren />.
		</li>
		<li>
			<strong>Transitive subject (A) incorporation</strong> (1.7%): incorporates a low-agentivity
			natural force, weather phenomenon, or insect subject into a transitive verb, detransitivizing
			the verb and promoting the original patient object (O) to intransitive subject (S), as in <i
				lang="ain-Latn">ku-koy-yanke</i
			> ‘I was washed ashore by waves’, <i lang="ain-Latn">rir-tursere=an</i> ‘I was rolled by
			waves’, <i lang="ain-Latn">apto-kar=an</i> ‘I was rained on’, and <i lang="ain-Latn"
				>kem-noye</i
			>
			<Ref k="bugaeva2012" p="490–491" paren />
			<Ref k="bugaeva2022" p="1.4" paren />
			<Ref k="nakagawa2024" p="490" paren />
			<Ref k="sato2025a" paren />.
		</li>
	</ul>

	<Ex
		m="nisatta anak sir-pirka nankor"
		g="tomorrow TOP weather-be.good INFR"
		tr="The weather will be fine tomorrow."
		cite="satoni2022:§3"
		dial="CHI"
		place="Satō 2022 ch. 16 Appendix (ii)"
	/>

	<Ex
		m="ku=tek-e-pase"
		g="1SG.S=hand-POSS-heavy"
		tr="My hands feel heavy (I feel I've aged)."
		cite="satoni2022:§3"
		dial="CHI"
		place="Satō 2022 ch. 16 §3.3"
	/>

	<Ex
		m="rir-tursere=an kor mom=an"
		g="wave-tumble=4.S CONJ drift=4.S"
		tr="I was rolled by waves and drifted."
		cite="nakagawa2024:490"
		dial="CHI"
		place="Nakagawa ex. 1119 (excerpt)"
	/>

	<Ex
		m="apto as kor apto-kar=an upas as kor upas-kar=an rera-kar=an"
		g="rain fall CONJ rain-strike=4.S snow fall CONJ snow-strike=4.S wind-strike=4.S"
		tr="I was rained on, snowed on, and struck by wind."
		cite="nakagawa2024:490"
		dial="SAR"
		place="Nakagawa ex. 1121, after Chiba University Ainu oral-literature materials 2015: 190"
	/>

	<p>
		Transitive subject incorporation is the focus of a clear scholarly disagreement ‹contested›.
		Shibatani asserts that both transitive subjects and agentive intransitive subjects are
		systematically excluded from Ainu NI in accordance with an unaccusativity constraint
		<Ref k="shibatani1990" p="62" paren />. Satō and Bugaeva demonstrate from corpus evidence that
		A-incorporation does occur when the transitive subject is a non-volitional natural force or
		similar low-agentivity entity, concluding that the true governing principle is low agentivity
		rather than strict syntactic unaccusativity <Ref k="bugaeva2012" p="490–491" paren />
		<Ref k="sato2008" p="225–226" paren />
		<Ref k="satoni2022" p="16.1, 16.3" paren />
		<Ref k="sato2025a" paren />.
	</p>
</S>

<S t="Adverbial Incorporation and Expletives" id="adverbial-incorporation">
	<p>
		In addition to nouns, verbal and adverbial modifiers can appear inside the verb complex, with
		no change to verbal arity (0) <Ref k="shibatani1990" p="16, 72" paren />
		<Ref k="nakagawa2024" p="125, 367" paren />. When an adverb derived from a property verb with
		<i lang="ain-Latn">-no</i> (such as <i lang="ain-Latn">pirka-no</i> ‘well’) is incorporated,
		the suffix <i lang="ain-Latn">-no</i> is dropped and the bare verb stem incorporates directly
		(<i lang="ain-Latn">a=pirka-ipere</i> ‘I fed them well’)
		<Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="72" paren />
		<Ref k="nakagawa2024" p="484" paren />. An adverb and a noun may be incorporated into the same
		verb base simultaneously <Ref k="shibatani1990" p="72" paren />. In poetic registers, the
		meaningless expletive element <i lang="ain-Latn">-kur</i> can also be incorporated alongside
		adverbs or verb stems (e.g., <i lang="ain-Latn">i=emaknakurraypa kane</i> ‘it drove me back’)
		<Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="484" paren />.
	</p>

	<Ex
		m="a=pirka-ipere"
		g="4.A=well-feed"
		tr="(I) fed them well."
		cite="shibatani1990:72"
		dial="HK"
	/>

	<p>
		The productivity of adverbial incorporation is contested ‹contested›. Kindaichi &amp; Chiri and
		Shibatani describe adverbs as incorporating fairly freely into verbs
		<Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="72" paren />, whereas Satō argues that Ainu generally disallows
		adverbial noun incorporation (aside from rare items such as <i lang="ain-Latn">tókap-mokor</i>
		‘sleep in the daytime’) and lacks productive adverbial incorporation altogether, restricting
		true verbal adverbial prefixes largely to <i lang="ain-Latn">ar-</i> ‘completely’
		<Ref k="sato2008" p="225" paren />
		<Ref k="sato2016" paren />
		<Ref k="sato2023b" paren /> (compare Nakagawa’s closed set of arity-0 adverbial prefixes <i
			lang="ain-Latn">ar-, oar-, ray-, ru-, sirko-, toyko-</i
		>
		<Ref k="nakagawa2024" p="367" paren />).
	</p>
</S>

<S t="Possessor Stranding and the Structural Gap in Object Incorporation" id="possessor-stranding">
	<p>
		A sharp structural asymmetry divides subject incorporation from object incorporation with
		respect to possessor stranding (<Xr ch="possession-and-affiliative-morphology" />). Whereas
		intransitive stative verbs allow possessor-requiring body-part nouns to incorporate in their
		affiliative form and strand the possessor as grammatical subject (<i lang="ain-Latn"
			>ku=tek-e-pase</i
		>), <strong>inflectionally marked possessor-requiring object incorporation is impossible</strong>
		in Hokkaido Ainu <Ref k="sato2008" p="232" paren />
		<Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.4–16.6" paren /> ‹consensus›. Forms in which an inflectional person
		marker attempts to index the possessor of an incorporated object inside a single verb word—such
		as <i lang="ain-Latn">*a-i-par-oyki</i> ‘I am fed by others’ or <i lang="ain-Latn"
			>*ku-phi-kese-anpa</i
		>—are ungrammatical <Ref k="sato2008" p="232" paren />
		<Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.4" paren />.
	</p>
	<p>
		By contrast, when the possessor of an incorporated obligatorily possessed object is expressed by
		a <em>derivational</em> prefix—reflexive <i lang="ain-Latn">yay-</i> / <i lang="ain-Latn"
			>si-</i
		>, reciprocal <i lang="ain-Latn">u-</i>, or antipassive/unspecified-possessor <i lang="ain-Latn"
			>i-</i
		>—single-word incorporation succeeds freely because the possessor is saturated word-internally
		without stranding an external antecedent: <i lang="ain-Latn">yay-par-oyki</i> ‘support oneself’,
		<i lang="ain-Latn">i-par-oyki</i> ‘support someone’, <i lang="ain-Latn">i-rekut-tuye</i> ‘cut
		someone’s throat’, <i lang="ain-Latn">u-kes-anpa</i> ‘chase each other’, and <i lang="ain-Latn"
			>i-ka-opas</i
		> ‘rescue people’ <Ref k="sato2008" p="230–231" paren />
		<Ref k="bugaeva2021poss" paren />
		<Ref k="satoni2022" p="16.4" paren />. Satō attributes the inflectional gap to a morphological
		constraint: transitive verbs reject the incorporation of possessed or inflectionally
		person-marked nouns (especially locative and body-part nouns), forcing word unity to break
		whenever an inflectional possessor must be indexed <Ref k="nakagawa2024" p="502" paren />.
	</p>
</S>

<S t="Quasi-Incorporation, Tamura’s Linked Transitives, and Locative-Noun Extensions" id="quasi-incorporation">
	<p>
		The structural gap left by blocked possessor-requiring object incorporation is filled by a
		distinctive class of idiomatic <i lang="ain-Latn">[O V]</i> expressions that Satō analyzes as
		<strong>quasi-incorporation (QI)</strong> (or pseudo-incorporation)
		<Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.1, 16.6–16.7" paren /> ‹consensus›. In the Japanese-medium descriptive
		tradition, this same class has been labeled “Class III verbs” (<i lang="ja">第三類の動詞</i>,
		subdivided into Types i–iii) by Kindaichi &amp; Chiri <Ref k="kindaichi1936" paren />, “linked
		transitive verbs” (<i lang="ja">連他動詞</i>) by Tamura <Ref k="tamura1996" paren />,
		“separable verbs” (<i lang="ja">分離動詞</i>) by Satō <Ref k="sato2008" p="230–232" paren />,
		and “connected verbs” (<i lang="ja">連動詞</i>) by Nakagawa
		<Ref k="nakagawa2024" p="495–502" paren />.
	</p>
	<p>
		The analytical core of Satō’s quasi-incorporation framework is the separation between
		<strong>lexical unit</strong> and <strong>morphological word</strong>: expressions such as <i
			lang="ain-Latn">ka opas</i
		> ‘save’ and <i lang="ain-Latn">par oyki</i> ‘feed’ are grammatically two-word syntactic phrases
		(personal affixes intervene between the noun and the verb, breaking morphological wordhood), yet
		semantically they behave as single, non-compositional lexical units—tight phrasal lexical units
		in Booij’s sense <Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.6" paren />. Nakagawa identifies four structural properties that set
		these connected/linked transitives apart from ordinary object incorporation
		<Ref k="nakagawa2024" p="496–499" paren />:
	</p>
	<ol>
		<li>
			<strong>Restricted nominal inventory</strong>: the nominal element is virtually restricted to
			locative nouns (<i lang="ain-Latn">ka</i> ‘top/surface’, <i lang="ain-Latn">kes</i> ‘end’, <i
				lang="ain-Latn">tom</i
			> ‘center’) or body-part common nouns (<i lang="ain-Latn">par</i> ‘mouth’, <i lang="ain-Latn"
				>aske</i
			> ‘hand’, <i lang="ain-Latn">tek</i> ‘hand’); some items contain fossilized stems that rarely
			or never occur independently (<i lang="ain-Latn">ka-huye</i>, <i lang="ain-Latn">kewe-homsu</i
			>, <i lang="ain-Latn">ka-opiwki</i>).
		</li>
		<li>
			<strong>Transitivity preserved</strong>: unlike O-NI, the construction remains transitive even
			when the noun and verb fuse (e.g., <i lang="ain-Latn">en=askeuk</i> ‘invite me’), because the
			nominal element is treated as arity 0 like a Class 1 locative noun.
		</li>
		<li>
			<strong>Objective person marking and stem-form alternation</strong>: when split into two
			words, the noun hosts an <em>objective</em> personal affix rather than a subjective one, and
			the verb hosts the transitive subject affix (<i lang="ain-Latn">e=ka a=opas</i> ‘I save you’,
			<i lang="ain-Latn">en-ka opas</i> ‘she comes to help me’, <i lang="ain-Latn">en=par</i>, <i
				lang="ain-Latn">i=aske</i
			>). Common nouns take their concept form with an overt first/second-person object prefix (<i
				lang="ain-Latn">par</i
			>) and their affiliative form in the third person (<i lang="ain-Latn">paro</i>, <i
				lang="ain-Latn">teke</i
			>); locative nouns take their long form in the third person (<i lang="ain-Latn">kasi</i>, <i
				lang="ain-Latn">kese</i
			>) and either the basic or long form with an overt prefix (<i lang="ain-Latn">ka / kasi</i>)
			<Ref k="kindaichi1936" paren />
			<Ref k="sato2008" p="242" paren />
			<Ref k="nakagawa2024" p="496–499" paren />.
		</li>
		<li>
			<strong>Non-compositional semantics</strong>: the meaning of the whole (<i lang="ain-Latn"
				>aske uk</i
			> ‘invite’, <i lang="ain-Latn">ka kik</i> ‘exorcise by striking with the palm’) is not
			derivable compositionally from its parts.
		</li>
	</ol>
	<p>
		When a derivational voice prefix (<i lang="ain-Latn">i-, u-, yay-, si-</i>) attaches, a
		quasi-incorporated expression fuses into a single intransitive morphological word (<i
			lang="ain-Latn">u-kes-anpa</i
		>, <i lang="ain-Latn">i-ka-opas</i
		>, <i lang="ain-Latn">yay-par-oyki</i>); conversely, when historical fusion becomes fully
		lexicalized, the compound shifts into Class I so that the object prefix attaches to the front of
		the whole verb (<i lang="ain-Latn">en=askeuk</i>), and the fused compound can even incorporate a
		further object (<i lang="ain-Latn">tuyma-hanke-kamuy-askeuk</i>)
		<Ref k="kindaichi1936" paren />
		<Ref k="sato2008" p="230–231" paren />
		<Ref k="nakagawa2024" p="497" paren />.
	</p>

	<table>
		<caption>Representative quasi-incorporation / linked transitive (<i lang="ja">連他動詞</i>) expressions</caption>
		<thead>
			<tr>
				<th scope="col">Expression</th>
				<th scope="col">Literal structure</th>
				<th scope="col">Idiomatic meaning</th>
				<th scope="col">Split / inflected shape</th>
				<th scope="col">Fused derivational shape</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">ka opas</i></td>
				<td>‘run to one’s surface’</td>
				<td>save, rescue</td>
				<td><i lang="ain-Latn">e=ka a=opas</i>, <i lang="ain-Latn">en-ka opas</i>, <i lang="ain-Latn">kasi ci=opas</i></td>
				<td><i lang="ain-Latn">i-ka-opas</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ka oyki</i></td>
				<td>‘attend to one’s surface’</td>
				<td>take care of</td>
				<td><i lang="ain-Latn">kasi oyki</i></td>
				<td>—</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">kes anpa</i></td>
				<td>‘catch one’s end’</td>
				<td>chase</td>
				<td><i lang="ain-Latn">kese k-anpa</i></td>
				<td><i lang="ain-Latn">u-kes-anpa</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">tom oytak</i></td>
				<td>‘speak to one’s center’</td>
				<td>persuade</td>
				<td><i lang="ain-Latn">tom oytak</i></td>
				<td><i lang="ain-Latn">yay-ram-tom-oytak</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">aske uk</i></td>
				<td>‘take one’s hand’</td>
				<td>invite</td>
				<td><i lang="ain-Latn">i=aske uk</i> / fused <i lang="ain-Latn">en=askeuk</i></td>
				<td>—</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">par oyki</i></td>
				<td>‘attend to one’s mouth’</td>
				<td>feed, support</td>
				<td><i lang="ain-Latn">en=par oyki</i>, <i lang="ain-Latn">paro oyki</i></td>
				<td><i lang="ain-Latn">yay-par-oyki</i>, <i lang="ain-Latn">i-par-oyki</i></td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="ku=kor yupi ney pak en=askeuk wa"
		g="1SG.A=have elder.brother ever only 1SG.O=invite CONJ"
		tr="My elder brother always invited me, and …"
		cite="nakagawa2024:497"
		dial="ISH"
		place="Nakagawa ex. 1139, after Sunazawa 1983: 182"
	/>

	<p>
		A parallel tension between tight functional/lexical unit and two-word syntactic phrase emerges
		in the postpositional domain. In Satō’s Chitose study of the locative noun <i lang="ain-Latn"
			>or</i
		> ‘place of’ <Ref k="sato2021" paren /> (<Xr ch="pronouns-demonstratives-numerals-and-postpositions" />),
		combinations of <i lang="ain-Latn">or</i> with a following case particle (such as <i
			lang="ain-Latn">or ta</i
		> → fused <i lang="ain-Latn">otta</i>, <i lang="ain-Latn">or wa</i>, <i lang="ain-Latn"
			>or un</i
		>) drift away from compositional ‘place of X’ semantics toward a bleached oblique-marking unit
		applicable even to abstract events or instruments. Extending Satō’s lexical-unit versus
		morphological-word distinction from <i lang="ain-Latn">[N + V]</i> quasi-incorporation to <i
			lang="ain-Latn">[locative N + case particle]</i
		> phrases offers a plausible unified account of why both domains show tight idiomatic cohesion
		ahead of full morphological fusion, though this cross-categorial extension remains a hypothesis
		rather than an established consensus ‹speculative›.
	</p>
</S>

<S t="Typological and Diachronic Perspectives on Polysynthesis" id="typological-diachronic">
	<p>
		Bringing true noun incorporation and quasi-incorporation together, Satō establishes a five-step
		accessibility hierarchy for Hokkaido Ainu <Ref k="sato2016" paren />
		<Ref k="satoni2022" p="16.6" paren /> ‹consensus›:
	</p>
	<p>
		Object NI &gt; Intransitive Subject NI (natural force) &gt; Intransitive Subject NI (possessive)
		&gt; Transitive Subject NI (natural force) &gt; Object (possessive, realized by
		quasi-incorporation).
	</p>
	<p>
		Theoretically, Satō argues that Ainu NI is fundamentally lexical rather than the product of
		syntactic head movement from an external NP: relatively few incorporated stems alternate
		productively with synonymous syntactic phrases, natural-force S-NI has no phrasal counterpart
		at all, and NI operates simply as one morphological device for saturating an argument slot
		inside the verbal template <Ref k="satoni2022" p="16.3" paren />
		<Ref k="sato2023b" paren />. Even within a polysynthetic verb capable of hosting long chains of
		voice, applicative, and incorporated morphemes in classical verse—such as <i lang="ain-Latn"
			>a=e-yay-sampe-si-turi-re</i
		> and <i lang="ain-Latn">a=e-yay-ko-si-ram-suy-pa-re</i
		> (<Xr ch="registers-oral-poetics-and-pragmatics" />)—Hokkaido Ainu maintains a tight structural
		ceiling on nominal compounding, typically admitting at most one incorporated noun per predicate
		and offloading inflectionally possessed objects to phrasal quasi-incorporation
		<Ref k="nakagawa2024" p="480–481" paren />.
	</p>
</S>
