<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Information Packaging and Pragmatic Word Order" id="overview-information-packaging">
	<p>
		Hokkaido Ainu is canonically head-final SOV (<Xr ch="simple-clauses-copulas-and-existentials" />),
		yet its clause-level constituent order is pragmatically flexible ‹consensus›
		<Ref k="bugaeva2015" p="57" paren />. Information structure is organized through three interacting
		mechanisms: postpositional secondary particles (marking topic, contrast, addition, restriction, and
		emphasis), constituent fronting or right-dislocation, and person-based reference tracking across
		clauses and reported speech.
	</p>

	<p>
		Topical noun phrases tend to appear in clause-initial position ‹consensus›
		<Ref k="bugaeva2012" p="472–473" paren />. When context or lexical semantics rules out
		misinterpretation of grammatical roles, basic SOV order inverts to OSV in both Classical and
		colloquial Ainu ‹consensus› <Ref k="shibatani1990" p="22" paren />. Main-clause subjects can also
		be topicalized and extraposed out of the clause by restrictive particles such as
		<A w="ka" gl="also, even" /> or <i lang="ain-Latn">yak-ka</i> ‹corpus-confirmed›
		<Ref k="bugaeva2015" p="56" paren />.
	</p>

	<p>
		At the right edge of the clause, Ainu employs a right-dislocation construction in which a nounless
		verb phrase is uttered first and its subject or object is subsequently disambiguated by placing it
		as an argument of the transitive light verb <A w="ki" gl="do" /> ‹corpus-confirmed›
		<Ref k="bugaeva2022" p="§1.4" paren />:
	</p>

	<Ex
		m="he=tuk-pa pa a=mat-ne-po-utar-i a=po-utar-i ki pa pe ne kusu"
		g="body=grow-PL PFV 4.A=wife-COP-child-ASS-POSS 4.A=child-ASS-POSS do PFV NMLZ COP PURP"
		tr="They all grew up — the daughters and the children — because the children did so."
		cite="bugaeva2022"
		dial="CHI"
		place="NINJAL corpus K8109171UP.296"
	/>
</S>

<S t="Topic and Contrast Marking: anak and anakne" id="topic-marking-anak-anakne">
	<p>
		The primary topic and contrast marker across Hokkaido Ainu is <A w="anak" gl="as for" />,
		frequently extended to <A w="anakne" gl="as for" /> ‹consensus›
		<Ref k="refsing1986" p="171" paren />; <Ref k="sato2008" p="21, 60" paren />;
		<Ref k="nakagawa2024" p="320" paren />. Semantically, <i lang="ain-Latn">anak</i> and
		<i lang="ain-Latn">anakne</i> are interchangeable ‹consensus›
		<Ref k="nakagawa2024" p="320" paren />, though in Chitose texts <i lang="ain-Latn">anakne</i>
		occurs nearly twice as often as <i lang="ain-Latn">anak</i> ‹corpus-confirmed›
		<Ref k="sato2008" p="63" paren />. In Sakhalin Ainu ‹SA›, the functional counterpart is
		<i lang="ain-Latn">neyke</i> ‘as for’ <Ref k="murasaki2025" p="51" paren />.
	</p>

	<p>
		<Ref k="refsing1986" p="171–173" /> distinguishes three interrelated pragmatic functions of
		<i lang="ain-Latn">anak(ne)</i>:
	</p>
	<ol>
		<li>
			<strong>Topicalization</strong>: singling out an adjunct—typically positioned at the start of
			the sentence—about which a new predication is made when the referent is already accessible to
			the hearer <Ref k="refsing1986" p="171" paren />; <Ref k="sato2008" p="62" paren />.
		</li>
		<li>
			<strong>Contrast</strong>: setting the marked constituent against an explicit or implicit
			counterpart <Ref k="refsing1986" p="172–173" paren />; <Ref k="sato2008" p="62" paren />. The
			collocation <i lang="ain-Latn">tane anakne</i> (‘as for now’) is regularly used to contrast
			two occasions <Ref k="sato2008" p="300" paren />.
		</li>
		<li>
			<strong>Pure emphasis</strong>: highlighting an adjunct where the emphatic force outweighs
			topicality or contrast <Ref k="refsing1986" p="172–173" paren />.
		</li>
	</ol>

	<p>
		<i lang="ain-Latn">anak(ne)</i> attaches not only to subjects, but also to objects, other noun
		phrases, and adverbials, and serves to clarify prosodic boundaries between constituents
		‹consensus› <Ref k="kindaichi1936" paren />; <Ref k="shibatani1990" p="38" paren />. When
		<i lang="ain-Latn">anak</i> follows a verb, the predicate is restored either by adding the light
		verb <A w="ki" gl="do" /> or by repeating the lexical verb itself
		<Ref k="nakagawa2024" p="321" paren />.
	</p>

	<Ex
		m="imi anak neun oka yakka pirka korka e=kewtumu a=ramosma wa ne"
		g="clothes TOP how exist even.if good but 2SG.POSS=heart 4.A=please CONJ COP"
		tr="The clothes, whatever they are like, are fine; your heart is what pleased me."
		cite="nakagawa2024:321"
		dial="SAR"
		place="ex. 515"
	/>

	<Ex
		m="ku=nu hi anak k=eramuan pe ne korka tasa itak anak k=eranpewtek"
		g="1SG.A=hear NMLZ TOP 1SG.S=know NMLZ COP but reply speech TOP 1SG.S=not.know"
		tr="The question I understand, but the answer I don't know."
		cite="sato2008:62"
		dial="CHI"
	/>

	<Ex
		m="wakka anak ku=ku rusuy ka somo ki korka sake ku=ku rusuy wa"
		g="water TOP 1SG.A=drink DES even NEG do but sake 1SG.A=drink DES FIN"
		tr="I don't want to drink water, but I do want to drink sake."
		cite="sato2008:62–63"
		dial="CHI"
	/>

	<Ex
		m="kani anakne Sikot ta k=an menoko ka somo ne kusu"
		g="1SG TOP Chitose LOC 1SG.S=be woman even NEG COP because"
		tr="As for me, I am not even a woman from Chitose — (so …)."
		cite="nakagawa2024:256"
		dial="SAR"
		place="ex. 323"
	/>

	<p>
		Although <i lang="ain-Latn">anak(ne)</i> is frequently compared to Japanese <i lang="ja">wa</i>
		and Korean <i lang="ko">nun</i> <Ref k="refsing1986" p="171" paren />;
		<Ref k="shibatani1990" p="38" paren />; <Ref k="sato2008" p="60" paren />, its distribution is
		narrower ‹consensus›. It occurs far less frequently than Japanese <i lang="ja">wa</i>, so
		mechanically translating every Japanese topic with <i lang="ain-Latn">anak(ne)</i> yields
		unnatural Ainu <Ref k="nakagawa2024" p="320" paren />. In addition, <i lang="ain-Latn">anak(ne)</i>
		resists entities introduced into the discourse for the first time, even when immediately visible
		in the speech setting <Ref k="sato2008" p="62" paren />. Across genres, it is also less prevalent
		in heroic verse (<i lang="ain-Latn">yukar</i>) than in colloquial speech
		<Ref k="shibatani1990" p="38" paren />.
	</p>
</S>

<S t="Additive, Inclusive, and Alternative Focus Particles" id="additive-inclusive-and-alternative-particles">
	<p>
		The inclusive focus particle <A w="ka" gl="also, even" /> occurs with considerably higher
		frequency than <i lang="ain-Latn">anak(ne)</i> and exists across all Ainu dialects ‹consensus›
		<Ref k="refsing1986" p="46, 171–173" paren />. <Ref k="kindaichi1936" /> derives it from the
		quasi-postposition <i lang="ain-Latn">ka</i> ‘top, above’ (‘on top of that’ → ‘also’).
		Dialectally, <i lang="ain-Latn">ka</i> appears in Horobetsu, Saru, Chitose, Tokachi, Ishikari,
		and Sakhalin ‹SA›, whereas eastern Hokkaido dialects (Samani, Tokachi, Shiranuka, Kushiro)
		exhibit <i lang="ain-Latn">kay</i> alongside eastern <i lang="ain-Latn">-y</i>-final
		conjunctions (<i lang="ain-Latn">yakkay</i>, <i lang="ain-Latn">korkay</i>), with both
		<i lang="ain-Latn">ka</i> and <i lang="ain-Latn">kay</i> attested in Tokachi
		<Ref k="nakagawa2024" p="322" paren />; <Ref k="nakagawafukazawa2022" p="§8.3" paren />.
	</p>

	<p>
		In affirmative clauses, <i lang="ain-Latn">ka</i> marks an adjunct as included alongside an
		unexpressed or co-occurring counterpart (‘too, also’); when the counterpart is explicitly stated,
		it likewise takes <i lang="ain-Latn">ka</i> <Ref k="refsing1986" p="172–175" paren />. In the
		assertive verbal construction <i lang="ain-Latn">[V] ka ki</i>, <i lang="ain-Latn">ka</i> conveys
		that an event holds contrary to expectation <Ref k="refsing1986" p="174–175" paren />. More
		frequently, <i lang="ain-Latn">ka</i> appears in negative clauses, where it conveys scalar
		exclusion (‘not even, not in the least’) <Ref k="refsing1986" p="173–175" paren />. Before
		negative predicates such as <i lang="ain-Latn">somo ki</i> ‘do not’ and
		<A w="eaykap" gl="cannot" />, <i lang="ain-Latn">ka</i> appears so routinely that its additive
		nuance is often bleached ‹corpus-confirmed› <Ref k="sato2008" p="60" paren /> (<Xr ch="negation-and-polarity" />).
	</p>

	<Ex
		m="seta ka nep ka isam"
		g="dog FOC thing FOC not.exist"
		tr="There was neither a dog nor anything at all."
		cite="nakagawa2024:322–323"
		dial="SAR"
	/>

	<p>
		Alongside <i lang="ain-Latn">ka</i>, Hokkaido Ainu uses the additive particle
		<A w="hem" gl="also, as well" /> and its partially reduplicated counterpart
		<i lang="ain-Latn">hemem</i>. While <i lang="ain-Latn">hem</i> enumerates parallel items neutrally,
		<i lang="ain-Latn">ka</i> carries stronger emotional or scalar force
		<Ref k="sato2008" p="25, 64–65" paren />; <Ref k="nakagawa2024" p="321" paren />. Their
		geographical distribution is complementary: <i lang="ain-Latn">hem</i> is confined almost
		exclusively to Saru and Chitose (where <i lang="ain-Latn">hemem</i> occurs rarely as a stronger
		emphatic variant), whereas <i lang="ain-Latn">hemem</i> is the primary form in Horobetsu (and is
		attested in Shiranuka and Abuta) with essentially the same range of functions as Saru
		<i lang="ain-Latn">hem</i> ‹consensus› <Ref k="nakagawa2024" p="322" paren />;
		<Ref k="sato2008" p="64" paren />. In Chitose, <i lang="ain-Latn">otta</i> also functions as an
		additive particle (‘even, also’) restricted to closely paired items such as ‘man and woman’
		<Ref k="sato2008" p="356, 371" paren />.
	</p>

	<p>
		Alternative and exemplificatory focus is encoded by <A w="he" gl="or, even" />,
		<A w="hene" gl="at least, or, even" />, and the periphrastic <i lang="ain-Latn">ne yakka</i>
		‘even, or’ <Ref k="sato2008" p="61, 63, 351" paren />. <i lang="ain-Latn">he</i> selects one
		alternative from a set of possibilities <Ref k="sato2008" p="63" paren />.
		<i lang="ain-Latn">hene</i> presents an item as an example, coordinates parallel items when
		repeated, or marks the minimum expected threshold (‘at least’), connecting historically to the
		adverb <i lang="ain-Latn">hene</i> ‘incidentally’ <Ref k="refsing1986" p="174" paren />;
		<Ref k="nakagawa2024" p="324" paren />; <Ref k="sato2008" p="61" paren />.
	</p>
</S>

<S t="Restrictive, Scalar, and Emphatic Focus Particles" id="restrictive-scalar-and-emphatic-particles">
	<p>
		Secondary particles (<i lang="ja">huku-joshi</i>; Refsing’s “restrictive postpositions”) attach
		to noun phrases, adverb phrases, case postpositions, nominalizers, and conjunctionalizers without
		altering their external syntactic category ‹consensus› <Ref k="refsing1986" p="79" paren />;
		<Ref k="nakagawa2024" p="319" paren />. When attached to a verb phrase, however, the marked phrase
		cannot function directly as a clause predicate or take a conjunctive particle such as
		<A w="kor" gl="while" /> until verbal status is restored by an auxiliary such as
		<A w="ki" gl="do" /> ‹consensus› <Ref k="nakagawa2024" p="319–320" paren />. Beyond the pan-Ainu
		pair <i lang="ain-Latn">anak(ne)</i> and <i lang="ain-Latn">ka</i>, the inventory of secondary
		particles diverges sharply across dialects, with minimal overlap between Saru and Shizunai
		<Ref k="refsing1986" p="46, 171" paren />.
	</p>

	<p>
		Exclusivity (‘only, just’) is expressed across Hokkaido by <A w="patek" gl="only, just" />
		(Sakhalin <i lang="ain-Latn">pateh</i> ‹SA› <Ref k="murasaki2025" p="52" paren />), which attaches
		to noun phrases, verb phrases, and adverb phrases and exhibits enough syntactic independence to
		stand sentence-initially <Ref k="refsing1986" p="176" paren />;
		<Ref k="sato2008" p="60" paren />; <Ref k="nakagawa2024" p="328" paren />. In western Hokkaido
		(Horobetsu, Saru, Chitose), <i lang="ain-Latn">takup</i> ‘only’ either precedes
		<i lang="ain-Latn">patek</i> when the restricted referent is appraised negatively or occurs
		independently <Ref k="sato2008" p="67–68" paren />; <Ref k="nakagawa2024" p="329" paren />. In
		Shizunai, <i lang="ain-Latn">keray</i> marks exclusivity with added emphasis (‘only, really’),
		primarily after quantity nouns, alongside distributive <i lang="ain-Latn">ranke</i> and limitative
		<i lang="ain-Latn">pakno</i> ‘up to, even’ <Ref k="refsing1986" p="171, 176" paren />.
	</p>

	<Ex
		m="cis patek a=ki kor an=an pe ne ru-we ne a p"
		g="cry only 4.A=do while exist=4.S NMLZ COP track-POSS COP PFV NMLZ"
		tr="(She) was doing nothing but crying, and yet …"
		cite="nakagawa2024:328"
		dial="SAR"
		place="ex. 548"
	/>

	<p>
		Scalar minimum-standard focus (‘at least, even just’) is expressed by
		<A w="poka" gl="at least" /> in western Hokkaido (Horobetsu, Chitose, Saru, Shizunai, Ishikari)
		and <i lang="ain-Latn">pokay</i> in eastern and central regions (Samani, Tokachi, Shiranuka,
		Asahikawa) <Ref k="kindaichi1936" paren />; <Ref k="nakagawa2024" p="329" paren />.
		<i lang="ain-Latn">poka(y)</i> specifies the bare minimum demanded for realization or absent under
		negation, conveying an urgent nuance absent from <i lang="ain-Latn">ne yakka</i>, and cannot
		describe already-realized events ‹consensus› <Ref k="sato2008" p="61, 68" paren />;
		<Ref k="nakagawa2024" p="329" paren />.
	</p>

	<p>
		Several particles encode constituent emphasis or correlate with sentence-final particles:
	</p>
	<ul>
		<li>
			<A w="easir" gl="only then, precisely" /> (‘for the first time, precisely’) and
			<i lang="ain-Latn">amun</i> mark emphasized arguments and adverbials
			<Ref k="shibatani1990" p="38" paren />; <Ref k="sato2008" p="63" paren />.
		</li>
		<li>
			<A w="tap" gl="EMPH" /> follows the focused element and pairs with <A w="ne" gl="be" /> (the
			default) or <A w="an" gl="exist" /> (exclamative) <Ref k="sato2008" p="69" paren />; its
			formal literary counterpart is <i lang="ain-Latn">hetap (ne)</i>
			<Ref k="sato2008" p="64" paren />.
		</li>
		<li>
			<i lang="ain-Latn">ta</i> adds wishful emphasis (‘if only it were…’) and correlates with
			sentence-final <i lang="ain-Latn">oka</i>; <i lang="ain-Latn">tas(i)</i> emphasizes the
			preceding phrase and correlates with sentence-final <i lang="ain-Latn">nek</i>; eastern
			<i lang="ain-Latn">esta</i> (Shizunai) and <i lang="ain-Latn">estap</i> (Tokachi) mean
			‘really, especially’ and frequently correlate with sentence-final <i lang="ain-Latn">ne</i>
			<Ref k="sato2008" p="70" paren />; <Ref k="nakagawa2024" p="330" paren />.
		</li>
		<li>
			In oral literature, <i lang="ain-Latn">konna</i> (and the rare <i lang="ain-Latn">kan</i>)
			follows content-clause formal nouns (<i lang="ain-Latn">ru</i>, <i lang="ain-Latn">sir</i>,
			<i lang="ain-Latn">hum</i>, <i lang="ain-Latn">haw</i>) before expressive verbs in
			<i lang="ain-Latn">-natara</i>, <i lang="ain-Latn">-atki</i>, or
			<i lang="ain-Latn">-rototke</i> <Ref k="sato2008" p="65–66" paren /> (<Xr ch="registers-oral-poetics-and-pragmatics" />).
		</li>
		<li>
			Adverbial <A w="kane" gl="while" /> enters fixed expressions such as
			<i lang="ain-Latn">sekor kane</i>, <i lang="ain-Latn">tapne kane</i>,
			<i lang="ain-Latn">neno kane</i>, and <i lang="ain-Latn">teeta kane</i>, where it was
			originally added for rhythmic and metrical smoothing without emphatic force
			<Ref k="nakagawa2024" p="330–331" paren />.
		</li>
	</ul>

	<table>
		<caption>Topic, focus, and emphatic secondary particles in Hokkaido Ainu (with Sakhalin contrasts)</caption>
		<thead>
			<tr>
				<th>Form(s)</th>
				<th>Function / Semantics</th>
				<th>Syntactic / Pragmatic Notes</th>
				<th>Dialectal Distribution</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">anak</i>, <i lang="ain-Latn">anakne</i></td>
				<td>Topic, contrast, pure emphasis</td>
				<td>Less frequent than Japanese <i lang="ja">wa</i>; resists brand-new entities</td>
				<td>Pan-Hokkaido (Sakhalin <i lang="ain-Latn">neyke</i> ‹SA›)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ka</i> / <i lang="ain-Latn">kay</i></td>
				<td>Inclusive (‘also, even’); scalar NPI (‘not even’)</td>
				<td>High frequency with negation; <i lang="ain-Latn">[V] ka ki</i> assertive</td>
				<td><i lang="ain-Latn">ka</i> W/C/Tokachi/SA; <i lang="ain-Latn">kay</i> East/Tokachi</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">hem</i> / <i lang="ain-Latn">hemem</i></td>
				<td>Neutral additive listing (‘also, as well’)</td>
				<td>Less emotional than <i lang="ain-Latn">ka</i></td>
				<td><i lang="ain-Latn">hem</i> Saru, Chitose; <i lang="ain-Latn">hemem</i> Horobetsu (also Shiranuka, Abuta)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">otta</i></td>
				<td>Additive (‘even, also’)</td>
				<td>Restricted to closely paired items</td>
				<td>Chitose</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">he</i>, <i lang="ain-Latn">hene</i></td>
				<td>Alternative (‘or, even’), exemplificatory, ‘at least’</td>
				<td>Repeated <i lang="ain-Latn">hene</i> coordinates parallel items</td>
				<td>Widespread (Tokachi <i lang="ain-Latn">ene</i>)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">patek</i></td>
				<td>Exclusive (‘only, just’)</td>
				<td>Attaches to NP/VP/AdvP; can stand clause-initially</td>
				<td>Pan-Hokkaido (Sakhalin <i lang="ain-Latn">pateh</i> ‹SA›)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">takup</i></td>
				<td>Exclusive (‘only’) with negative appraisal</td>
				<td>Precedes <i lang="ain-Latn">patek</i> or stands independently</td>
				<td>Western Hokkaido (Horobetsu, Saru, Chitose)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">keray</i></td>
				<td>Emphatic exclusive (‘only, really’)</td>
				<td>Mostly with quantity nouns</td>
				<td>Shizunai</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">poka</i> / <i lang="ain-Latn">pokay</i></td>
				<td>Minimum standard (‘at least’)</td>
				<td>Demanded/unrealized/negative contexts only; urgent</td>
				<td><i lang="ain-Latn">poka</i> West; <i lang="ain-Latn">pokay</i> Samani, Tokachi, Shiranuka, Asahikawa</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">tap</i>, <i lang="ain-Latn">hetap (ne)</i>, <i lang="ain-Latn">easir</i>, <i lang="ain-Latn">tas(i)</i>, <i lang="ain-Latn">ta</i></td>
				<td>Constituent emphasis / mirative-wishful focus</td>
				<td><i lang="ain-Latn">tap</i> + <i lang="ain-Latn">ne/an</i>; <i lang="ain-Latn">ta</i>…<i lang="ain-Latn">oka</i>; <i lang="ain-Latn">tas(i)</i>…<i lang="ain-Latn">nek</i></td>
				<td>Widespread; <i lang="ain-Latn">hetap</i> mainly literary</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">esta</i> / <i lang="ain-Latn">estap</i></td>
				<td>Emphatic (‘really, especially’)</td>
				<td>Frequently correlates with final <i lang="ain-Latn">ne</i></td>
				<td><i lang="ain-Latn">esta</i> Shizunai; <i lang="ain-Latn">estap</i> Tokachi</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">konna</i> (rare <i lang="ain-Latn">kan</i>)</td>
				<td>Literary prototypical-state focus</td>
				<td>After <i lang="ain-Latn">ru/sir/hum/haw</i> before <i lang="ain-Latn">-natara/-atki/-rototke</i></td>
				<td>Oral literature</td>
			</tr>
		</tbody>
	</table>
</S>

<S t="Reference Tracking, Zero Anaphora, and Clause Cohesion" id="reference-tracking-and-zero-anaphora">
	<p>
		Because Hokkaido Ainu indexes speech-act participants and fourth-person referents obligatorily on
		the verb while leaving third-person singular/plural arguments zero-marked
		(<Xr ch="person-marking-and-alignment" />), connected discourse relies heavily on zero anaphora
		for established referents alongside overt topic-marked noun phrases when shifting or contrasting
		participants ‹consensus›. Once an entity is introduced, subsequent clauses omit the full noun
		phrase and track its role through verbal person affixes, possessed formal nouns, and
		clause-linking particles (<Xr ch="clause-linkage-subordination-and-nominalization" />).
	</p>

	<p>
		Clause-chaining particles contribute directly to participant continuity: for instance, two clauses
		linked by <A w="kane" gl="while" /> generally share the same subject, though exceptions occur
		<Ref k="refsing1986" p="251" paren />. In sustained narrative and conversational turns, a single
		topicalized noun phrase marked with <i lang="ain-Latn">anakne</i> can govern a chain of zero-anaphoric
		predicates, while overt object/subject affixes (<i lang="ain-Latn">i=</i>, <i lang="ain-Latn">a=</i>,
		<i lang="ain-Latn">=an</i>, <i lang="ain-Latn">ku=</i>) anchor the discourse perspective across
		clause boundaries:
	</p>

	<Ex
		m="tan-pe topen-pe ne na ekasi ku=kore na"
		g="DEM-NMLZ sweet-NMLZ COP FIN old.man 1SG.A=give FIN"
		tr="This is a sweet. I'll give it to the old man."
		cite="sato2025a:368–369"
		dial="CHI"
	/>

	<Ex
		m="i=erampokiwen i=rewsire wa i=kore"
		g="4.O=pity 4.O=lodge CONJ 4.O=give"
		tr="Take pity on me and give me lodging."
		cite="nakagawa2024:170"
		dial="SAR"
		place="ex. 127"
	/>

	<Ex
		m="a=kor seta anakne i=oyakke oma ka somo ki p ne kusu i=sam ta ukasuy ipe=an"
		g="4.A=have dog TOP 4.O=go.far go even NEG do NMLZ COP because 4.O=vicinity LOC together eat=4.S"
		tr="My dog never went far from me, so we ate together beside each other."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker"
	/>

	<Ex
		m="ku=nukar seta anakne ney ta ne yakka a=nukar seta ne noyne siran"
		g="1SG.A=see dog TOP where LOC COP even 4.A=see dog COP seem exist"
		tr="The dog I saw looked like a dog you would see anywhere."
		cite="ainukoraci1991"
		dial="SAR"
		place="Maruno Kazuko, Ainu Times"
	/>

	<Ex
		m="Seta anakne a=kor ikor ne kusu onne wa isam pakno pirkano kasi a=oyki kuni p ne na"
		g="dog TOP 4.A=have treasure COP PURP die.old CONJ absent until well properly 4.A=care COMP NMLZ COP FIN"
		tr="Dogs are our treasure, so one must care for them well until they die of old age."
		cite="ainukoraci1991"
		dial="SAR"
		place="Kanzaki Masayoshi, Ainu Times"
	/>
</S>

<S t="Reported Discourse and Logophoric Marking" id="reported-discourse-and-logophoricity">
	<p>
		Reported speech in Hokkaido Ainu operates along a tripartite stylistic continuum—Direct Reported
		Discourse (DRD), Semi-Direct Reported Discourse (SRD), and Indirect Reported Discourse
		(IRD)—which function as stylistic options rather than mutually exclusive grammatical rules
		‹consensus› <Ref k="bugaeva2008" paren />. Prosodically, both DRD and SRD exhibit a pause between
		the quote and the quotative index (typically <A w="sekor" gl="QUOT" /> plus a speech verb or
		formal-noun construction such as <i lang="ain-Latn">haw-e-an</i>), whereas IRD lacks this pause
		<Ref k="bugaeva2008" paren />.
	</p>

	<p>
		SRD is pervasive across reported statements, commands, and questions <Ref k="bugaeva2008" paren />.
		In SRD, when the matrix subject is third or second person, coreference with that speaker inside
		the embedded quote is marked by fourth-person (logophoric/indefinite) affixes
		(<i lang="ain-Latn">a=</i>/<i lang="ain-Latn">an=</i> for A, <i lang="ain-Latn">=an</i> for S,
		<i lang="ain-Latn">i=</i> for O, and <i lang="ain-Latn">a=</i>/<i lang="ain-Latn">an=</i> for
		possessor) rather than ordinary first-person <i lang="ain-Latn">ku=</i> / <i lang="ain-Latn">en=</i>,
		while second-person reference remains unshifted from the original speech act ‹consensus›
		<Ref k="bugaeva2008" paren />; <Ref k="bugaeva2012" p="474–475" paren />;
		<Ref k="tamura1972" paren />. In the Saru dialect, the independent pronouns likewise shift from
		colloquial <i lang="ain-Latn">káni</i> (1SG) and <i lang="ain-Latn">cóka</i> (1PL.EXCL) to
		quotative <i lang="ain-Latn">asinúma</i> (4.SG) and <i lang="ain-Latn">aoká</i> (4.PL), while
		other persons remain unchanged <Ref k="tamura1972" p="26" paren />. Outside Saru and closely
		related dialects, a distinct quotative first-person pronoun has not been reported
		<Ref k="sato2004" paren />.
	</p>

	<Ex
		m="asinuma arpa=an kusu ne sekor haw-e-an"
		g="4.SG go.SG=4.S PURP COP QUOT voice-POSS-exist"
		tr="She said, ‘I [self] will go.’"
		cite="bugaeva2008:38"
		dial="SAR"
		place="after Tamura 1972: 377 ex. 9a"
	/>

	<Ex
		m="somo itak=an hi ne sekor haw-e-an=an kor"
		g="NEG speak=4.S NMLZ COP QUOT voice-POSS-exist=4.S while"
		tr="Saying, ‘One does not speak.’"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak"
	/>

	<Ex
		m="tap a=ye katu Piratur sekor a=ye haw-e ne"
		g="now 4.A=say manner Piratur QUOT 4.A=say voice-POSS COP"
		tr="The current way of calling it is ‘Piratur’ — that is what is said."
		cite="nakagawa2024:393"
		dial="SAR"
		place="ex. 778, after Kawamura 1985: 30"
	/>

	<p>
		Pragmatically, speakers use DRD to foreground a speech event and convey immediacy or urgency
		(e.g. ‘going right now’), whereas SRD backgrounds the utterance and unambiguously signals
		quotation <Ref k="tamura1972" p="26" paren />; <Ref k="bugaeva2008" paren />. In colloquial Ainu,
		DRD is dispreferred whenever ordinary first-person forms could be confused with the reporter’s
		own person, making ordinary <i lang="ain-Latn">k(u)=</i> inside third-person speech quotes
		exceptionally rare in Saru <Ref k="tamura1972" paren />; <Ref k="bugaeva2008" paren />. Some
		speakers also produce mixed reports combining logophoric and ordinary first-person markers for
		the same referent within a single quote <Ref k="bugaeva2008" paren />. Logophoric marking is not
		confined to folklore: it is also documented in non-folklore texts of Central Hokkaido Asahikawa
		<Ref k="bugaeva2012" p="476–477" paren />.
	</p>
</S>

<S t="Narrative Viewpoint and Overarching Reported Framing" id="narrative-viewpoint-and-embedded-folklore">
	<p>
		Ainu oral literature—spanning heroic epics (<i lang="ain-Latn">yukar</i>), divine songs
		(<i lang="ain-Latn">kamuy yukar</i>), and prose folktales (<i lang="ain-Latn">uwepeker</i>)—is
		structured as an overarching reported-discourse frame in which the entire story is presented as
		the protagonist’s quoted speech ‹consensus› <Ref k="bugaeva2008" paren />;
		<Ref k="bugaeva2016" paren />; <Ref k="sato2008" p="260" paren />. Consequently, the
		protagonist-narrator is encoded not by colloquial first-person singular <i lang="ain-Latn">ku=</i>,
		but by fourth-person (logophoric) markers (<i lang="ain-Latn">a=/an=</i>,
		<i lang="ain-Latn">=an</i>, <i lang="ain-Latn">i=</i>; Saru pronouns
		<i lang="ain-Latn">asinuma</i>/<i lang="ain-Latn">aoka</i>) ‹consensus›
		<Ref k="tamura1972" p="26" paren />; <Ref k="nakagawa2024" p="178, 552" paren />;
		<Ref k="endo2022" p="§10.2" paren />. Calling Ainu oral literature “first-person narrative”
		therefore reflects translation equivalence rather than grammatical identity
		<Ref k="nakagawa2024" p="552" paren />. By contrast, ritual prayers use ordinary first-person
		affixes because the speaker addresses the deities in their own voice
		<Ref k="nakagawa2024" p="602" paren />.
	</p>

	<Ex
		m="inne topaha i=kesanpa wa arki haw-e as"
		g="large herd 4.O=chase CONJ come.PL voice-POSS arise"
		tr="There arose the sound of a large herd chasing me and coming."
		cite="nakagawa2024:428"
		dial="SAR"
	/>

	<p>
		Hokkaido dialects split sharply on verbal number agreement with a singular logophoric narrator
		‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Western Hidaka (Saru), Chitose, and Horobetsu</strong>: verb stems take
			<em>singular</em> agreement when the fourth-person narrator refers to a single individual
			(e.g. Saru <i lang="ain-Latn">arpa=an</i> ‘I [4] go’), even though Horobetsu combines plural
			pronominal/affixal forms (<i lang="ain-Latn">aokay</i>, <i lang="ain-Latn">an=</i>,
			<i lang="ain-Latn">=an</i>, <i lang="ain-Latn">i=</i>) with singular verb stems
			<Ref k="nakagawa2024" p="178" paren />; <Ref k="bugaeva2008" paren />.
		</li>
		<li>
			<strong>Eastern and Central Hokkaido (and most dialects outside Saru/Chitose/Horobetsu)</strong>:
			logophoric affixes are formally identical to the indefinite person and invariably trigger
			<em>plural</em> verb stems (e.g. <i lang="ain-Latn">paye</i> rather than
			<i lang="ain-Latn">oman</i>) even when referring semantically to a single protagonist
			<Ref k="sato2004" paren />; <Ref k="bugaeva2008" paren />;
			<Ref k="nakagawa2024" p="178" paren />.
		</li>
	</ul>

	<p>
		Narrative viewpoint is not static and may shift within a performance
		<Ref k="nakagawa2024" p="552" paren />. Short DRD turns using <i lang="ain-Latn">ku=</i> occur
		inside SRD-framed <i lang="ain-Latn">uwepeker</i>, Penampe/Panampe tales, and children’s tales for
		key phrases or secondary characters’ dialogue <Ref k="bugaeva2008" paren />;
		<Ref k="nakagawa2024" p="473" paren />, and Ishikari <i lang="ain-Latn">kamuy yukar</i> dialogue
		can alternate between first and fourth person <Ref k="nakagawa2024" p="474" paren />.
	</p>

	<p>
		A major scholarly disagreement concerns the use of exclusive first-person plural markers
		(<i lang="ain-Latn">ci-</i> / <i lang="ain-Latn">-as</i>) in divine songs
		(<i lang="ain-Latn">kamuy yukar</i>) ‹contested›. In Iburi divine songs such as Chiri Yukie’s
		<i lang="ja">Ainu Shin’yōshū</i> and Horobetsu recordings, <i lang="ain-Latn">ci-</i>/<i lang="ain-Latn">-as</i>
		characterizes <i lang="ain-Latn">kamuy yukar</i> while <i lang="ain-Latn">a-</i>/<i lang="ain-Latn">-an</i>
		appears in other genres (with rare exceptions such as a deity using <i lang="ain-Latn">a-</i> in a
		Horobetsu prose tale) <Ref k="sato2004" paren />; <Ref k="endo2022" p="§10.2" paren />. Even in
		Horobetsu (Kannari Matsu) and Chitose/Saru texts, however, pure <i lang="ain-Latn">ci-</i>/<i lang="ain-Latn">-as</i>
		texts are rare: performers typically open in <i lang="ain-Latn">ci-</i>/<i lang="ain-Latn">-as</i>
		(DRD style) and shift into fourth-person <i lang="ain-Latn">a-</i>/<i lang="ain-Latn">-an</i>
		(SRD style), or narrate the entire song in SRD <Ref k="sato2004" paren />;
		<Ref k="bugaeva2008" paren />; <Ref k="sato2008" p="261" paren />;
		<Ref k="nakagawa2024" p="603" paren />. Against Kubodera’s view that first-person plural narration
		represents an archaic stratum preserved outside Saru, <Ref k="nakagawa2024" p="603–604" /> argues
		that <i lang="ain-Latn">kamuy yukar</i> were originally narrated in the fourth person and that
		first-person plural forms were inserted at openings and closings specifically to evoke the
		immediacy of a speaking deity ‹contested›.
	</p>

	<table>
		<caption>Narrative person marking and verbal number agreement across dialects and genres</caption>
		<thead>
			<tr>
				<th>Region / Genre</th>
				<th>Narrator Affixes</th>
				<th>Singular Protagonist Verb Stem</th>
				<th>Notes</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Saru, Chitose (<i lang="ain-Latn">yukar</i>, <i lang="ain-Latn">uwepeker</i>)</td>
				<td><i lang="ain-Latn">a=</i>, <i lang="ain-Latn">=an</i>, <i lang="ain-Latn">i=</i> (<i lang="ain-Latn">asinuma</i>/<i lang="ain-Latn">aoka</i> in Saru)</td>
				<td>Singular</td>
				<td>Occasional <i lang="ain-Latn">ci-</i>/<i lang="ain-Latn">-as</i> at openings</td>
			</tr>
			<tr>
				<td>Horobetsu / Iburi (<i lang="ain-Latn">kamuy yukar</i>)</td>
				<td><i lang="ain-Latn">ci=</i>, <i lang="ain-Latn">=as</i> (often mixed with <i lang="ain-Latn">a=</i>/<i lang="ain-Latn">=an</i>)</td>
				<td>Singular (with <i lang="ain-Latn">a=</i>/<i lang="ain-Latn">=an</i>)</td>
				<td>Genre split: <i lang="ain-Latn">ci-</i> in <i lang="ain-Latn">kamuy yukar</i> vs. <i lang="ain-Latn">a-</i> elsewhere</td>
			</tr>
			<tr>
				<td>Eastern &amp; Central Hokkaido (narrative genres)</td>
				<td><i lang="ain-Latn">an=</i>, <i lang="ain-Latn">=an</i>, <i lang="ain-Latn">i=</i></td>
				<td>Plural (e.g. <i lang="ain-Latn">paye</i>)</td>
				<td>Formally identical to indefinite person</td>
			</tr>
			<tr>
				<td>Ritual prayers (<i lang="ain-Latn">inomi</i> / <i lang="ain-Latn">kamuynomi</i>)</td>
				<td><i lang="ain-Latn">ku=</i>, <i lang="ain-Latn">en=</i> (ordinary 1SG)</td>
				<td>Singular</td>
				<td>Speaker addresses deities directly in own voice</td>
			</tr>
		</tbody>
	</table>
</S>
