<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
	import ApplicativeStats from '$lib/grammar/components/ApplicativeStats.svelte';
</script>

<S t="Overview of Valency-Increasing Morphology" id="overview">
	<p>
		Valency increase in Hokkaido Ainu is carried by two asymmetric morphological systems: suffixal
		causatives and prefixal applicatives (<Xr ch="verb-structure-and-plurality" />). Both operations
		increase verbal arity by one (+1), converting one-argument intransitive verbs into bivalent
		transitives and bivalent transitives into trivalent double-object verbs
		<Ref k="shibatani1990" p="48, 66–68" paren />
		<Ref k="bugaeva2006" p="188" paren />
		<Ref k="sato2008" p="243" paren />
		<Ref k="nakagawa2024" p="137, 193, 200" paren /> ‹consensus›. Causatives introduce a new causer
		subject (A) and demote the base subject (S or A) to a causee object (O), whereas applicatives
		preserve the base subject (S = A) and promote a peripheral or thematic participant to direct
		object status. Alongside these valency-increasing markers stands the indefinite causative suffix
		<i lang="ain-Latn">-yar / -ar</i>, which introduces a causer subject while eliminating the
		causee, leaving overall arity unchanged (0) <Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="367, 432" paren />.
	</p>

	<table>
		<caption>Causative and applicative markers in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th scope="col">Marker</th>
				<th scope="col">Position</th>
				<th scope="col">Arity</th>
				<th scope="col">Productivity</th>
				<th scope="col">Primary function</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-re / -e / -te</i></td>
				<td>Suffix (slots V, VI)</td>
				<td>+1</td>
				<td>Productive</td>
				<td>Direct and indirect causative (coercive, permissive)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ke</i>, <i lang="ain-Latn">-ka</i></td>
				<td>Suffix (slot V)</td>
				<td>+1</td>
				<td>Non-productive (closed set)</td>
				<td>Direct causative / lexical transitivizer</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-yar / -ar</i></td>
				<td>Suffix</td>
				<td>0</td>
				<td>Productive</td>
				<td>Indefinite causative (causee suppressed)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">e-</i></td>
				<td>Prefix</td>
				<td>+1</td>
				<td>High</td>
				<td>Instrumental, content/topic, purpose, theme, location</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ko-</i></td>
				<td>Prefix</td>
				<td>+1</td>
				<td>High</td>
				<td>Goal/direction, addressee/recipient, adversative, comitative</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">o-</i></td>
				<td>Prefix</td>
				<td>+1</td>
				<td>Low (mostly verse)</td>
				<td>Location, place-goal, ablative/circumstantial</td>
			</tr>
		</tbody>
	</table>
</S>

<S t="Productive and Non-Productive Morphological Causatives" id="morphological-causatives">
	<p>
		The productive morphological causative suffix exhibits three phonologically conditioned
		allomorphs: <i lang="ain-Latn">-re</i> after vowels, <i lang="ain-Latn">/y/</i>, and <i
			lang="ain-Latn">/w/</i
		>; <i lang="ain-Latn">-e</i> after <i lang="ain-Latn">/r/</i> (e.g., <i lang="ain-Latn">kar</i>
		‘make’ → <i lang="ain-Latn">kar-e</i>, <i lang="ain-Latn">nukar</i> ‘see’ → <i lang="ain-Latn"
			>nukar-e</i
		> ‘show’); and <i lang="ain-Latn">-te</i> after other consonants (<i lang="ain-Latn"
			>p, t, k, s, m, n</i
		>) <Ref k="shibatani1990" p="48" paren />
		<Ref k="sato2008" p="235–237" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="nakagawa2024" p="200" paren /> ‹consensus›. When attached to monosyllabic stems, <i
			lang="ain-Latn">-re / -te / -e</i
		> leaves pitch accent on the stem syllable rather than shifting it rightward (<Xr
			ch="prosody-and-pitch-accent"
		/>) <Ref k="nakagawa2024" p="53" paren />. Avalent meteorological verbs with incorporated
		subjects reject productive causativization <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>

	<Ex
		m="matkaci sinot"
		g="girl play"
		tr="The girl played."
		cite="nakagawa2024:431"
		dial="SAR"
		place="Nakagawa ex. 954, after Tamura 1984"
	/>

	<Ex
		m="hapo matkaci sinot-te"
		g="mother girl play-CAUS"
		tr="Mother made the girl play."
		cite="nakagawa2024:431"
		dial="SAR"
		place="Nakagawa ex. 954′"
	/>

	<Ex
		m="hapo en=sinot-te"
		g="mother 1SG.O=play-CAUS"
		tr="Mother made me play."
		cite="nakagawa2024:431"
		dial="SAR"
		place="Nakagawa ex. 955"
	/>

	<Ex
		m="i=teke uk hine i=ahun-te ruwe ne akus"
		g="4.O=hand take CONJ 4.O=enter-CAUS track-POSS COP then"
		tr="He took my hand and brought me inside."
		cite="nakagawa2024:202"
		dial="SAR"
		place="Nakagawa ex. 197"
	/>

	<p>
		When a causative is formed from an intransitive verb with a lexical number distinction (<Xr
			ch="verb-structure-and-plurality"
		/>), verbal plurality agrees with the original intransitive subject—now the causee object—rather
		than with the causer subject <Ref k="nakagawa2022" p="17.3, 17.4" paren />. In combination with
		plural morphology, the suffix <i lang="ain-Latn">-pa</i> precedes the causative suffix (<i
			lang="ain-Latn">a=hopun-pa-re</i
		>, <i lang="ain-Latn">kor-pa-re</i>), whereas the plural auxiliary <i lang="ain-Latn">pa</i>
		follows it (<i lang="ain-Latn">a=se-re pa</i>, <i lang="ain-Latn">kor-e pa</i>)
		<Ref k="nakagawa2024" p="156, 159" paren />.
	</p>
	<p>
		Semantically, <i lang="ain-Latn">-re/-e/-te</i> derives both direct causatives (from
		non-derived property/state verbs, <i lang="ain-Latn">i-</i> antipassives, lexicalized
		reflexives, <i lang="ain-Latn">he-/ho-</i> body-movement verbs, and transitives with
		non-agentive subjects) and indirect causatives (from agentive intransitives, object-incorporating
		intransitives, and transitives) <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.6" paren />. Whether <i lang="ain-Latn">-re/-e/-te</i>
		encompasses permissive causation is slightly contested ‹contested›: Tamura (Fukuda 2001, cited
		in <Ref k="bugaeva2014" />) restricts it to coercive causation regardless of causee volition,
		whereas Satō and Bugaeva document both coercive and permissive readings
		<Ref k="sato2008" p="237" paren />
		<Ref k="bugaeva2014" paren />.
	</p>
	<p>
		A second analytical division concerns the non-productive suffixes <i lang="ain-Latn">-V</i>, <i
			lang="ain-Latn">-ke</i
		>, and <i lang="ain-Latn">-ka</i
		> ‹contested›. Traditional grammars treat only <i lang="ain-Latn">-re/-e/-te</i> and <i
			lang="ain-Latn">-yar/-ar</i
		> as causatives, classifying <i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ke</i>, and <i
			lang="ain-Latn">-ka</i
		> as lexical transitivizers; Bugaeva demonstrates that all three share the syntax and direct-causative
		semantics of causatives, forming a closed set of 158 items in her 387-verb sample: <i
			lang="ain-Latn">-V</i
		> (111 items, process/state verbs and bound roots), <i lang="ain-Latn">-ka</i> (38 items,
		spontaneous processes or internal states, plus motion verbs such as <i lang="ain-Latn"
			>rikin-ka</i
		> ‘raise’), and <i lang="ain-Latn">-ke</i> (9 items, strictly one-argument processes/states and
		singular motion verbs matching plural <i lang="ain-Latn">-te</i>)
		<Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="nakagawa2024" p="149, 201–202" paren />. Both <i lang="ain-Latn">-ka</i> and <i
			lang="ain-Latn">-ke</i
		> attach only to stems of two or more syllables, and <i lang="ain-Latn">-ka</i> is noticeably
		more common in Northeastern Hokkaido and Sakhalin than in Southwestern Hokkaido, where <i
			lang="ain-Latn">-re/-e/-te</i
		> is progressively replacing it as the default causative marker
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>

	<Ex
		m="un=ipe-re wa i=kore kur un=osura noyne sioran"
		g="1PL.EXCL.O=eat-CAUS CONJ 4.O=give person 1PL.EXCL.O=abandon like seem"
		tr="The person who had fed us then abandoned us, it seemed."
		cite="ainukoraci1991"
		dial="SAR"
		place="Hamada Takashi, ‘pon cape asiknep’; Ainu Times no. 24, p. 3 [ainu-times/024/3#3]"
	/>
</S>

<S t="Causee Marking, Double Causatives, and Analytical Strategies" id="causee-double-analytical">
	<p>
		Causativizing a bivalent transitive verb with <i lang="ain-Latn">-V</i>, <i lang="ain-Latn"
			>-ka</i
		>, or <i lang="ain-Latn">-re/-e/-te</i> retains the original base object (O) and turns the
		original subject (A) into a causee object (O<sub>c</sub>), yielding a trivalent double-object
		construction with two unmarked objects <Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›. Causativizing a three-place
		verb produces a four-place construction, though such verbs are rare
		<Ref k="refsing1986" p="141–142" paren />
		<Ref k="bugaeva2014" paren />. In actual discourse, two overt object NPs rarely co-occur:
		whichever object is topical or contextually recoverable—frequently the causee—is omitted
		<Ref k="bugaeva2014" paren />.
	</p>
	<p>
		Causee objects display a clear behavioral split governed by directness and affectedness
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren /> ‹consensus›:
	</p>
	<ul>
		<li>
			In direct causatives formed with <i lang="ain-Latn">-ka</i> or <i lang="ain-Latn"
				>-re/-e/-te</i
			>, a non-referential causee can be backgrounded by antipassive <i lang="ain-Latn">i-</i> or
			by noun incorporation (producing an intransitive causative verb).
		</li>
		<li>
			In direct causatives formed with <i lang="ain-Latn">-V</i> or <i lang="ain-Latn">-ke</i>,
			high affectedness blocks both antipassivization and noun incorporation of the causee.
		</li>
		<li>
			In indirect causatives, the causee is animate and high in referentiality and can never be
			incorporated or antipassivized, although both operations remain available for the base verb’s
			original object.
		</li>
	</ul>
	<p>
		Hokkaido Ainu also allows <strong>double causatives</strong>: the productive suffix <i
			lang="ain-Latn">-re/-e/-te</i
		> occupies two distinct template slots—slot (V) for direct causation/transitivization and slot
		(VI) for secondary indirect causation—allowing <i lang="ain-Latn">-re/-e/-te</i> to stack onto
		direct causatives in <i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ke</i>, or <i
			lang="ain-Latn">-re/-e/-te</i
		> <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›.
	</p>

	<Ex
		m="a=e=tuy-e-re"
		g="4.A=2SG.O=cut-TRVZ-CAUS"
		tr="I made you cut the grapevines."
		cite="bugaevakobayashi2022:§4.1.2"
		dial="SAR"
		place="Nakagawa corpus K7803233UP.144; Handbook ex. 6c"
	/>

	<Ex
		m="a=omarere akusu sonno ka oripak pe ne kusu"
		g="4.A=put.in-CAUS-CAUS CONJ really FOC be.polite NMLZ COP because"
		tr="I had [her] put [it] away, and since she is truly a courteous person —"
		cite="biratori1969"
		dial="SAR"
		place="Kaizawa Turushino, uwepeker ‘Kikipo Cicipor Ukoysoytak Hi Anu’ [biratori/005/008#82]"
	/>

	<p>
		Because morphological causativization with <i lang="ain-Latn">-re/-e/-te</i> covers both direct
		and indirect (coercive and permissive) causation productively, Hokkaido Ainu has no primary
		grammaticalized bi-clausal analytical causative rivaling the synthetic suffix. Where
		periphrastic multi-verb or nominalized constructions appear in the causative/benefactive domain,
		they serve specialized discourse, contact, or metrical functions: late speakers increasingly
		adopted the serial benefactive <i lang="ain-Latn">wa kore</i> (modelled on Japanese <i
			lang="ja">-te kureru</i
		>) in place of <i lang="ain-Latn">ko-</i> applicatives <Ref k="bugaeva2012" paren />, while oral
		literature uses nominalized verb-object periphrasis and five-syllable <i lang="ain-Latn">ci-</i>
		+ causative templates for stylistic and metrical expansion (<Xr
			ch="registers-oral-poetics-and-pragmatics"
		/>) <Ref k="sato2008" p="91" paren />
		<Ref k="nakagawa2024" p="590–591" paren />.
	</p>
</S>

<S t="Indefinite Causative -yar / -ar" id="indefinite-causative">
	<p>
		The indefinite causative suffix appears as <i lang="ain-Latn">-ar</i> after <i lang="ain-Latn"
			>/r/</i
		> and <i lang="ain-Latn">-yar</i> after all other segments
		<Ref k="nakagawa2024" p="201" paren /> ‹consensus›. Unlike <i lang="ain-Latn">-re/-e/-te</i>,
		it is valency-preserving (arity 0): it introduces a causer as the new grammatical subject while
		completely suppressing the causee, which can neither surface as an NP nor be indexed by a
		personal affix <Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />
		<Ref k="nakagawa2024" p="367, 432" paren />. Pragmatically, <i lang="ain-Latn">-yar / -ar</i> is
		employed whenever the speaker wishes to leave the intermediary or causee unspecified
		<Ref k="refsing1986" paren />. Thus an intransitive base such as <i lang="ain-Latn">ipe</i>
		‘eat’ remains intransitive in <i lang="ain-Latn">ipe-yar=an</i> ‘let us have [them] eat’, and a
		transitive base such as <i lang="ain-Latn">nu</i> ‘hear’ remains bivalent in <i lang="ain-Latn"
			>ku=nu-yar</i
		> ‘I made it known / had [someone] hear it’.
	</p>

	<Ex
		m="a=en=kopisi p anakne opitta ku=ye wa ku=nu-yar"
		g="4.A=1SG.O=ask NMLZ TOP all 1SG.A=say CONJ 1SG.A=hear-CAUS"
		tr="Everything I was asked I told in full — I made it all known."
		cite="nakagawa2024:432"
		dial="SAR"
		place="Nakagawa ex. 959, after Tamura 1984: 12"
	/>

	<Ex
		m="ipe-yar=an ro"
		g="eat-CAUS=4.S HORT"
		tr="Let's have (them) eat."
		cite="bugaevakobayashi2022:§4.3.1"
		dial="SAR"
	/>

	<Ex
		m="hokure a=macihi oripakno pirkano suke wa ipeyar."
		g="come.on 4.A=poss.wife humbly well cook CONJ eat-CAUS"
		tr="Quickly, my wife — cook properly and neatly, and feed [them]."
		cite="biratori1969"
		dial="SAR"
		place="Hiraga Sadamo, uwepeker [biratori/010/003#145]"
	/>

	<Ex
		m="tuyma no new ka a=korar ka korayniwkes"
		g="far even COMP also 4=marry.off also feel.cannot.do"
		tr="I felt I couldn't have her married off far away."
		cite="biratori1969"
		dial="SAR"
		place="Biratori oral literature, Kimura Kimi narration"
	/>
</S>

<S t="The Applicative System: Overview and Register Distribution" id="applicative-overview">
	<p>
		Hokkaido Ainu possesses three applicative prefixes—<i lang="ain-Latn">e-</i>, <i
			lang="ain-Latn">ko-</i
		>, and <i lang="ain-Latn">o-</i>—that increase verbal valency by one and promote a peripheral or
		thematic participant to an unmarked direct object
		<Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="29" paren />
		<Ref k="shibatani1990" p="26, 34, 66" paren />
		<Ref k="bugaeva2006" p="185, 188" paren />
		<Ref k="nakagawa2024" p="192–193" paren /> ‹consensus›. Attaching an applicative prefix to an
		intransitive verb yields a bivalent transitive verb whose subject shifts from intransitive to
		transitive agreement (<i lang="ain-Latn">=an</i> → <i lang="ain-Latn">a=</i>), while attaching
		one to a bivalent transitive verb yields a trivalent verb with two unmarked objects whose
		behavioral properties are closely parallel (with animate Recipient objects preferentially
		cross-referenced when first or second person) <Ref k="bugaeva2012" p="482–483" paren />
		<Ref k="shibatani1990" p="66, 68" paren />. Applicative stems retain the verbal-number agreement
		pattern of their base verb: derivations from intransitives agree with the agent, whereas
		derivations from transitives reflect event or object plurality
		<Ref k="nakagawa2022" p="17.4" paren />.
	</p>
	<p>
		Lexically, applicative verbs constitute roughly one third of all verbs and up to 7% of the Ainu
		lexicon, with intransitive bases greatly outnumbering transitive bases across all three prefixes
		<Ref k="bugaeva2006" p="188" paren /> ‹consensus›. Applicatives attach freely across the
		transitivity hierarchy—including unaccusative intransitives such as <i lang="ain-Latn">e-ray</i>
		‘die at’ and <i lang="ain-Latn">o-rer</i> ‘sink into’—and are excluded only at the two extremes
		(meteorological, bodily-process, and internally caused change-of-state verbs at one pole, and
		effective-action verbs at the other) <Ref k="shibatani1990" p="66" paren />
		<Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="bugaeva2022" p="1.4" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>
	<p>
		Although applicatives are often introduced as synthetic alternatives to case postpositions (<i
			lang="ain-Latn">ari/ani</i
		>, <i lang="ain-Latn">ta</i
		>, <i lang="ain-Latn">un</i>, <i lang="ain-Latn">eun</i>, <i lang="ain-Latn">tura</i>), the
		majority of <i lang="ain-Latn">e-</i> and <i lang="ain-Latn">ko-</i> applicatives—especially
		those encoding Theme-Patient, Content, Addressee, Recipient, Benefactive, and Malefactive
		roles—have no postpositional paraphrase and are lexically obligatory
		<Ref k="bugaeva2006" p="191" paren />. Across registers, applicatives are far denser in poetic
		genres (<i lang="ain-Latn">yukar</i>, <i lang="ain-Latn">kamuy yukar</i>) than in colloquial
		speech or prose tales, where postpositional phrases are more frequent and applicatives tend to
		signal higher discourse salience <Ref k="shibatani1990" p="34" paren />
		<Ref k="bugaeva2012" p="484–485, 500–501" paren />. Prototypically, <i lang="ain-Latn">e-</i> is
		instrumental/content, <i lang="ain-Latn">ko-</i> is dative/goal, and <i lang="ain-Latn">o-</i> is
		locative, though the semantic domains of <i lang="ain-Latn">e-</i> and <i lang="ain-Latn">ko-</i>
		partially overlap <Ref k="bugaeva2006" p="191" paren />
		<Ref k="bugaeva2012" p="482–483" paren />.
	</p>
</S>

<S t="Applicative e- (Instrumental, Content, Purpose, and Location)" id="applicative-e">
	<p>
		The prefix <i lang="ain-Latn">e-</i> (arity +1) must be distinguished from two homophonous
		morphemes: the nominal affiliative-equivalent prefix <i lang="ain-Latn">e-</i> ‘head of’ (arity
		0) and the second-person singular transitive subject affix <i lang="ain-Latn">e=</i> (arity −1)
		<Ref k="nakagawa2024" p="139" paren />. Its applicative functions split into non-locational and
		locational uses <Ref k="nakagawa2024" p="194–196" paren /> ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Content / topic and non-causative transitivization</strong> (‘about, concerning’;
			Theme-Patient): the single most productive semantic class of applicatives in Ainu, frequently
			lacking any postpositional paraphrase (e.g., <i lang="ain-Latn">e-sinki</i> ‘get tired of’,
			<i lang="ain-Latn">e-simpay</i> ‘worry about’, <i lang="ain-Latn">e-ysoytak</i> ‘narrate
			about’); Bugaeva proposes that thematic applicatives arose historically from the instrumental
			applicative <Ref k="bugaeva2006" p="191" paren />
			<Ref k="bugaeva2012" p="482–483" paren />
			<Ref k="sato2008" p="244, 287, 313" paren />.
		</li>
		<li>
			<strong>Instrument / means</strong> (paraphrasable with <i lang="ain-Latn">ani / ari</i>
			‘with, by means of’): e.g., <i lang="ain-Latn">e-tuye</i> ‘cut with’, <i lang="ain-Latn"
				>e-apkas</i
			> ‘walk with/on’, <i lang="ain-Latn">e-cipo</i> ‘row a boat with’, <i lang="ain-Latn"
				>e-inkar</i
			> ‘look with’, <i lang="ain-Latn">e-nomi</i> ‘worship with’, and lexicalized <i
				lang="ain-Latn">e-toyta</i
			> ‘plant’ (lit. ‘dig soil with’) <Ref k="shibatani1990" p="66" paren />
			<Ref k="sato2008" p="240–244" paren />
			<Ref k="nakagawa2024" p="193–194" paren />.
		</li>
		<li>
			<strong>Purpose</strong> (paraphrasable with <i lang="ain-Latn">kusu</i> ‘in order to’):
			restricted to one-argument intransitive verbs serving nominally as the applied object, as in
			<i lang="ain-Latn">turepta e-arpa</i> ‘go to dig lily-bulbs’
			<Ref k="nakagawa2024" p="194–195" paren />.
		</li>
		<li>
			<strong>Location / direction</strong> (corresponding to <i lang="ain-Latn">ta</i> or <i
				lang="ain-Latn">un</i
			>): selects a place argument (<i lang="ain-Latn">e-an</i>, <i lang="ain-Latn">e-rok</i>, <i
				lang="ain-Latn">e-hoyupu</i
			>), common in verse and required in <i lang="ain-Latn">hi</i> ‘place’ relative clauses, though
			relatively rare in prose <Ref k="kindaichi1936" paren />
			<Ref k="nakagawa2024" p="196, 213, 511" paren />.
		</li>
	</ul>

	<ApplicativeStats prefix="e-" />

	<Ex
		m="sirkorkamuy emus e-tuye"
		g="standing.tree sword APPL-cut"
		tr="He cut the standing tree with a sword."
		cite="nakagawa2024:193"
		dial="SAR"
		place="Nakagawa ex. 173, after Monbetsu-chō 1969: 237"
	/>

	<Ex
		m="a=kemaha a=e-apkas easkay"
		g="4.POSS=foot 4.A=APPL-walk can"
		tr="One can walk on one's own feet."
		cite="nakagawa2024:194"
		dial="CHI"
		place="Nakagawa ex. 176"
	/>

	<Ex
		m="turepta e-arpa"
		g="lily.bulb APPL-go"
		tr="go to dig lily-bulbs"
		cite="nakagawa2024:195"
		dial="SAR"
		place="Nakagawa ex. 180"
	/>

	<Ex
		m="to teksama e-an"
		g="lake edge APPL-be"
		tr="to be at the lake's edge"
		cite="nakagawa2024:195"
		dial="CHI"
	/>

	<Ex
		m="i=corpokke e=e-hoyupu yak pirka na"
		g="4.O=under 2SG.A=APPL-run COND good FIN"
		tr="You had better run under me."
		cite="nakagawa2024:196"
		dial="SAR"
		place="Nakagawa ex. 184"
	/>

	<Ex
		m="nep e-simpay"
		g="what APPL-worry"
		tr="worry about something"
		cite="nakagawa2024:195"
		dial="CHI"
		place="Nakagawa ex. 181"
	/>
</S>

<S t="Applicative ko- (Goal, Addressee, Comitative, and Adversative)" id="applicative-ko">
	<p>
		The prefix <i lang="ain-Latn">ko-</i> introduces primarily animate or goal-oriented applied
		objects and is the prefix most likely to carry an explicit extra argument in Shizunai texts
		<Ref k="refsing1986" p="183" paren />
		<Ref k="bugaeva2006" p="191" paren /> ‹consensus›. Its functions divide into two major domains
		<Ref k="nakagawa2024" p="196–197" paren />:
	</p>
	<ul>
		<li>
			<strong>Directional, dative, addressee, and adversative</strong> (‘toward, to, against’;
			corresponding to <i lang="ain-Latn">eun</i> or <i lang="ain-Latn">or un</i>): unlike <i
				lang="ain-Latn">o-</i
			>, <i lang="ain-Latn">ko-</i> does not require a locational noun and readily takes persons or
			animals as objects (e.g., <i lang="ain-Latn">ko-hopuni</i> ‘fly up toward’, <i lang="ain-Latn"
				>ko-hosipi</i
			> ‘return to’, <i lang="ain-Latn">ko-hemesu</i> ‘climb onto’, <i lang="ain-Latn">ko-ruska</i>
			‘be angry at someone about something’, <i lang="ain-Latn">ko-yyomare</i> ‘pour sake for
			someone’, <i lang="ain-Latn">ko-inkar</i> ‘watch over [of a deity]’)
			<Ref k="shibatani1990" p="66" paren />
			<Ref k="sato2008" p="242, 244" paren />
			<Ref k="sato2023b" paren />
			<Ref k="nakagawa2024" p="193, 197" paren />. Where a lexical <i lang="ain-Latn">ko-</i>
			applicative exists, the dative postposition <i lang="ain-Latn">eun</i> is rare and
			completely absent with pronominal recipients <Ref k="bugaeva2012" p="482–483" paren />.
		</li>
		<li>
			<strong>Comitative / associative</strong> (‘together with’; corresponding to <i
				lang="ain-Latn">tura</i
			>): relatively restricted, occurring in fixed expressions and very frequently accompanied by
			incorporation of the comitative object, as in <i lang="ain-Latn">a=pone-ko-kuykuy</i> ‘bite
			with the bones’ and <i lang="ain-Latn">a=mun-ko-tata</i> ‘chop together with grass’
			<Ref k="shibatani1990" p="66–67" paren />
			<Ref k="sato2008" p="244" paren />
			<Ref k="nakagawa2024" p="197" paren />. Rare inessive and ablative uses are also attested in
			classical texts <Ref k="kindaichi1936" paren />.
		</li>
	</ul>
	<p>
		In combination with reflexive and reciprocal prefixes, <i lang="ain-Latn">ko-</i> forms the
		high-frequency complexes <i lang="ain-Latn">yayko-</i> (‘alone, intently’ or self-directed), <i
			lang="ain-Latn">siko-</i
		> (‘toward oneself’), and sociative <i lang="ain-Latn">uko-</i> (‘together’; <Xr
			ch="valency-decreasing-voice"
		/>) <Ref k="bugaeva2006" p="188" paren />
		<Ref k="sato2008" p="253" paren />.
	</p>

	<ApplicativeStats prefix="ko-" />

	<Ex
		m="kanto kotor a=ko-hopuni"
		g="sky vicinity 4.A=APPL-fly.up"
		tr="I flew up toward the sky."
		cite="nakagawa2024:193"
		dial="CHI"
		place="Nakagawa ex. 174"
	/>

	<Ex
		m="a=kor casi a=ko-hosipi wa"
		g="4.A=have castle 4.A=APPL-return CONJ"
		tr="I returned to my castle."
		cite="nakagawa2024:197"
		dial="CHI"
		place="Nakagawa ex. 185"
	/>

	<Ex
		m="nea cep pone tura a=kuykuy"
		g="that fish bone with 4.A=bite"
		tr="I bit the fish together with its bones."
		cite="shibatani1990:67"
		dial="HK"
	/>

	<Ex
		m="nea cep pone a=ko-kuykuy"
		g="that fish bone 4.A=APPL-bite"
		tr="I bit the fish together with its bones."
		cite="shibatani1990:67"
		dial="HK"
	/>

	<Ex
		m="nea cep a=pone-ko-kuykuy"
		g="that fish 4.A=bone-APPL-bite"
		tr="I bone-bit the fish."
		cite="shibatani1990:67"
		dial="HK"
	/>

	<Ex
		m="a=mun-ko-tata a=toy-ko-tata ayne"
		g="4.A=garbage-APPL-chop 4.A=earth-APPL-chop then"
		tr="I chopped it up together with garbage, then together with earth, and …"
		cite="nakagawa2024:197"
		dial="CHI"
		place="Nakagawa ex. 190"
	/>
</S>

<S t="Applicative o- (Locative and Goal)" id="applicative-o">
	<p>
		The prefix <i lang="ain-Latn">o-</i> is the least frequent of the three applicatives and is
		concentrated in verse and elevated poetic diction <Ref k="refsing1986" p="183" paren />
		<Ref k="sato2008" p="243" paren />
		<Ref k="nakagawa2024" p="198, 538" paren /> ‹consensus›. Unlike <i lang="ain-Latn">ko-</i>, <i
			lang="ain-Latn">o-</i
		> selects exclusively a place or locational object—alternating with locative <i lang="ain-Latn"
			>ta</i
		>, allative <i lang="ain-Latn">un</i>, or ablative <i lang="ain-Latn">orowa</i>—as in <i
			lang="ain-Latn">o-arpa</i
		> ‘go to (a place)’, <i lang="ain-Latn">o-ahun</i> ‘enter (a place)’, <i lang="ain-Latn"
			>o-sirepa</i
		> ‘arrive at’, <i lang="ain-Latn">o-ype</i> ‘eat at’, <i lang="ain-Latn">o-pasirota</i> ‘speak
		ill behind someone’s back’, and <i lang="ain-Latn">o-inkar</i> ‘look into’
		<Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="66" paren />
		<Ref k="bugaeva2006" p="187, 191" paren />
		<Ref k="sato2008" p="242, 245" paren />
		<Ref k="nakagawa2024" p="194, 197, 213" paren />. In Shizunai prose, <i lang="ain-Latn">o-</i>
		also refers vaguely to a situation established in preceding discourse
		<Ref k="refsing1986" p="183" paren />. Diachronically, Nam attributes the vowel-initial shape of
		applicative <i lang="ain-Latn">o-</i> (like directional <i lang="ain-Latn">e-</i> and <i
			lang="ain-Latn">o-</i
		>) to complete loss of an original initial <i lang="ain-Latn">*h-</i> <Ref k="nam2021" paren />.
	</p>
	<p>
		The minimal pair below illustrates the strict place-versus-person contrast between <i
			lang="ain-Latn">o-</i
		> and <i lang="ain-Latn">ko-</i> on the same verb root <i lang="ain-Latn">ek</i> ‘come’
		<Ref k="nakagawa2024" p="198" paren />:
	</p>

	<Ex
		m="tumi o-ek"
		g="war APPL-come.SG"
		tr="War came to my village."
		cite="nakagawa2024:198"
		dial="CHI"
		place="Nakagawa ex. 192"
	/>

	<Ex
		m="tumi ko-ek"
		g="war APPL-come.SG"
		tr="War came against my sister."
		cite="nakagawa2024:198"
		dial="CHI"
		place="Nakagawa ex. 193"
	/>

	<ApplicativeStats prefix="o-" />

	<Ex
		m="kamuy or oarpa hine ora nea menoko a=kor wa"
		g="god place APPL-go CONJ CONJ DEM woman 4.A=have CONJ"
		tr="He went to the place of the kamuy (heaven), and then took that (human) woman as his wife."
		cite="biratori1969"
		dial="SAR"
		place="Kurokawa Teshime [biratori/024/003#145]"
	/>

	<Ex
		m="e=oarpa kuni p ne kusu taptap a=e=kar na"
		g="2SG.A=APPL-go PURP NMLZ COP CONJ like.this 4.A=2SG.O=do FIN"
		tr="Since you are going, I shall do thus and so for you."
		cite="biratori1969"
		dial="SAR"
		place="Hiraga Sadamo, uwepeker [biratori/007/002#361]"
	/>
</S>

<S t="Applicative Stacking, Voice Interaction, and Relativization Feeding" id="stacking-relativization">
	<p>
		Two applicative prefixes may co-occur on a single verb stem, though such double applicatives are
		limited strictly to combinations of <i lang="ain-Latn">ko-</i> and <i lang="ain-Latn">e-</i> (<i
			lang="ain-Latn">ko-e-</i
		> or <i lang="ain-Latn">e-ko-</i>), with <i lang="ain-Latn">ko-</i> introducing an addressee or
		recipient and <i lang="ain-Latn">e-</i> introducing content or instrument, and no apparent
		semantic difference between the two orders <Ref k="shibatani1990" p="66" paren />
		<Ref k="bugaeva2006" p="188" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›.
	</p>

	<Ex
		m="e-ko-isoytak"
		g="APPL-APPL-speak"
		tr="tell stories to someone about something"
		cite="bugaeva2006:188"
		dial="HK"
	/>

	<Ex
		m="yay-ipe-e-ko-sunke"
		g="REFL-food-APPL-APPL-lie"
		tr="eat meagre meals"
		cite="bugaevakobayashi2022:§4.1.1"
		dial="HK"
	/>

	<p>
		Applicative prefixes also interact systematically with valency-decreasing voice and with
		syntactic extraction (<Xr ch="valency-decreasing-voice" />, <Xr
			ch="noun-incorporation-and-quasi-incorporation"
		/>). They freely apply to derived intransitives containing antipassive <i lang="ain-Latn">i-</i>
		(e.g., <i lang="ain-Latn">e-i-kasuy</i>), reflexive <i lang="ain-Latn">yay-</i> or <i
			lang="ain-Latn">si-</i
		> (e.g., <i lang="ain-Latn">a=ko-yay-irayke</i>, <i lang="ain-Latn">yay-ko-uepekere</i> ‘think
		deeply’), and reciprocal <i lang="ain-Latn">u-</i> (e.g., lexicalized <i lang="ain-Latn"
			>u-e-peker-e</i
		> ‘tell a story’) <Ref k="refsing1986" p="183" paren />
		<Ref k="bugaeva2006" p="188" paren />
		<Ref k="bugaeva2012" p="482–483" paren />.
	</p>

	<Ex
		m="tokaci wa ek pewre kur monrayke e-i-kasuy"
		g="Tokachi from come young man work APPL-ANTIP-help"
		tr="A young man from Tokachi helped with the work."
		cite="bugaevakobayashi2022:§4.2.3"
		dial="SAR"
		place="Sunazawa 1983: 160; Handbook ex. 25c"
	/>

	<Ex
		m="petkorkamuy kamuy katkemat a=ko-yay-irayke hi a=ye a"
		g="river.deity deity woman 4.A=APPL-REFL-be.grateful NMLZ 4.A=say PFV"
		tr="saying that one gave thanks to the river goddess"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 9; ILCAA materials aa-irc/009#289"
	/>

	<p>
		Two major syntactic operations are fed directly by applicativization ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Oblique noun incorporation</strong>: because oblique adjuncts cannot incorporate
			directly into a verb, an applicative prefix first promotes an instrument, comitative, or
			location to direct object so that it can be incorporated (<Xr
				ch="noun-incorporation-and-quasi-incorporation"
			/>) <Ref k="shibatani1990" p="66–68" paren />
			<Ref k="satoni2022" p="16.1" paren />.
		</li>
		<li>
			<strong>Relativization and instrumental nominalization</strong>: oblique relations are
			regularly promoted to applicative direct objects and then relativized using the gap strategy
			(<Xr ch="clause-linkage-subordination-and-nominalization" />)
			<Ref k="bugaeva2012" p="478–479" paren />. When modifying the formal noun <i lang="ain-Latn"
				>hi</i
			> ‘place’, marking the locative relation with applicative <i lang="ain-Latn">e-</i> is
			obligatory: <i lang="ain-Latn">*tun hotke hi</i> is ungrammatical and must appear as <i
				lang="ain-Latn">tun e-hotke hi</i
			> ‘the place where two people sleep’ <Ref k="nakagawa2024" p="511" paren />. The same
			mechanism underlies productive instrumental nominalizations such as <i lang="ain-Latn"
				>a-e-y-nu-p</i
			> ‘telephone’ (lit. ‘thing with which one hears voices’) <Ref k="ono2022" p="12.8" paren />.
		</li>
	</ul>
</S>
