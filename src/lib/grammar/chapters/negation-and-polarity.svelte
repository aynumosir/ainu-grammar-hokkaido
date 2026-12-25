<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Overview of the Negation System" id="negation-overview">
	<p>
		Hokkaido Ainu distributes negation across four distinct grammatical strategies ‹consensus› (<Ref
			k="bugaeva2012"
			p="496–497"
		/>; <Ref k="nakagawa2024" p="407–408, 424–425" />; <Ref k="refsing1986" p="137–140" />; <Ref
			k="sato2008"
			p="20–22, 124–129"
		/>): (1) preverbal standard negation with the adverb <A w="somo" gl="not" /> and its
		dialectal cognates; (2) analytical postverbal negation with <i lang="ain-Latn"
			>(ka) somo ki</i
		>; (3) inherently negative lexical and auxiliary predicates (<A w="isam" />, <A w="sak" />,
		<A w="eaykap" />, <A w="erampewtek" />, <A w="eramiskari" />, <A w="koyaykus" />); and (4)
		dedicated prohibitive and admonitive adverbs (<A w="iteki" />, <A w="ika" />, <i
			lang="ain-Latn">ikiya</i
		>) for negative directives.
	</p>

	<table>
		<thead>
			<tr>
				<th>Domain</th>
				<th>Hokkaido Form</th>
				<th>Syntax / Restrictions</th>
				<th>Sakhalin Contrast</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Standard verbal negation</td>
				<td><i lang="ain-Latn">somo V</i> (also <i lang="ain-Latn">omo, henne, senne, sien</i>)</td>
				<td>Adverb immediately precedes inflected verb</td>
				<td><i lang="ain-Latn">hannehka V</i> (<i lang="ain-Latn">ham, hane</i>)</td>
			</tr>
			<tr>
				<td>Analytical verbal negation</td>
				<td><i lang="ain-Latn">V (ka) somo ki</i></td>
				<td>Personal affix on main verb; <i lang="ain-Latn">ki</i> uninflected or formal verb</td>
				<td><i lang="ain-Latn">V ka hankii / ka hannehka kii</i></td>
			</tr>
			<tr>
				<td>Copular negation</td>
				<td><i lang="ain-Latn">NP (ka) somo ne</i></td>
				<td><i lang="ain-Latn">somo</i> precedes <i lang="ain-Latn">ne</i>; *<i lang="ain-Latn">ne ka somo ki</i> blocked</td>
				<td><i lang="ain-Latn">ka hannehka</i></td>
			</tr>
			<tr>
				<td>Existential / possessive negation</td>
				<td><A w="isam" /> (‘not exist’); <A w="sak" /> (‘lack’)</td>
				<td>Lexical suppletion for <A w="an" />/<A w="oka" /> and <A w="kor" />; never take <i lang="ain-Latn">somo</i></td>
				<td><i lang="ain-Latn">isam</i></td>
			</tr>
			<tr>
				<td>Ability / cognition negatives</td>
				<td><A w="eaykap" />, <A w="erampewtek" />, <A w="eramiskari" />, <A w="koyaykus" /></td>
				<td>Inherently negative verbs/auxiliaries</td>
				<td>—</td>
			</tr>
			<tr>
				<td>Subordinate negation</td>
				<td><i lang="ain-Latn">somo V no</i> / <i lang="ain-Latn">V (ka) somo ki no</i></td>
				<td>Requires <A w="no" />; blocks <A w="wa" /> (*<i lang="ain-Latn">somo ipe wa</i>)</td>
				<td>—</td>
			</tr>
			<tr>
				<td>Prohibitive / admonitive</td>
				<td><A w="iteki" /> (+ imperative); <i lang="ain-Latn">ika / ikiya</i> (+ finite V)</td>
				<td><i lang="ain-Latn">iteki</i> anywhere before verb; <A w="yan" /> for plural/polite</td>
				<td><i lang="ain-Latn">hanka V</i></td>
			</tr>
		</tbody>
	</table>
</S>

<S t="Standard Clausal Negation: somo and Dialectal Variants" id="standard-negation-somo">
	<p>
		Standard clausal negation places the non-inflecting negative adverb <A w="somo" gl="not" />
		immediately before the inflected verb ‹consensus› (<Ref k="bugaeva2012" p="496–497" />; <Ref
			k="refsing1986"
			p="34, 137"
		/>; <Ref k="sato2008" p="100, 124" />; <Ref k="nakagawa2024" p="365, 407" />). Because <i
			lang="ain-Latn">somo</i
		> takes no personal affixes and precedes the verb, <Ref k="shibatani1990" p="24" /> analyzes
		it as a modifying adverb and the sole exception to Ainu’s canonical head-final SOV order. In
		main clauses, standard negation is structurally symmetric, leaving the verb’s person and
		number inflection unchanged (<Ref k="takahashi2022" p="§18.5" />).
	</p>

	<Ex
		m="somo k=arpa wa"
		g="NEG 1SG.S=go.SG FIN"
		tr="I will not go."
		cite="bugaeva2012:496"
		dial="CHI"
		place="Bugaeva ex. 73; Nakagawa Chitose data"
	/>

	<Ex
		m="tanto anak somo ek nankor wa"
		g="today TOP NEG come.SG probably FIN"
		tr="He probably will not come today."
		cite="sato2008:22"
		dial="HK"
	/>

	<Ex
		m="ruyanpe somo ruy"
		g="rain NEG be.intense"
		tr="It did not rain."
		cite="takahashi2016:75"
		dial="TOK"
	/>

	<p>
		<i lang="ain-Latn">somo</i> (and Horobetsu <i lang="ain-Latn">senne</i>) can also stand
		alone as a complete utterance meaning ‘no / that is not so’ (softened in Shizunai with final
		<i lang="ain-Latn">wa</i> as <i lang="ain-Latn">somo wa</i>), supply the negative disjunct in
		polar-alternative questions, or serve as a negative pro-verb substituting for an antecedent
		verb (<Ref k="refsing1986" p="138–139" />; <Ref k="nakagawa2024" p="408" />; <Ref
			k="sato2008"
			p="339"
		/>).
	</p>

	<p>
		<strong>Dialectal variation.</strong> Beyond widespread <i lang="ain-Latn">somo</i>, Hokkaido
		dialects attest <i lang="ain-Latn">omo</i> (Eastern Hokkaido, e.g., Shiranuka), <i
			lang="ain-Latn">henne</i
		> (Eastern Hidaka / Shizunai, also Sakhalin), <i lang="ain-Latn">senne</i> (&lt; <i
			lang="ain-Latn">sem-ne</i
		>, Horobetsu), and <i lang="ain-Latn">sien</i> (Tokachi) (<Ref k="nakagawa2024" p="407" />;
		<Ref k="kindaichi1936" />). In Saru, Chitose, and Horobetsu, the negative adverb <i
			lang="ain-Latn">sem</i
		> survives in idiomatic expressions; although the Saru dictionary labels it a prefix, <Ref
			k="nakagawa2024"
			p="408"
		/> treats it as an independent adverb. In Shizunai, <i lang="ain-Latn">homo</i> is a
		lexically restricted allomorph of <i lang="ain-Latn">somo</i> occurring optionally before
		<A w="ipe" gl="eat" /> and <A w="iku" gl="drink" /> with a specialized inability nuance
		(‘cannot’) (<Ref k="refsing1986" p="138–139" />). For contrast, Sakhalin Ainu uses preverbal
		<i lang="ain-Latn">hannehka</i> (fast-speech <i lang="ain-Latn">hanneh</i>) and older <i
			lang="ain-Latn">ham</i
		> / <i lang="ain-Latn">hane</i> (&lt; <i lang="ain-Latn">hanne</i> &lt; <i lang="ain-Latn"
			>hamne</i
		>) (<Ref k="kindaichi1936" />; <Ref k="murasaki2025" p="44, 85, 105" />).
	</p>

	<Ex
		m="nep ka menoko payeka siri henne eci=nukar"
		g="what even woman pass.by appearance NEG 2PL.A=see"
		tr="Did you see no sign at all that a woman had passed?"
		cite="nakagawa2024:408"
		dial="SHI"
		place="Okuda 1999; Nakagawa ex. 837"
	/>

	<Ex
		m="nep kar kay omo an=ki wa okay=an"
		g="what do even NEG 4.A=do CONJ exist.PL=4.S"
		tr="We lived doing no work at all."
		cite="nakagawa2024:408"
		dial="HK"
		place="Shiranuka; Nakagawa ex. 835"
	/>
</S>

<S t="Analytical Verbal Negation: (ka) somo ki and Copular Negation" id="analytical-somo-ki">
	<p>
		In natural discourse, ordinary verbs are negated more frequently by placing the analytical
		construction <i lang="ain-Latn">(ka) somo ki</i> after the inflected verb than by placing
		bare <i lang="ain-Latn">somo</i> before it ‹consensus› (<Ref k="sato2008" p="22, 124" />;
		<Ref k="nakagawa2024" p="374, 407" />; <Ref k="refsing1986" p="137, 208" />; <Ref
			k="bugaeva2012"
			p="496–497"
		/>). In this construction, the notional verb retains its pronominal affixes while the formal
		verb <A w="ki" gl="do" /> is formally negated (<Ref k="refsing1986" p="211" />; <Ref
			k="bugaeva2012"
			p="496–497"
		/>). <Ref k="sato2008" p="86" /> notes that <i lang="ain-Latn">somo ki</i> occupies the same
		postverbal slot as <A w="eaykap" gl="cannot" /> and does not inflect for person, arguing that
		it can be treated as a negative auxiliary. Sakhalin Ainu displays the parallel postverbal
		constructions <i lang="ain-Latn">ka hankii</i> and <i lang="ain-Latn">ka hannehka kii</i>
		(<Ref k="murasaki2025" p="37, 46, 69, 94" />).
	</p>

	<Ex
		m="ku=iruska ka somo ki wa"
		g="1SG.S=be.angry even NEG do FIN"
		tr="I am not angry."
		cite="bugaeva2012:496"
		dial="SAR"
		place="Bugaeva ex. 74; Tamura 2000: 239"
	/>

	<Ex
		m="nep a=nukar ka somo ki korka"
		g="something 4.A=see even NEG do although"
		tr="Although I did not see anything,"
		cite="nakagawa2024:407"
		dial="SAR"
	/>

	<Ex
		m="eci=yayeymontasa somo ki yakka"
		g="2PL.S=take.revenge NEG do even.if"
		tr="Even if you do not take revenge,"
		cite="nakagawa2024:407"
		dial="SAR"
	/>

	<p>
		<strong>Scholarly disagreement on <i lang="ain-Latn">ka</i> ‹contested›.</strong> Descriptions
		diverge on the pragmatic contribution of <A w="ka" /> in <i lang="ain-Latn">(ka) somo ki</i>.
		<Ref k="kindaichi1936" />, <Ref k="refsing1986" p="137, 208" />, and <Ref
			k="bugaeva2012"
			p="496–497"
		/> analyze <i lang="ain-Latn">(ka) somo ki</i> as emphatic negation, with Bugaeva attributing
		focus and an unexpectedness nuance to <i lang="ain-Latn">ka</i>. By contrast, <Ref
			k="sato2008"
			p="19, 124"
		/> argues that <i lang="ain-Latn">ka</i> occurs fixedly in negative predicates with little
		emphatic or contrastive force, functioning simply as a negative particle; <Ref
			k="nakagawa2024"
			p="407"
		/> similarly states that <i lang="ain-Latn">ka</i> is optional in <i lang="ain-Latn"
			>(ka) somo ki</i
		> and does not contribute its usual additive or emphatic meaning.
	</p>

	<p>
		<strong>Copular and evidential negation.</strong> Nominal predicates headed by the equative
		copula <A w="ne" /> do not take <i lang="ain-Latn">ki</i>: the copula is negated preverbally
		as <i lang="ain-Latn">(ka) somo ne</i>, while *<i lang="ain-Latn">ne ka somo ki</i> virtually
		never occurs (<Ref k="sato2008" p="20, 22" />; cf. Sakhalin <i lang="ain-Latn"
			>ka hannehka</i
		>, <Ref k="murasaki2025" p="46" />). Declarative evidential clauses ending in <i
			lang="ain-Latn">ruwe ne</i
		> are normally negated on the verb phrase preceding <i lang="ain-Latn">ruwe ne</i> (<Ref
			k="nakagawa2024"
			p="393"
		/>), though negation of the final copula (<i lang="ain-Latn">ru-we somo ne</i>) also occurs.
	</p>

	<Ex
		m="tan pe anak seta ka somo ne wa"
		g="this thing TOP dog even NEG COP FIN"
		tr="This one is not a dog."
		cite="sato2008:22"
		dial="HK"
	/>

	<Ex
		m="sinep ka a=isamka ka somo ki ru-we ne kusu"
		g="one even 4.A=lose even NEG do track-POSS COP because"
		tr="Since I did not lose even a single one,"
		cite="nakagawa2024:393"
		dial="SAR"
	/>

	<Ex
		m="sir-kunne kor soyne hi a=eramiskari aan ru-we somo ne"
		g="land-be.dark when go.out NMLZ 4.A=not.know PFV track-POSS NEG COP"
		tr="I had not known that he went out when night fell."
		cite="nakagawa2024:393"
		dial="SAR"
		place="Nakagawa ex. 780"
	/>
</S>

<S t="Lexical and Suppletive Negatives" id="lexical-negatives">
	<p>
		A closed class of high-frequency verbs and auxiliaries possesses inherently negative
		suppletive counterparts; these predicates are never negated with <i lang="ain-Latn">somo</i>
		‹consensus› (<Ref k="refsing1986" p="138–139" />; <Ref k="sato2008" p="124" />; <Ref
			k="bugaeva2012"
			p="496–497"
		/>; <Ref k="bugaeva2022" p="§20.6" />).
	</p>

	<table>
		<thead>
			<tr>
				<th>Affirmative</th>
				<th>Inherently Negative Counterpart</th>
				<th>Meaning &amp; Syntactic Class</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><A w="an" /> / <A w="oka" /></td>
				<td><A w="isam" /></td>
				<td>‘not exist, be gone; die’ (intransitive verb; also completive <i lang="ain-Latn">wa isam</i>)</td>
				<td><Ref k="refsing1986" />; <Ref k="sato2008" p="124, 356" /></td>
			</tr>
			<tr>
				<td><A w="kor" /></td>
				<td><A w="sak" /></td>
				<td>‘lack, be without’ (transitive verb)</td>
				<td><Ref k="refsing1986" />; <Ref k="bugaeva2012" p="496–497" /></td>
			</tr>
			<tr>
				<td><A w="easkay" /></td>
				<td><A w="eaykap" /></td>
				<td>‘be unable to’ (auxiliary / verb)</td>
				<td><Ref k="sato2008" p="124" /></td>
			</tr>
			<tr>
				<td><A w="eramuan" /> / <i lang="ain-Latn">eramuoka</i></td>
				<td><A w="erampewtek" /></td>
				<td>‘not understand, not know’ (transitive verb)</td>
				<td><Ref k="sato2008" p="124" />; <Ref k="bugaeva2012" p="496–497" /></td>
			</tr>
			<tr>
				<td>—</td>
				<td><A w="eramiskari" /> (Tokachi/Ishikari <i lang="ain-Latn">eramuskare</i>)</td>
				<td>‘not know, have never done’ (verb &amp; auxiliary; permits <i lang="ain-Latn">ka</i>)</td>
				<td><Ref k="refsing1986" p="211" />; <Ref k="nakagawa2024" p="315" /></td>
			</tr>
			<tr>
				<td>—</td>
				<td><A w="etoranne" />, <A w="oripak" /></td>
				<td>‘be reluctant to’, ‘be hesitant to’ (verbs &amp; auxiliaries; permit <i lang="ain-Latn">ka</i>)</td>
				<td><Ref k="refsing1986" p="211" /></td>
			</tr>
			<tr>
				<td>—</td>
				<td><A w="koyaykus" />, <A w="nukuri" />, <A w="maka" /></td>
				<td>‘be unable (prevented)’, ‘lack strength’, ‘dislike eating’ (strict auxiliaries; no <i lang="ain-Latn">ka</i>)</td>
				<td><Ref k="refsing1986" p="211" /></td>
			</tr>
		</tbody>
	</table>

	<p>
		In Shizunai Ainu, <Ref k="refsing1986" p="211" /> divides negative auxiliaries into two
		morphosyntactic groups: <A w="eramiskari" />, <A w="etoranne" />, and <A w="oripak" /> can
		also function as independent verbs and allow optional <i lang="ain-Latn">ka</i> between the
		main verb and the auxiliary, whereas <A w="koyaykus" />, <A w="nukuri" />, and <A w="maka" />
		occur only as auxiliaries and never accept interpolated <i lang="ain-Latn">ka</i>. For the
		aspectual use of <i lang="ain-Latn">wa isam</i>, see <Xr ch="tense-aspect-and-auxiliaries" />.
	</p>

	<Ex
		m="i=epetturasi p sinep ka isam"
		g="4.O=rival NMLZ one even not.exist"
		tr="There is not even one who can rival me."
		cite="nakagawa2024:450"
		dial="SAR"
		place="Nakagawa ex. 1025"
	/>

	<Ex
		m="ene an nispa maci-hi ene tamasay ka sak ru-we an hi an"
		g="such exist rich.man wife-POSS such necklace even lack track-POSS exist NMLZ exist"
		tr="The wife of such a wealthy man does not even have a necklace."
		cite="nakagawa2024:323"
		dial="SAR"
		place="Nakagawa ex. 533"
	/>

	<Ex
		m="k=apkas eaykap"
		g="1SG.S=walk cannot"
		tr="I cannot walk."
		cite="kanazawa1898"
		dial="SAR"
		place="NINJAL ed., 4#16"
	/>

	<Ex
		m="ukuran ku=mokor koyaykus"
		g="last.night 1SG.S=sleep cannot"
		tr="Last night I could not sleep."
		cite="kanazawa1898"
		dial="SAR"
		place="NINJAL ed., 17#63"
	/>

	<Ex
		m="ku=nukar korka k=erampewtek"
		g="1SG.A=see although 1SG.A=not.understand"
		tr="I looked at it, but I do not understand."
		cite="kanazawa1898"
		dial="SAR"
		place="NINJAL ed., 40#58"
	/>

	<Ex
		m="cip a=o ka eramiskari p ne korka"
		g="boat 4.A=board even never NMLZ COP although"
		tr="Although I had never been in a boat,"
		cite="nakagawa2024:315"
		dial="SAR"
		place="Nakagawa ex. 486"
	/>

	<Ex
		m="kuani anakne pu ari an cise ku=nukar eramuskare"
		g="1SG TOP storehouse QUOT exist house 1SG.A=see never"
		tr="I have never seen a building called a storehouse."
		cite="takahashi2016:74"
		dial="TOK"
		place="Honbetsu; Sawai Tomeno"
	/>
</S>

<S t="Negative Polarity Items, Concord, and Scope" id="npi-concord-scope">
	<p>
		Hokkaido Ainu lacks dedicated negative indefinite pronouns (‘nothing’, ‘nobody’). Instead,
		interrogative-indefinite words such as <A w="nep" gl="what, something" /> and minimal
		quantifiers such as <i lang="ain-Latn">sinep</i> ‘one’ combine with the particle <A
			w="ka"
			gl="even"
		/> (or <A w="poka" gl="even just" />) under the scope of clausal or lexical negation ‹consensus›
		(<Ref k="nakagawa2024" p="323, 407, 450" />; <Ref k="refsing1986" p="172" />; <Ref
			k="sato2008"
			p="349, 369"
		/>). Sakhalin Ainu uses the parallel pattern <i lang="ain-Latn">neera'ampe ka 'isam</i>
		‘nothing exists’ and <i lang="ain-Latn">nee 'aynu ka 'isam</i> ‘nobody exists’ (<Ref
			k="murasaki2025"
			p="17"
		/>).
	</p>

	<p>
		In Shizunai and Saru alike, <A w="ka" /> appears far more frequently with negative predicates
		than positive ones, marking an adjunct as ‘not even’ or ‘not in the least’, though it is not
		strictly obligatory (<Ref k="refsing1986" p="172" />; <Ref k="nakagawa2024" p="323" />).
		<Ref k="sato2008" p="349" /> notes that <i lang="ain-Latn">póka</i> ‘even just’ rarely
		directly precedes <A w="isam" />. The degree adverb <A w="oar" gl="completely, at all" />
		functions as a negative polarity item used predominantly in negative clauses (<Ref
			k="sato2008"
			p="256"
		/>).
	</p>

	<Ex
		m="seta ka nep ka isam pe ne a p"
		g="dog even something even not.exist NMLZ COP PFV NMLZ"
		tr="There was not even a dog or anything,"
		cite="nakagawa2024:323"
		dial="SAR"
		place="Nakagawa ex. 529"
	/>

	<Ex
		m="k=uni-hi okari anakne nep ka isam"
		g="1SG.POSS=home-POSS around TOP something even not.exist"
		tr="There is nothing around my house."
		cite="sato2008"
		dial="HK"
	/>

	<Ex
		m="a=teke-he ka a=epuni ka eaykap pe ne kusu"
		g="4.POSS=hand-POSS even 4.A=raise even cannot NMLZ COP because"
		tr="because I could not even raise my hand,"
		cite="nakagawa2024:323"
		dial="SAR"
		place="Nakagawa ex. 532"
	/>

	<Ex
		m="noka-ha poka somo a=nukar"
		g="figure-POSS even NEG 4.A=see"
		tr="One did not even see its figure."
		cite="nakagawa2024:407"
		dial="SAR"
	/>

	<Ex
		m="nep ka pawci a=omare ka somo ki"
		g="what even poison 4.A=put.in even NEG do"
		tr="I did not put in any poison."
		cite="nakagawa2024:323"
		dial="SAR"
	/>
</S>

<S t="Subordinate Negation and the no Asymmetry" id="subordinate-negation">
	<p>
		Although main-clause standard negation is symmetric, subordinate clause linkage exhibits a
		structural asymmetry ‹consensus› (<Ref k="takahashi2022" p="§18.5" />; <Ref
			k="nakagawa2022pos"
			p="§14.2"
		/>). When an affirmative action verb links sequentially to a following clause, it uses the
		conjunctive particle <A w="wa" /> (or <i lang="ain-Latn">kan</i>); when negated, however,
		<i lang="ain-Latn">wa</i> is ungrammatical (*<i lang="ain-Latn">somo ipe wa mokor</i>) and
		the clause must be linked with the adverbial/conjunctive particle <A w="no" /> (‘without
		doing’). This restriction accords with Tamura’s observation that negative predicates in Ainu
		behave grammatically as states rather than actions (<Ref k="takahashi2022" p="§18.5" />).
	</p>

	<Ex
		m="somo ipe no mokor"
		g="NEG eat.a.meal ADV sleep"
		tr="He went to sleep without eating."
		cite="bugaeva2022; takahashi2016:76"
		dial="HK"
	/>

	<Ex
		m="merayke=an ka somo ki no"
		g="feel.cold=4.S even NEG do and"
		tr="I don’t feel cold, and…"
		cite="nakagawa2024:127"
		dial="SAR"
	/>

	<Ex
		m="kira=an ka apkas=an ka eaykap no cis patek a=ki kor"
		g="flee=4.S even walk=4.S even cannot ADV cry only 4.A=do while"
		tr="Unable to flee or to walk, doing nothing but cry,"
		cite="nakagawa2024:315"
		dial="SAR"
		place="Nakagawa ex. 492"
	/>

	<Ex
		m="tu ipe somo ki re ipe somo ki no"
		g="two eat.a.meal NEG do three eat.a.meal NEG do ADV"
		tr="eating neither two meals nor three meals,"
		cite="nakagawa2024:323"
		dial="SAR"
	/>
</S>

<S t="Prohibitive and Admonitive Constructions" id="prohibitives-admonitives">
	<p>
		Negative commands (prohibitives) never employ <i lang="ain-Latn">somo</i>; they obligatorily
		use a dedicated prohibitive adverb before the imperative form of the verb ‹consensus› (<Ref
			k="refsing1986"
			p="138–139, 203"
		/>; <Ref k="bugaeva2012" p="496–497" />; <Ref k="sato2008" p="128, 368" />; <Ref
			k="shibatani1990"
		/>). Across Hokkaido, the prohibitive adverb shows clear regional variants: <A w="iteki" />
		(also <i lang="ain-Latn">itek, itekki</i>; Saru, Chitose, Horobetsu, Abuta), <i
			lang="ain-Latn">itekke</i
		> / <i lang="ain-Latn">iteke</i> (Shizunai, Samani, Tokachi), <i lang="ain-Latn">etekke</i>
		(Shiranuka, Bihoro, Tokachi), and <i lang="ain-Latn">ecik(k)i</i> (Ishikari), contrasting
		with Sakhalin <i lang="ain-Latn">hanka</i> (&lt; <i lang="ain-Latn">hamka</i>) (<Ref
			k="nakagawa2024"
			p="424"
		/>; <Ref k="kindaichi1936" />; <Ref k="murasaki2025" p="85" />). <Ref
			k="refsing1986"
			p="139"
		/> suggests a historical connection between Shizunai <i lang="ain-Latn">iteke</i> and the
		positive imperative interjection <A w="hetak" />.
	</p>

	<p>
		Unlike <i lang="ain-Latn">somo</i>, which stands immediately before the verb, <i
			lang="ain-Latn">iteki</i
		> may occur anywhere preceding the verb (<Ref k="nakagawa2024" p="424" />; <Ref
			k="sato2008"
			p="124"
		/>). Plural-addressee and polite prohibitives append the polite imperative particle <A
			w="yan"
		/> and use plural verb stems when available, mirroring positive imperatives (<Ref
			k="bugaeva2012"
			p="496–497"
		/>; <Ref k="kindaichi1936" />; see <Xr ch="sentence-types-questions-and-commands" />).
	</p>

	<Ex
		m="iteki ape sam ta ek"
		g="PROH fire side LOC come.SG"
		tr="Do not come near the fire."
		cite="nakagawa2024:424"
		dial="SAR"
		place="Nakagawa ex. 924"
	/>

	<Ex
		m="iteki neno irara yan"
		g="PROH like.that play.tricks POL"
		tr="Do not play such tricks."
		cite="nakagawa2024:424"
		dial="HOR"
		place="Nakagawa ex. 925; Chiri 1937a: 102"
	/>

	<Ex
		m="tane orowano etekke wenpuri ramu"
		g="now thereafter PROH bad.conduct think"
		tr="From now on, never think bad thoughts."
		cite="nakagawa2024:424"
		dial="HK"
		place="Shiranuka; Nakagawa ex. 927"
	/>

	<p>
		<i lang="ain-Latn">iteki</i> also combines with non-imperative directive frames — including
		<i lang="ain-Latn">kusu ne na</i>, <i lang="ain-Latn">nankor na</i>, and <i lang="ain-Latn"
			>no</i
		>-linked clauses (‘do X without doing Y’) — in which the verb retains its pronominal affixes
		(<Ref k="nakagawa2024" p="425" />; <Ref k="sato2008" p="129" />).
	</p>

	<Ex
		m="eciki iruska no hopuni wa e=koucaskuma=an kusu ne na"
		g="PROH be.angry CONJ get.up CONJ 2SG.O=explain=4.S PURP COP FIN"
		tr="Get up without being angry, and I will explain the reason to you."
		cite="nakagawa2024:424"
		dial="ISH"
		place="Nakagawa ex. 928; Ōtsuka 1990: 182"
	/>

	<Ex
		m="iteki e=esina no e=ye p ne na"
		g="PROH 2SG.A=hide CONJ 2SG.A=say NMLZ COP FIN"
		tr="Say it without hiding it."
		cite="nakagawa2024:425"
		dial="SAR"
		place="Nakagawa ex. 935"
	/>

	<Ex
		m="iteki pasirota somo eci=ki nankor na"
		g="PROH scold NEG 2PL.A=do probably FIN"
		tr="You are certainly not to scold (him)."
		cite="nakagawa2024:425"
		dial="SAR"
		place="Nakagawa ex. 932"
	/>

	<p>
		<strong>Admonitive prohibitives.</strong> A separate series of cautionary/admonitive adverbs
		— <A w="ika" />, <i lang="ain-Latn">iki(y)a</i>, <i lang="ain-Latn">ikiyan</i>, <i
			lang="ain-Latn">ikia(n)kunak</i
		>, <i lang="ain-Latn">inkian</i>, and archaic <i lang="ain-Latn">ikineypeka</i> (with
		emphatic variants <i lang="ain-Latn">ikianepheka</i>, <i lang="ain-Latn">ikanepeka</i>) —
		expresses ‘be careful not to / lest’; unlike <i lang="ain-Latn">iteki</i>, the following verb
		takes a nominative personal affix (typically with final <A w="na" />) rather than the bare
		imperative (<Ref k="kindaichi1936" />; <Ref k="nakagawa2024" p="425" />; <Ref
			k="sato2008"
			p="129"
		/>; <Ref k="tamura2000" p="177" />).
	</p>

	<Ex
		m="ikiya e=hacir na"
		g="ADM 2SG.S=fall FIN"
		tr="Be careful not to fall."
		cite="tamura2000:177"
		dial="SAR"
	/>
</S>
