<script lang="ts">
	import { S, Ex, Ref, Xr } from '$lib/grammar/components';
</script>

<S t="Latin phonemic transcription" id="latin-phonemic-transcription">
	<p>
		This reference grammar writes Hokkaido Ainu in the standard modern Latin phonemic orthography
		developed in Japanese Ainu linguistics and widely adopted internationally
		<Ref k="refsing1986" p="66" paren /> ‹consensus›. Five vowel graphemes (<i lang="ain-Latn">a, i, u, e, o</i>)
		and eleven consonant graphemes (<i lang="ain-Latn">p, t, k, c, s, h, m, n, r, w, y</i>) represent
		the segmental phonemes of Hokkaido Ainu (see <Xr ch="segmental-phonology-and-phonotactics" />).
		The letter <i lang="ain-Latn">c</i> denotes the voiceless palatal affricate [tʃ]
		<Ref k="bugaeva2022" p="20.2" paren />, and voiceless stop symbols
		<i lang="ain-Latn">p, t, k</i> are used uniformly regardless of intervocalic or post-nasal
		allophonic voicing. Non-obligatory phonetic alternations across morpheme boundaries are
		generally not marked in phonemic transcription <Ref k="refsing1986" p="70" paren />.
	</p>

	<Ex
		m="eani pirka cep somo ne"
		g="2SG good fish NEG COP"
		tr="You are not a good fish."
		cite="sakaguchi2019:245–246"
	/>

	<Ex
		m="somo a=e ya"
		g="NEG 4.A=eat Q"
		tr="Is it not eaten?"
		cite="sakaguchi2019:245–246"
	/>

	<p>
		Two specialized phonetic values and conventions appear when citing comparative or poetic sources:
		in Sakhalin Ainu phonological descriptions, <i lang="ain-Latn">h</i> represents the fricative
		phoneme /x/, surfacing as [x], [ɕ], or [f] according to the preceding vowel
		<Ref k="alonso2022" p="5.4" paren /> (whereas <Ref k="chiri1942" /> treated syllable-initial
		<i lang="ain-Latn">h</i> and syllable-final <i lang="ain-Latn">x</i> as separate phonemes in a
		twelve-consonant inventory; <Ref k="nakagawa2024" p="56" paren />). In poetic refrains such as
		<i lang="ain-Latn">n n kato</i>, <i lang="ain-Latn">n</i> can represent a nasalized vowel
		resembling [u] <Ref k="sato2008" p="286" paren />. Within linguistic prose, a tilde
		(<i lang="ain-Latn">~</i>) marks alternating forms of the same morpheme or word (e.g.,
		<i lang="ain-Latn">p ~ pe</i>; <Ref k="nakagawa2024" p="18" paren />). Some Japanese-tradition
		Latin transcriptions also render unassimilated Japanese words in ALL CAPITALS, reserving
		lowercase for Ainu forms and <i lang="ain-Latn">sakehe</i> refrains
		<Ref k="nakagawa2024" p="18" paren />.
	</p>
</S>

<S t="Katakana orthographies and small-kana codas" id="katakana-and-small-kana-codas">
	<p>
		Before Batchelor’s romanization, Ainu in Japan was transcribed in Japanese kana
		<Ref k="refsing1986" p="18–19" paren />. Because Japanese kana is moraic and lacks native
		symbols for most closed-syllable codas or for the syllable <i lang="ain-Latn">tu</i>, Japanese
		and Ainu scholars devised successive katakana conventions to represent syllable-final consonants
		and non-Japanese CV sequences.
	</p>

	<table>
		<caption>Major katakana conventions for Hokkaido Ainu codas and geminates</caption>
		<thead>
			<tr>
				<th>System / source</th>
				<th>Coda consonants</th>
				<th>Coda <i lang="ain-Latn">-r</i></th>
				<th>Small <span lang="ain-Kana">ッ</span> &amp; geminates</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Nagata Hōsei (1891) <Ref k="nakagawa2024" p="61–62" paren /></td>
				<td>Small kana to right/below: <i lang="ain-Latn">p</i> <span lang="ain-Kana">ㇷ゚</span>, <i lang="ain-Latn">t</i> <span lang="ain-Kana">ッ</span>, <i lang="ain-Latn">k</i> <span lang="ain-Kana">ㇰ</span>, <i lang="ain-Latn">m</i> <span lang="ain-Kana">ㇺ</span>, <i lang="ain-Latn">s</i> <span lang="ain-Kana">ㇱュ</span></td>
				<td>Small/reduced kana</td>
				<td><span lang="ain-Kana">ッ</span> = coda <i lang="ain-Latn">-t</i> only; not used for geminates (<i lang="ain-Latn">wakka, ceppo</i>)</td>
			</tr>
			<tr>
				<td>Kindaichi (1923, <em>Ainu seiten</em>) <Ref k="nakagawa2024" p="62" paren /></td>
				<td>Full-size kana: <i lang="ain-Latn">p</i> <span lang="ain-Kana">プ</span>, <i lang="ain-Latn">t</i> <span lang="ain-Kana">ツ</span>, <i lang="ain-Latn">k</i> <span lang="ain-Kana">ク</span>, <i lang="ain-Latn">m</i> <span lang="ain-Kana">ム</span>, <i lang="ain-Latn">s</i> <span lang="ain-Kana">シ</span></td>
				<td>Harmonic <span lang="ain-Kana">ラ・リ・ル・レ・ロ</span> (<i lang="ain-Latn">arpa, pirka, mokor</i>)</td>
				<td><span lang="ain-Kana">ッ</span> = coda <i lang="ain-Latn">-t</i> only; geminates written with full-size kana</td>
			</tr>
			<tr>
				<td>Chiri (1953–1954) <Ref k="nakagawa2024" p="63–64" paren /></td>
				<td>Small <span lang="ain-Kana">ィ</span>/<span lang="ain-Kana">ゥ</span> for <i lang="ain-Latn">-y/-w</i> (<i lang="ain-Latn">puy, maw</i>); Sakhalin <i lang="ain-Latn">-x</i> harmonic <span lang="ain-Kana">ハ〜ホ</span></td>
				<td>Uniform <span lang="ain-Kana">ル</span> in <em>Ningen-hen</em> (1954)</td>
				<td>Accent marked via katakana/hiragana mix (e.g., <i lang="ain-Latn">turep</i> <span lang="ain-Kana">ドれプ</span>, <i lang="ain-Latn">surku</i> <span lang="ain-Kana">すルク</span>)</td>
			</tr>
			<tr>
				<td><em>Akor Itak</em> <Ref k="utari1994" paren />; <Ref k="nakagawa2024" p="68" paren /></td>
				<td>Full-size <span lang="ain-Kana">プ・ッ・ク・シ・ム・ン・イ・ウ</span></td>
				<td>Harmonic <em>ra</em>-row kana</td>
				<td><span lang="ain-Kana">ッ</span> used for geminates (<i lang="ain-Latn">-pp-, -tt-, -kk-, -ss-</i>), neutralizing <i lang="ain-Latn">mitpo</i> / <i lang="ain-Latn">mippo</i></td>
			</tr>
			<tr>
				<td><Ref k="tamura1997" />; <Ref k="nakagawa2024" p="69" paren /></td>
				<td>Coda <i lang="ain-Latn">-t</i> written <span lang="ain-Kana">ト</span> instead of <span lang="ain-Kana">ッ</span></td>
				<td>Harmonic small <em>ra</em>-row</td>
				<td>Distinguishes coronal clusters (<i lang="ain-Latn">mitpo, matkosanu</i>) from geminates</td>
			</tr>
			<tr>
				<td><Ref k="sato2008" p="16" />; small-kana standard <Ref k="nakagawa2024" p="68" paren /></td>
				<td>Small kana <span lang="ain-Kana">ㇷ゚・ッ・ㇰ・ㇱ・ㇺ・ィ・ゥ</span>; regular <span lang="ain-Kana">ン</span> for <i lang="ain-Latn">-n</i></td>
				<td>Small harmonic <em>ra</em>-row</td>
				<td><span lang="ain-Kana">ッ</span> = coronal coda <i lang="ain-Latn">-t</i>; geminates use small coda kana (<i lang="ain-Latn">mitpo</i> vs. <i lang="ain-Latn">mippo</i>; <i lang="ain-Latn">matkosanu</i> vs. <i lang="ain-Latn">makkosanu</i>)</td>
			</tr>
		</tbody>
	</table>

	<p>
		The syllable <i lang="ain-Latn">tu</i> has a similarly varied orthographic history: Edo-period
		writers created <em>han-dakuten</em> graphs <span lang="ain-Kana">ト°</span> and
		<span lang="ain-Kana">ツ°</span> <Ref k="ono2022" p="12.8" paren />, early sources and
		<em>Moshiogusa</em> used <span lang="ain-Kana">ヅ</span> or <span lang="ain-Kana">ド</span>,
		Nagata (1891) wrote <span lang="ain-Kana">ド</span>, and Haginaka (1973) explicitly proposed
		<span lang="ain-Kana">トゥ</span>—subsequently adopted in <em>Akor Itak</em>—although the 2005
		revised edition of Kayano Shigeru’s <em>Uepeker shūtaisei</em> systematically reverted
		<span lang="ain-Kana">トゥ</span> back to <span lang="ain-Kana">ド</span>
		<Ref k="nakagawa2024" p="66, 68" paren />. Individual writers also developed personal kana
		practices: Kura Sunazawa avoided <em>yōon</em> digraphs and contrasted
		<span lang="ain-Kana">エ</span> for <i lang="ain-Latn">ʔe</i> against
		<span lang="ain-Kana">ヱ</span> for <i lang="ain-Latn">we</i> and <i lang="ain-Latn">ye</i>
		<Ref k="kirikae1997" p="5–6" paren />, while Yamamoto Tasuke proposed an experimental
		single-character ‘Ainu script’ in <em>Ainu Mosiri</em> for two-kana syllables such as
		<i lang="ain-Latn">cha, chu, che, cho, sha, shu, she, sho, tu, ye, we, wo</i>
		<Ref k="nakagawa2024" p="64" paren />.
	</p>
</S>

<S t="Historical romanizations and the Batchelor tradition" id="historical-orthographies-and-batchelor">
	<p>
		Early Latin-script works—most prominently John Batchelor’s dictionary, grammar, and Bible
		translations—differ systematically from modern phonemic transcription. Batchelor wrote
		<i lang="ain-Latn">ci</i> [tʃi] as <i lang="ain-Latn">chi</i> and palatalized
		<i lang="ain-Latn">s</i> as <i lang="ain-Latn">sh</i> <Ref k="kirikae1997" p="10" paren />,
		and—alongside Kindaichi and Chiri Yukie—used voiced stop letters
		<i lang="ain-Latn">b, d, g</i> in addition to voiceless <i lang="ain-Latn">p, t, k</i>
		<Ref k="nakagawa2024" p="55" paren />. More problematically, Batchelor failed to recognize
		syllable-final <i lang="ain-Latn">-r</i>, writing echo vowels on every coda
		<i lang="ain-Latn">-r</i> (e.g., <em>nukara</em> for <i lang="ain-Latn">nukar</i>,
		<em>pirika</em> for <i lang="ain-Latn">pirka</i>) <Ref k="refsing1986" p="56" paren />;
		<Ref k="nakagawa2024" p="55" paren />.
	</p>
	<p>
		<Ref k="chiri1923" /> (<em>Ainu Shin’yōshū</em>) was the first publication to distinguish
		syllable-final <i lang="ain-Latn">-r</i> from <i lang="ain-Latn">/rV/</i> consistently,
		establishing the modern orthographic norm <Ref k="nakagawa2024" p="30, 55" paren /> ‹consensus›.
		Philological caution is necessary whenever citing Batchelor or other pre-structuralist records:
		Batchelor’s dictionary and grammar cannot be relied upon uncritically as primary grammatical
		sources, and where entries diverge, his English glosses are often much closer to the actual
		meaning than his Japanese translations <Ref k="refsing1986" p="18–19" paren />. Older dialect
		transcriptions similarly require morphological re-segmentation—for example, Tokachi forms
		historically printed as <em>ruwe sitapan</em> must be analyzed as
		<i lang="ain-Latn">ru estap an</i> <Ref k="nakagawa2024" p="403" paren />. When this grammar
		cites nineteenth-century texts such as <Ref k="batchelor1897" />, forms are normalized to
		phonemic transcription unless orthographic history is directly under discussion:
	</p>

	<Ex
		m="inkar=an"
		g="look=4.S"
		tr="Behold!"
		lit="one looks"
		cite="batchelor1897:Rev. 1:7"
	/>

	<Ex
		m="Ecipt mosir or ta e=kira"
		g="Egypt land place LOC 2SG.S=flee"
		tr="flee to the land of Egypt"
		cite="batchelor1897:Matt. 2:13"
	/>
</S>

<S t="Word division and morpheme boundaries" id="word-division-and-morpheme-boundaries">
	<p>
		In interlinear examples throughout this grammar, whitespace separates orthographic words, hyphens
		(<code>-</code>) separate derivational, valency-changing, and possessive affixes from their stems
		(as in <i lang="ain-Latn">ruw-e</i> below), and equals signs (<code>=</code>) separate personal
		markers from verbal or nominal hosts:
	</p>

	<Ex
		m="tanpe kusu tan mosir ka ta okay ruw-e ne"
		g="this.thing because this land surface LOC exist.PL track-POSS COP"
		tr="That is why they are in this land."
		cite="sakaguchi2019:245–246"
	/>

	<p>
		The equals sign in Ainu linguistics follows the descriptive convention popularized by Nakagawa
		rather than the Leipzig clitic-boundary definition <Ref k="yu2025" paren />: it visually
		separates personal affixes from stems so readers can locate the dictionary headword immediately,
		without asserting that every person marker is syntactically a clitic (see
		<Xr ch="person-marking-and-alignment" />). Phonologically, personal affixes are pronounced
		continuously with adjacent elements with no break or pause at the boundary marked by
		<code>=</code> <Ref k="murasaki2025" p="23" paren /> ‹consensus›.
	</p>
</S>

<S t="Leipzig glossing and citation format" id="leipzig-glossing-and-interlinear-format">
	<p>
		Interlinear examples follow the Leipzig Glossing Rules supplemented with categories required for
		Hokkaido Ainu morphosyntax (full list in the Abbreviations table and
		<Xr ch="glossary-of-grammatical-terms" />). Each example gives a morphemic transcription line
		aligned word-for-word with an interlinear gloss, an idiomatic English translation (with optional
		literal translation), a bibliographic citation with page or text locator, and a dialect tag where
		known.
	</p>
	<p>
		Core Ainu-specific gloss conventions include numeric person labels
		(<code>1SG</code>, <code>1PL</code>, <code>2SG</code>, <code>2PL</code>, <code>3SG</code>,
		<code>3PL</code>, and <code>4</code> for the fourth/indefinite/logophoric person), syntactic role
		labels (<code>A</code>, <code>S</code>, <code>O</code>) reflecting Ainu’s tripartite person
		indexing, <code>POSS</code> for the nominal possessive (‘belonging’) form,
		<code>APPL</code> / <code>ANTIP</code> / <code>REFL</code> / <code>RECP</code> /
		<code>CAUS</code> for valency morphology, and evidential labels (<code>PERS</code>,
		<code>INFR</code>, <code>REP</code>). Dialect abbreviations identify the attested variety:
		<code>SAR</code> (Saru), <code>CHI</code> (Chitose), <code>HOR</code> (Horobetsu),
		<code>SHI</code> (Shizunai), <code>SAM</code> (Samani), <code>ABU</code> (Abuta),
		<code>ISH</code> (Ishikari), <code>TOK</code> (Tokachi), <code>ASA</code> (Asahikawa),
		<code>YAK</code> (Yakumo), and <code>HK</code> (Hokkaido, unspecified), with <code>SA</code>
		(Sakhalin) and <code>KU</code> (Kuril) reserved for comparative contrast.
	</p>
</S>

<S t="Evidence grades" id="evidence-grades">
	<p>
		Because Hokkaido Ainu documentation spans dialectally uneven corpora, historical missionary
		records, and active theoretical debates, nontrivial generalizations in this grammar carry an
		explicit inline evidence grade indicating the strength and status of the claim:
	</p>

	<table>
		<caption>Epistemic evidence grades used in this grammar</caption>
		<thead>
			<tr>
				<th>Grade</th>
				<th>Meaning</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>‹consensus›</td>
				<td>Widely established across major descriptive grammars and theoretical studies of Hokkaido Ainu.</td>
			</tr>
			<tr>
				<td>‹contested›</td>
				<td>Actively debated in the literature; competing analyses and their primary proponents are stated explicitly.</td>
			</tr>
			<tr>
				<td>‹corpus-confirmed›</td>
				<td>Directly corroborated by attested examples across natural-text or audio-archive corpora.</td>
			</tr>
			<tr>
				<td>‹corpus-suggested›</td>
				<td>Observed in limited corpus occurrences or a single dialect/speaker, awaiting broader attestation.</td>
			</tr>
			<tr>
				<td>‹speculative›</td>
				<td>Diachronic, etymological, or macro-comparative proposal not yet established by regular comparative proof.</td>
			</tr>
		</tbody>
	</table>
</S>
