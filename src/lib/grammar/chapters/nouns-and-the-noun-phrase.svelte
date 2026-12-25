<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
</script>

<S t="Nominal Subclasses: Common, Proper, Locational, Quantity, and Bound Nouns" id="nominal-subclasses">
	<p>
		Hokkaido Ainu nouns divide into five morphosyntactically distinct subclasses—<strong>common
		(general) nouns</strong>, <strong>proper names</strong>, <strong>locational (positional /
		relational) nouns</strong>, <strong>pronouns</strong>, and <strong>bound (formal)
		nouns</strong>—with a small additional group of <strong>quantity nouns</strong> recognized in
		Shizunai ‹consensus› <Ref k="bugaeva2012" p="470–471" paren />
		<Ref k="bugaeva2022" p="1.1" paren /> <Ref k="nakagawa2022pos" p="14.3" paren />
		<Ref k="nakagawa2024" p="117, 214" paren /> <Ref k="refsing1986" p="75" paren />.
		<Ref k="nakagawa2022pos" p="14.3" /> establishes the four core grammatical subclasses (common
		nouns, locative/relational nouns, pronouns, and formal nouns) through five morphosyntactic
		diagnostics: stem inflection (concept/affiliative or basic/long), possessive personal affixes,
		syntactic independence, permitted prenominal modifiers, and the grammatical feature
		<code>&lt;location&gt;</code>. Across all subclasses, nouns lack case inflection and grammatical
		gender, distinguishing only natural sex lexically—for animals via the prefixes
		<i lang="ain-Latn">pinne</i> (male) and <i lang="ain-Latn">matne</i> (female), and in names or
		species terms such as Hidaka <i lang="ain-Latn">ka-erikin-kur</i> ‘male spider’ versus
		<i lang="ain-Latn">ka-erikin-mat</i> ‘female spider’ via <i lang="ain-Latn">-kur</i> versus
		<i lang="ain-Latn">-mat</i> <Ref k="bugaeva2006" p="186" paren />
		<Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="81" paren />.
	</p>

	<table>
		<caption>Morphosyntactic diagnostics of Hokkaido Ainu nominal subclasses</caption>
		<thead>
			<tr>
				<th>Subclass</th>
				<th>Stem alternation</th>
				<th>Personal affixes</th>
				<th>Grammatical <code>&lt;location&gt;</code></th>
				<th>Arity</th>
				<th>Standalone argument</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Common noun (concept form)</td>
				<td>Concept vs. affiliative</td>
				<td>None</td>
				<td>No (generally)</td>
				<td>&minus;1</td>
				<td>Yes</td>
			</tr>
			<tr>
				<td>Common noun (affiliative form)</td>
				<td>Short &amp; long (<i lang="ain-Latn">-hV</i>)</td>
				<td>A-series (obligatory/3SG &empty;)</td>
				<td>Yes (except kinship terms)</td>
				<td>0</td>
				<td>Requires antecedent or prefix</td>
			</tr>
			<tr>
				<td>Locational noun (Type 1: <i lang="ain-Latn">ka, tum, tom, sam</i>)</td>
				<td>Basic vs. long</td>
				<td>O-series (both forms)</td>
				<td>Always</td>
				<td>0 (with antecedent) / &minus;1 (long form alone)</td>
				<td>Long form only</td>
			</tr>
			<tr>
				<td>Locational noun (Type 2: <i lang="ain-Latn">soy, rik, wor, kim</i>)</td>
				<td>Basic vs. long</td>
				<td>O-series (both forms)</td>
				<td>Always</td>
				<td>0 (with antecedent) / &minus;1 (alone)</td>
				<td>Yes (both forms)</td>
			</tr>
			<tr>
				<td>Proper name</td>
				<td>None in Hokkaido (affiliative in Sakhalin)</td>
				<td>None in Hokkaido</td>
				<td>Toponyms only</td>
				<td>&minus;1</td>
				<td>Yes</td>
			</tr>
			<tr>
				<td>Pronoun</td>
				<td>None</td>
				<td>None</td>
				<td>No</td>
				<td>&minus;1 (non-personal) / 0 (personal)</td>
				<td>Yes</td>
			</tr>
			<tr>
				<td>Formal (bound) noun</td>
				<td>None</td>
				<td>None</td>
				<td>Place nouns (<i lang="ain-Latn">hi, usi, uske</i>) only</td>
				<td>&minus;1</td>
				<td>No (requires modifier)</td>
			</tr>
		</tbody>
	</table>

	<p>
		<strong>Common (general) nouns</strong> are independent free forms that function as clause
		subjects or objects, take case postpositions, and are the sole nominal class open to adnouns,
		noun prefixes, possessive prefixes, and noun suffixes <Ref k="refsing1986" p="75, 81, 274" paren />.
		Because an independent noun phrase saturates one argument slot of a verb, it has an arity of
		&minus;1 (as do bound nominal roots such as <i lang="ain-Latn">me-</i> ‘cold’ and
		<i lang="ain-Latn">mon-</i> ‘hand’ in compound arity calculation), whereas an affiliative-form
		common noun requires an antecedent and has an arity of 0
		<Ref k="nakagawa2024" p="261–263" paren />. While <Ref k="nakagawa2022pos" p="14.4" /> holds
		that all ordinary nouns possess an underlying affiliative form that surfaces whenever semantic
		conditions such as a material–product relationship obtain (e.g. <i lang="ain-Latn">cise-he</i>),
		obligatorily possessed inalienable nouns—body parts and their extensions
		(<i lang="ain-Latn">tek-e</i>, <i lang="ain-Latn">kem-ihi</i>, <i lang="ain-Latn">nupe-he</i>,
		<i lang="ain-Latn">etor-o</i>, <i lang="ain-Latn">kiror-o</i>, <i lang="ain-Latn">kewtum-u</i>,
		<i lang="ain-Latn">ramac-ihi</i>, <i lang="ain-Latn">re-he</i>) and core kinship terms
		(<i lang="ain-Latn">unu-hu</i>, <i lang="ain-Latn">ona-ha</i>, <i lang="ain-Latn">po-ho</i>,
		<i lang="ain-Latn">sa-ha</i>, <i lang="ain-Latn">yup-ihi</i>)—almost never occur without
		possessive morphology, defaulting to a third-person possessor when unprefixed and taking
		unspecified-possessor <i lang="ain-Latn">a-</i> or antipassive non-possessed-noun morphology in
		riddles and generic contexts (whereas bodily excretions <i lang="ain-Latn">si</i>,
		<i lang="ain-Latn">osoma</i> ‘excrement’, and <i lang="ain-Latn">okuyma</i> ‘urine’, along with
		senior address kin <i lang="ain-Latn">totto</i>, <i lang="ain-Latn">hapo</i>,
		<i lang="ain-Latn">acapo</i>, <i lang="ain-Latn">unarpe</i>, <i lang="ain-Latn">huci</i>,
		<i lang="ain-Latn">ekasi</i>, are alienable; <Ref k="bugaeva2021poss" paren />
		<Ref k="bugaeva2022" p="1.5" paren />). A few stems such as <i lang="ain-Latn">ruye / ruyehe</i>
		exist only in the belonging form <Ref k="refsing1986" p="87" paren />. Collective nouns include
		<i lang="ain-Latn">topa</i> ‘group, flock, school, herd’ (used for both animals and humans;
		<Ref k="sato2008" p="289" paren />), and in Shizunai <strong>quantity nouns</strong>
		(<i lang="ain-Latn">poronno</i>, <i lang="ain-Latn">ponno</i>, <i lang="ain-Latn">opitta</i>,
		<i lang="ain-Latn">inne</i>) can all stand as pure nouns or in apposition to a modified noun,
		though only <i lang="ain-Latn">poronno</i> and <i lang="ain-Latn">ponno</i> occur in adnominal
		position <Ref k="refsing1986" paren />.
	</p>

	<p>
		<strong>Locational (positional) nouns</strong> specify relative spatial relations (‘above’,
		‘below’, ‘inside’, ‘beside’) and are separated from common nouns by four grammatical properties
		<Ref k="nakagawa2022pos" p="14.7" paren /> <Ref k="nakagawa2024" p="238–241" paren />: (i)
		their basic (short) form typically requires a preceding reference noun, (ii) their long forms
		follow a distinct morphological pattern from common-noun affiliatives, (iii) they take
		<strong>objective (O-series)</strong> personal prefixes rather than A-series possessive
		prefixes, and (iv) they are invariably treated syntactically as <code>&lt;location&gt;</code>,
		combining directly with locative/directional postpositions (see
		<Xr ch="pronouns-demonstratives-numerals-and-postpositions" />). Locational nouns subdivide into
		<strong>Type 1</strong> (<i lang="ain-Latn">ka</i> ‘top’, <i lang="ain-Latn">tum</i> ‘midst’,
		<i lang="ain-Latn">tom</i> ‘middle’, <i lang="ain-Latn">sam</i> ‘beside’), whose basic form
		cannot stand sentence-initially without an antecedent, and <strong>Type 2</strong>
		(<i lang="ain-Latn">soy</i> ‘outside’, <i lang="ain-Latn">rik</i> ‘above’,
		<i lang="ain-Latn">wor</i> ‘water’, <i lang="ain-Latn">kim</i> ‘mountain-ward’), whose basic
		form can stand independently <Ref k="nakagawa2022pos" p="14.7" paren />
		<Ref k="nakagawa2024" p="241, 262" paren />. The same ordinary-versus-locative split is found
		in Sakhalin Ainu <Ref k="tangiku2022" p="9.4" paren />. Locational nouns also differ
		syntactically from formal nouns of place: <i lang="ain-Latn">or</i> ‘place’ cannot be modified
		adnominally by a verb phrase in a relative clause, whereas the formal noun
		<i lang="ain-Latn">usi</i> ‘place’ readily takes clausal modifiers
		<Ref k="sato2008" p="181" paren />. At the same time, noun phrases headed by the formal nouns
		<i lang="ain-Latn">hi</i> ‘time/place’, <i lang="ain-Latn">uske</i> (Saru, Chitose, Shizunai),
		or <i lang="ain-Latn">usi(ke)</i> (pan-Hokkaido) are always treated grammatically as places
		<Ref k="nakagawa2022pos" p="14.4" paren /> <Ref k="nakagawa2024" p="258, 458, 508" paren />.
	</p>

	<Ex
		m="kasi ta as=an"
		g="above LOC stand=4.S"
		tr="I stood on top of it."
		cite="nakagawa2024:239"
		dial="CHI"
		place="Nakagawa ex. 278"
	/>

	<Ex
		m="en=sam un tup kor oka"
		g="1SG.O=beside ALLAT enter while exist"
		tr="It has come to settle beside me."
		cite="nakagawa2024:241"
		dial="CHI"
		place="Nakagawa ex. 281"
		note="Type-1 locative sam takes the O-series prefix en= and the allative particle un."
	/>

	<Ex
		m="kim ta arpa=an akusu"
		g="mountain.ward LOC go=4.S CONJ"
		tr="When I went to the mountain…"
		cite="nakagawa2024:246"
		dial="CHI"
		place="Nakagawa ex. 300"
		note="Type-2 locative kim stands independently in basic form with no antecedent."
	/>

	<Ex
		m="pet oske oma wa ray na"
		g="river inside enter CONJ die FIN"
		tr="It entered the river and died."
		cite="nakagawa2024:245"
		dial="SAM"
		place="Nakagawa ex. 299"
	/>

	<Ex
		m="eun a=nu usi ka isam"
		g="toward 4.A=ask place even not.exist"
		tr="there was no place to ask about it"
		cite="bugaeva2015:49"
		dial="HK"
	/>

	<p>
		<strong>Proper names</strong> behave syntactically like common nouns in argument position,
		leading <Ref k="nakagawa2024" p="233" /> to note that Ainu draws no categorical grammatical
		boundary between proper and common nouns, though <Ref k="refsing1986" p="75" /> observes that
		proper names take no prefixes, suffixes, or plural markers and are modified by adnouns or
		relative clauses only in extremely rare circumstances. Dialectally, Hokkaido proper names never
		take affiliative forms, whereas Sakhalin personal names do
		<Ref k="nakagawa2022pos" p="14.4" paren />. Because traditional Ainu naming avoided reusing the
		same personal name, recorded names are typically multi-word descriptive compounds (subject +
		verb or verb + noun, e.g. <i lang="ain-Latn">Ekasiwakka</i>, <i lang="ain-Latn">Kinarapuk</i>;
		<Ref k="nakagawa2024" p="234" paren />). Nicknames are called <i lang="ain-Latn">pon re</i>
		(lit. ‘little name’), a category that includes the western Hokkaido epic hero epithet
		<i lang="ain-Latn">Poyyaunpe</i> ‘young land person’, alongside mythic proper names such as
		<i lang="ain-Latn">Okikurmi</i> and <i lang="ain-Latn">Samayunkur</i> (Hokkaido) and
		<i lang="ain-Latn">Yayresuupo</i> and <i lang="ain-Latn">Paarionnay</i> (Sakhalin)
		<Ref k="nakagawa2024" p="236–237" paren />. In oral narratives, expressions of the form
		<code>place + un + kur/mat</code> (such as <i lang="ain-Latn">Iyoci un kur</i> and
		<i lang="ain-Latn">Kanesanta un mat</i>) function as proper names denoting specific individuals
		rather than regional groups <Ref k="nakagawa2024" p="237" paren />, while nineteenth-century
		Japanese records preserve ethnonyms built with <i lang="ain-Latn">-kur</i> ‘people’
		<Ref k="shiraishitangiku2022" p="7.2" paren />.
	</p>

	<p>
		Possessive morphology and the concept/affiliative stem alternation of common nouns are treated in
		<Xr ch="possession-and-affiliative-morphology" />.
	</p>
</S>

<S t="Formal (Defective) Nouns: Definition, Inventory, and Nominalization Cycle" id="formal-nouns-inventory">
	<p>
		A hallmark of Ainu nominal syntax is the class of <strong>formal nouns</strong> (Japanese
		<em>keishiki meishi</em> 形式名詞, also termed <em>bound nouns</em>, <em>noun particles</em>, or
		<em>nominalizers</em> depending on the analytical framework)
		<Ref k="murasaki2025" p="103" paren /> <Ref k="nakagawa2024" p="257" paren />
		<Ref k="refsing1986" p="24, 34, 258, 265" paren /> <Ref k="sato2008" p="180" paren />. Formal
		nouns have weak syntactic independence, cannot stand without a preceding modifier, and follow a
		modifying phrase or clause to derive a nominal expression (arity &minus;1;
		<Ref k="nakagawa2024" p="262" paren />). Any complete sentence in Ainu may be either
		adnominalized before a noun or nominalized before a formal noun, embedding it as a relational
		adjunct (rarely marked with case postpositions; <Ref k="refsing1986" p="81, 258" paren />). In
		fact, bound nouns such as <i lang="ain-Latn">kur</i>, <i lang="ain-Latn">utar</i>,
		<i lang="ain-Latn">us(i)(ke)(he)</i>, <i lang="ain-Latn">pe/p</i>, <i lang="ain-Latn">hike</i>,
		and <i lang="ain-Latn">hi/i</i> occur more frequently as relative-clause heads than common nouns
		do <Ref k="bugaeva2015" p="47" paren />.
	</p>

	<p>
		Like pronouns, formal nouns show no inflectional stem changes and do not take personal affixes
		<Ref k="nakagawa2022pos" p="14.3" paren />. Because <i lang="ain-Latn">p ~ pe</i> and
		<i lang="ain-Latn">hi</i> nominalize an entire preceding verb phrase rather than attaching
		morphologically to a single stem, <Ref k="nakagawa2022pos" p="14.3" /> analyzes them as
		syntactic clitics rather than affixes. <Ref k="sato2008" p="175, 180" /> (discussed in
		<Ref k="nakagawa2024" p="508" />) further divides the domain into <em>nominalizers</em>
		(<em>meishikaji</em>, complementizers forming content clauses ‘that…’) and <em>formal nouns</em>
		(<em>keishiki-meishi</em>, head nouns of relative clauses).
	</p>

	<p>
		Diachronically, <Ref k="bugaeva2016" /> traces Ainu nominalization through a recurring cycle in
		which independent clauses become embedded and dependent structures later re-emerge as
		independent main-clause constructions:
	</p>
	<ol>
		<li>
			<strong>Zero-nominalization (oldest layer):</strong> An intransitive verb stands directly as a
			nominal argument; when used nominally as the object of a main verb (e.g.
			<i lang="ain-Latn">mokor k-esinki</i>), it takes no subject personal affix
			<Ref k="bugaeva2016" paren /> <Ref k="sato2008" p="90" paren />.
		</li>
		<li>
			<strong>Nominalizing words (Hokkaido proliferation):</strong> Clauses retain finite verbal
			morphology with no non-finite inflection, and nominalization is carried solely by a light head
			noun (<i lang="ain-Latn">hi</i>, <i lang="ain-Latn">pe</i>, <i lang="ain-Latn">kur</i>);
			unlike true nominalizing suffixes, these words do not derive adnominal forms
			<Ref k="bugaeva2016" paren />.
		</li>
		<li>
			<strong>Possessive-style non-finite <i lang="ain-Latn">V-poss</i> (West Coast Sakhalin
			innovation):</strong> Sakhalin Ainu attaches the nominal possessive suffix
			<i lang="ain-Latn">-hV</i> directly to verbs in the same embedded contexts as Hokkaido formal
			nouns, and extends bare sentence-final <i lang="ain-Latn">V-poss</i> (without a copula) to
			independent presuppositional assertions, polar questions, and content questions—where
			<i lang="ain-Latn">V-poss</i> encodes old information in contrast to finite verbs encoding new
			information <Ref k="bugaeva2016" paren />.
		</li>
	</ol>

	<p>
		Individual Hokkaido formal nouns obey a strict hierarchy of permissible prenominal modifiers
		<Ref k="nakagawa2022pos" p="14.3" paren /> <Ref k="nakagawa2024" p="258" paren />
		<Ref k="refsing1986" p="155, 265" paren />: <i lang="ain-Latn">hi</i> is modified only by a verb
		phrase; <i lang="ain-Latn">p ~ pe</i> is modified by a verb phrase or a prenominal/demonstrative,
		never by a full noun phrase; <i lang="ain-Latn">kur</i> and <i lang="ain-Latn">usi/uske</i>
		accept verb phrases and adnominal demonstratives (making <i lang="ain-Latn">kur, utar, pe,
		usi/uske</i> more noun-like than abstract nominalizers); and only <i lang="ain-Latn">utar</i>
		accepts verb phrases, prenominals, and full noun phrases alike.
	</p>

	<table>
		<caption>Inventory of core formal nouns and complementizers in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Formal noun</th>
				<th>Gloss / semantic scope</th>
				<th>Permitted modifiers</th>
				<th>Notes and dialectal variants</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">p ~ pe</i></td>
				<td>thing, matter, person (often derogatory for humans)</td>
				<td>VP, prenominal, DEM</td>
				<td><i lang="ain-Latn">p</i> after vowels, <i lang="ain-Latn">pe</i> after consonants <Ref k="sato2008" p="19, 180" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">hi</i> / <i lang="ain-Latn">i</i></td>
				<td>abstract matter, event, time, place</td>
				<td>VP only</td>
				<td>Tokachi/Ishikari <i lang="ain-Latn">ihi</i> in <i lang="ain-Latn">ene an ihi</i>; <i lang="ain-Latn">h</i> drops after consonants <Ref k="nakagawa2024" p="258" paren /> <Ref k="nam2021" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">hike</i> / <i lang="ain-Latn">ike</i></td>
				<td>side, direction, one (of two or more)</td>
				<td>VP, prenominal</td>
				<td>Tamura: neutral nominalizer only; absent as nominalizer in Shizunai; Chiri notes adjectival <i lang="ain-Latn">poro-ike</i>, <i lang="ain-Latn">pirka-ike</i> <Ref k="refsing1986" p="244–245" paren /> <Ref k="nakagawa2024" p="516" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">katu</i></td>
				<td>manner, appearance, state</td>
				<td>VP</td>
				<td>Complementizer of situation/condition; does not enter sentence-final evidential frames <Ref k="refsing1986" p="34, 261" paren /> <Ref k="sato2008" p="177" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">kuni</i> / <i lang="ain-Latn">kunak</i></td>
				<td>epistemic/purposive complement (‘that probably, intending to’)</td>
				<td>VP / clause</td>
				<td><i lang="ain-Latn">kun-i(-hi)</i> epistemic complementizer <Ref k="bugaeva2012" paren /> <Ref k="sato2008" p="177" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">usi(ke)</i> / <i lang="ain-Latn">uske</i></td>
				<td>place, time</td>
				<td>VP, demonstrative</td>
				<td><i lang="ain-Latn">uske</i> in Saru, Chitose, Shizunai; <i lang="ain-Latn">usi</i> pan-Hokkaido <Ref k="nakagawa2024" p="258, 508" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">kur</i></td>
				<td>person (primarily man; polite/honorific)</td>
				<td>VP, prenominal, DEM</td>
				<td>Cannot stand alone <Ref k="sato2008" p="18, 180" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">utar</i></td>
				<td>people, pluralizer, associative plural</td>
				<td>VP, prenominal, NP</td>
				<td>Grammaticalized from ‘companion, relative’ <Ref k="nakagawa2022pos" p="14.3" paren /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ruwe, hawe, siri, humi</i></td>
				<td>fact/track, voice, visible appearance, sound/feeling</td>
				<td>Complete clause</td>
				<td>Evidential/sentence-final quartet (Tokachi concept forms <i lang="ain-Latn">ru, haw, sir</i>)</td>
			</tr>
		</tbody>
	</table>

	<p>
		Borderline items share several properties of formal nouns. In Shizunai,
		<i lang="ain-Latn">pokon</i> and <i lang="ain-Latn">kotom</i> function as appearance nominalizers
		indicating how things seem to the speaker—not necessarily how they really are—with
		<i lang="ain-Latn">pokon</i> often implying pretence on the part of the agent
		<Ref k="refsing1986" p="34, 262–263" paren />, while <i lang="ain-Latn">hita</i> marks ‘the time
		when’ <Ref k="refsing1986" p="34, 265" paren />. The restrictive element
		<i lang="ain-Latn">takup</i> ‘only’ exhibits nominal affiliative morphology
		(<i lang="ain-Latn">takupi</i>), cannot follow an adverbial phrase
		(*<i lang="ain-Latn">ukouturuke ta takup</i>), and is typically verbalized with
		<i lang="ain-Latn">ne</i> (in contrast to <i lang="ain-Latn">patek</i>, which takes
		<i lang="ain-Latn">ki</i>), leading Tamura (1988a, apud <Ref k="nakagawa2024" p="328–329" />) to
		treat it as intermediate between a formal noun, an adverbial particle, and a suffix.
	</p>

	<Ex
		m="nanu memke usi ku=oman wa ek ruwe ne"
		g="face shave place 1SG.S=go CONJ come.back track-POSS COP"
		tr="I went to the place where one shaves — a barber's."
		cite="nakagawa2024:258"
		dial="HK"
	/>

	<Ex
		m="pon=an hi wano"
		g="be.small=4.S NMLZ since"
		tr="since I was small"
		cite="nakagawa2024:510"
		dial="HK"
	/>
</S>

<S t="The Core Nominalizers: p ~ pe, hi, and kur" id="nominalizers-pe-hi-kur">
	<p>
		The formal noun <i lang="ain-Latn">p ~ pe</i> undergoes regular phonological reduction, surfacing
		as <i lang="ain-Latn">p</i> after vowel-final stems and <i lang="ain-Latn">pe</i> after
		consonant-final stems ‹consensus› <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="261" paren /> <Ref k="sato2008" p="19, 177, 180, 371" paren />
		<Ref k="shibatani1990" p="32" paren />. Semantically, <i lang="ain-Latn">p ~ pe</i> functions
		as a relative-clause head when denoting concrete entities or persons (including lexicalized
		forms like <i lang="ain-Latn">ci=ronnu-p</i> ‘fox’ and <i lang="ain-Latn">a=e-suke-p</i>
		‘kitchen utensil’) and as a complementizer when nominalizing an abstract, complete (arity-0)
		state of affairs <Ref k="nakagawa2024" p="512–513" paren /> <Ref k="refsing1986" p="231, 261" paren />.
		Because <i lang="ain-Latn">p ~ pe</i> freely refers to animals and inanimates, applying it to
		humans rather than <i lang="ain-Latn">kur</i> carries a blunt, unfavorable, or derogatory tone
		<Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="231" paren />
		<Ref k="sato2008" p="19, 180" paren />. It also combines with demonstratives
		(<i lang="ain-Latn">taan pe</i> ‘this thing/guy’) and serves as the inanimate thing-counter on
		numerals (<i lang="ain-Latn">sinep</i> ‘one thing’, <i lang="ain-Latn">tup</i> ‘two things’;
		<Ref k="refsing1986" p="261" paren />). Sentence-finally, bare <i lang="ain-Latn">p/pe</i>
		conveys regret, unfulfilled desire, or surprise, while assertive <i lang="ain-Latn">pe ne</i>
		(‘it is the case that / one ought to / above all’) carries strong emotive or normative force
		<Ref k="refsing1986" p="237" paren /> <Ref k="sato2008" p="177–178, 324, 335" paren />. Out of
		its complementizer use, <i lang="ain-Latn">p ~ pe</i> (particularly after a sentence-final
		phrase, like <i lang="ain-Latn">hike</i>) further developed into a conjunctive particle meaning
		‘although’ linking two clauses without serving as an argument of the second
		<Ref k="nakagawa2024" p="379, 513, 516" paren />.
	</p>

	<Ex
		m="tapan kina a=e p ne toan kina somo a=e p ne"
		g="this plant 4.A=eat NMLZ COP that plant NEG 4.A=eat NMLZ COP"
		tr="This plant is one that people eat; that plant is one that people do not eat."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 14"
	/>

	<Ex
		m="kani ku=respa p anakne"
		g="1SG 1SG.A=raise NMLZ TOP"
		tr="as for the ones I raised …"
		cite="nakagawa2024:214"
		dial="SAR"
	/>

	<Ex
		m="a=se wa okay pe"
		g="4.A=carry.on.back CONJ exist.PL NMLZ"
		tr="the things one is carrying along"
		cite="nakagawa2024:512"
		dial="HK"
	/>

	<Ex
		m="a=e-suke-p"
		g="4.A=APPL-cook-NMLZ"
		tr="kitchen utensil"
		cite="nakagawa2024:507; kayano1996:281"
		dial="SAR"
	/>

	<Ex
		m="ci=ronnu-p"
		g="1PL.A=kill-NMLZ"
		tr="fox"
		cite="bugaeva2016:245"
		dial="HK"
	/>

	<Ex
		m="ne kusu haweoka wa cis pa p ka a=erampewtek"
		g="COP because speak.PL CONJ cry PL NMLZ even 4.A=not.understand"
		tr="I did not even understand why they were crying."
		cite="nakagawa2024:512–513"
		dial="HK"
		note="p nominalizes the entire complete reason clause rather than functioning as an extracted argument."
	/>

	<Ex
		m="huci na ipe yakne pirka p"
		g="grandmother FIN eat COND be.good NMLZ"
		tr="Grandmother, it would be good if you ate."
		cite="sato2008:177"
		dial="SAR"
	/>

	<Ex
		m="ratcitara rok=an pe ne na"
		g="quietly sit=4.S NMLZ COP FIN"
		tr="One should sit quietly."
		cite="sato2008:177"
		dial="CHI"
	/>

	<Ex
		m="ani usey a=ku p"
		g="INS hot.water 4.A=drink NMLZ"
		tr="a thing to drink hot water with"
		cite="nakagawa2024:504"
		dial="HK"
	/>

	<p>
		The formal noun <i lang="ain-Latn">hi ~ i</i> nominalizes a preceding verb phrase or complete
		clause to denote an abstract matter, event, time, or place—operating at a more abstract level
		than <i lang="ain-Latn">ruwe</i> <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="233, 261" paren /> <Ref k="sato2008" p="168, 175, 368" paren />
		<Ref k="bugaeva2016" paren />. <Ref k="nam2021" /> demonstrates that both the nominalizer
		<i lang="ain-Latn">-(h)i</i> and the affiliative (construct) suffix descend historically from the
		generic noun <i lang="ain-Latn">(i)hi</i> ‘thing, place, time’, with <i lang="ain-Latn">-i</i>
		serving as the synchronic basic allomorph: initial <i lang="ain-Latn">h</i> is retained after
		vowels (though often elided in rapid speech) and dropped after consonants
		<Ref k="nam2021" paren /> <Ref k="refsing1986" p="261" paren />. An NP headed by
		<i lang="ain-Latn">hi</i> can serve as subject, object, or possessor
		<Ref k="nam2021" paren />; it occurs most frequently after verbs of speaking or hearing
		<Ref k="refsing1986" p="261" paren />, enters into the formation of certain personal pronouns
		<Ref k="refsing1986" p="261" paren />, and is the sole nominalizer able to embed a clause
		already ending in a <i lang="ain-Latn">formal noun + ne</i> construction
		<Ref k="nakagawa2024" p="378" paren />. Syntactically, <Ref k="nakagawa2024" p="511" /> reveals
		an asymmetry between its locative and non-locative readings: when <i lang="ain-Latn">hi</i>
		means ‘place’, the locative relation to the embedded verb cannot be omitted and must be marked
		(e.g. by <i lang="ain-Latn">oro ta</i> or applicative <i lang="ain-Latn">e-</i>), whereas when
		<i lang="ain-Latn">hi</i> means ‘time’ or ‘matter’ it acts directly as a complementizer without
		that requirement. Combined with postpositions, <i lang="ain-Latn">hi ta</i> (‘at the time
		when’), <i lang="ain-Latn">hi wano</i> (‘from the time when’), and Saru/Chitose
		<i lang="ain-Latn">hi orano / hi orowano</i> (‘since, after’) express temporal points
		<Ref k="sato2008" p="176" paren /> <Ref k="nakagawa2024" p="517" paren />; co-occurring with the
		demonstrative adverb <i lang="ain-Latn">ene</i>, <i lang="ain-Latn">hi</i> specifies the
		concrete manner or way of an action <Ref k="sato2008" p="176, 299" paren />.
	</p>

	<Ex
		m="ku=kemeyki kor ku=itak hi iyotta pirka"
		g="1SG.A=sew CONJ 1SG.A=talk NMLZ most good"
		tr="it is best to talk while sewing"
		cite="bugaeva2016:261"
		dial="SAR"
	/>

	<Ex
		m="sirkunne hi ka ku=eramuskari-no ku=mokor wa ku=an"
		g="become.dark NMLZ even 1SG.A=not.know-ADV 1SG.S=sleep CONJ 1SG.S=exist"
		tr="I slept on without even knowing that it had grown dark."
		cite="sato2008:175"
		dial="SAR"
	/>

	<Ex
		m="oro ta cise kar hi"
		g="place LOC house build NMLZ"
		tr="the place where someone built a house"
		cite="nakagawa2024:511"
		dial="HK"
		note="Retained oro ta licenses the locative reading of hi."
	/>

	<Ex
		m="ape-o-i"
		g="fire-enter-NMLZ"
		tr="hearth"
		cite="bugaeva2016:245"
		dial="HK"
	/>

	<Ex
		m="a=ye hi ka a=kar hi ka a=eramiskari"
		g="4.A=say NMLZ even 4.A=do NMLZ even 4.A=not.know"
		tr="not knowing what to say or what to do"
		cite="ninjal2003"
		dial="CHI"
		place="Oda Ito"
	/>

	<p>
		The formal noun <i lang="ain-Latn">kur</i> ‘person’ is used politely and predominantly for male
		referents—carrying an honorific nuance that can even extend to deities—and is not used
		synchronically as an ethnic endonym <Ref k="janhunen2022" p="2.2" paren />
		<Ref k="kindaichi1936" paren /> <Ref k="sato2008" p="18, 180" paren />. Related to
		<i lang="ain-Latn">kuru</i> ‘person’, it heads both lexicalized expressions and productive
		relative clauses referring to human participants <Ref k="shibatani1990" p="32" paren />.
	</p>
</S>

<S t="The Evidential Formal-Noun Quartet: ruwe, hawe, siri, and humi" id="evidential-formal-nouns">
	<p>
		Complete clauses can modify a restricted set of four semantically bleached formal nouns—
		<i lang="ain-Latn">ruwe</i>, <i lang="ain-Latn">hawe</i>, <i lang="ain-Latn">siri</i>, and
		<i lang="ain-Latn">humi</i>—which function both as complementizers and as sentence-final
		evidential and mood markers ‹consensus› <Ref k="kindaichi1936" paren />
		<Ref k="nakagawa2024" p="259, 386, 391, 508–509" paren /> <Ref k="refsing1986" p="34, 231" paren />
		<Ref k="sato2008" p="134, 176–178" paren />. Etymologically, all four are the affiliative
		(possessed) forms of common nouns: <i lang="ain-Latn">ru</i> ‘path, track, trace’,
		<i lang="ain-Latn">haw</i> ‘voice’, <i lang="ain-Latn">sir</i> ‘appearance, weather, land’, and
		<i lang="ain-Latn">hum</i> ‘sound, non-visual sensory feeling’
		<Ref k="nakagawa2024" p="391" paren /> <Ref k="sato2008" p="134" paren />
		<Ref k="hirosawa2026" paren />. Adnominal modification of <i lang="ain-Latn">haw(e)</i> and
		<i lang="ain-Latn">hum(i)</i> is idiosyncratic: rather than involving relativizing gap
		extraction, it behaves like content-clause nominalization <Ref k="sato2008" p="172" paren />.
	</p>

	<table>
		<caption>The evidential formal-noun quartet in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Affiliative form</th>
				<th>Concept stem (Tokachi form)</th>
				<th>Original lexical meaning</th>
				<th>Primary evidential, aspectual, and discourse domain</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">ruwe</i></td>
				<td><i lang="ain-Latn">ru</i></td>
				<td>track, trace, road</td>
				<td>Factuality, certainty, pre-existing states or non-progressive actions, inferential/explanatory statement (akin to Japanese <em>no da</em>)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">hawe</i></td>
				<td><i lang="ain-Latn">haw</i></td>
				<td>voice</td>
				<td>Hearsay, reportative, auditory/speech content</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">siri</i></td>
				<td><i lang="ain-Latn">sir</i></td>
				<td>appearance, weather</td>
				<td>Visual perception, ongoing action in progress at reference time (‘way of action’ after action verbs)</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">humi</i></td>
				<td><i lang="ain-Latn">hum</i></td>
				<td>sound, feeling</td>
				<td>Non-visual sensory perception, subjective feeling/impression, disgust/horror</td>
			</tr>
		</tbody>
	</table>

	<p>
		The evidential scope of <i lang="ain-Latn">ruwe</i> is a point of active scholarly debate
		‹contested›. Traditional descriptions treat <i lang="ain-Latn">ruwe</i> as a marker of factual
		certainty <Ref k="kindaichi1936" paren /> <Ref k="hirosawa2026" paren />, a neutral dummy
		nominalizer for abstract matters <Ref k="refsing1986" p="231" paren />, or as restricted to
		matters recognized indirectly through comprehension (Satō, reported in
		<Ref k="hirosawa2026" />) and to pre-existing states or actions not in progress at the reference
		time <Ref k="sato2008" p="178" paren />. <Ref k="hirosawa2026" />, however, argues that
		<i lang="ain-Latn">ruwe</i> can also express direct experience or direct sensory evidence—noting
		that <i lang="ain-Latn">ruwe</i> and <i lang="ain-Latn">hawe</i> alternate in near-identical
		contexts—and identifies a discourse function of <i lang="ain-Latn">ruwe ne</i> presenting new
		information judged unfamiliar to the addressee, alongside its summarizing function comparable to
		Japanese <em>no da</em> <Ref k="sato2008" p="290" paren />. By contrast,
		<i lang="ain-Latn">siri</i> denotes an ongoing visible situation unfolding at the reference
		time—or ‘way of action’ after action verbs followed by a descriptive predicate
		<Ref k="nakagawa2024" p="435" paren /> <Ref k="refsing1986" p="263" paren />
		<Ref k="sato2008" p="178" paren />—while fixed expressions include
		<i lang="ain-Latn">siri ka isam</i> ‘there is no sign of’ <Ref k="sato2008" p="179" paren />,
		<i lang="ain-Latn">humi as</i> ‘there is a sound / it feels like’
		<Ref k="sato2008" p="241" paren />, and <i lang="ain-Latn">hawe ene an i</i> ‘what was said was
		as follows’ <Ref k="sato2008" p="360" paren />.
	</p>

	<p>
		Syntactically, the four formal nouns participate in a symmetrical sentence-final paradigm
		<Ref k="nakagawa2024" p="395–397, 426" paren /> <Ref k="sato2008" p="136–137" paren />:
		declarative assertions add the copula <i lang="ain-Latn">ne</i> (<i lang="ain-Latn">ruwe ne</i>),
		content (wh-) questions obligatorily add the existential verb <i lang="ain-Latn">an</i>
		(<i lang="ain-Latn">ruwe an</i>), polar (yes–no) questions end directly in the bare formal noun
		with no following verb (<i lang="ain-Latn">ruwe</i>), affirmative responses to polar questions
		take <i lang="ain-Latn">formal noun + un</i>, and exclamatives appear either bare or with
		<i lang="ain-Latn">an</i>. Nothing—no final particles, further formal nouns, or conjunctions—ever
		follows a bare sentence-final formal noun or <i lang="ain-Latn">formal noun + un</i>
		<Ref k="nakagawa2024" p="397" paren />. Dialectally, Tokachi Ainu uses the bare concept forms
		<i lang="ain-Latn">ru</i>, <i lang="ain-Latn">haw</i>, and <i lang="ain-Latn">sir</i> in place
		of Saru/Chitose <i lang="ain-Latn">ruwe</i>, <i lang="ain-Latn">hawe</i>, and
		<i lang="ain-Latn">siri</i> <Ref k="nakagawa2024" p="110" paren />
		<Ref k="takahashi2022" p="18.6" paren />, and restricts insubordination to
		<i lang="ain-Latn">ru</i>, <i lang="ain-Latn">haw</i>, and <i lang="ain-Latn">hi</i>
		<Ref k="hirosawa2026" paren />; Ishikari Ainu preserves the fused form
		<i lang="ain-Latn">sittapan</i> (&lt; <i lang="ain-Latn">sir + tapan</i>;
		<Ref k="nakagawa2024" p="402" paren />).
	</p>

	<Ex
		m="poro cikuni oar isam sir-i ku=nukar wa sonno ku=iruska"
		g="big tree at.all not.exist appearance-POSS 1SG.A=see CONJ truly 1SG.A=be.angry"
		tr="I saw that there were no big trees at all, and was truly angry."
		cite="ainukoraci1991"
		dial="SAR"
		place="Kanzaki Masayoshi, Ainu Times"
	/>

	<Ex
		m="tan cise e=uni ne ru-we"
		g="this house 2SG.POSS=home COP track-POSS"
		tr="Is this house yours?"
		cite="sato2008:131"
		dial="CHI"
	/>

	<Ex
		m="a=e=túskote kuni p ne ru-we ne na"
		g="4.A=2SG.O=tie.up PURP NMLZ COP track-POSS COP FIN"
		tr="You will surely be tied up."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, isoytak 2"
	/>

	<p>
		Full discourse and modal analyses of the evidential quartet appear in
		<Xr ch="modality-and-evidentiality" /> and <Xr ch="sentence-types-questions-and-commands" />.
	</p>
</S>

<S t="Transnumerality and Nominal Plurality: utar and Reduplication" id="nominal-number">
	<p>
		Hokkaido Ainu nouns lack a grammatical category of number: bare nouns such as
		<i lang="ain-Latn">aynu</i> and <i lang="ain-Latn">shuma</i> are transnumeral, denoting either
		singular or plural referents according to context, and there is no number agreement within the
		noun phrase (e.g. <i lang="ain-Latn">sine aynu</i> ‘one person’, <i lang="ain-Latn">tu aynu</i>
		‘two people’) ‹consensus› <Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="81, 159" paren />
		<Ref k="shibatani1990" p="32" paren /> <Ref k="nakagawa2022" p="17.1" paren />
		<Ref k="nakagawa2024" p="140, 259" paren />. Morphological singular–plural distinctions are
		instead hosted on verbs (see <Xr ch="verb-structure-and-plurality" />), so the number of a
		nominal participant is generally signaled by its predicate; when a numeral explicitly indicates
		quantity, however, the verb need not take a plural stem and may remain singular
		<Ref k="kindaichi1936" paren />.
	</p>

	<p>
		When plurality is made explicit on a noun phrase, Hokkaido Ainu places the formal noun
		<i lang="ain-Latn">utar</i> (historically derived from the noun <i lang="ain-Latn">utari</i>
		‘friend, relative, fellow Ainu’, whose concept stem <i lang="ain-Latn">utar</i> and affiliative
		<i lang="ain-Latn">utari</i> survive alongside collective <i lang="ain-Latn">'utár</i> ‘(Ainu)
		people’; <Ref k="janhunen2022" p="2.2" paren /> <Ref k="nakagawa2022pos" p="14.3" paren />
		<Ref k="refsing1986" p="159" paren /> <Ref k="sato2008" p="181" paren />) in apposition after
		the head noun <Ref k="kindaichi1936" paren /> <Ref k="sato2008" p="181" paren />. Beyond simple
		plurality (<i lang="ain-Latn">aynu-utar</i>, <i lang="ain-Latn">cip-utar</i>;
		<Ref k="shibatani1990" p="32" paren />), <i lang="ain-Latn">utar</i> conveys associative
		plurality on animates (‘X and company’, e.g. <i lang="ain-Latn">acha utar arki</i> ‘Uncle and
		his party came’; <Ref k="kindaichi1936" paren />), pluralizes personal pronouns, and acts as a
		plural nominalizer on verbal stems—exclusively referring to human beings in Shizunai
		<Ref k="refsing1986" p="159, 161" paren />. With <i lang="ain-Latn">hekachi</i> ‘child’,
		<i lang="ain-Latn">utar</i> fuses into the lexicalized plural <i lang="ain-Latn">hekattar</i>,
		which can take a second <i lang="ain-Latn">utar</i> as <i lang="ain-Latn">hekattar utar</i>
		<Ref k="kindaichi1936" paren />.
	</p>

	<p>
		Two aspects of <i lang="ain-Latn">utar</i> are contested in the literature ‹contested›:
	</p>
	<ul>
		<li>
			<strong>Animacy restrictions:</strong> <Ref k="kindaichi1936" /> state that
			<i lang="ain-Latn">utar</i> cannot attach to inanimate nouns such as
			<i lang="ain-Latn">shuma</i> ‘stone’ or <i lang="ain-Latn">ni</i> ‘tree’, and
			<Ref k="refsing1986" p="159" /> reports that in Shizunai <i lang="ain-Latn">-utar</i> is
			common on humans, rare on animals, and never occurs on inanimates. Conversely,
			<Ref k="sato2008" p="298" /> attests <i lang="ain-Latn">utar</i> freely on non-human living
			beings, and <Ref k="nakagawa2024" p="259" /> explicitly cites inanimate combinations such as
			<i lang="ain-Latn">suma utar</i> ‘stones’ and <i lang="ain-Latn">ni utar</i> ‘trees’,
			corroborated in Saru oral narratives by <i lang="ain-Latn">a=kor rus utar</i> ‘(one’s) furs’
			‹corpus-confirmed›.
		</li>
		<li>
			<strong>Ordering relative to the affiliative suffix:</strong> For Shizunai,
			<Ref k="bugaeva2015" p="57" /> states that placing <i lang="ain-Latn">-utar</i> inside the
			possessive suffix (<i lang="ain-Latn">a=yup-utar-i</i>) marks an associative plural while
			placing <i lang="ain-Latn">utar</i> outside (<i lang="ain-Latn">a=yup-i utar</i>) marks a
			regular plural, whereas <Ref k="shibatani1990" p="32" /> asserts the exact reverse
			(<i lang="ain-Latn">ku-yup-utar-i</i> ‘my older brothers’ vs.
			<i lang="ain-Latn">ku-yup-i-utar</i> ‘my older brother and others’).
		</li>
	</ul>

	<Ex
		m="inne hekattar arki"
		g="many child-ASS come.PL"
		tr="many children came"
		cite="kindaichi1936:31"
		dial="HK"
	/>

	<Ex
		m="cikap-po utar"
		g="bird-DIM ASS"
		tr="small birds"
		cite="nakagawa2024:258"
		dial="SAR"
		place="Nakagawa ex. 333"
	/>

	<Ex
		m="wen cikap-po utar"
		g="be.bad bird-DIM people"
		tr="bad little birds"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 15"
	/>

	<Ex
		m="hinak wa arki wen cikap-po utar"
		g="where from come.PL bad bird-DIM ASS"
		tr="the bad little birds that had come from somewhere"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 15"
	/>

	<Ex
		m="a=kor rus utar"
		g="4.A=have fur ASS"
		tr="(one's) furs"
		cite="biratori1969"
		dial="SAR"
		place="Kawakami Matsuko (1986)"
	/>

	<Ex
		m="okkaypo utari ne yakka"
		g="young.man group COP even.though"
		tr="even though they are young men"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7"
	/>

	<p>
		A small lexical set of entities conceived as inherently plural is formed by full reduplication,
		including <i lang="ain-Latn">chaichai</i>, <i lang="ain-Latn">kaukau</i>,
		<i lang="ain-Latn">kaikai</i>, <i lang="ain-Latn">kankan</i>, <i lang="ain-Latn">merimeri</i>,
		<i lang="ain-Latn">paspas</i>, <i lang="ain-Latn">pisepise</i>, and
		<i lang="ain-Latn">ramram</i> <Ref k="kindaichi1936" paren />
		<Ref k="refsing1986" p="81, 159" paren />.
	</p>

	<p>
		By contrast with Hokkaido Ainu, Sakhalin Ainu developed a dedicated possessive plural suffix
		<i lang="ain-Latn">-(a)hcin</i> (Western) / <i lang="ain-Latn">-(a)hsin</i> (Eastern) that
		attaches exclusively to affiliative forms and indexes either a plural possessor, plural
		possessees, or both (and is non-obligatory and can even attach to complementizers, showing it is
		not a grammaticalized number inflection) <Ref k="murasaki2025" p="100–101" paren />
		<Ref k="nakagawa2024" p="110, 259–261" paren /> <Ref k="tangiku2022" p="9.4, 9.6" paren />.
		For non-affiliative nouns, Sakhalin Ainu distinguishes three graded post-nominal determiners
		(adnominal post-words, Japanese <em>rentai-kōshi</em> 連体後詞, which can also stand as
		independent nouns)—<i lang="ain-Latn">'uta(h)/'utara</i> (moderate plural, usable on all
		non-affiliative nouns, not only humans), <i lang="ain-Latn">'oy</i> (larger group), and
		<i lang="ain-Latn">'ikiri</i> (large crowd/host)—and plural marking is especially pervasive in
		the elder register <Ref k="murasaki2025" p="59, 87, 102–103" paren />.
	</p>
</S>

<S t="Noun Phrase Structure, Modification, and Coordination" id="np-structure">
	<p>
		The Hokkaido Ainu noun phrase is strictly head-final: every adnominal modifier—demonstratives,
		adnouns, numerals, possessive phrases, property verbs, adnominal postpositional phrases, and
		relative clauses—precedes the head noun ‹consensus› <Ref k="bugaeva2012" p="476–477" paren />
		<Ref k="kindaichi1936" paren /> <Ref k="refsing1986" p="79, 161" paren />
		<Ref k="shibatani1990" p="22, 38, 40" paren />. Regardless of its internal complexity, every
		noun phrase has an overall arity of &minus;1 <Ref k="nakagawa2024" p="368, 379" paren />. A
		minimal NP consists of a single general noun, proper name, quantity noun, or independent
		positional <Ref k="refsing1986" p="274" paren />; both conceptual and affiliative common nouns
		accept modification by verb phrases, noun phrases, and prenominals
		<Ref k="nakagawa2022pos" p="14.3" paren />. An affiliative noun and its possessor antecedent
		belong structurally to two separate NPs that combine into a single NP, though omitting an overt
		possessor NP is most natural when it is indexed by a prefix on the possessee
		<Ref k="bugaeva2022" p="1.5" paren /> <Ref k="nakagawa2024" p="369" paren />. (Sakhalin Ainu
		similarly exhibits six NP types: bare noun, affiliative noun, adnominal + noun, noun + adnominal
		postposition, VP + formal noun, and noun + locative noun; <Ref k="murasaki2025" p="98" paren />.)
	</p>

	<table>
		<caption>Major adnominal modification patterns in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Modifier type</th>
				<th>Pattern</th>
				<th>Attested example</th>
				<th>Gloss / translation</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Demonstrative / adnoun</td>
				<td>DEM / ADNOUN + N</td>
				<td><i lang="ain-Latn">tan cise</i>; <i lang="ain-Latn">sino</i> + N; <i lang="ain-Latn">mosma</i> + N</td>
				<td>‘this house’; ‘real …’; ‘other …’ <Ref k="sato2008" p="131" paren /> <Ref k="refsing1986" p="155" paren /></td>
			</tr>
			<tr>
				<td>Numeral</td>
				<td>NUM + N (or N + NUM)</td>
				<td><i lang="ain-Latn">tu cip</i>; <i lang="ain-Latn">asikne okkayo</i></td>
				<td>‘two boats’; ‘five men’ <Ref k="nakagawa2024" p="383–384, 461" paren /></td>
			</tr>
			<tr>
				<td>Alienable possessor</td>
				<td>[POSS=kor] + N</td>
				<td><i lang="ain-Latn">a=kor cip</i></td>
				<td>‘my/one’s boat’ <Ref k="nakagawa2024" p="218" paren /></td>
			</tr>
			<tr>
				<td>Inalienable possessor</td>
				<td>POSS=N-POSS</td>
				<td><i lang="ain-Latn">ku=teke-he</i></td>
				<td>‘my hand’ <Ref k="nakagawa2024" p="219" paren /></td>
			</tr>
			<tr>
				<td>Attributive postposition</td>
				<td>N<sub>1</sub> + <i lang="ain-Latn">un / ne / kor</i> + N<sub>2</sub></td>
				<td><i lang="ain-Latn">Sar un kur</i></td>
				<td>‘a Saru person’ <Ref k="refsing1986" p="161" paren /> <Ref k="nakagawa2024" p="301" paren /></td>
			</tr>
			<tr>
				<td>Property verb / relative clause</td>
				<td>[Clause] + N</td>
				<td><i lang="ain-Latn">pon hekaci</i>; <i lang="ain-Latn">apkas utar</i></td>
				<td>‘a small child’; ‘the people who were walking’ <Ref k="nakagawa2022pos" p="475" paren /></td>
			</tr>
			<tr>
				<td>Possessor NP + locational N</td>
				<td>NP + N<sub>LOC</sub> + P</td>
				<td><i lang="ain-Latn">sike-he kasi ta</i></td>
				<td>‘on top of the luggage’ <Ref k="ilcaa1976" paren /></td>
			</tr>
		</tbody>
	</table>

	<p>
		Modifier ordering and closed-class adnominal modifiers obey tight distributional constraints:
	</p>
	<ul>
		<li>
			<strong>Relative order of modifiers:</strong> Proper nouns precede common nouns
			<Ref k="shibatani1990" p="24" paren />; numerals precede attributive verbs
			<Ref k="shibatani1990" p="42" paren /> (and a pronominal affix or stative verb may intervene
			between an adnominal numeral and the head noun; <Ref k="refsing1986" paren />). A numeral may
			also follow a noun phrase to form a single NP <Ref k="nakagawa2024" p="383" paren />. In
			Shizunai, nouns in the subset that accepts <i lang="ain-Latn">-utar</i> generally take
			<i lang="ain-Latn">-utar</i> when quantified by numerals greater than one
			<Ref k="refsing1986" p="117" paren />. When a modified noun (such as
			<i lang="ain-Latn">ri cikuni</i> ‘tall tree’) precedes a locational noun, the head noun is
			frequently repeated before the locational noun <Ref k="sato2008" p="336" paren />.
		</li>
		<li>
			<strong>Adnouns (prenominals):</strong> Most adnouns are deictic, anaphoric, interrogative, or
			numeral (<i lang="ain-Latn">tan, ne, hempak, hinaan, sine, wan</i>;
			<Ref k="nakagawa2024" p="384" paren /> <Ref k="refsing1986" p="77, 155" paren />). Lexical
			adnouns include <i lang="ain-Latn">mosma</i> ‘other’ (also in the idiom
			<i lang="ain-Latn">mosmanoan</i> ‘keep silent’), <i lang="ain-Latn">sino</i> ‘real’,
			<i lang="ain-Latn">sonno</i> ‘true/real’, <i lang="ain-Latn">oyaykino</i> ‘various’ (also
			adverbial), <i lang="ain-Latn">anun</i> ‘strange(r)’, and <i lang="ain-Latn">piskan</i>
			‘widespread / everywhere’ (the latter two rarely independent nouns;
			<Ref k="refsing1986" p="155" paren /> <Ref k="sato2008" p="343" paren />). Adnouns and
			pronominal prefixes on a general noun are mutually exclusive
			<Ref k="refsing1986" p="274" paren />.
		</li>
		<li>
			<strong>Attributive postpositions and derived modifiers:</strong> <Ref k="refsing1986" p="161" />
			identifies three attributive postpositions: <i lang="ain-Latn">un</i> (predominantly spatial
			affiliation), <i lang="ain-Latn">ne</i> (identity or class membership), and
			<i lang="ain-Latn">kor</i> (possession). <Ref k="nakagawa2024" p="301–302" /> distinguishes
			the case particle <i lang="ain-Latn">un</i> (expressing affiliation of N<sub>2</sub> to
			N<sub>1</sub>) from the verb <i lang="ain-Latn">un</i> in
			<code>N<sub>1</sub> + un + N<sub>2</sub></code> (‘N<sub>2</sub> to which N<sub>1</sub> is
			attached’). Nominal modifiers can also be derived by compounding nouns with
			<i lang="ain-Latn">an</i> ‘exist’ or <i lang="ain-Latn">sak</i> ‘lack’
			<Ref k="shibatani1990" p="40" paren />.
		</li>
	</ul>

	<Ex
		m="tu cip"
		g="two boat"
		tr="two boats"
		cite="nakagawa2024:461"
		dial="HK"
	/>

	<Ex
		m="asikne okkayo"
		g="five man"
		tr="five men"
		cite="nakagawa2024:461"
		dial="HK"
	/>

	<Ex
		m="pon hekaci"
		g="be.small child"
		tr="a small child"
		cite="nakagawa2022pos:475"
		dial="HK"
	/>

	<Ex
		m="a=kor cip"
		g="4.A=have boat"
		tr="my/one's boat"
		cite="nakagawa2024:218"
		dial="HK"
	/>

	<Ex
		m="ku=teke-he"
		g="1SG.A=hand-POSS"
		tr="my hand"
		cite="nakagawa2024:219"
		dial="HK"
	/>

	<Ex
		m="apkas utar arki ru-we ne"
		g="walk people come.PL track-POSS COP"
		tr="The people who were walking came."
		cite="nakagawa2022pos:475"
		dial="HK"
	/>

	<Ex
		m="nea menoko ani turepta ni"
		g="that woman INS dig.uba.lily stick"
		tr="the stick with which that woman dug uba-lilies"
		cite="nakagawa2024:506"
		dial="HK"
	/>

	<Ex
		m="sike-he kasi ta"
		g="luggage-POSS top LOC"
		tr="on top of the luggage"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 8"
	/>

	<p>
		When a possessed head noun is modified by an attributive verb, the attributive verb may either
		precede the personal prefix or interpolate between the possessive prefix and the head noun—as in
		Shizunai <i lang="ain-Latn">ku wen mataki</i> ‘my poor younger sister’
		<Ref k="refsing1986" p="155" paren /> <Ref k="shibatani1990" p="42" paren />. The structural
		status of such interpolated sequences is debated ‹contested› <Ref k="shibatani1990" paren />:
		Tamura analyzes them as single words, Hattori treats them as “word concatenations” on the
		grounds that each unit retains its own prosodeme, and Shibatani analyzes them as word-formation
		incorporation of attributive elements into the head noun. Strict dialectal constraints apply:
		Saru Ainu permits only a single attribute between the personal prefix and the head noun (ruling
		out adverbially modified *<i lang="ain-Latn">k-earkinne-arka-sikihi</i>); Sakhalin Ainu permits
		an adverb + attributive verb (<i lang="ain-Latn">e-pon-no poro setaha</i>) while still rejecting
		overlong strings (*<i lang="ain-Latn">e-sine kurasno poro setaha</i>); and double personal
		prefixation on both attribute and head (*<i lang="ain-Latn">e-kurasno poro e-setaha</i>) is
		universally ungrammatical <Ref k="shibatani1990" paren />.
	</p>

	<p>
		<strong>Noun phrase coordination</strong> exhibits three strategies with clear regional
		distribution <Ref k="nakagawafukazawa2022" p="8.4" paren />
		<Ref k="nakagawa2022pos" p="14.6" paren /> <Ref k="nakagawa2024" p="324–326, 370" paren />
		<Ref k="refsing1986" p="79, 274" paren /> <Ref k="sato2008" p="184, 191" paren />
		<Ref k="shibatani1990" p="22, 36" paren />:
	</p>
	<ul>
		<li>
			<strong>Simple juxtaposition (asyndeton):</strong> Two or more NPs are juxtaposed directly
			without a conjunction (e.g. <i lang="ain-Latn">saranip makiri</i> ‘a woven bag and a knife’).
			This is the primary strategy in Saru and Chitose, which lack the coordinator
			<i lang="ain-Latn">newa</i> altogether.
		</li>
		<li>
			<strong>Coordinating particle <i lang="ain-Latn">newa</i> ‘and’:</strong> Used in dialects
			outside Saru and Chitose to join NPs into a single coordinate NP of arity &minus;1. Unlike
			additive/focus particles such as <i lang="ain-Latn">ka</i> and <i lang="ain-Latn">hem</i>,
			<i lang="ain-Latn">newa</i> is never placed after the final conjunct, whereas other
			coordinative postpositions in Shizunai are often repeated after each coordinated NP.
		</li>
		<li>
			<strong>Enumerative <i lang="ain-Latn">usa</i>:</strong> In Tokachi and Kushiro,
			<i lang="ain-Latn">usa</i> functions like a focus particle coordinating NPs in parallel; in
			other Hokkaido dialects, it operates prenominally in the repetitive pattern
			<i lang="ain-Latn">usa … usa …</i> (or as an adnoun ‘lots of’), and in Shizunai it can also
			follow two or more nouns to mark open-ended enumeration (‘various X and Y and other things’).
		</li>
	</ul>
</S>
