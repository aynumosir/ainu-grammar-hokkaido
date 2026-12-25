<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
</script>

<S t="Head-Marking Architecture and Core Paradigm" id="person-marking-architecture">
	<p>
		Hokkaido Ainu is a strongly head-marking language in which core grammatical relations (A, S,
		and O) are obligatorily indexed on the verb by personal affixes, while independent noun phrases
		and pronouns bear no morphological case flagging <Ref k="bugaeva2012" p="472–473" paren />;
		<Ref k="bugaeva2015" p="43" paren />; <Ref k="bugaevakobayashi2022" p="15.2" paren />;
		<Ref k="nakagawa2024" p="163, 169" paren /> ‹consensus›. Unlike Indo-European languages that
		index only subjects, Ainu obligatorily indexes both subject and object on transitive verbs
		within a strict two-argument ceiling: a single verb word can index at most one subject (A or S)
		and one object (O) <Ref k="bugaeva2006" p="186" paren />; <Ref k="bugaeva2015" p="43" paren />;
		<Ref k="sato2023b" paren />; <Ref k="sato2025a" paren />;
		<Ref k="nakagawa2024" p="169" paren /> ‹consensus›.
	</p>

	<p>
		Third-person arguments are uniformly zero-marked (<i lang="ain-Latn">Ø</i> /
		<i lang="ain-Latn">φ-</i>) in all syntactic roles (A, S, and O) and both numbers
		<Ref k="refsing1986" p="29" paren />; <Ref k="shibatani1990" p="26" paren />;
		<Ref k="sato2008" p="111, 120" paren /> ‹consensus›. Consequently, apparent ‘nominative
		conjugation’ of a transitive verb with a single subject prefix is strictly speaking a combined
		subject-object form with a zero third-person object <Ref k="sato2008" p="111" paren />, and a
		bare finite verb lacking both personal affixes and overt nominal arguments is automatically
		interpreted as third person except in imperative clauses <Ref k="refsing1986" paren />. Outside
		the verb, the transitive subject (A) prefix series is identical to the possessor prefix series
		attached to nouns in the affiliative form (e.g., <i lang="ain-Latn">ku-maci</i>,
		<i lang="ain-Latn">a-maci</i>; see <Xr ch="possession-and-affiliative-morphology" />)
		<Ref k="shibatani1990" paren />; <Ref k="bugaeva2016" paren />;
		<Ref k="bugaeva2021poss" paren />; <Ref k="bugaeva2022" p="20.6" paren />, while the objective
		(O) prefix series also attaches to relational nouns and postpositions
		<Ref k="murasaki2025" p="27" paren /> (see
		<Xr ch="pronouns-demonstratives-numerals-and-postpositions" />).
	</p>

	<table>
		<caption>Personal affix paradigm across Hokkaido dialects, Classical Ainu, and Sakhalin</caption>
		<thead>
			<tr>
				<th>Person / Number</th>
				<th>Transitive A (and POSS)</th>
				<th>Intransitive S</th>
				<th>Object O</th>
				<th>Alignment</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>1SG (colloquial)</td>
				<td><i lang="ain-Latn">ku=</i> (<i lang="ain-Latn">k=</i>)</td>
				<td><i lang="ain-Latn">ku=</i> (<i lang="ain-Latn">k=</i>)</td>
				<td><i lang="ain-Latn">en=</i> (Sakh. <i lang="ain-Latn">'en= / in-</i>)</td>
				<td>Nominative-accusative</td>
			</tr>
			<tr>
				<td>1PL.EXCL</td>
				<td><i lang="ain-Latn">ci=</i> (<i lang="ain-Latn">c=</i>)</td>
				<td><i lang="ain-Latn">=as</i></td>
				<td><i lang="ain-Latn">un=</i></td>
				<td>Tripartite</td>
			</tr>
			<tr>
				<td>2SG</td>
				<td><i lang="ain-Latn">e=</i></td>
				<td><i lang="ain-Latn">e=</i></td>
				<td><i lang="ain-Latn">e=</i></td>
				<td>Neutral</td>
			</tr>
			<tr>
				<td>2PL</td>
				<td><i lang="ain-Latn">eci=</i> (Ishikari <i lang="ain-Latn">es=</i>)</td>
				<td><i lang="ain-Latn">eci=</i> (Ishikari <i lang="ain-Latn">es=</i>)</td>
				<td><i lang="ain-Latn">eci=</i> (Ishikari <i lang="ain-Latn">es=</i>)</td>
				<td>Neutral</td>
			</tr>
			<tr>
				<td>3 (SG / PL)</td>
				<td><i lang="ain-Latn">Ø</i></td>
				<td><i lang="ain-Latn">Ø</i></td>
				<td><i lang="ain-Latn">Ø</i></td>
				<td>Neutral (zero)</td>
			</tr>
			<tr>
				<td>4 (1PL.INCL / INDEF / 2HON / LOG)</td>
				<td><i lang="ain-Latn">a=</i> (E./N./Shiz. <i lang="ain-Latn">an=</i>)</td>
				<td><i lang="ain-Latn">=an</i></td>
				<td><i lang="ain-Latn">i=</i></td>
				<td>Tripartite</td>
			</tr>
			<tr>
				<td>Classical / oral-lit. 1 (SG / PL)</td>
				<td><i lang="ain-Latn">a=</i> (<i lang="ain-Latn">an=</i>); <i lang="ain-Latn">kamuy yukar</i> <i lang="ain-Latn">ci=</i></td>
				<td><i lang="ain-Latn">=an</i>; <i lang="ain-Latn">kamuy yukar</i> <i lang="ain-Latn">=as</i></td>
				<td><i lang="ain-Latn">i=</i>; <i lang="ain-Latn">kamuy yukar</i> <i lang="ain-Latn">un=</i></td>
				<td>Tripartite</td>
			</tr>
			<tr>
				<td>Sakhalin 1PL (youth) / 1SG (elder)</td>
				<td><i lang="ain-Latn">'an=</i></td>
				<td><i lang="ain-Latn">='an</i></td>
				<td><i lang="ain-Latn">'i=</i></td>
				<td>Tripartite</td>
			</tr>
		</tbody>
	</table>

	<p>
		In Classical (oral-literature) Ainu, the fourth-person series (<i lang="ain-Latn">a=</i> /
		<i lang="ain-Latn">an=</i>, <i lang="ain-Latn">=an</i>, <i lang="ain-Latn">i=</i>) serves as
		the unmarked first-person protagonist marker for both singular and plural, whereas
		<i lang="ain-Latn">ku=</i> and <i lang="ain-Latn">en=</i> are confined to everyday colloquial
		speech <Ref k="refsing1986" p="215" paren />; <Ref k="shibatani1990" p="24, 54" paren />;
		<Ref k="sato2008" p="247, 261" paren />; <Ref k="sato2016" paren />;
		<Ref k="satoni2022" p="16.4" paren /> ‹consensus›.
	</p>

	<Ex
		m="ku=inkar"
		g="1SG.S=look.around"
		tr="I look around."
		cite="sato2025a:355"
		dial="HK"
	/>

	<Ex
		m="aynu itak k=eramuan wa kusu icen k=eunkeray wa pirka pirka"
		g="Ainu language 1SG.A=understand CONJ because money 1SG.A=receive CONJ good good"
		tr="Because I had learnt Ainu, I was able to receive money, which was very good."
		cite="nakagawa2024:168"
		dial="SAR"
	/>

	<Ex
		m="orwano ku=cise or ta ku=an kor"
		g="then 1SG.POSS=house place LOC 1SG.S=exist while"
		tr="Then, while I was in my house, …"
		cite="nakagawa2024:166"
		dial="ISH"
		place="after Sunazawa Kura 1983: 75"
	/>

	<Ex
		m="eani anakne a=kor son e=ne ruwe ne"
		g="2SG TOP 4.A=have son 2SG.A=COP INFR COP"
		tr="You are indeed my son."
		cite="biratori1969"
		dial="SAR"
		place="Kaizawa Turushino, uwepeker"
	/>
</S>

<S t="First- and Second-Person Singular Affixes" id="first-and-second-person-singular">
	<p>
		The first-person singular displays nominative-accusative alignment: <i lang="ain-Latn">ku=</i>
		indexes both A and S, while <i lang="ain-Latn">en=</i> indexes O (Sakhalin also attests
		<i lang="ain-Latn">in-</i> <Ref k="kindaichi1936" paren />)
		<Ref k="tamura1972" p="18" paren />; <Ref k="bugaeva2006" p="186" paren />;
		<Ref k="bugaeva2008" paren />; <Ref k="sato2008" p="29–32, 120" paren />;
		<Ref k="bugaevakobayashi2022" p="15.2" paren /> ‹consensus›. In Western Hidaka (Saru) and
		Chitose, <i lang="ain-Latn">ku=</i> drops its vowel <i lang="ain-Latn">/u/</i> before
		verb stems beginning with <i lang="ain-Latn">/a, e, o, u/</i>—fusing as
		<i lang="ain-Latn">k=</i> with the initial syllable—but retains <i lang="ain-Latn">ku=</i>
		before consonants and before <i lang="ain-Latn">/i/</i> <Ref k="sato2008" p="25, 30" paren />;
		<Ref k="bugaeva2012" p="468–469" paren />; <Ref k="nakagawa2024" p="33, 166" paren />.
		Pragmatically, <i lang="ain-Latn">ku=</i> and <i lang="ain-Latn">en=</i> belong strictly to
		colloquial speech and concrete personal reference: they never occur in
		<i lang="ain-Latn">yukar</i> epics and are replaced by fourth-person markers in third-party
		quotations or pretended first-person narratives, though speakers retain
		<i lang="ain-Latn">kani</i> and <i lang="ain-Latn">ku=</i> when quoting their own words
		<Ref k="tamura1972" paren />; <Ref k="refsing1986" p="215" paren />. In Sakhalin elder speech,
		<i lang="ain-Latn">'an= / ='an</i> replaces <i lang="ain-Latn">ku=</i> as the first-person
		singular marker <Ref k="murasaki2025" p="27, 86" paren />;
		<Ref k="tangiku2022" p="9.7" paren />.
	</p>

	<p>
		The second-person singular prefix <i lang="ain-Latn">e=</i> and plural prefix
		<i lang="ain-Latn">eci=</i> (Ishikari <i lang="ain-Latn">es=</i>) exhibit neutral alignment,
		marking A, S, and O identically in both colloquial and classical registers
		<Ref k="kindaichi1936" paren />; <Ref k="refsing1986" p="217" paren />;
		<Ref k="shibatani1990" p="24, 26" paren />; <Ref k="bugaeva2006" p="186" paren />;
		<Ref k="sato2008" p="29–32, 120" paren />; <Ref k="bugaevakobayashi2022" p="15.2" paren />
		‹consensus›. Because third-person arguments are zero-marked, a transitive verb bearing a
		single second-person prefix—such as <i lang="ain-Latn">e=kore</i>—is structurally ambiguous
		between ‘you (SG) give it to him/her’ (2SG.A + 3.O) and ‘he/she gives it to you (SG)’
		(3.A + 2SG.O), requiring discourse context for disambiguation
		<Ref k="shibatani1990" p="26" paren />. Socially, plain <i lang="ain-Latn">e=</i> and
		<i lang="ain-Latn">eci=</i> are informal (comparable to Japanese
		<i lang="ja">omae(ra)</i> / <i lang="ja">anta(ra)</i>) rather than socially neutral
		<Ref k="sato2008" p="210" paren />: in Saru, <i lang="ain-Latn">e=</i> is used toward any
		female addressee (mother, older or younger sister) and by a mother to her son or an older
		sister to her younger brother, but is avoided by women addressing other adult men
		<Ref k="tamura1972" p="27–29" paren />. In internal monologue and vivid self-directed speech,
		speakers may also address themselves with <i lang="ain-Latn">e=</i>
		<Ref k="sato2008" p="287" paren />; <Ref k="nakagawa2024" p="183" paren />.
	</p>

	<Ex
		m="nep kameaske ene ne yakkay en=kasuy kun pe an cik pirka hike"
		g="what monster thus COP even 1SG.O=help should NMLZ exist COND good although"
		tr="It would be good if any monster were to help me."
		cite="nakagawa2024:170"
		dial="TOK"
		place="after Takahashi 2007: 63"
	/>

	<Ex
		m="en=epunkine wa en=kore yan"
		g="1SG.O=protect CONJ 1SG.O=give IMP.POL"
		tr="Please protect me."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, Kamuy yukar 4"
	/>

	<Ex
		m="sinen ne e=oman wa e=ray yakun"
		g="alone COP 2SG.S=go CONJ 2SG.S=die COND"
		tr="If you go alone and die, …"
		cite="nakagawa2024:167"
		dial="SHI"
	/>
</S>

<S t="First-Person Plural, Clusivity, and Dialectal Asymmetries" id="first-person-plural-and-clusivity">
	<p>
		In colloquial Hokkaido Ainu (Saru, Chitose, Tokachi, Ishikari), first-person plural reference
		exhibits a clusivity distinction <Ref k="tamura1972" p="18" paren />;
		<Ref k="sato2008" p="29–32, 108" paren />; <Ref k="nakagawa2024" p="165, 175" paren />
		‹consensus›. Exclusive ‘we’ (denoting either simultaneous speakers or, far more commonly, the
		speaker plus third parties on the speaker’s side excluding the addressee, with optional
		pronoun <i lang="ain-Latn">coka utar</i> for a large group <Ref k="tamura1972" p="18" paren />)
		takes the tripartite affix set <i lang="ain-Latn">ci=</i> (A and POSS; eliding to
		<i lang="ain-Latn">c=</i> before stems beginning with <i lang="ain-Latn">/a, e, o, u/</i>,
		not <i lang="ain-Latn">/i/</i> <Ref k="sato2008" p="30" paren />;
		<Ref k="bugaeva2012" p="468–469" paren />; <Ref k="nakagawa2024" p="33" paren />),
		<i lang="ain-Latn">=as</i> (S), and <i lang="ain-Latn">un=</i> (O)
		<Ref k="bugaeva2006" p="185" paren />; <Ref k="sato2008" p="29–32, 108, 223" paren />;
		<Ref k="bugaevakobayashi2022" p="15.2" paren />. Inclusive ‘we’ (speaker + addressee,
		standard in invitations and hortatives <Ref k="nakagawa2024" p="175" paren />) is expressed
		by the fourth-person tripartite set <i lang="ain-Latn">a=</i> (A), <i lang="ain-Latn">=an</i>
		(S), and <i lang="ain-Latn">i=</i> (O), which historically continues the Classical Ainu
		first-person series <Ref k="shibatani1990" paren />; <Ref k="bugaeva2006" p="185" paren />.
		Distinct from personal indexing, homophonous derivational prefixes <i lang="ain-Latn">ci-</i>
		(universal/generic ‘people in general’, as in <i lang="ain-Latn">ci-mi-p</i> ‘clothing’,
		<i lang="ain-Latn">ci-o-ipe-p</i> ‘tableware’, <i lang="ain-Latn">ci-e-ninui-pe</i> ‘pillow’,
		<i lang="ain-Latn">ci-nunuke-i</i> ‘genitals’) and extremely rare <i lang="ain-Latn">un-</i>
		(‘people as object’) occur in lexical nominalization <Ref k="kindaichi1936" paren />;
		<Ref k="sato2008" p="207" paren />.
	</p>

	<p>
		This clusivity analysis is not uniform across dialects or frameworks ‹contested›:
	</p>

	<ul>
		<li>
			<strong>Shizunai (cohesiveness vs. indefiniteness):</strong>
			<Ref k="refsing1986" p="24, 31, 215–217" /> rejects a grammatical inclusive/exclusive
			opposition for Shizunai. Instead, <i lang="ain-Latn">ci- / -as / un-</i> denote a small,
			clearly defined, cohesive group whom the speaker represents, whereas whenever those
			pragmatic conditions are not met—including inclusive reference—the indefinite person
			(<i lang="ain-Latn">an- / -an / i-</i>) is used.
		</li>
		<li>
			<strong>Sakhalin (loss of clusivity):</strong> West Coast Sakhalin (Karafuto) Ainu lacks
			the exclusive markers <i lang="ain-Latn">ci-</i> and <i lang="ain-Latn">-as</i> altogether,
			employing <i lang="ain-Latn">'an=</i> (A) and <i lang="ain-Latn">='an</i> (S) for both
			inclusive and exclusive ‘we’ <Ref k="bugaeva2016" paren />;
			<Ref k="tangiku2022" p="9.7" paren />; <Ref k="murasaki2025" p="9, 27, 84–85, 93" paren />.
			In elder Sakhalin speech and youth-to-elder polite speech, <i lang="ain-Latn">'an= / ='an</i>
			additionally serves as a first-person singular marker <Ref k="tangiku2022" p="9.6–9.7" paren />;
			<Ref k="murasaki2025" p="9, 27, 86, 92–93" paren />.
		</li>
	</ul>

	<p>
		In divine chants (<i lang="ain-Latn">kamuy yukar</i>), the exclusive first-person plural set
		(<i lang="ain-Latn">coka</i>, <i lang="ain-Latn">ci=</i>, <i lang="ain-Latn">=as</i>,
		<i lang="ain-Latn">un=</i>) is used by a single deity protagonist as a genre-specific
		<em>pluralis majestatis</em> (and even outside sung verse in representations of animal/kamuy
		speech, such as the Saru/Chitose owl call <i lang="ain-Latn">pewrep ci=koyki!</i>)
		<Ref k="kindaichi1936" paren />; <Ref k="sato2004" paren />; <Ref k="bugaeva2008" paren />;
		<Ref k="bugaeva2022" p="20.6" paren />; <Ref k="nakagawa2024" p="602" paren /> (see
		<Xr ch="registers-oral-poetics-and-pragmatics" />). When quoting the speech of multiple third
		parties in everyday discourse, speakers almost always shift to quotative fourth-person plural
		<i lang="ain-Latn">=an</i>, with exclusive <i lang="ain-Latn">=as</i> occurring only rarely
		<Ref k="tamura1972" p="26" paren />.
	</p>

	<Ex
		m="kuruma an wa ci=o tek arki=as"
		g="car exist CONJ 1PL.EXCL.A=board then come.PL=1PL.EXCL.S"
		tr="There was a car, and we boarded it and came."
		cite="takahashi2015:206"
		dial="TOK"
	/>

	<Ex
		m="re cup utur ta ar suy an henshû-kaigi or ta unukar=as hi ramma ci=tere wa okay=as"
		g="three month between LOC one time exist editing.meeting place LOC meet=1PL.EXCL.S when always 1PL.EXCL.A=wait CONJ exist.PL=1PL.EXCL.S"
		tr="We always look forward to the monthly editorial meeting where we gather."
		cite="ainukoraci1991"
		dial="SAR"
		place="Hamada Takashi, Ainu Times 40"
	/>

	<Ex
		m="ci=kus awa, un=corpoke ehoyuppa"
		g="1PL.EXCL.A=pass.through CONJ 1PL.EXCL.O=below run.PL"
		tr="When I passed through, they ran beneath me."
		cite="chiri1923"
		dial="HOR"
		place="Chiri Yukie, kamuy yukar 1, line 12"
	/>

	<Ex
		m="eani hem paye=an ro"
		g="2SG also go.PL=4.S HORT"
		tr="Let you and me go too!"
		cite="nakagawa2024:175"
		dial="CHI"
	/>
</S>

<S t="Prefix/Suffix Asymmetry, Detached =an, and Object Indexing" id="prefix-suffix-asymmetry">
	<p>
		Personal affixes display a systematic positional asymmetry between transitive and intransitive
		predicates. All singular subject markers (<i lang="ain-Latn">ku=</i>,
		<i lang="ain-Latn">e=</i>), the second-person plural marker (<i lang="ain-Latn">eci=</i> /
		<i lang="ain-Latn">es=</i>), all transitive subject (A) markers (<i lang="ain-Latn">ci=</i>,
		<i lang="ain-Latn">a=</i> / <i lang="ain-Latn">an=</i>), and all object (O) markers
		(<i lang="ain-Latn">en=</i>, <i lang="ain-Latn">un=</i>, <i lang="ain-Latn">e=</i>,
		<i lang="ain-Latn">eci=</i>, <i lang="ain-Latn">i=</i>) are <em>prefixes</em>. By contrast,
		the first-person plural exclusive and fourth-person intransitive subject (S) markers—
		<i lang="ain-Latn">=as</i> and <i lang="ain-Latn">=an</i>—are <em>suffixes</em> (enclitics)
		following the verb stem (so <i lang="ain-Latn">sini=an</i> ‘we rest’ is grammatical while
		<i lang="ain-Latn">*a=sini</i> is ungrammatical) <Ref k="kindaichi1936" paren />;
		<Ref k="refsing1986" p="140, 215, 218" paren />; <Ref k="sato2008" p="108, 223" paren />;
		<Ref k="bugaevakobayashi2022" p="15.2" paren />; <Ref k="satoni2022" p="16.2" paren />
		‹consensus›. This positional split provides a direct morphological diagnostic separating
		intransitive verbs from transitive verbs and the copula <i lang="ain-Latn">ne</i>.
	</p>

	<p>
		Among all personal markers, the intransitive fourth-person enclitic <i lang="ain-Latn">=an</i>
		exhibits exceptional clitic-like autonomy, reflecting its historical connection with the
		existential verb <i lang="ain-Latn">an</i> <Ref k="tamura1972" p="34" paren />;
		<Ref k="refsing1986" p="218" paren />; <Ref k="nakagawa2024" p="183" paren /> ‹consensus›.
		In Saru and Chitose, adverbial focus particles such as <i lang="ain-Latn">ka</i>,
		<i lang="ain-Latn">anak</i>, or <i lang="ain-Latn">poka</i> can intervene between the verb
		stem and <i lang="ain-Latn">=an</i> in a construction known as <strong>detached person</strong>
		(<i lang="ain-Latn">iperusuy ka =an</i> ‘I am hungry too’), and <i lang="ain-Latn">=an</i>
		alone can be repeated with iterative <i lang="ain-Latn">a</i> in the pattern
		<i lang="ain-Latn">=an a =an a</i> <Ref k="tamura1972" p="34" paren />;
		<Ref k="nakagawa2024" p="183, 307" paren />. Relative to verbal number markers,
		<i lang="ain-Latn">=an</i> sits outside the stem-forming plural suffix
		<i lang="ain-Latn">-pa</i> (<i lang="ain-Latn">iki-pa=an</i>) but inside postverbal plural
		clitics such as Saru <i lang="ain-Latn">pa</i> (<i lang="ain-Latn">iki=an pa</i>) and Shizunai
		<i lang="ain-Latn">ci</i> (<i lang="ain-Latn">hotke=an ci</i>)
		<Ref k="nakagawa2024" p="155, 159" paren />.
	</p>

	<p>
		When both A and O are overtly marked by prefixes on a transitive verb, the subject (A) prefix
		invariably precedes the object (O) prefix, as in <i lang="ain-Latn">a=i=nukar</i> (4.A + 4.O),
		<i lang="ain-Latn">a=un=kore</i> (4.A + 1PL.EXCL.O), or Classical
		<i lang="ain-Latn">a=e=kore</i> (4.A + 2SG.O) <Ref k="kindaichi1936" paren />;
		<Ref k="refsing1986" p="143–144" paren />; <Ref k="shibatani1990" p="26" paren /> ‹consensus›.
		In Iburi (excluding Mukawa) and Ishikari, however, transitive combinations with a first-person
		subject and a second-person object (and Iburi passives such as
		<i lang="ain-Latn">en-kore-an</i>, <i lang="ain-Latn">un-kore-an</i>,
		<i lang="ain-Latn">i-kore-an</i>) employ circumfixal indexing in which O is prefixed and the
		first-person subject (<i lang="ain-Latn">=an</i> or <i lang="ain-Latn">=as</i>) is suffixed
		(<i lang="ain-Latn">e=kore=an</i>, <i lang="ain-Latn">e=kore=as</i>,
		<i lang="ain-Latn">es=kore=as</i>) <Ref k="kindaichi1936" paren />;
		<Ref k="shibatani1990" paren />; <Ref k="nakagawa2024" p="108" paren />.
	</p>

	<p>
		Object indexing makes no formal morphological distinction between direct (accusative) and
		indirect (dative) objects: the same objective prefixes (<i lang="ain-Latn">en=</i>,
		<i lang="ain-Latn">un=</i>, <i lang="ain-Latn">e=</i>, <i lang="ain-Latn">eci=</i>,
		<i lang="ain-Latn">i=</i>) encode accusative patients, dative recipients, or even source/ablative
		arguments depending on the verb’s lexical frame (plus ethical dative uses of
		<i lang="ain-Latn">i-</i> in <i lang="ain-Latn">i-ronronke</i>,
		<i lang="ain-Latn">i-hochirkar</i> <Ref k="kindaichi1936" paren />)
		<Ref k="sato2008" p="100, 119, 121, 148" paren />; <Ref k="bugaeva2012" p="478–479" paren />
		‹consensus›. Because a single verb word can index at most one object, three-place
		(ditransitive) verbs such as <i lang="ain-Latn">kore</i> ‘give’ and
		<i lang="ain-Latn">nukare</i> ‘show’ follow a <strong>secundative</strong> (primary-object)
		pattern: the verbal object slot indexes the human recipient (prioritizing 1st/2nd person),
		leaving no verbal slot for the theme, which surfaces as an unmarked NP or is omitted when
		contextually recoverable <Ref k="shibatani1990" p="34" paren />;
		<Ref k="bugaeva2006" p="188" paren />; <Ref k="sato2008" p="147" paren />;
		<Ref k="sato2023b" paren />; <Ref k="sato2025a" p="368" paren /> ‹consensus›.
	</p>

	<Ex
		m="tane iperusuy ka =an sinki ka =an kor"
		g="now hungry even 4.S tired even 4.S while"
		tr="Now, being hungry and also tired, …"
		cite="nakagawa2024:183"
		dial="CHI"
	/>

	<Ex
		m="nenpoka iki=an pa wa siknu=an wa"
		g="somehow do=4.S PL CONJ survive=4.S CONJ"
		tr="Somehow we managed and survived, and …"
		cite="nakagawa2024:159"
		dial="SAR"
	/>

	<Ex
		m="irwak sinne sorekusu iki-pa=an"
		g="sibling like exactly do-PL=4.S"
		tr="We lived like siblings."
		cite="nakagawa2024:159"
		dial="SAR"
	/>

	<Ex
		m="hoski no hotke=an ci akus"
		g="first ADV sleep=4.S PL then"
		tr="When we slept first, …"
		cite="nakagawa2024:155"
		dial="SHI"
		place="after Okuda 1999"
	/>

	<Ex
		m="sanbyakugojuen a=un=kore hike ka"
		g="350.yen 4.A=1PL.EXCL.O=give although even"
		tr="Although they gave us 350 yen, …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak monologue 2"
	/>

	<Ex
		m="ekasi ku=kore na"
		g="old.man 1SG.A=give FIN"
		tr="I’ll give it to the old man."
		cite="sato2025a:368"
		dial="HK"
	/>

	<Ex
		m="eci=paye tek nean cise oro eci=epa cik anakne"
		g="2PL.S=go.PL CONJ DEM house place.POSS 2PL.A=reach COND TOP"
		tr="When you (plural) go and reach that house, …"
		cite="nakagawa2024:168"
		dial="TOK"
		place="after Sawai 1996: 69"
	/>
</S>

<S t="Local (1↔2) Combinations and the Portmanteau eci=" id="local-combinations-and-eci-portmanteau">
	<p>
		Combinations of a first-person and a second-person argument (1→2 and 2→1) deviate sharply
		from transparent prefix stacking <Ref k="sato2008" p="32, 146–147" paren />;
		<Ref k="bugaeva2012" p="474–475" paren /> ‹consensus›. Across all attested Ainu dialects,
		<i lang="ain-Latn">ku=</i> never occurs in a 1→2 combination (<i lang="ain-Latn">*ku=e=</i>
		is ungrammatical everywhere) <Ref k="nakagawa2024" p="173" paren />;
		<Ref k="bugaeva2022" p="1.4" paren /> ‹consensus›. Instead, in Saru, Chitose, Hidaka, Mukawa,
		and Sakhalin, all four 1→2 combinations—1SG→2SG, 1SG→2PL, 1PL.EXCL→2SG, and 1PL.EXCL→2PL—have
		collapsed into the single inseparable portmanteau prefix <i lang="ain-Latn">eci=</i>,
		homophonous with the second-person plural marker <Ref k="kindaichi1936" paren />;
		<Ref k="shibatani1990" paren />; <Ref k="bugaeva2008" paren />;
		<Ref k="sato2008" p="146" paren />; <Ref k="sato2025a" paren />;
		<Ref k="murasaki2025" p="27, 43" paren /> ‹consensus›.
	</p>

	<table>
		<caption>Local (1↔2) and indefinite transitive indexing across dialects and registers</caption>
		<thead>
			<tr>
				<th>A → O</th>
				<th>Saru / Chitose</th>
				<th>Shizunai / Iburi / Ishikari</th>
				<th>Classical / Sakhalin</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>1SG → 2SG</td>
				<td><i lang="ain-Latn">eci=</i></td>
				<td>Iburi/Ish. <i lang="ain-Latn">e= … =an / =as</i>; Shiz. <i lang="ain-Latn">a=/an= + e=</i></td>
				<td>Class. <i lang="ain-Latn">a=e=</i>; Sakh. <i lang="ain-Latn">an-e-</i></td>
			</tr>
			<tr>
				<td>1SG → 2PL</td>
				<td><i lang="ain-Latn">eci=</i></td>
				<td>Iburi/Ish. <i lang="ain-Latn">eci=/es= … =an / =as</i></td>
				<td>Class. <i lang="ain-Latn">a=eci=</i> (<i lang="ain-Latn">a=ci=</i>); Sakh. <i lang="ain-Latn">an-echi-</i></td>
			</tr>
			<tr>
				<td>1PL.EXCL → 2SG</td>
				<td><i lang="ain-Latn">eci=</i></td>
				<td>Iburi/Ish. <i lang="ain-Latn">e= … =as</i></td>
				<td>—</td>
			</tr>
			<tr>
				<td>1PL.EXCL → 2PL</td>
				<td><i lang="ain-Latn">eci=</i></td>
				<td>Iburi/Ish. <i lang="ain-Latn">eci=/es= … =as</i></td>
				<td>—</td>
			</tr>
			<tr>
				<td>2SG → 1SG / 1PL.EXCL</td>
				<td><i lang="ain-Latn">en=</i> / <i lang="ain-Latn">un=</i> (no <i lang="ain-Latn">*e=en=</i>)</td>
				<td><i lang="ain-Latn">e=en=</i> / <i lang="ain-Latn">e=un=</i> (or <i lang="ain-Latn">en=</i> / <i lang="ain-Latn">un=</i>)</td>
				<td>Class. <i lang="ain-Latn">e=i=</i> (elev. also bare <i lang="ain-Latn">i=</i>)</td>
			</tr>
			<tr>
				<td>2PL → 1SG / 1PL.EXCL</td>
				<td><i lang="ain-Latn">en=</i> / <i lang="ain-Latn">un=</i> (also <i lang="ain-Latn">eci=en=</i> / <i lang="ain-Latn">eci=un=</i>)</td>
				<td><i lang="ain-Latn">eci=en=</i> / <i lang="ain-Latn">eci=un=</i></td>
				<td>Class. <i lang="ain-Latn">eci=i=</i></td>
			</tr>
			<tr>
				<td>4 (INDEF) → 2PL</td>
				<td>Saru <i lang="ain-Latn">a=eci=</i>; Chitose <i lang="ain-Latn">act=</i></td>
				<td>Neutralized with 1→2 in Shizunai</td>
				<td><i lang="ain-Latn">a=eci=</i></td>
			</tr>
			<tr>
				<td>4 (INDEF) → 1 / 4</td>
				<td><i lang="ain-Latn">a=en=</i>, <i lang="ain-Latn">a=un=</i>, <i lang="ain-Latn">a=i=</i></td>
				<td>Shiz. <i lang="ain-Latn">a en / a un</i>; Iburi <i lang="ain-Latn">en-/un-/i-…-an</i></td>
				<td><i lang="ain-Latn">a=i=</i></td>
			</tr>
		</tbody>
	</table>

	<p>
		Outside Saru and Chitose, <i lang="ain-Latn">eci=</i> for 1→2 is often not understood: Iburi
		and Ishikari preserve circumfixal <i lang="ain-Latn">e=V=an / e=V=as</i> and
		<i lang="ain-Latn">eci=/es=V=an / =as</i> <Ref k="kindaichi1936" paren />;
		<Ref k="shibatani1990" paren />; <Ref k="sato2008" p="146" paren />;
		<Ref k="nakagawa2024" p="108" paren />; Shizunai uses <i lang="ain-Latn">a- / an-</i> for any
		first-person A in combined forms, neutralizing 1→2 with 4→2
		<Ref k="refsing1986" p="227" paren />; and Sakhalin uses <i lang="ain-Latn">an-e- / an-echi-</i>
		(with Esutoru adding <i lang="ain-Latn">-an</i> for second-person plurality interacting with a
		first person <Ref k="kindaichi1936" paren />; <Ref k="tangiku2022" p="9.7" paren />). In 2→1
		combinations, Saru and Chitose omit the second-person subject prefix—expressing 2SG→1SG and
		2SG→1PL.EXCL as bare <i lang="ain-Latn">en=</i> and <i lang="ain-Latn">un=</i> (homophonous
		with 3→1; <i lang="ain-Latn">*e=en=</i> is ungrammatical in colloquial Chitose), a suppression
		shared with elevated/poetic <i lang="ain-Latn">i=</i> functioning as a portmanteau ‘you (SG)
		→ me’ (as in <i lang="ain-Latn">iteki i=ye kus ne na</i> ‘do not tell on me’)
		<Ref k="sato2008" p="92, 147, 335–336" paren />; <Ref k="nakagawa2024" p="173" paren />. For
		2PL→1 in Chitose, bare <i lang="ain-Latn">en= / un=</i> likewise occurs alongside explicit
		<i lang="ain-Latn">eci=en= / eci=un=</i> <Ref k="sato2008" p="147" paren />;
		<Ref k="nakagawa2024" p="173" paren />. Indefinite A acting on 2PL O surfaces as
		<i lang="ain-Latn">a=eci=</i> in Saru but contracts to <i lang="ain-Latn">act=</i> in Chitose
		<Ref k="bugaeva2012" p="474–475" paren />, while indefinite A acting on 1st- or 4th-person O
		yields transparent <i lang="ain-Latn">a=en=</i>, <i lang="ain-Latn">a=un=</i>, and
		<i lang="ain-Latn">a=i=</i> <Ref k="tamura1972" p="35" paren />;
		<Ref k="refsing1986" p="227" paren />.
	</p>

	<Ex
		m="nep ka eci=kasuy pe an ya"
		g="something even 1SG.A>2SG.O=help NMLZ exist Q"
		tr="Is there anything I can help you with?"
		cite="nakagawa2024:173"
		dial="SAR"
		place="after Honda 2001: 44"
	/>

	<Ex
		m="a=rehe Ikuresuye sekor a=i=reko"
		g="4.POSS=name Ikuresuye QUOT 4.A=4.O=name"
		tr="I was named Ikuresuye."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7"
	/>
</S>

<S t="The Fourth (Indefinite) Person: Morphology, Dialects, and Functions" id="fourth-person-functions">
	<p>
		The tripartite fourth-person (indefinite) series—<i lang="ain-Latn">a=</i> /
		<i lang="ain-Latn">an=</i> for A and possessor, <i lang="ain-Latn">=an</i> for S, and
		<i lang="ain-Latn">i=</i> for O (homophonous with the antipassive prefix
		<i lang="ain-Latn">i-</i> <Ref k="nam2021" paren />)—is one of the defining grammatical
		categories of Ainu <Ref k="bugaeva2015" p="46" paren />; <Ref k="bugaeva2016" paren />;
		<Ref k="bugaeva2022" p="1.4" paren /> ‹consensus›. Diachronically, <i lang="ain-Latn">an=</i>
		is the older transitive/possessive form (overlapping etymologically with existential
		<i lang="ain-Latn">an</i> <Ref k="refsing1986" p="218" paren />) and survives in formulaic
		verse even in <i lang="ain-Latn">a=</i>-dialects <Ref k="nakagawa2024" p="169" paren />.
		Across Hokkaido, the choice between <i lang="ain-Latn">a=</i> and <i lang="ain-Latn">an=</i>
		is finely stratified by dialect <Ref k="nakagawa2022pos" p="14.4" paren />;
		<Ref k="nakagawa2024" p="168–169" paren /> ‹corpus-confirmed›:
	</p>

	<table>
		<caption>Dialectal distribution of fourth-person A / possessor <i lang="ain-Latn">a=</i> vs. <i lang="ain-Latn">an=</i> <Ref k="nakagawa2024" p="168–169" paren /></caption>
		<thead>
			<tr>
				<th>Dialect / Region</th>
				<th>Primary form</th>
				<th>Conditioning / lexical distribution</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Saru River basin westward (Saru, Chitose, Horobetsu)</td>
				<td><i lang="ain-Latn">a=</i></td>
				<td>Exclusively <i lang="ain-Latn">a=</i> in colloquial speech; <i lang="ain-Latn">an=</i> survives in formulaic verse expressions.</td>
			</tr>
			<tr>
				<td>Tokachi</td>
				<td><i lang="ain-Latn">an=</i> / <i lang="ain-Latn">a=</i></td>
				<td>Phonologically conditioned: <i lang="ain-Latn">an=</i> before unaccented vowel-initial stems; <i lang="ain-Latn">a=</i> elsewhere.</td>
			</tr>
			<tr>
				<td>Shizunai</td>
				<td><i lang="ain-Latn">an=</i> / <i lang="ain-Latn">a=</i></td>
				<td>Both occur without phonological conditioning <Ref k="refsing1986" p="218" paren />.</td>
			</tr>
			<tr>
				<td>Ishikari / Samani</td>
				<td><i lang="ain-Latn">an=</i></td>
				<td><i lang="ain-Latn">an=</i> standard/predominant; <i lang="ain-Latn">a=</i> appears sporadically.</td>
			</tr>
			<tr>
				<td>Shiranuka</td>
				<td><i lang="ain-Latn">an=</i></td>
				<td><i lang="ain-Latn">an=</i> basic; <i lang="ain-Latn">a=</i> occurs chiefly with <i lang="ain-Latn">ye</i> ‘say’ and rarely with <i lang="ain-Latn">e</i>, <i lang="ain-Latn">o</i>, <i lang="ain-Latn">nukar</i>, <i lang="ain-Latn">nise</i>.</td>
			</tr>
		</tbody>
	</table>

	<p>
		Scholars group the polysemy of this single morphological paradigm into four core functions
		<Ref k="bugaeva2012" p="474–475" paren />; <Ref k="bugaeva2014" paren />;
		<Ref k="bugaeva2015" p="46" paren />; <Ref k="bugaeva2022" p="1.4" paren /> (or five when
		splitting narrative protagonist from quoted speaker <Ref k="nakagawa2024" p="175" paren />,
		six in Kindaichi’s inventory <Ref k="refsing1986" p="31" paren />, and a single unified
		indefinite-person category in <Ref k="refsing1986" p="218" />) ‹contested›:
	</p>

	<ol>
		<li>
			<strong>Indefinite / impersonal, passive, and spontaneous:</strong> Because third-person
			forms cannot denote unspecified or generic human agents in Ainu, the fourth person expresses
			‘people, someone, one’ (equivalent to French <i lang="fr">on</i> / German
			<i lang="de">man</i>) <Ref k="kindaichi1936" paren />; <Ref k="nakagawa2024" p="165" paren />.
			It serves as the language’s primary passive/agent-defocusing construction—even with an
			overt, specific agent optionally flagged by ablative <i lang="ain-Latn">or wa</i> (and
			obligatorily when the affecting entity is non-intentional)—as well as spontaneous and
			participial-adjectival derivatives (<i lang="ain-Latn">cip a=nukar</i> ‘a ship is visible’,
			<i lang="ain-Latn">a=okere</i>, <i lang="ain-Latn">a=sitoma</i> ‘dreadful’,
			<i lang="ain-Latn">a=e-p</i> ‘food’, <i lang="ain-Latn">a=mi-p</i> ‘clothing’)
			<Ref k="kindaichi1936" paren />; <Ref k="refsing1986" p="218, 227" paren />;
			<Ref k="shibatani1990" p="56" paren />; <Ref k="sato2008" p="145, 203–204, 303" paren />;
			<Ref k="nakagawa2024" p="177, 428–429" paren /> (see <Xr ch="valency-decreasing-voice" />).
			In pure indefinite-person clauses, no independent pronoun (<i lang="ain-Latn">aoka(y)</i>)
			can appear, intransitive verbs take plural stems, and obligatorily possessed nouns with an
			unspecified possessor take <i lang="ain-Latn">a=</i> on their affiliative form
			(<i lang="ain-Latn">a=teke</i>) <Ref k="tamura1972" p="34" paren />;
			<Ref k="sato2004" paren />; <Ref k="sato2008" p="204" paren />;
			<Ref k="bugaeva2012" p="474–475" paren />; <Ref k="bugaeva2021poss" paren />;
			<Ref k="nakagawa2024" p="177, 231" paren />.
		</li>
		<li>
			<strong>First-person plural inclusive:</strong> Indexes ‘we (including the addressee)’ in
			colloquial speech with plural verb stems, contrasting with exclusive
			<i lang="ain-Latn">ci= / =as / un=</i> <Ref k="bugaeva2006" p="185" paren />;
			<Ref k="nakagawa2024" p="165, 175" paren />.
		</li>
		<li>
			<strong>Second-person honorific:</strong> Serves as a polite address form (singular or
			plural) by defocusing the addressee (see <Xr ch="person-marking-and-alignment" /> below).
		</li>
		<li>
			<strong>Logophoric / semi-direct reported discourse and narrative protagonist:</strong>
			<Ref k="bugaeva2008" /> (building on <Ref k="tamura1972" />) demonstrates that the fourth
			person functions as a dedicated <strong>logophoric</strong> system in embedded semi-direct
			reported discourse (SRD), marking coreferentiality of a second- or third-person original
			speaker with any S, A, O, or possessor participant inside the quote—while remaining
			strictly barred when a speaker quotes their own first-person speech (where
			<i lang="ain-Latn">kani / ku=</i> are retained) <Ref k="tamura1972" paren />;
			<Ref k="bugaeva2008" paren />; <Ref k="nakagawa2024" p="470–472" paren />. Because oral
			folktales (<i lang="ain-Latn">uwepeker</i>, <i lang="ain-Latn">yukar</i>) are framed as
			extended reported discourse, this same logophoric mechanism governs the first-person
			protagonist throughout Ainu oral literature (and in <i lang="ain-Latn">kamuy yukar</i>,
			non-protagonist characters’ embedded speech is likewise cast in logophoric SRD)
			<Ref k="bugaeva2008" paren />; <Ref k="bugaeva2015" p="46" paren />. Logophoric usage is
			attested even in colloquial Central Hokkaido (Asahikawa) <Ref k="bugaeva2008" paren /> and
			in Karafuto quoted/indefinite clauses <Ref k="tangiku2022" p="9.7" paren /> (though
			<Ref k="murasaki2025" p="85" /> notes that conversational Sakhalin lacks a grammaticalized
			fourth-person category).
		</li>
	</ol>

	<p>
		Because fourth-person affixes are inherently neutral for number, number is disambiguated
		dialectally by the verb stem and pronoun: in Saru, Chitose, and Horobetsu, honorific and
		logophoric/narrative uses distinguish singular (<i lang="ain-Latn">asinuma</i> + singular
		verb stem, e.g., <i lang="ain-Latn">ek=an</i> ‘I come’, <i lang="ain-Latn">arpa=an</i> ‘I go’)
		from plural (<i lang="ain-Latn">aoka</i> + plural verb stem, e.g., <i lang="ain-Latn">arki=an</i>,
		<i lang="ain-Latn">paye=an</i>), whereas Eastern and Central Hokkaido dialects—and Shizunai—pair
		<i lang="ain-Latn">an= / =an</i> (and <i lang="ain-Latn">anokay</i>) exclusively with plural
		verb stems regardless of whether the referent is singular or plural
		<Ref k="refsing1986" p="227" paren />; <Ref k="bugaeva2008" paren />;
		<Ref k="endo2022" p="10.3" paren />; <Ref k="nakagawa2022" p="17.3" paren />;
		<Ref k="nakagawafukazawa2022" p="8.4, 8.6" paren />; <Ref k="bugaeva2022" p="20.6" paren />;
		<Ref k="nakagawa2024" p="159, 180, 251" paren /> ‹consensus›.
	</p>

	<Ex
		m="kamuy or wa a=epunkine wa kamuy or wa a=kasuy wa"
		g="god place ABL 4.A=protect CONJ god place ABL 4.A=help CONJ"
		tr="being protected by the gods and helped by the gods, …"
		cite="nakagawa2024:177"
		dial="CHI"
	/>

	<Ex
		m="wen kamuy a=maketa wa a=rayke ru-we ne"
		g="bad god 4.A=defeat CONJ 4.A=kill track-POSS COP"
		tr="The evil kamuy was defeated and killed."
		cite="nakagawa2024:177"
		dial="CHI"
	/>

	<Ex
		m="tapan kina a=e p ne toan kina somo a=e p ne"
		g="DEM.PROX plant 4.A=eat NMLZ COP DEM.DIST plant NEG 4.A=eat NMLZ COP"
		tr="This plant is one that people eat; that plant is one that people do not eat."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 14"
	/>

	<Ex
		m="sinrit or ta arpa=an ka somo ki ruwe ne"
		g="ancestors place LOC go=4.S FOC NEG do INFR COP"
		tr="I did not go to my ancestors."
		cite="biratori1969"
		dial="SAR"
		place="Kaizawa Turushino, uwepeker"
	/>

	<Ex
		m="ratcitara hosipi=an yakka a=uni un tunasno hosipi=an pe ne kusu"
		g="slowly return=4.S CONC 4.POSS=home ALLAT quickly return=4.S NMLZ COP because"
		tr="Although I returned slowly, because I was able to return home quickly, …"
		cite="nakagawa2024:167"
		dial="SAR"
		place="singular Saru narrator"
	/>

	<Ex
		m="a=ye wa anun katkemat a=nure sekor a=ye acapo hawean kor"
		g="4.A=say CONJ other lady 4.A=tell QUOT 4.A=say uncle say while"
		tr="“I will tell it and let another lady hear it,” the uncle said."
		cite="nakagawa2024:179"
		dial="SAR"
		place="after Tamura 1984: 22"
	/>

	<Ex
		m="sekor a=onaha a=unuhu haweoka kor i=kimatekka hine"
		g="QUOT 4.POSS=father 4.POSS=mother say.PL CONJ 4.O=encourage CONJ"
		tr="Saying so, my father and my mother encouraged me on and then …"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker"
	/>

	<Ex
		m="sunku tono mat i=kaopiwki wa i=kore"
		g="Sunku lord wife 4.O=help CONJ 4.O=give"
		tr="Help me and take care of me, wife of the lord of Sunku."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 8 (part 1)"
	/>

	<Ex
		m="i=erampokiwen i=rewsire wa i=kore"
		g="4.O=pity 4.O=lodge CONJ 4.O=give"
		tr="Take pity on me and give me lodging."
		cite="nakagawa2024:170"
		dial="SAR"
	/>
</S>

<S t="Honorific Second-Person Usage and Register Variation" id="fourth-person-honorific-pragmatics">
	<p>
		Respectful second-person reference in Hokkaido Ainu relies on defocusing the addressee through
		fourth-person morphology (<i lang="ain-Latn">a= / =an / i=</i>, pronoun
		<i lang="ain-Latn">aoka(y)</i>) and verbal plurality <Ref k="refsing1986" p="218" paren />;
		<Ref k="sato2008" p="30, 32, 210–211" paren />; <Ref k="nakagawa2024" p="176" paren />
		‹consensus›. When the fourth person is used as a second-person honorific, the verb takes its
		plural stem (e.g., <i lang="ain-Latn">arki=an</i>) even when addressing a single individual
		<Ref k="tamura1972" p="28" paren />; <Ref k="sato2008" p="211" paren />;
		<Ref k="nakagawa2024" p="176" paren />. Pragmatically, this usage is narrower than Japanese
		<i lang="ja">anata</i> and strongly governed by gender and kinship: in Saru, an adult woman
		uses the fourth-person honorific toward any adult man (husband, father, elder brother, or
		stranger regardless of social standing), with the specific kinship exceptions that a mother
		addressing her son and an older sister addressing her younger brother continue to use plain
		second-person <i lang="ain-Latn">e=</i>; female-to-female address (including daughter to
		mother and younger to older sister) likewise uses <i lang="ain-Latn">e=</i>, and men rarely
		use fourth-person honorifics except sparingly to other men <Ref k="tamura1972" p="28–29" paren />;
		<Ref k="sato2008" p="133, 211" paren />; <Ref k="nakagawa2024" p="176" paren />. In prayers to
		<i lang="ain-Latn">kamuy</i>, both fourth-person honorifics and ordinary second-person
		<i lang="ain-Latn">e=</i> occur depending on the deity and ritual context
		<Ref k="nakagawa2024" p="176" paren />.
	</p>

	<p>
		When a first-person subject acts on an honorific second-person object, <Ref k="kindaichi1936" />
		reports <i lang="ain-Latn">ku=i=</i> (1SG→2HON), <i lang="ain-Latn">ci=i=</i> (1PL.EXCL→2HON),
		and Iburi <i lang="ain-Latn">i=…=as</i>; for Chitose, however, <Ref k="sato2008" p="147, 212" />
		observes that <i lang="ain-Latn">*ku-i-</i> is not a productive personal combination
		(<i lang="ain-Latn">*ku-i-kore</i> is ungrammatical), and isolated forms such as
		<i lang="ain-Latn">ku-i-kusa</i> ‘I ferry you across’ are lexically restricted derivational
		formations ‹contested›. Dialectal elaboration of honorific tiers varies considerably: Tokachi
		(Obihiro) distinguishes grammatically plural singular-addressee <i lang="ain-Latn">anokay</i>
		from plural-addressee <i lang="ain-Latn">anutari</i> <Ref k="nakagawa2024" p="530" paren />;
		Ishikari maintains a two-tier system using second-person plural (<i lang="ain-Latn">es=</i> /
		<i lang="ain-Latn">esokay</i>) as an ordinary honorific (woman to an ordinary man) and the
		fourth person (<i lang="ain-Latn">an=</i> / <i lang="ain-Latn">anokay</i>) as the highest
		honorific (wife to husband), whereas Saru <i lang="ain-Latn">ecioka</i> lacks any honorific
		value <Ref k="tamura1972" p="30" paren />; <Ref k="nakagawa2024" p="530" paren />; Shizunai
		subsumes honorific <i lang="ain-Latn">an-</i> under the indefinite person and prefers status
		nouns over personal affixes <Ref k="refsing1986" p="24, 218" paren /> ‹contested›; and in
		Karafuto (Sakhalin), younger speakers addressing elders use <i lang="ain-Latn">an- / -an</i>
		as a deferential first-person singular <Ref k="tangiku2022" p="9.7" paren />. For third-person
		deference in the colloquial register, <Ref k="kindaichi1936" /> additionally documents verbal
		<i lang="ain-Latn">-pa</i> (SG) and <i lang="ain-Latn">-pa-pa</i> (PL) (e.g.,
		<i lang="ain-Latn">itak-pa</i>, <i lang="ain-Latn">itak-pa-pa</i>).
	</p>

	<Ex
		m="hunak wa arki=an ru-we an"
		g="where ABL come.PL=4.S track-POSS exist"
		tr="Where have you come from?"
		cite="nakagawa2024:176"
		dial="CHI"
		place="woman addressing an adult man"
	/>
</S>

<S t="Mixed Alignment, Non-Configurationality, and Argument Realization" id="alignment-and-argument-realization">
	<p>
		Verbal person indexing in Hokkaido Ainu displays a typologically striking three-way alignment
		split conditioned purely by person and number <Ref k="bugaeva2006" p="185–186" paren />;
		<Ref k="bugaeva2008" paren />; <Ref k="bugaeva2022" p="1.4" paren /> ‹consensus›:
	</p>

	<ul>
		<li>
			<strong>Tripartite alignment (A ≠ S ≠ O):</strong> First-person plural exclusive
			(<i lang="ain-Latn">ci=</i> vs. <i lang="ain-Latn">=as</i> vs. <i lang="ain-Latn">un=</i>)
			and fourth person (<i lang="ain-Latn">a= / an=</i> vs. <i lang="ain-Latn">=an</i> vs.
			<i lang="ain-Latn">i=</i>).
		</li>
		<li>
			<strong>Nominative-accusative alignment (A = S ≠ O):</strong> First-person singular
			(<i lang="ain-Latn">ku=</i> vs. <i lang="ain-Latn">en=</i>).
		</li>
		<li>
			<strong>Neutral alignment (A = S = O):</strong> Second-person singular
			(<i lang="ain-Latn">e=</i>), second-person plural (<i lang="ain-Latn">eci=</i> /
			<i lang="ain-Latn">es=</i>), and third person (<i lang="ain-Latn">Ø</i>).
		</li>
	</ul>

	<p>
		Unlike split-intransitive (active-stative) languages, Hokkaido Ainu draws no alignment split
		between agentive and patientive/experiential intransitives: controllable motion verbs
		(<i lang="ain-Latn">arpa</i> ‘go’) and uncontrollable experiential or patientive verbs
		(<i lang="ain-Latn">sesek</i> ‘be hot’, <i lang="ain-Latn">merayke</i> ‘feel cold’,
		<i lang="ain-Latn">mom</i> ‘drift’) select the exact same S markers
		(<i lang="ain-Latn">ku=</i>, <i lang="ain-Latn">=an</i>) ‹corpus-confirmed›. Meanwhile, the
		co-occurrence of Sakhalin <i lang="ain-Latn">-hci / -hcin</i> with second-person plural
		<i lang="ain-Latn">eci=</i> (<i lang="ain-Latn">eciokaya-hcin naa eci=paye-hci-hi</i>)
		confirms that Sakhalin <i lang="ain-Latn">-hci</i> is a general plural marker rather than a
		third-person plural affix <Ref k="murasaki1979" p="52" paren />;
		<Ref k="nakagawa2024" p="155" paren />.
	</p>

	<p>
		In syntactic theory, <Ref k="sato2023b" /> and <Ref k="sato2025a" /> analyze Ainu as a
		pronominal-argument (head-marking) language: personal affixes—including the zero third-person
		prefix <i lang="ain-Latn">φ-</i>—directly satisfy the verb’s core argument slots, so a bare
		inflected verb constitutes a grammatically complete clause, while overt independent noun
		phrases and pronouns are optional coreferential elements standing outside the verbal nucleus
		(see also <Xr ch="simple-clauses-copulas-and-existentials" />) ‹consensus›. Consequently,
		arguments recoverable from discourse—including subjects, objects, and causees in transitive
		causatives—are routinely omitted without pronoun insertion
		<Ref k="bugaeva2006" p="186" paren />; <Ref k="bugaeva2014" paren />;
		<Ref k="bugaeva2015" p="56" paren />; <Ref k="nakagawa2022pos" p="14.6" paren />;
		<Ref k="nakagawa2024" p="362" paren />.
	</p>

	<p>
		Two structural consequences follow from this architecture. First, whenever a referent is
		expressed as an overt lexical noun phrase—even if semantically indefinite (such as
		<i lang="ain-Latn">nen</i>) or referring to the speaker—the verb takes zero third-person
		agreement rather than a speech-act-participant affix <Ref k="nakagawa2024" p="182" paren />
		(and zero-place ambient predicates such as <i lang="ain-Latn">mean</i> or
		<i lang="ain-Latn">apto as</i> take no person index at all). Second, because core NPs carry no
		case flagging and third-person arguments are zero-marked on the verb, clauses with two
		third-person participants rely strictly on SOV constituent order (and semantic plausibility)
		to distinguish A from O <Ref k="refsing1986" paren />; <Ref k="shibatani1990" p="22" paren />
		‹consensus›.
	</p>

	<Ex
		m="Sapporo or un ku=arpa ka somo ki; ku=sesek humi!"
		g="Sapporo place ALLAT 1SG.S=go also NEG do 1SG.S=be.hot INTERJ"
		tr="I won’t go to Sapporo; I’m hot!"
		cite="nakamoto2009"
		dial="CHI"
		place="CD Express Ainugo"
	/>

	<Ex
		m="mean cuk ne pe merayke=an ka somo ki no"
		g="be.cold.weather autumn COP NMLZ feel.cold=4.S FOC NEG do ADV"
		tr="It was a cold autumn, but I did not feel cold."
		cite="nakagawa2024:130"
		dial="SAR"
		place="after Kayano 1974a"
	/>

	<Ex
		m="rir-tursere=an kor mom=an ru-we ene an hi ne hine"
		g="wave-roll=4.S while flow=4.S track-POSS thus exist NMLZ COP CONJ"
		tr="I was rolled by the waves and drifted along, and so …"
		cite="nakagawa2024:490"
		dial="CHI"
	/>

	<Ex
		m="tane anak apto as patek ki ruwe ne"
		g="now TOP rain fall only do INFR COP"
		tr="Now it only rains."
		cite="ainukoraci1991"
		dial="SAR"
		place="Kanzaki Masayoshi, Ainu Times 23"
	/>

	<Ex
		m="kamuy aynu rayke"
		g="bear human kill"
		tr="The bear killed the man."
		cite="shibatani1990:22"
		dial="HK"
	/>

	<Ex
		m="aynu kamuy rayke"
		g="human bear kill"
		tr="The man killed the bear."
		cite="shibatani1990:22"
		dial="HK"
	/>

	<Ex
		m="cep a=koyki"
		g="fish 4.A=catch"
		tr="We catch fish."
		cite="sato2025a:363"
		dial="HK"
	/>

	<Ex
		m="eciokaya-hcin naa eci=paye-hci-hi nee nanko"
		g="2PL-PL still 2PL.S=go.PL-PL-NMLZ COP probably"
		tr="You people must have gone too."
		cite="murasaki1979:52"
		dial="SA"
	/>
</S>
