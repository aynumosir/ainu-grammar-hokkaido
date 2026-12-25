<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
	import ApplicativeStats from '$lib/grammar/components/ApplicativeStats.svelte';
</script>

<S t="Overview of Valency-Increasing Morphology" id="overview">
	<p>
		Valency increase in Hokkaido Ainu is carried by two asymmetric morphological systems: suffixal
		causatives and prefixal applicatives (<Xr ch="verb-structure-and-plurality" />)
		<Ref k="refsing1986" p="79, 187" paren />
		<Ref k="shibatani1990" p="48, 66–68" paren />
		<Ref k="bugaeva2006" p="188" paren />
		<Ref k="sato2008" p="243" paren />
		<Ref k="nakagawa2024" p="137, 193, 200" paren /> ‹consensus›. Both operations carry an arity
		value of +1, converting one-argument intransitive verbs into bivalent transitives and bivalent
		transitives into trivalent double-object verbs. Causatives introduce a new causer subject (A)
		and demote the base subject (S or A) to a causee object (O), whereas applicatives preserve the
		base subject (S = A) and promote a peripheral or thematic participant to direct object status.
		By contrast, the indefinite causative suffix <i lang="ain-Latn">-yar / -ar</i>—alongside
		affiliative-equivalent nominal prefixes, adverbial prefixes (<i lang="ain-Latn">ar-, ru-</i>),
		and the plural suffix <i lang="ain-Latn">-pa</i>—carries an arity value of 0, introducing a
		causer subject while suppressing the causee <Ref k="bugaevakobayashi2022" p="15.4" paren />
		<Ref k="nakagawa2024" p="137, 367, 432" paren />.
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
				<td>Indefinite indirect causative (causee suppressed)</td>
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
		allomorphs across Hokkaido dialects (including Shizunai, Saru, and Chitose): <i lang="ain-Latn"
			>-re</i
		> after vowels, <i lang="ain-Latn">/y/</i>, and <i lang="ain-Latn">/w/</i>; <i lang="ain-Latn"
			>-e</i
		> after <i lang="ain-Latn">/r/</i> (e.g., <i lang="ain-Latn">kar</i> ‘make’ → <i lang="ain-Latn"
			>kar-e</i
		>, <i lang="ain-Latn">nukar</i> ‘see’ → <i lang="ain-Latn">nukar-e</i> ‘show’); and <i
			lang="ain-Latn">-te</i
		> after other consonants (<i lang="ain-Latn">p, t, k, s, m, n</i>)
		<Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="189" paren />
		<Ref k="shibatani1990" p="48" paren />
		<Ref k="sato2008" p="235–237" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="nakagawa2024" p="200" paren /> ‹consensus›. In comparative phonological ordering, Tangiku
		observes that <i lang="ain-Latn">-re/-te</i> attaches prior to vowel epenthesis on final <i
			lang="ain-Latn">/r/</i
		>, surfacing as <i lang="ain-Latn">-te</i> after <i lang="ain-Latn">nukar</i> and <i
			lang="ain-Latn">kor</i
		> with coda <i lang="ain-Latn">r → n</i> assimilation (<i lang="ain-Latn">nukan-te</i>, <i
			lang="ain-Latn">kon-te</i
		>) in Sakhalin and historical/dialectal strata <Ref k="tangiku2022" p="9.2" paren />. When
		attached to monosyllabic stems, <i lang="ain-Latn">-re / -te / -e</i> leaves pitch accent on the
		stem syllable rather than shifting it rightward (<Xr ch="prosody-and-pitch-accent" />)
		<Ref k="nakagawa2024" p="53" paren />. Avalent meteorological verbs with incorporated subjects
		reject productive causativization <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>
	<p>
		When an intransitive verb with a first-person subject (<i lang="ain-Latn">ku=</i>) is
		causativized, the original subject marker shifts to the transitive object marker <i
			lang="ain-Latn">en=</i
		>, as shown in the Saru paradigm below <Ref k="nakagawa2024" p="431" paren />:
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
		m="ku=sinot"
		g="1SG.A=play"
		tr="I play."
		cite="nakagawa2024:431"
		dial="SAR"
		place="Nakagawa ex. 954, after Tamura 1984"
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
		When a causative is formed from an intransitive or transitive verb with a lexical number
		distinction (<Xr ch="verb-structure-and-plurality" />), verbal plurality agrees with the
		original subject—now the causee object—rather than with the causer subject: thus <i
			lang="ain-Latn">kore</i
		> (sg.) versus <i lang="ain-Latn">korpare</i> (pl.) ‘give’ tracks the number of the Recipient
		causee, mirroring the base subject of <i lang="ain-Latn">kor / korpa</i>
		<Ref k="sato2008" p="104" paren />
		<Ref k="nakagawa2022" p="17.3, 17.4" paren />. Consequently, in an imperative addressed to
		multiple hearers with the plural imperative particle <i lang="ain-Latn">yan</i>, a singular
		causative stem still appears when the semantic causee is singular
		<Ref k="nakagawa2022" p="17.3" paren />. With plural morphology, the verbal plural suffix <i
			lang="ain-Latn">-pa</i
		> precedes the causative suffix (<i lang="ain-Latn">a=hopun-pa-re</i>, <i lang="ain-Latn"
			>kor-pa-re</i
		>), whereas the plural auxiliary <i lang="ain-Latn">pa</i> follows it (<i lang="ain-Latn"
			>a=se-re pa</i
		>, <i lang="ain-Latn">kor-e pa</i>) <Ref k="nakagawa2024" p="156, 159" paren />.
	</p>
	<p>
		Semantically, <i lang="ain-Latn">-re/-e/-te</i> derives both <strong>direct causatives</strong>
		and <strong>indirect causatives</strong> <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.6" paren /> ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Direct causatives</strong> arise from (a) non-derived intransitive verbs expressing
			properties or internal states/processes (e.g., <i lang="ain-Latn">kiyanne</i> ‘be older’ → <i
				lang="ain-Latn">kiyanne-re</i
			> ‘treat someone as an elder, host respectfully’ <Ref k="nakagawa2024" p="120" paren />), (b)
			derived intransitives including antipassives in <i lang="ain-Latn">i-</i> (e.g., <i
				lang="ain-Latn">i-ku-re</i
			> ‘make someone drink sake’ <Ref k="vovin2022" p="6.5" paren />), lexicalized
			reflexive-possessive verbs (compare Sakhalin reflexive-causative <i lang="ain-Latn"
				>yay-monax-te</i
			> ‘keep oneself awake’ <Ref k="vovin2022" p="6.4" paren />), and <i lang="ain-Latn"
				>he-/ho-</i
			> body-movement verbs, and (c) base transitive verbs whose subjects are non-agentive
			<Ref k="bugaeva2014" paren />.
		</li>
		<li>
			<strong>Indirect causatives</strong> arise from agentive/animate intransitives (including <i
				lang="ain-Latn">n</i
			>-final motion verbs when the causee is agentive), object-incorporating intransitives, and
			agentive transitive verbs <Ref k="bugaeva2014" paren />.
		</li>
		<li>
			<strong>Ambiguous and dual-reading stems</strong>: ingestion verbs and other stems whose
			undergoer may be construed as either agentive or non-agentive admit both direct and indirect
			causative readings with <i lang="ain-Latn">-re/-e/-te</i> depending on the causee’s semantic
			properties <Ref k="bugaeva2014" paren />.
		</li>
	</ul>
	<p>
		Whether <i lang="ain-Latn">-re/-e/-te</i> encompasses permissive causation is slightly contested
		‹contested›: Tamura (Fukuda 2001, cited in <Ref k="bugaeva2014" />) restricts it to coercive
		causation regardless of causee volition, whereas Satō and Bugaeva document both coercive and
		permissive readings <Ref k="sato2008" p="237" paren />
		<Ref k="bugaeva2014" paren />.
	</p>
	<p>
		A second analytical division concerns the non-productive suffixes <i lang="ain-Latn">-V</i>, <i
			lang="ain-Latn">-ke</i
		>, and <i lang="ain-Latn">-ka</i> ‹contested›. Traditional grammars—following Chiri’s split
		between transitivizing and causativizing uses of <i lang="ain-Latn">-re/-te</i>
		<Ref k="refsing1986" p="32, 79" paren />—treat only <i lang="ain-Latn">-re/-e/-te</i> and <i
			lang="ain-Latn">-yar/-ar</i
		> as causatives, classifying <i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ke</i>, and <i
			lang="ain-Latn">-ka</i
		> as lexical transitivizers. Bugaeva demonstrates that all three share the syntax (S → O, new A)
		and direct-causative semantics of causatives, forming a closed set of 158 items in her 387-verb
		sample: <i lang="ain-Latn">-V</i> (111 items, process/state verbs and bound roots), <i
			lang="ain-Latn">-ka</i
		> (38 items, spontaneous processes or internal states, plus motion verbs such as <i
			lang="ain-Latn">rikin-ka</i
		> ‘raise’), and <i lang="ain-Latn">-ke</i> (9 items, strictly one-argument processes/states and
		singular motion verbs matching plural <i lang="ain-Latn">-te</i>)
		<Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="nakagawa2024" p="149, 201–202" paren />.
	</p>
	<p>
		As a direct causative marker, <i lang="ain-Latn">-re/-e/-te</i> stands in complementary
		distribution with <i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ka</i>, and <i lang="ain-Latn"
			>-ke</i
		>: on any stem that forms its direct causative with <i lang="ain-Latn">-V</i> or <i
			lang="ain-Latn">-ke</i
		>, attaching <i lang="ain-Latn">-re/-e/-te</i> is invariably interpreted as an indirect
		causative—for example, <i lang="ain-Latn">as</i> ‘stand’ yields direct causative <i
			lang="ain-Latn">as-i</i
		> (Theme causee) versus indirect causative <i lang="ain-Latn">as-te</i> (Agent causee)
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.5" paren />. Similarly, when <i lang="ain-Latn">-ke</i> and
		<i lang="ain-Latn">-re/-e/-te</i> form causative pairs on the same stem, <i lang="ain-Latn"
			>-ke</i
		> typically targets inanimate objects whereas <i lang="ain-Latn">-re/-e/-te</i> targets animate
		or volitional humans <Ref k="nakagawa2024" p="202" paren />. Both <i lang="ain-Latn">-ka</i> and
		<i lang="ain-Latn">-ke</i> attach only to stems of two or more syllables; <i lang="ain-Latn"
			>-ka</i
		> is noticeably more common in Northeastern Hokkaido and Sakhalin than in Southwestern Hokkaido,
		where a few intransitive stems show synonymous <i lang="ain-Latn">-re/-e/-te</i> and <i
			lang="ain-Latn">-ka</i
		> doublets as <i lang="ain-Latn">-re/-e/-te</i> progressively replaces <i lang="ain-Latn">-ka</i>
		as the default causative marker <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>

	<table>
		<caption>Causative suffixes, directness, and causee behavior</caption>
		<thead>
			<tr>
				<th scope="col">Suffix</th>
				<th scope="col">Template slot</th>
				<th scope="col">Causation type</th>
				<th scope="col">Base constraints</th>
				<th scope="col">Causee NI / antipassive</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-V</i></td>
				<td>Slot V</td>
				<td>Direct only</td>
				<td>Closed set (111 items; process/state &amp; bound roots)</td>
				<td>Blocked (high affectedness)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ke</i></td>
				<td>Slot V</td>
				<td>Direct only (often inanimate O)</td>
				<td>Closed set (9 items; ≥2 syllables, 1-arg bases)</td>
				<td>Blocked (high affectedness)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-ka</i></td>
				<td>Slot V</td>
				<td>Direct only</td>
				<td>Closed set (38 items; ≥2 syllables; stronger NE/SA)</td>
				<td>Permitted for non-referential causee</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-re / -e / -te</i></td>
				<td>Slot V</td>
				<td>Direct (complementary with <i lang="ain-Latn">-V/-ke/-ka</i>)</td>
				<td>Properties, states, <i lang="ain-Latn">i-/he-/ho-</i> verbs, non-agentive tr.</td>
				<td>Permitted for non-referential causee</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-re / -e / -te</i></td>
				<td>Slot VI</td>
				<td>Indirect (coercive / permissive)</td>
				<td>Agentive intr., O-NI verbs, tr. verbs, direct causatives</td>
				<td>Blocked for causee (allowed for base O)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-yar / -ar</i></td>
				<td>Suffix (arity 0)</td>
				<td>Indirect only (unspecified causee)</td>
				<td>Productive; causee omitted (optional oblique <i lang="ain-Latn">eun / or un</i>)</td>
				<td>Causee already suppressed</td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="un=ipe-re wa i=kore kur un=osura noyne sioran"
		g="1PL.EXCL.O=eat-CAUS CONJ 4.O=give person 1PL.EXCL.O=abandon like seem"
		tr="The person who had fed us then abandoned us, it seemed."
		cite="ainukoraci1991"
		dial="SAR"
		place="Hamada Takashi, ‘pon cape asiknep’; Ainu Times no. 24, p. 3 [ainu-times/024/3#3]"
	/>
</S>

<S t="Causee Marking, Trivalent Alignment, Double Causatives, and Analytical Strategies" id="causee-double-analytical">
	<p>
		Causativizing a bivalent transitive verb with <i lang="ain-Latn">-V</i>, <i lang="ain-Latn"
			>-ka</i
		>, or <i lang="ain-Latn">-re/-e/-te</i> retains the original base object (O) and turns the
		original subject (A) into a causee object (O<sub>c</sub>), yielding a trivalent double-object
		construction with two unmarked objects that share closely parallel coding and behavioral
		properties <Ref k="bugaeva2012" p="484–487" paren />
		<Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›. Causative derivatives of
		two-argument locative-object verbs—such as <i lang="ain-Latn">omare</i> ‘put into’ (lit. ‘make
		enter’, where the moved Theme is the causee), <i lang="ain-Latn">osmare</i>, and <i
			lang="ain-Latn">kuste</i
		>—form a core subclass of three-argument locative-object verbs
		<Ref k="sato2023b" paren />
		<Ref k="nakagawa2024" p="212" paren />. Causativizing a three-place verb produces a four-place
		construction, though such verbs are extremely rare <Ref k="refsing1986" p="141–142" paren />
		<Ref k="bugaeva2014" paren />.
	</p>
	<p>
		Despite their double-object syntax, trivalent causatives obey strict morphosyntactic
		asymmetries in argument indexing and overt realization ‹consensus›:
	</p>
	<ul>
		<li>
			<strong>Single object-affix slot</strong>: Hokkaido Ainu prohibits stacking two object
			personal prefixes on a causative verb—forms such as <i lang="ain-Latn">*en-e-raykere</i>
			(‘he makes me kill you’) are ungrammatical and unattested <Ref k="sato2023b" paren />.
			Lexical trivalent causatives fix which object is cross-referenced: on <i lang="ain-Latn"
				>kore</i
			> ‘give’, only the Recipient (causee) is indexed by object affixes while the Theme is
			recovered pragmatically (compare Sakhalin portmanteau indexing on <i lang="ain-Latn"
				>konte / koore</i
			> <Ref k="murasaki2025" p="28" paren />), whereas on <i lang="ain-Latn">omare</i> ‘put into’,
			only the moved Theme (causee) is indexed and the locative goal cannot be indexed
			<Ref k="sato2023b" paren />.
		</li>
		<li>
			<strong>Avoidance of two overt object NPs</strong>: in both transitive causatives and double
			causatives, two overt object NPs almost never co-occur in natural clauses; whichever object is
			topical or contextually recoverable—most commonly the causee, or the base object if obvious—is
			omitted <Ref k="bugaeva2014" paren />.
		</li>
		<li>
			<strong>Directness split in NI and antipassivization</strong>: in direct causatives formed
			with <i lang="ain-Latn">-ka</i> or <i lang="ain-Latn">-re/-e/-te</i>, a non-referential
			causee can be backgrounded by antipassive <i lang="ain-Latn">i-</i> (as in <i lang="ain-Latn"
				>iyomare-an</i
			> ‘we pour liquor for someone’ <Ref k="sato2023b" paren />) or by noun incorporation; in
			direct causatives formed with <i lang="ain-Latn">-V</i> or <i lang="ain-Latn">-ke</i>, high
			affectedness blocks both operations; and in indirect causatives, the animate, referential
			causee can never be incorporated or antipassivized, although both remain available for the
			base verb’s original object <Ref k="bugaeva2014" paren />
			<Ref k="bugaevakobayashi2022" p="15.4" paren />.
		</li>
	</ul>
	<p>
		Hokkaido Ainu also allows <strong>double causatives</strong>: the productive suffix <i
			lang="ain-Latn">-re/-e/-te</i
		> occupies two distinct template slots—slot (V) for direct causation/transitivization and slot
		(VI) for secondary indirect causation—allowing <i lang="ain-Latn">-re/-e/-te</i> to attach to
		all direct causative verbs in <i lang="ain-Latn">-V</i>, <i lang="ain-Latn">-ke</i>, or <i
			lang="ain-Latn">-re/-e/-te</i
		> to express indirect causation in a double-object frame <Ref k="bugaeva2014" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›. In the Ishikari dialect, a
		distinct double-causative strategy attaches <i lang="ain-Latn">-yar</i> to a <i lang="ain-Latn"
			>-re/-te</i
		> causative to express ‘make someone cause the causee to do X’
		<Ref k="shibatani1990" p="50" paren />.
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
		The indefinite causative suffix <i lang="ain-Latn">-yar / -ar</i> encodes exclusively indirect
		causation and is valency-preserving (arity 0): it introduces a causer as the new grammatical
		subject while removing the original subject (causee) from core argument status, so that the
		causee can neither surface as a direct-object NP nor be indexed by a personal affix
		<Ref k="refsing1986" p="187" paren />
		<Ref k="sato2008" p="250–251" paren />
		<Ref k="bugaeva2012" p="484–485, 500–501" paren />
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren />
		<Ref k="nakagawa2024" p="201, 367, 432" paren /> ‹consensus›. Thus an intransitive base such as
		<i lang="ain-Latn">ipe</i> ‘eat’ remains intransitive in <i lang="ain-Latn">ipe-yar=an</i> ‘let
		us have [them] eat’, and a transitive base such as <i lang="ain-Latn">nu</i> ‘hear’ remains
		bivalent in <i lang="ain-Latn">ku=nu-yar</i> ‘I made it known / had [someone] hear it’.
		Pragmatically, speakers use <i lang="ain-Latn">-yar / -ar</i> both when the intermediary is
		genuinely non-specific (‘anyone’) and for politeness, avoiding direct mention of a respected
		causee <Ref k="refsing1986" p="187" paren />
		<Ref k="shibatani1990" p="50" paren />
		<Ref k="bugaevakobayashi2022" p="15.6" paren />. Depending on the verb, the suppressed causee
		can still be recovered obliquely through relational postpositional phrases such as <i
			lang="ain-Latn">or peka</i
		>, <i lang="ain-Latn">or un</i>, or <i lang="ain-Latn">eun</i>
		<Ref k="nakagawa2024" p="433" paren />, as illustrated by <i lang="ain-Latn">eun a=nuyar</i>
		below.
	</p>
	<p>
		Both the primary function and the phonological conditioning of <i lang="ain-Latn">-yar / -ar</i>
		are debated in the literature ‹contested›. Kindaichi &amp; Chiri and Shibatani treat <i
			lang="ain-Latn">-(y)ar</i
		> as a suppletive <em>plural causee</em> suffix (which is not triggered by causees deriving from
		intransitive subjects, since those behave like direct objects) that secondarily marks
		indeterminate or honorific causees <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="48, 50" paren />; by contrast, Refsing, Satō, Bugaeva, and Nakagawa
		analyze it primarily as an <em>indefinite</em> valency-preserving causative suffix
		<Ref k="refsing1986" p="187" paren />
		<Ref k="sato2008" p="250–251" paren />
		<Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="nakagawa2024" p="432" paren />. On allomorphy, Kindaichi &amp; Chiri and Nakagawa state
		that <i lang="ain-Latn">-ar</i> occurs after <i lang="ain-Latn">/r/</i> and <i lang="ain-Latn"
			>-yar</i
		> after all other segments <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="201" paren />, whereas Bugaeva summarizes the distribution as <i
			lang="ain-Latn">-yar</i
		> after vowels and <i lang="ain-Latn">-ar</i> after consonants
		<Ref k="bugaeva2022" p="20.6" paren />. (For valency-retaining sociatives combining reciprocal
		<i lang="ain-Latn">u-</i> with applicatives <i lang="ain-Latn">ko-/e-</i> or causative suffixes,
		see <Xr ch="valency-decreasing-voice" /> <Ref k="bugaevakobayashi2022" p="15.4" paren />.)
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
		m="eun a=nuyar."
		g="ALLAT 4.A=hear-CAUS"
		tr="I had it heard / I reported (it) to [them]."
		cite="biratori1969"
		dial="SAR"
		place="Kaizawa Turushino narration [biratori/004/002#80]"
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
		thematic participant to an unmarked direct object, which triggers transitive object indexing on
		the verb <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="29" paren />
		<Ref k="shibatani1990" p="26, 34, 66" paren />
		<Ref k="bugaeva2006" p="185, 188" paren />
		<Ref k="bugaeva2015" p="47" paren />
		<Ref k="nakagawa2024" p="192–193" paren /> ‹consensus›. Because Ainu treats any bare NP
		licensed by the verb as a core object regardless of whether it translates as accusative,
		instrumental, or comitative, applicative prefixes function structurally to license additional
		bare NP objects <Ref k="nakagawa2024" p="192" paren />. Attaching an applicative prefix to an
		intransitive verb yields a bivalent transitive verb whose subject shifts from intransitive to
		transitive agreement (<i lang="ain-Latn">=an</i> → <i lang="ain-Latn">a=</i>), while attaching
		one to a bivalent transitive verb yields a trivalent double-object verb whose two unmarked
		objects show closely parallel coding and behavioral properties—with animate Recipient objects
		preferentially cross-referenced when first or second person <Ref k="shibatani1990" p="66, 68" paren />
		<Ref k="bugaeva2012" p="482–483" paren />. Double-object applicatives typically pair an original
		patient object with a derived locative object, whereas derived instrumental objects tend to be
		incorporated <Ref k="shibatani1990" p="68" paren />. Applicative stems retain the verbal-number
		agreement pattern of their base verb: derivations from intransitives agree with the agent,
		whereas derivations from transitives reflect event or object plurality
		<Ref k="nakagawa2022" p="17.4" paren />.
	</p>
	<p>
		Lexically, applicative verbs constitute roughly one third of all verbs and up to 7% of the Ainu
		lexicon, diminishing in relative frequency in the order <i lang="ain-Latn">ko-</i> &gt; <i
			lang="ain-Latn">e-</i
		> &gt; <i lang="ain-Latn">o-</i>, with intransitive bases greatly outnumbering transitive bases
		across all three prefixes <Ref k="bugaeva2006" p="188" paren />
		<Ref k="sato2008" p="243" paren /> ‹consensus›. Applicatives attach freely across the
		transitivity hierarchy—including unaccusative intransitives such as <i lang="ain-Latn">e-ray</i>
		‘die at’ and <i lang="ain-Latn">o-rer</i> ‘sink into’—and are excluded only at the two extremes
		(meteorological, bodily-process, and internally caused change-of-state verbs at one pole, and
		effective-action verbs at the other) <Ref k="shibatani1990" p="66" paren />
		<Ref k="bugaeva2012" p="484–485" paren />
		<Ref k="bugaeva2022" p="1.4" paren />
		<Ref k="bugaevakobayashi2022" p="15.4" paren />.
	</p>
	<p>
		Typologically, most Ainu applicatives deviate substantially from the cross-linguistic applicative
		prototype <Ref k="bugaeva2006" p="187" paren />
		<Ref k="bugaeva2012" p="482–485" paren /> ‹consensus›. Although earlier grammars (especially
		Kindaichi &amp; Chiri, and Shibatani’s “postposition-incorporation” description) emphasize their
		case-marking equivalence to postpositions (<i lang="ain-Latn">ari/ani</i>, <i lang="ain-Latn"
			>ta</i
		>, <i lang="ain-Latn">un</i>, <i lang="ain-Latn">eun</i>, <i lang="ain-Latn">tura</i>)
		<Ref k="refsing1986" p="31" paren />
		<Ref k="shibatani1990" p="34" paren />, Bugaeva demonstrates that the majority of <i
			lang="ain-Latn">e-</i
		> and <i lang="ain-Latn">ko-</i> applicatives—particularly those introducing Theme-Patient,
		Content, Addressee, Recipient, Benefactive, and Malefactive roles—have no postpositional
		paraphrase and are the sole grammatical means of introducing the participant
		<Ref k="bugaeva2006" p="191" paren />
		<Ref k="bugaeva2012" p="484–485" paren />. Even where a postpositional paraphrase such as <i
			lang="ain-Latn">ani</i
		> exists, Satō notes that the applicative and postpositional variants rarely occur at comparable
		frequency, suggesting they do not form a symmetric functional opposition
		<Ref k="sato2008" p="243" paren />. Across registers, applicatives are dense in classical and
		poetic genres (<i lang="ain-Latn">yukar</i>, <i lang="ain-Latn">kamuy yukar</i>, including
		Shizunai poetic texts), whereas colloquial speech and prose tales rely more heavily on case
		particles and reserve applicatives for heightened discourse salience
		<Ref k="sato2008" p="263" paren />
		<Ref k="bugaeva2012" p="484–485, 500–501" paren />
		<Ref k="endo2022" p="10.4" paren />. Prototypically, <i lang="ain-Latn">e-</i> is
		instrumental/content, <i lang="ain-Latn">ko-</i> is dative/goal, and <i lang="ain-Latn">o-</i> is
		locative, though the semantic domains of <i lang="ain-Latn">e-</i> and <i lang="ain-Latn">ko-</i>
		partially overlap: benefactive, comitative, and malefactive readings occasionally surface with <i
			lang="ain-Latn">e-</i
		>, while cause, range, purpose, and location occasionally surface with <i lang="ain-Latn">ko-</i>
		(benefactive proper, distinct from Recipient and Addressee, is not the most common applied role)
		<Ref k="bugaeva2006" p="191" paren />
		<Ref k="bugaeva2012" p="482–483" paren />
		<Ref k="bugaeva2022" p="1.4" paren />.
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
			<Ref k="sato2008" p="244, 287, 313, 347" paren />.
		</li>
		<li>
			<strong>Instrument / means and circumstances</strong> (paraphrasable with <i lang="ain-Latn"
				>ani / ari</i
			> ‘with, by means of’): e.g., <i lang="ain-Latn">e-tuye</i> ‘cut with’, <i lang="ain-Latn"
				>e-apkas</i
			> ‘walk with/on’, <i lang="ain-Latn">e-cipo</i> ‘row a boat with’, <i lang="ain-Latn"
				>e-inkar</i
			> ‘look with’, <i lang="ain-Latn">e-nomi</i> ‘worship with’, and lexicalized <i
				lang="ain-Latn">e-toyta</i
			> ‘plant’ (lit. ‘dig soil with’) <Ref k="refsing1986" p="183" paren />
			<Ref k="shibatani1990" p="66" paren />
			<Ref k="sato2008" p="240–244" paren />
			<Ref k="nakagawa2024" p="193–194" paren />. In Shizunai prose, <i lang="ain-Latn">e-</i> (like
			<i lang="ain-Latn">o-</i>) frequently gathers together the sum of circumstances described in
			preceding sentences rather than indexing a single nominal adjunct, presenting a result or
			conclusion <Ref k="refsing1986" p="183" paren />.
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
			>), productive in verse (expanding the small set of inherently locative-object verbs such as
			<i lang="ain-Latn">oma-re</i>) and obligatory in <i lang="ain-Latn">hi</i> ‘place’ relative
			clauses, though relatively rare in prose <Ref k="kindaichi1936" paren />
			<Ref k="nakagawa2022pos" p="14.6" paren />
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
		The prefix <i lang="ain-Latn">ko-</i> is the most frequent applicative in the Ainu lexicon,
		introduces primarily animate or goal-oriented applied objects, and is the prefix most likely to
		carry an explicit extra argument in Shizunai texts <Ref k="refsing1986" p="183" paren />
		<Ref k="bugaeva2006" p="188, 191" paren /> ‹consensus›. Its functions divide into two major
		domains <Ref k="nakagawa2024" p="196–197" paren />:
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
			<Ref k="refsing1986" p="183" paren />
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
		The prefix <i lang="ain-Latn">o-</i> is the least frequent of the three applicatives—markedly
		rare in Shizunai prose alongside <i lang="ain-Latn">si-</i>—and is concentrated in verse and
		elevated poetic diction <Ref k="refsing1986" p="183" paren />
		<Ref k="sato2008" p="243" paren />
		<Ref k="nakagawa2024" p="198, 538" paren /> ‹consensus›. Unlike <i lang="ain-Latn">ko-</i>, <i
			lang="ain-Latn">o-</i
		> selects exclusively a place or locational object—alternating with locative <i lang="ain-Latn"
			>ta</i
		>, allative <i lang="ain-Latn">un</i>, or ablative <i lang="ain-Latn">orowa</i>—as in <i
			lang="ain-Latn">o-arpa</i
		> ‘go to (a place)’, <i lang="ain-Latn">o-ahun</i> ‘enter (a place)’ (promoting an allative
		goal to core object), <i lang="ain-Latn">o-sirepa</i> ‘arrive at’, <i lang="ain-Latn">o-ype</i>
		‘eat at’, <i lang="ain-Latn">o-pasirota</i> ‘speak ill behind someone’s back’, and <i
			lang="ain-Latn">o-inkar</i
		> ‘look at/into’ (restricted, like <i lang="ain-Latn">ko-inkar</i>, to elevated contexts such
		as a deity watching over) <Ref k="kindaichi1936" paren />
		<Ref k="shibatani1990" p="66" paren />
		<Ref k="bugaeva2006" p="187, 191" paren />
		<Ref k="sato2008" p="242, 245" paren />
		<Ref k="nakagawa2024" p="194, 197, 213" paren />. Whereas inherently locative-object verbs such
		as <i lang="ain-Latn">o</i> ‘put into’ or <i lang="ain-Latn">oma-re</i> take a bare locational
		object lexically (<i lang="ain-Latn">wor a=o wa</i> below), applicative <i lang="ain-Latn"
			>o-</i
		> (and <i lang="ain-Latn">e-</i>) can be added productively to any semantically compatible verb,
		especially in verse <Ref k="nakagawa2022pos" p="14.6" paren />. In Shizunai prose, <i
			lang="ain-Latn">o-</i
		> more often denotes a vague location within circumstances established across one or more
		preceding sentences <Ref k="refsing1986" p="183" paren />. Diachronically, Nam attributes the
		vowel-initial shape of applicative <i lang="ain-Latn">o-</i>—like directional <i lang="ain-Latn"
			>e-</i
		> and <i lang="ain-Latn">o-</i> in <i lang="ain-Latn">e-kim-ne</i>, <i lang="ain-Latn"
			>o-kim-ne</i
		>—to complete loss of an original initial <i lang="ain-Latn">*h-</i> <Ref k="nam2021" paren />.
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
		m="wor a=o wa"
		g="there 4.A=put.in CONJ"
		tr="and put [them] into that [water] …"
		cite="ainukoraci1991"
		dial="SAR"
		place="Kanzaki Masayoshi, ‘Nisew’, Ainu Times no. 66, line 19"
	/>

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
		<Ref k="bugaevakobayashi2022" p="15.4, 15.6" paren /> ‹consensus›. Combinations of <i
			lang="ain-Latn">o-</i
		> with another applicative do not occur productively.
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

	<Ex
		m="usa-oruspe a=e-yay-ko-tuyma-si-ram-suy-pa"
		g="various-rumor 4.A=APPL-REFL-APPL-far-REFL.POSS-heart-sway-PL"
		tr="We keep wondering about various rumours."
		cite="shibatani1990:73; bugaeva2014"
		dial="HK"
		place="after Chiri 1936: 169; Shibatani ex. 131 / Bugaeva ex. 1"
	/>

	<p>
		Applicative prefixes also co-occur systematically with valency-decreasing voice markers (<i
			lang="ain-Latn">u-, yay-, si-, i-</i
		>), noun incorporation, and causative suffixes (<i lang="ain-Latn">-re/-e/-te, -ke, -ka</i>)
		(<Xr ch="valency-decreasing-voice" />, <Xr ch="noun-incorporation-and-quasi-incorporation" />)
		<Ref k="refsing1986" p="32, 183" paren />
		<Ref k="bugaeva2006" p="188" paren />
		<Ref k="bugaeva2012" p="482–483" paren />. Lexicalized multi-morpheme stems illustrate how
		tightly these layers fuse: <i lang="ain-Latn">uepekere</i> ‘tell a story’ combines reciprocal <i
			lang="ain-Latn">u-</i
		>, applicative <i lang="ain-Latn">e-</i>, root <i lang="ain-Latn">peker</i> ‘be bright’, and
		causative <i lang="ain-Latn">-e</i>, and further hosts <i lang="ain-Latn">yayko-</i> in <i
			lang="ain-Latn">yaykouepekere</i
		> ‘think deeply, worry’ <Ref k="refsing1986" p="183" paren />.
	</p>

	<table>
		<caption>Valency-increasing stacking and cross-voice interactions</caption>
		<thead>
			<tr>
				<th scope="col">Pattern</th>
				<th scope="col">Attested example</th>
				<th scope="col">Net arity</th>
				<th scope="col">Constraint / interpretation</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Double applicative (<i lang="ain-Latn">e-ko- / ko-e-</i>)</td>
				<td><i lang="ain-Latn">e-ko-isoytak</i>, <i lang="ain-Latn">yay-ipe-e-ko-sunke</i></td>
				<td>+2</td>
				<td>Restricted to <i lang="ain-Latn">e-</i> (content/instrument) + <i lang="ain-Latn">ko-</i> (addressee/recipient); order interchangeable</td>
			</tr>
			<tr>
				<td>Double causative (<i lang="ain-Latn">-V/-ke/-re</i> + <i lang="ain-Latn">-re/-e/-te</i>)</td>
				<td><i lang="ain-Latn">a=e=tuy-e-re</i>, <i lang="ain-Latn">a=omare-re</i></td>
				<td>+2</td>
				<td>Slot V direct causative + Slot VI indirect causative; max 1 overt object NP in practice</td>
			</tr>
			<tr>
				<td>Ishikari double causative (<i lang="ain-Latn">-re/-te</i> + <i lang="ain-Latn">-yar</i>)</td>
				<td><i lang="ain-Latn">V-re-yar / V-te-yar</i></td>
				<td>+1 (+1 + 0)</td>
				<td>‘Make [someone] cause the causee to V’ (<Ref k="shibatani1990" p="50" />)</td>
			</tr>
			<tr>
				<td>Applicative + antipassive (<i lang="ain-Latn">e-i-</i>)</td>
				<td><i lang="ain-Latn">e-i-kasuy</i></td>
				<td>0 (+1 − 1)</td>
				<td>Promotes oblique work/topic after indefinite object deletion</td>
			</tr>
			<tr>
				<td>Applicative + reflexive (<i lang="ain-Latn">ko-yay- / yay-ko-</i>)</td>
				<td><i lang="ain-Latn">a=ko-yay-irayke</i>, <i lang="ain-Latn">yay-ko-uepekere</i></td>
				<td>0 (+1 − 1)</td>
				<td>Goal/addressee of reflexive verb or self-directed action</td>
			</tr>
			<tr>
				<td>Applicative + oblique NI (<i lang="ain-Latn">N-APPL-V</i>)</td>
				<td><i lang="ain-Latn">a=pone-ko-kuykuy</i>, <i lang="ain-Latn">a=mun-ko-tata</i></td>
				<td>0 (+1 − 1)</td>
				<td>Applicative advances oblique to O so NI can apply</td>
			</tr>
			<tr>
				<td>Applicative + causative (<i lang="ain-Latn">APPL-V-CAUS</i>)</td>
				<td><i lang="ain-Latn">u-e-peker-e</i>, <i lang="ain-Latn">si-y-e-kimatek-ka</i></td>
				<td>+2 (before voice)</td>
				<td>Combines oblique promotion with direct/indirect causation</td>
			</tr>
		</tbody>
	</table>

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
