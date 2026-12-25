<script lang="ts">
	import { S, Ex, Ref, Xr, A } from '$lib/grammar/components';
</script>

<S t="Directionality, Optionality, and Prosodic Domains" id="scope-and-domains">
	<p>
		Morphophonological alternations in Hokkaido Ainu are overwhelmingly <strong>regressive</strong>
		(anticipatory), modifying a syllable coda to match a following onset ‹consensus›
		<Ref k="nakagawa2024" p="36" paren />. Progressive and mutual assimilations are far more
		restricted, applying chiefly to the high-frequency particle <A w="wa" /> and to a handful of
		lexicalized compounds <Ref k="nakagawa2024" p="37" paren />.
	</p>

	<p>
		Apart from the obligatory palatalization of /t/ + /i/ → <i lang="ain-Latn">ci</i>, sandhi rules
		are variable rather than strictly categorical: their rate of application fluctuates across
		dialects, across speakers, and even within the speech of a single speaker, and phonemic
		transcriptions such as <Ref k="refsing1986" p="70" /> typically normalize them out
		<Ref k="nakagawa2024" p="38" paren />. Older speakers apply sandhi more consistently, a habit
		that sometimes carried over into their Japanese <Ref k="nakagawa2024" p="38" paren />.
	</p>

	<p>
		Both <i lang="ain-Latn">n</i>-sandhi and <i lang="ain-Latn">r</i>-sandhi apply word-internally
		and across word boundaries between morphosyntactic constituents, and both are blocked by an
		intervening pause <Ref k="shiraishi2022" p="13.6" paren />. They differ, however, in sensitivity
		to higher-level syntactic boundaries: in Saru recordings, <i lang="ain-Latn">n</i>-sandhi never
		applies across a sentence boundary (behaving as a P-structure rule constrained by syntax),
		whereas <i lang="ain-Latn">r</i>-sandhi can apply across a sentence boundary (behaving as a pure
		phonological rule) <Ref k="shiraishi2022" p="13.6" paren />. Similarly, coda consonants routinely
		resyllabify as onsets of following vowel-initial morphemes or clause-mate words (e.g.,
		<i lang="ain-Latn">cep osarkes</i> pronounced continuously as <i lang="ain-Latn">ceposarkes</i>,
		even producing boundary sequences [y_i] and [w_u] absent from monomorphemic roots), whereas
		resyllabification can be blocked—with glottal-stop insertion—before an accented vowel or across a
		reduplicant–base boundary <Ref k="refsing1986" p="70" paren />;
		<Ref k="sato2008" p="293" paren />; <Ref k="shiraishi2022" p="13.4" paren />.
	</p>
</S>

<S t="Coda /r/ Assimilation, Dissimilation, and Cluster Sandhi" id="coda-r-sandhi">
	<p>
		Syllable-final /r/ is the most active target of regressive sandhi in Hokkaido Ainu, assimilating
		to a following coronal obstruent, nasal, or glide, and dissimilating before another /r/
		‹consensus› <Ref k="bugaeva2012" p="468–469" paren />; <Ref k="nakagawa2024" p="36–37" paren />;
		<Ref k="refsing1986" p="70, 73" paren />; <Ref k="sato2008" p="12–13" paren />;
		<Ref k="shibatani1990" paren />; <Ref k="shiraishi2022" p="13.6" paren />.
	</p>

	<table>
		<caption>Coda /r/ and stop-cluster sandhi matrix across Hokkaido dialects</caption>
		<thead>
			<tr>
				<th>Input</th>
				<th>Output</th>
				<th>Process &amp; Dialectal Scope</th>
				<th>Examples</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-r + t-</i></td>
				<td><i lang="ain-Latn">-tt-</i></td>
				<td>Regressive assimilation (almost always in Shizunai; pan-Hokkaido)</td>
				<td>
					<i lang="ain-Latn">ku=kor tasiro</i> → <i lang="ain-Latn">ku=kot tasiro</i>;
					<i lang="ain-Latn">akor tures</i> → <i lang="ain-Latn">akot tures</i>;
					<i lang="ain-Latn">akor totto</i> → <i lang="ain-Latn">akot totto</i>;
					<i lang="ain-Latn">or ta</i> → <i lang="ain-Latn">otta</i>;
					<i lang="ain-Latn">i-y-or-ta</i> → <i lang="ain-Latn">iyotta</i> ‘most’;
					<i lang="ain-Latn">rir + tursere</i> → <i lang="ain-Latn">rittursere</i>;
					<i lang="ain-Latn">utar + t-</i> → <i lang="ain-Latn">utat t-</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-r + c-</i></td>
				<td><i lang="ain-Latn">-tc-</i></td>
				<td>Regressive assimilation (pan-Hokkaido)</td>
				<td><i lang="ain-Latn">ku=kor cise</i> → <i lang="ain-Latn">ku=kot cise</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-r + n-</i></td>
				<td><i lang="ain-Latn">-nn-</i></td>
				<td>Regressive assimilation (pan-Hokkaido; also Sakhalin <i lang="ain-Latn">-rV + n-</i>)</td>
				<td>
					<i lang="ain-Latn">ku=kor nonno</i> → <i lang="ain-Latn">ku=kon nonno</i>;
					<i lang="ain-Latn">akor nispa</i> → <i lang="ain-Latn">akon nispa</i>;
					<i lang="ain-Latn">pekor nupe</i> → <i lang="ain-Latn">pekon nupe</i>;
					<i lang="ain-Latn">nankor na</i> → <i lang="ain-Latn">nankonna</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-r + r-</i></td>
				<td><i lang="ain-Latn">-nr-</i></td>
				<td>Regressive dissimilation (avoids *[rr]; also Sakhalin <i lang="ain-Latn">-rV + r-</i>)</td>
				<td>
					<i lang="ain-Latn">ku=kor rusuy</i> → <i lang="ain-Latn">ku=kon rusuy</i>;
					<i lang="ain-Latn">kor rametok</i> → <i lang="ain-Latn">kon rametok</i>;
					<i lang="ain-Latn">kar ruwe</i> → <i lang="ain-Latn">kan ruwe</i>;
					<i lang="ain-Latn">kar ro</i> → <i lang="ain-Latn">kan ro</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-r + s-</i></td>
				<td><i lang="ain-Latn">-ss-</i></td>
				<td>Regressive assimilation (esp. Northern &amp; Eastern Hokkaido / Bihoro)</td>
				<td>
					<i lang="ain-Latn">sírsesek</i> → <i lang="ain-Latn">síssesek</i> (Bihoro);
					<i lang="ain-Latn">tusse</i> (← <i lang="ain-Latn">tur</i> ‘fall’)
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-r + y-</i></td>
				<td><i lang="ain-Latn">-yy-</i> / <i lang="ain-Latn">-r_a</i></td>
				<td>
					Regressive assimilation in Chitose / lexicalized <i lang="ain-Latn">koy yupi</i>;
					<i lang="ain-Latn">y</i>-elision before interrogative <i lang="ain-Latn">ya</i>
				</td>
				<td>
					<i lang="ain-Latn">kor yupi</i> → <i lang="ain-Latn">koy yupi</i>;
					<i lang="ain-Latn">amkir + ya</i> → <i lang="ain-Latn">amkir_a</i>;
					<i lang="ain-Latn">nankor + ya</i> → <i lang="ain-Latn">nankora</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-tk-, -pk-, -kt-, -pt-</i></td>
				<td><i lang="ain-Latn">-kk-, -tt-</i></td>
				<td>Historical regressive stop-cluster assimilation (Eastern Hidaka, Tokachi, Kushiro, Shiranuka, Bihoro)</td>
				<td>
					<i lang="ain-Latn">hótke</i> → <i lang="ain-Latn">hókke</i>;
					<i lang="ain-Latn">popke</i> → <i lang="ain-Latn">pokke</i>;
					<i lang="ain-Latn">rikta</i> → <i lang="ain-Latn">ritta</i>;
					<i lang="ain-Latn">túpte</i> → <i lang="ain-Latn">tutte</i>
				</td>
			</tr>
		</tbody>
	</table>

	<p>
		The dissimilation /r + r/ → <i lang="ain-Latn">nr</i> avoids geminate *[rr] and appears across
		both verbal and auxiliary junctures, including <A w="kar" gl="pick, make" /> before the
		hortative particle <A w="ro" /> (<i lang="ain-Latn">kan ro</i>) or formal noun
		<A w="ruwe" /> (<i lang="ain-Latn">kan ruwe</i>), and <A w="kor" gl="have" /> before
		<A w="rusuy" gl="want" /> <Ref k="bugaeva2012" p="468–469" paren />;
		<Ref k="sato2008" p="108, 210" paren />; <Ref k="shibatani1990" paren />:
	</p>

	<Ex
		m="tanpe akkari nep ka somo e=kon rusuy"
		g="this.one beyond what even NEG 2SG.A=have want"
		tr="Do you not want anything more than this?"
		cite="kanazawa1898"
		dial="SAR"
		place="NINJAL topical dictionary, ‘感情’ 010#34"
		note="Coda /r/ of kor 'have' dissimilates to n before initial /r/ of rusuy 'want', surfacing as kon."
	/>

	<p>
		In northern dialects, <i lang="ain-Latn">ar-tek</i> ‘one hand’ assimilates to
		<i lang="ain-Latn">antek</i> <Ref k="kindaichi1936" paren />, and the lexical alternation
		<i lang="ain-Latn">kor</i> → <i lang="ain-Latn">koy</i> before <A w="yupi" gl="elder brother" />
		does not generalize to other <i lang="ain-Latn">y</i>-initial nouns
		<Ref k="sato2008" p="229" paren />. Historical <i lang="ain-Latn">r</i>-assimilation is old
		enough to appear in Eastern Old Japanese toponymy, where <i lang="ja">Sinanu</i> reflects Ainu
		<i lang="ain-Latn">sinam</i> (&lt; <i lang="ain-Latn">sir-nam</i> ‘be cold’) +
		<i lang="ain-Latn">nup</i> ‘mountain field’ <Ref k="vovin2022" p="6.2" paren />. Diachronically,
		Sakhalin coda /r/ before a consonant debuccalized to /h/ via an intermediate geminate stage
		([-r-C-] → [-C-C-] → [-hC-], cf. Hokkaido <i lang="ain-Latn">otta</i> versus Sakhalin
		<i lang="ain-Latn">ohta</i>) <Ref k="alonso2022" p="5.1" paren />. In Karafuto causative
		derivation, <i lang="ain-Latn">-re/-te</i> attaches prior to coda-<i lang="ain-Latn">r</i>
		echo-vowel insertion, surfacing as <i lang="ain-Latn">-te</i> after
		<i lang="ain-Latn">nukar</i> and <i lang="ain-Latn">kor</i> while triggering
		<i lang="ain-Latn">r → n</i> (<i lang="ain-Latn">nukan-te</i>, <i lang="ain-Latn">kon-te</i>)
		<Ref k="tangiku2022" p="9.2" paren />.
	</p>
</S>

<S t="Nasal Sandhi (n-Sandhi), wa-Allomorphy, and Obstruent Alternations" id="nasal-and-obstruent-sandhi">
	<p>
		Coda /n/ undergoes both allophonic place assimilation and phonemic sandhi before /s/, /y/, and
		/w/ ‹consensus› <Ref k="bugaeva2012" p="468–469" paren />;
		<Ref k="nakagawa2024" p="30, 36–37, 58" paren />; <Ref k="refsing1986" p="68, 70" paren />;
		<Ref k="sato2008" p="13" paren />; <Ref k="shibatani1990" paren />;
		<Ref k="shiraishi2022" p="13.6" paren />. Before the bilabials /p, m/, both /n/ and /m/ surface
		as [m] (<i lang="ain-Latn">pon-pe</i> → <i lang="ain-Latn">pompe</i>,
		<i lang="ain-Latn">pon menoko</i> → <i lang="ain-Latn">pom menoko</i>); before velar /k/, /n/
		and /m/ velarize to [ŋ] (e.g., <i lang="ain-Latn">honkor</i>), and /n/ slightly palatalizes
		before /i/ <Ref k="bugaeva2012" p="466–467" paren />; <Ref k="kindaichi1936" paren />;
		<Ref k="nakagawa2024" p="30, 58" paren />; <Ref k="refsing1986" p="68" paren />;
		<Ref k="shibatani1990" paren />. Historically, nasal place shift is also seen in
		<i lang="ain-Latn">pun-i</i> ‘lift, raise (SG)’ &lt; Proto-Ainu <i lang="ain-Latn">*pum-i</i>
		<Ref k="vovin2022" p="6.5" paren />. Following nasals /m, n/, stops /p, t, k/ frequently undergo
		progressive voicing <Ref k="kindaichi1936" paren />. In Sakhalin (Raichishka), coda /m/ remains
		[m] sentence-finally but assimilates to [n] before /k, t, n, s/ (<i lang="ain-Latn">-ns-</i>,
		<i lang="ain-Latn">-nk-</i>) <Ref k="murasaki2025" p="2, 89" paren />.
	</p>

	<table>
		<caption>Nasal sandhi, <i lang="ain-Latn">wa</i>-allomorphy, and obstruent/plural alternations</caption>
		<thead>
			<tr>
				<th>Input</th>
				<th>Output</th>
				<th>Condition / Notes</th>
				<th>Examples</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">-n + p/m-</i></td>
				<td><i lang="ain-Latn">[m] + p/m-</i></td>
				<td>Allophonic labial place assimilation</td>
				<td>
					<i lang="ain-Latn">pon-pe</i> → <i lang="ain-Latn">pompe</i>;
					<i lang="ain-Latn">pon menoko</i> → <i lang="ain-Latn">pom menoko</i>;
					<i lang="ain-Latn">anpe</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-n + s-</i></td>
				<td><i lang="ain-Latn">-ys-</i></td>
				<td>Regressive palatalization (almost always in Shizunai)</td>
				<td>
					<i lang="ain-Latn">pon sisam</i> → <i lang="ain-Latn">poy sisam</i>;
					<i lang="ain-Latn">pon seta</i> → <i lang="ain-Latn">poy seta</i>;
					<i lang="ain-Latn">'en- + sére</i> → <i lang="ain-Latn">'éy-sere</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-n + y-</i></td>
				<td><i lang="ain-Latn">-yy-</i></td>
				<td>Regressive glide assimilation (Sakhalin deletes <i lang="ain-Latn">y-</i> after <i lang="ain-Latn">-n, -m, -s</i>)</td>
				<td><i lang="ain-Latn">pon yuk</i> → <i lang="ain-Latn">poy yuk</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-n + r-</i></td>
				<td><i lang="ain-Latn">-yr- / -rr-</i></td>
				<td>Attested optionally in Shizunai</td>
				<td>—</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-m + wa</i></td>
				<td><i lang="ain-Latn">-m ma</i></td>
				<td>Progressive (lexically restricted to <i lang="ain-Latn">wa</i>)</td>
				<td><i lang="ain-Latn">isam wa</i> → <i lang="ain-Latn">isam ma</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-n + wa</i></td>
				<td><i lang="ain-Latn">-n ma [mm] / -ww-</i></td>
				<td>Mutual/progressive (restricted to <i lang="ain-Latn">wa</i>; [mm] is allophonic <i lang="ain-Latn">n→[m]/_m</i>)</td>
				<td>
					<i lang="ain-Latn">an wa</i> → <i lang="ain-Latn">am ma</i>;
					<i lang="ain-Latn">ahun wa</i> → <i lang="ain-Latn">ahun ma</i>;
					<i lang="ain-Latn">k-an wa</i> → <i lang="ain-Latn">k-an ma</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-p + wa</i></td>
				<td><i lang="ain-Latn">-p pa</i></td>
				<td>Progressive (restricted to <i lang="ain-Latn">wa</i>)</td>
				<td><i lang="ain-Latn">yap wa</i> → <i lang="ain-Latn">yap pa</i></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-t + i-</i></td>
				<td><i lang="ain-Latn">-ci-</i> [tɕi]</td>
				<td>Obligatory regressive palatalization (resyllabification)</td>
				<td>
					<i lang="ain-Latn">mat-ikor</i> → <i lang="ain-Latn">macikor</i>;
					<i lang="ain-Latn">mat-i</i> → <i lang="ain-Latn">maci</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-t + s-</i></td>
				<td><i lang="ain-Latn">-tc-</i></td>
				<td>Lexicalized historical compounds only</td>
				<td>
					<i lang="ain-Latn">pet + sam</i> → <i lang="ain-Latn">petcam</i>;
					<i lang="ain-Latn">sinot + sa</i> → <i lang="ain-Latn">sinotca</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-V / -n + -pa</i> (plural)</td>
				<td><i lang="ain-Latn">-pa</i> (V-drop) / <i lang="ain-Latn">-p</i></td>
				<td>Shizunai plural <i lang="ain-Latn">-pa</i> deletes stem-final V; after <i lang="ain-Latn">-n</i>, both <i lang="ain-Latn">-n</i> and <i lang="ain-Latn">-a</i> drop, yielding <i lang="ain-Latn">-p</i></td>
				<td>SG <i lang="ain-Latn">-n</i> → PL <i lang="ain-Latn">-p</i></td>
			</tr>
		</tbody>
	</table>

	<p>
		The progressive and mutual assimilations <i lang="ain-Latn">m + w</i> →
		<i lang="ain-Latn">mm</i>, <i lang="ain-Latn">n + w</i> → <i lang="ain-Latn">nm</i> [mm] (where
		surface [mm] reflects automatic labialization of /n/ before /m/, or alternatively
		<i lang="ain-Latn">ww</i>), and <i lang="ain-Latn">p + w</i> → <i lang="ain-Latn">pp</i> are
		lexically restricted to the particle <A w="wa" /> (whether functioning as a conjunctive, case,
		or sentence-final particle) <Ref k="bugaeva2012" p="468–469" paren />;
		<Ref k="nakagawa2024" p="37" paren />; <Ref k="refsing1986" p="70, 241" paren />;
		<Ref k="sato2008" p="13, 34, 159, 175, 191, 289, 306, 311, 385" paren />. Elsewhere,
		<i lang="ain-Latn">n</i>-sandhi before /w/ can produce surface sequences such as [uw] that are
		otherwise phonotactically illicit (e.g., <i lang="ain-Latn">a-esikaruwwenkasuno</i>)
		<Ref k="shiraishi2022" p="13.6" paren />. In Sakhalin Ainu, coda <i lang="ain-Latn">-n</i> can
		also assimilate <i lang="ain-Latn">yayne</i> to <i lang="ain-Latn">nayne</i>, and initial
		<i lang="ain-Latn">y-</i> drops after <i lang="ain-Latn">-n, -m, -s</i> while
		<i lang="ain-Latn">w-</i> assimilates to <i lang="ain-Latn">-m</i>
		<Ref k="murasaki2025" p="31, 89, 96" paren />.
	</p>

	<Ex
		m="tane rikin wa isam pe okake ta"
		g="now ascend CONJ be.gone NMLZ after LOC"
		tr="Now, after (the god) had ascended and vanished,"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7 [aa-irc/005#251]"
		note="The sequence rikin wa provides the canonical -n + wa environment for wa → ma assimilation."
	/>

	<p>
		Under resyllabification across morpheme or word boundaries, /t/ + /i/ obligatorily palatalizes
		to <i lang="ain-Latn">ci</i> [tɕi] ‹consensus› <Ref k="bugaeva2012" p="468–469" paren />;
		<Ref k="kindaichi1936" paren />; <Ref k="nakagawa2024" p="36, 38" paren />;
		<Ref k="shiraishi2022" p="13.4" paren />, while historical /t/ + /s/ → <i lang="ain-Latn">tc</i>
		survives in lexicalized compounds such as <i lang="ain-Latn">sinotca</i>:
	</p>

	<Ex
		m="usa mat-ikor usa tamasay"
		g="various woman-treasure various bead.necklace"
		tr="women's treasures and bead-necklaces"
		cite="biratori1969"
		dial="SAR"
		place="川上まつ子, アイヌ語アーカイブ「ワシ神の化身と人間の娘 (1986)」[nam-archive/kawakami-minwa/09#465]"
		note="Morphemic mat-ikor surfaces as macikor via obligatory /t/ + /i/ palatalization."
	/>

	<Ex
		m="matkaci a=maci turano a=u-ko-kor hine oka=an wa"
		g="girl 4.POSS=wife together 4.A=RECP-APPL-have CONJ exist.PL=4.S CONJ"
		tr="Together with my wife, I had a daughter, and we went on living."
		cite="nakagawa2024:208"
		dial="SAR"
		note="Possessed maci (< mat + -i) shows obligatory palatalization of stem-final /t/ before the affiliative suffix -i."
	/>

	<Ex
		m="sinotca-easkay=an"
		g="song.compose-be.able=4.S"
		tr="I could compose songs."
		cite="ilcaa1976"
		dial="SAR"
		note="Lexicalized sinotca (< sinot + sa) preserves historical progressive /t + s/ → tc."
	/>
</S>

<S t="Glide Epenthesis, Glide Formation, and Hiatus Resolution" id="glide-epenthesis-and-hiatus">
	<p>
		Vowel hiatus across morpheme and word boundaries is resolved through four distinct mechanisms—
		<strong>glide epenthesis</strong>, <strong>glottal-stop insertion</strong>,
		<strong>glide formation</strong>, and <strong>vowel elision</strong>—whose distribution is
		tightly conditioned by morphological class, lexicalization, and accent.
	</p>

	<table>
		<caption>Mechanisms of vowel-hiatus resolution in Hokkaido Ainu</caption>
		<thead>
			<tr>
				<th>Mechanism</th>
				<th>Phonological &amp; morphological condition</th>
				<th>Examples</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Glide epenthesis (<i lang="ain-Latn">-y-, -w-</i>)</td>
				<td>
					/i/ + /a, e, o, u/ → <i lang="ain-Latn">-y-</i>; /u/ + /a, e, o/ →
					<i lang="ain-Latn">-w-</i> (dropping [ʔ]). In Chitose/Saru restricted to prefixes
					<i lang="ain-Latn">i-, u-, si-</i> (blocked after <i lang="ain-Latn">eci=, ru-</i>,
					and incorporated stems)
				</td>
				<td>
					<i lang="ain-Latn">i-y-os</i> → <i lang="ain-Latn">iyos</i>;
					<i lang="ain-Latn">si-y-osmak</i>; <i lang="ain-Latn">u-asur-ani</i> →
					<i lang="ain-Latn">uwasurani</i>; <i lang="ain-Latn">i-ekarkar</i> →
					<i lang="ain-Latn">iyekarkar</i>; <i lang="ain-Latn">u-e-</i> →
					<i lang="ain-Latn">uwe-</i>; <i lang="ain-Latn">yai-omap</i> →
					<i lang="ain-Latn">yayómap</i>
				</td>
				<td>
					<Ref k="bugaeva2012" p="468–469" />; <Ref k="kindaichi1936" />;
					<Ref k="sato2008" p="13, 127, 249, 292" />; <Ref k="shibatani1990" />;
					<Ref k="shiraishi2022" p="13.4" />
				</td>
			</tr>
			<tr>
				<td>Glottal-stop hiatus ([ʔ])</td>
				<td>
					V₁ is non-high (/e, a, o/), or glide epenthesis is morphosyntactically blocked; in
					Shizunai, distinguishes transparent compounds from fossilized forms
				</td>
				<td>
					Shizunai transparent <i lang="ain-Latn">suʔat</i> ‘pot bail’,
					<i lang="ain-Latn">ʔuʔenewsar</i> vs. fossilized <i lang="ain-Latn">suwat</i>
					‘pothook’, <i lang="ain-Latn">uwepeker</i>
				</td>
				<td><Ref k="shiraishi2022" p="13.4" /></td>
			</tr>
			<tr>
				<td>Glide formation (devocalization)</td>
				<td>
					Unaccented stem-initial /i-/ (less regularly /u-/) → /y, w/ after accent-shifting
					(C)V prefixes (<i lang="ain-Latn">ku=, e=, i=, i-, e-, ko-, o-</i>; not
					<i lang="ain-Latn">a=, eci=</i>); blocked by inherent 1st-syllable accent or *CCC;
					<i lang="ain-Latn">a- + e/o</i> → [aj, aw]
				</td>
				<td>
					<i lang="ain-Latn">ko-ytak</i>; <i lang="ain-Latn">e-ype</i> [ejpe];
					<i lang="ain-Latn">ku-yomare</i>; <i lang="ain-Latn">ku-womare</i>;
					<i lang="ain-Latn">e-wturentekehe</i>; blocked in <i lang="ain-Latn">o'ika</i>
				</td>
				<td>
					<Ref k="bugaeva2012" p="468–469" />; <Ref k="bugaeva2022" p="20.6" />;
					<Ref k="sato2008" p="13–14, 110–111, 210" />
				</td>
			</tr>
			<tr>
				<td>Vowel coalescence &amp; elision</td>
				<td>
					Identical vowels coalesce to one; in rapid/lexicalized sequences of different vowels,
					V₁ drops
				</td>
				<td>
					<i lang="ain-Latn">kera + an</i> → <i lang="ain-Latn">keran</i>;
					<i lang="ain-Latn">ine + an + kur</i> → <i lang="ain-Latn">inankur</i>;
					<i lang="ain-Latn">hawean</i> → <i lang="ain-Latn">hawan</i>;
					<i lang="ain-Latn">haweokai</i> → <i lang="ain-Latn">hawokai</i>;
					<i lang="ain-Latn">haweash</i> → <i lang="ain-Latn">hawash</i>
				</td>
				<td><Ref k="kindaichi1936" />; <Ref k="shibatani1990" /></td>
			</tr>
		</tbody>
	</table>

	<p>
		The phonological status of intervocalic glides is analyzed differently across traditions:
		whereas <Ref k="sato2008" p="13, 127" /> and <Ref k="bugaeva2012" p="468–469" /> treat
		<i lang="ain-Latn">-y-</i> and <i lang="ain-Latn">-w-</i> after <i lang="ain-Latn">i-, u-, si-</i>
		as obligatory epenthetic segments, <Ref k="nakagawa2024" p="34" /> treats transitional [y] in
		[iyomante] and [w] in [uwenewsar] as non-phonemic and omits them in phonemic spelling
		(<i lang="ain-Latn">/iomante/</i>, <i lang="ain-Latn">/uenewsar/</i>). In Shizunai,
		<Ref k="refsing1986" p="73, 101" /> notes epenthetic [-w-] and [-y-] even across clause-mate
		words (e.g., <i lang="ain-Latn">tooka pe</i> realized [tookajpe]), whereas
		<Ref k="shiraishi2022" p="13.4" /> links glide insertion specifically to semantic opacity.
		Diphthong-final nouns taking concrete <i lang="ain-Latn">-e</i> likewise resolve hiatus via
		glides (<i lang="ain-Latn">i + e → ye</i>, <i lang="ain-Latn">u + e → we</i>), and
		<i lang="ain-Latn">yai-</i> before vowel-initial stems yields <i lang="ain-Latn">yayewen</i> and
		<i lang="ain-Latn">yayómap</i> <Ref k="kindaichi1936" paren />.
	</p>

	<Ex
		m="iyos onne pa wa isam"
		g="then grow.old PL CONJ be.gone"
		tr="Then they grew old and passed away."
		cite="ilcaa1976"
		dial="SAR"
		note="iyos 'then, after that' derives from i- + os 'behind' with epenthetic glide -y-."
	/>

	<Ex
		m="uwepeker anak sunke hawe ka somo ne"
		g="uwepeker TOP lie talk also NEG COP"
		tr="Uwepeker is not false talk at all."
		cite="zaidanradio2001"
		dial="HOR"
		note="Fossilized uwepeker (< u- + e- + peker) incorporates the epenthetic labial glide -w-."
	/>
</S>

<S t="Personal-Affix Junctural Sandhi and Connected-Speech Reduction" id="personal-affix-sandhi">
	<p>
		A sharp southwestern Hokkaido isogloss governs the contraction of the first-person singular
		subject prefix <i lang="ain-Latn">ku=</i> and the first-person plural exclusive subject prefix
		<i lang="ain-Latn">ci=</i> before vowel-initial verbs or nouns (beginning with /a, u, e, o/). In
		the <strong>Saru, Chitose, and Mukawa</strong> (Western Hidaka) dialects,
		<i lang="ain-Latn">ku=</i> and <i lang="ain-Latn">ci=</i> drop their vowels to become
		<i lang="ain-Latn">k=</i> and <i lang="ain-Latn">c=</i>; in rule ordering, prefixal
		accent shift applies <em>before</em> vowel deletion, so the fused initial syllable surfaces with
		high pitch (<i lang="ain-Latn">omáre</i> → <i lang="ain-Latn">k=ómare</i>,
		<i lang="ain-Latn">etú</i> → <i lang="ain-Latn">c=étu</i>, <i lang="ain-Latn">omáp</i> →
		<i lang="ain-Latn">ko.map</i>) ‹consensus› <Ref k="bugaeva2012" p="468–469" paren />;
		<Ref k="nakagawa2024" p="33, 52, 59–60, 108, 110, 166–167" paren />;
		<Ref k="nakagawafukazawa2022" p="8.4" paren />; <Ref k="sato2008" p="110–111, 155" paren />. In
		most other Hokkaido dialects (including Ishikari and Tokachi), contraction does not occur and
		two syllables are retained (see <Xr ch="person-marking-and-alignment" />). The middle-voice /
		nominalizing prefix <i lang="ain-Latn">ci-</i> parallels <i lang="ain-Latn">ci=</i> in Saru and
		Chitose, dropping /i/ before /a, u, e, o/ to yield <i lang="ain-Latn">ca-, cu-, ce-, co-</i>
		<Ref k="nakagawa2024" p="190, 592" paren />.
	</p>

	<table>
		<caption>Personal-affix junctural alternations and dialectal distribution</caption>
		<thead>
			<tr>
				<th>Affix &amp; Environment</th>
				<th>Saru / Chitose / Mukawa</th>
				<th>Other Hokkaido dialects</th>
				<th>Examples</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><i lang="ain-Latn">ku=</i> + /a, u, e, o/</td>
				<td>Contracts to <i lang="ain-Latn">k=</i>; fused 1st syllable bears accent</td>
				<td>Retains two syllables (<i lang="ain-Latn">ku=V</i>)</td>
				<td>
					Saru/Chitose <i lang="ain-Latn">k=ómare, k=arpa, k=an</i> vs. Ishikari
					<i lang="ain-Latn">ku=an</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ci=</i> + /a, u, e, o/</td>
				<td>Contracts to <i lang="ain-Latn">c=</i>; fused 1st syllable bears accent</td>
				<td>Retains two syllables (<i lang="ain-Latn">ci=V</i>)</td>
				<td>
					Saru/Chitose <i lang="ain-Latn">c=étu, c=o</i> vs. Tokachi <i lang="ain-Latn">ci=o</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">ku=, e=</i> + /i/CV</td>
				<td>/i/ devocalizes to /y/; accent retracts to prefix (<i lang="ain-Latn">kúy-, éy-</i>)</td>
				<td>Varies; blocked before /i/CC (*CCC)</td>
				<td>
					<i lang="ain-Latn">ku=ipe</i> → <i lang="ain-Latn">kúype</i>;
					<i lang="ain-Latn">e=itak</i> → <i lang="ain-Latn">éytak</i> (<i lang="ain-Latn">kuy.tak</i>)
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">a=, eci=</i> + stem</td>
				<td>No contraction; stem retains original accent</td>
				<td>Same (Shizunai indefinite <i lang="ain-Latn">an-</i> ~ <i lang="ain-Latn">a-</i>)</td>
				<td>
					<i lang="ain-Latn">a=omáre, eci=etú</i>
				</td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">-as, -an</i> after C</td>
				<td>Optional [ʔ] after C ≠ /n/; continuous liaison after /n/</td>
				<td><i lang="ain-Latn">=an</i> shows clitic autonomy (“detached person” with <i lang="ain-Latn">ka, anak, poka</i>)</td>
				<td><i lang="ain-Latn">sinot-'an</i> vs. <i lang="ain-Latn">-n=an</i></td>
			</tr>
		</tbody>
	</table>

	<p>
		The dialectal contrast between uncontracted <i lang="ain-Latn">ku=, ci=</i> in Ishikari and
		Tokachi and contracted <i lang="ain-Latn">k=, c=</i> in Saru and Chitose is directly visible in
		parallel clauses ‹corpus-confirmed›:
	</p>

	<Ex
		m="orwano ku=cise or ta ku=an kor"
		g="then 1SG.POSS=house place LOC 1SG.S=exist while"
		tr="Then, while I was in my house, …"
		cite="nakagawa2024:166"
		dial="ISH"
		place="Nakagawa ex. 104, after Sunazawa Kura 1983: 75"
		note="Ishikari retains uncontracted ku=an before vowel-initial an."
	/>

	<Ex
		m="kuruma an wa ci=o tek arki=as"
		g="car exist CONJ 1PL.EXCL.A=board then come.PL=1PL.EXCL.S"
		tr="There was a car, and we boarded it and came."
		cite="takahashi2015:206"
		dial="TOK"
		place="Takahashi ex. 2"
		note="Tokachi retains uncontracted ci=o before vowel-initial o 'board'."
	/>

	<Ex
		m="aynu itak k=eramuan wa kusu icen k=eunkeray wa pirka pirka"
		g="Ainu language 1SG.A=understand CONJ because money 1SG.A=receive CONJ good good"
		tr="Because I had learnt Ainu, I was able to receive money, which was very good."
		cite="nakagawa2024:168"
		dial="SAR"
		place="Nakagawa ex. 111"
		note="Saru contracts ku= to k= before vowel-initial eramuan and eunkeray."
	/>

	<Ex
		m="k=onaha or-o ta ku=teskar kusu ne na hani"
		g="1SG.POSS=father place-POSS LOC 1SG.A=report PURP COP FIN ADM"
		tr="I am going to report this to my father, you know."
		cite="sato2008:72"
		dial="CHI"
		note="Possessive ku= contracts identically to k= before vowel-initial noun onaha 'father'."
	/>

	<p>
		The phonological alternations and accent shifts of personal prefixes are identical on nouns and
		transitive verbs <Ref k="sato2008" p="155" paren />, and in aspectual complex predicates that
		retain biclausal structure, both predicates inflect independently with personal affixes
		<Ref k="takahashi2022" p="18.2" paren />. In Sakhalin Ainu, personal affixes are likewise
		pronounced continuously with the host without a prosodic break at the clitic boundary
		<Ref k="murasaki2025" p="23" paren />.
	</p>

	<p>
		Connected and casual speech exhibits a further set of cross-word reductions:
	</p>

	<ul>
		<li>
			<strong>Initial <i lang="ain-Latn">h</i>-elision:</strong> Grammatical particles and formal
			nouns beginning with /h-/ (<A w="hi" />, <A w="hine" />, <A w="hike" />) drop initial /h-/
			after consonant-final words and in normal/rapid speech, resyllabifying with the preceding
			coda; in Shizunai, <A w="hine" /> can reduce all the way to <i lang="ain-Latn">ne</i>
			<Ref k="nakagawa2024" p="39, 338" paren />; <Ref k="refsing1986" p="73, 242" paren />;
			<Ref k="sato2008" p="13" paren />.
		</li>
		<li>
			<strong>Initial <i lang="ain-Latn">y</i>-deletion after codas:</strong> Across word boundaries,
			initial <i lang="ain-Latn">yV-</i> can drop <i lang="ain-Latn">y-</i> after a consonant-final
			word, yielding <i lang="ain-Latn">e-an ya</i> → <i lang="ain-Latn">e-an a</i>,
			<i lang="ain-Latn">rok yan</i> → <i lang="ain-Latn">rokan</i>,
			<i lang="ain-Latn">yan</i> → <i lang="ain-Latn">an</i>, Shizunai
			<i lang="ain-Latn">ruwe enta an ya</i> → <i lang="ain-Latn">[a]</i>, and rapid-speech
			<i lang="ain-Latn">yak</i> → <i lang="ain-Latn">ak</i>
			<Ref k="nakagawa2024" p="39" paren />; <Ref k="refsing1986" p="231, 257" paren />;
			<Ref k="sato2008" p="13, 229, 385–386" paren />.
		</li>
		<li>
			<strong>Dialectal formulaic contractions:</strong> Tokachi <i lang="ain-Latn">ari hawki</i>
			contracts to <i lang="ain-Latn">ari awki</i> or <i lang="ain-Latn">arawki</i>
			<Ref k="nakagawa2024" p="472" paren />, and Shiranuka <i lang="ain-Latn">komo</i> derives
			from <i lang="ain-Latn">ka omo</i> <Ref k="nakagawa2024" p="329" paren />.
		</li>
		<li>
			<strong>Pronominal affix ellipsis and Sakhalin shortening:</strong> In Shizunai, a repeated
			pronominal affix on two closely connected verbals may optionally be omitted
			<Ref k="refsing1986" p="24" paren />. In Sakhalin Ainu, third-person plural
			<i lang="ain-Latn">-(a)hci</i> shortens the copula stem <i lang="ain-Latn">nee</i> to
			<i lang="ain-Latn">ne=hci</i> <Ref k="murasaki2025" p="9" paren />, and consonant-final words
			insert epenthetic <i lang="ain-Latn">i</i> before the final particle
			<i lang="ain-Latn">hVV</i> <Ref k="murasaki2025" p="19" paren />.
		</li>
	</ul>
</S>

<S t="Citation vs. Combining Stem Shapes and Epenthesis" id="stem-shapes-and-epenthesis">
	<p>
		The sandhi processes above create recurring phonologically conditioned combining allomorphs
		alongside citation stems <Ref k="nakagawa2024" p="297" paren />;
		<Ref k="sato2008" p="102, 163, 184, 229, 304, 306, 369" paren />. Word-level variant pairs also
		display sporadic <i lang="ain-Latn">m</i> ↔ <i lang="ain-Latn">n</i> and
		<i lang="ain-Latn">n</i> ↔ <i lang="ain-Latn">r</i> alternations
		<Ref k="kindaichi1936" paren />, and in nominalizers <i lang="ain-Latn">hi</i> is likely the
		older root with <i lang="ain-Latn">ihi</i> reflecting a supporting initial vowel
		<Ref k="nam2021" paren />. (For morphological stem alternations in nominal possession and verbal
		valency, see <Xr ch="possession-and-affiliative-morphology" /> and
		<Xr ch="verb-structure-and-plurality" />.)
	</p>

	<table>
		<caption>Recurring citation vs. combining stem allomorphs</caption>
		<thead>
			<tr>
				<th>Citation stem</th>
				<th>Combining allomorph(s)</th>
				<th>Conditioning environment</th>
				<th>Sources</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><A w="or" gl="place" /></td>
				<td><i lang="ain-Latn">ot-</i></td>
				<td>Before /t/ (esp. <i lang="ain-Latn">otta</i>, <i lang="ain-Latn">iyotta</i>)</td>
				<td><Ref k="nakagawa2024" p="297" />; <Ref k="sato2008" p="163, 184, 289" /></td>
			</tr>
			<tr>
				<td><A w="kor" gl="have" /></td>
				<td><i lang="ain-Latn">kon, kot, koy</i></td>
				<td>Before /n, r/ (<i lang="ain-Latn">kon</i>), /t, c/ (<i lang="ain-Latn">kot</i>), lexicalized before <i lang="ain-Latn">yupi</i> (<i lang="ain-Latn">koy</i>)</td>
				<td><Ref k="bugaeva2012" p="468–469" />; <Ref k="sato2008" p="229, 369" /></td>
			</tr>
			<tr>
				<td><A w="kar" gl="make" /></td>
				<td><i lang="ain-Latn">kan</i></td>
				<td>Before /n, r/ (<i lang="ain-Latn">kan ro, kan ruwe</i>)</td>
				<td><Ref k="sato2008" p="108, 210, 369" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">utar</i> (plural)</td>
				<td><i lang="ain-Latn">utat</i></td>
				<td>Before /t/</td>
				<td><Ref k="sato2008" p="304" /></td>
			</tr>
			<tr>
				<td><A w="mat" gl="woman, wife" /></td>
				<td><i lang="ain-Latn">mac-</i></td>
				<td>Before /i/ (<i lang="ain-Latn">maci, macikor</i>)</td>
				<td><Ref k="bugaeva2012" p="468–469" />; <Ref k="nakagawa2024" p="36" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">oka</i> ‘exist (PL)’</td>
				<td><i lang="ain-Latn">okay</i></td>
				<td>Before nominalizer <i lang="ain-Latn">pe</i></td>
				<td><Ref k="sato2008" p="102" /></td>
			</tr>
			<tr>
				<td><i lang="ain-Latn">kamyasi</i> ‘monster’</td>
				<td><i lang="ain-Latn">kamuyasi, kamiyasi</i></td>
				<td>Epenthesis breaking uncommon <i lang="ain-Latn">my</i> cluster</td>
				<td><Ref k="sato2008" p="306" /></td>
			</tr>
			<tr>
				<td>Sakhalin <i lang="ain-Latn">-h</i> stems (<i lang="ain-Latn">teh, itah</i>)</td>
				<td><i lang="ain-Latn">-p-, -t-, -k-, -r-</i> (<i lang="ain-Latn">tek-ihi, itak-an</i>)</td>
				<td>Before vowel-initial or <i lang="ain-Latn">y</i>-initial suffixes (affiliative, <i lang="ain-Latn">-an</i>)</td>
				<td><Ref k="kindaichi1936" />; <Ref k="murasaki2025" p="89" />; <Ref k="tangiku2022" p="9.2" /></td>
			</tr>
		</tbody>
	</table>

	<Ex
		m="hangan attus mi wa"
		g="magistrate attus.robe wear CONJ"
		tr="The magistrate put on an attus robe and …"
		cite="ainukoraci1991"
		dial="SAR"
		place="小松哲郎, Ainu Times vol. 12 (沙流・千歳) [ainu-times/012/2#5]"
	/>

	<p>
		Whereas Hokkaido Ainu resolves consonant clusters at boundaries primarily through assimilation,
		Sakhalin Ainu also employs non-phonemic vowel epenthesis in connected speech—inserting a vowel
		between coda <i lang="ain-Latn">-n</i> and initial <i lang="ain-Latn">w-</i>
		(<i lang="ain-Latn">-nuw-</i>) or <i lang="ain-Latn">'ike</i>
		(<i lang="ain-Latn">-ni ike</i>), as in <i lang="ain-Latn">'omanu wa 'isam</i>, while also
		deleting morpheme-initial glottal stop /ʔ/ after <i lang="ain-Latn">-n</i> to yield
		<i lang="ain-Latn">-nV-</i> or <i lang="ain-Latn">-niV-</i>
		<Ref k="murasaki2025" p="88–89" paren />.
	</p>
</S>

<S t="Reduplication: Templates, Semantics, and Rule Interaction" id="reduplication">
	<p>
		Reduplication is a productive word-formation mechanism in Ainu verbs, expressing
		<strong>lexical aspect</strong> (repetition, iteration, duration, or high degree of a state)
		rather than grammatical number ‹consensus› <Ref k="murasaki2025" p="91" paren />;
		<Ref k="nakagawa2022" p="17.1" paren />; <Ref k="refsing1986" p="31, 149" paren /> (though
		<Ref k="refsing1986" p="149" /> groups reduplication alongside <i lang="ain-Latn">-pa/-p</i> and
		suppletion as one of three ways verbs express plurality of action; see
		<Xr ch="verb-structure-and-plurality" />). Vowel reduplication is likewise widespread in
		derivational morphology <Ref k="okuda2022" p="11.2" paren />.
	</p>

	<p>
		Verbal reduplication distinguishes three structural templates with distinct aspectual values
		<Ref k="kindaichi1936" paren />; <Ref k="nakagawa2024" p="152–153" paren />;
		<Ref k="sato2008" p="247, 277" paren />:
	</p>

	<table>
		<caption>Templates and aspectual functions of verbal reduplication</caption>
		<thead>
			<tr>
				<th>Template</th>
				<th>Morphological scope</th>
				<th>Aspectual meaning</th>
				<th>Examples</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Root reduplication</td>
				<td>Restricted in principle to V/<i lang="ain-Latn">-pa</i> type verbs; precedes derivational suffixation</td>
				<td>
					Repetition of action (transitives) or repeated change of state / high degree
					(intransitives); action occurring irregularly in various places or affecting only a part
				</td>
				<td>
					<i lang="ain-Latn">yas-yas-ke</i>, <i lang="ain-Latn">moymoye</i>,
					<i lang="ain-Latn">sat-sat-u</i> → <i lang="ain-Latn">satsatu</i>
				</td>
			</tr>
			<tr>
				<td>Partial stem / root reduplication</td>
				<td>Restricted in principle to V/<i lang="ain-Latn">-pa</i> type verbs (post-onset root portion or final syllable)</td>
				<td>Continuation of the resulting state after an action</td>
				<td><i lang="ain-Latn">sik-mak-ak-a</i></td>
			</tr>
			<tr>
				<td>Full stem reduplication</td>
				<td>Productive across diverse verb classes</td>
				<td>Complete/iterative repetition of action or change of state, continuation, or high degree</td>
				<td>
					<i lang="ain-Latn">yaske-yaske</i>, <A w="caricari" gl="be scattered" />,
					<i lang="ain-Latn">ruyruy</i>, <i lang="ain-Latn">kuykuy</i>,
					<i lang="ain-Latn">mikemike</i>
				</td>
			</tr>
		</tbody>
	</table>

	<p>
		<strong>Morphological and phonological rule ordering:</strong> Root reduplication feeds
		transitivizing and derivational suffixation—for example, the verb
		<i lang="ain-Latn">satsatu</i> attaches the transitive suffix <i lang="ain-Latn">-u</i> to the
		already-reduplicated stem <i lang="ain-Latn">satsat-</i> (from root <i lang="ain-Latn">sat-</i>)
		<Ref k="sato2008" p="325" paren />. Phonologically, the boundary between reduplicant and base
		can block cross-boundary resyllabification and trigger glottal-stop insertion instead
		<Ref k="shiraishi2022" p="13.4" paren />. At the syntactic level, durative or repeated action is
		also expressed by repeating an entire verb with the particle <i lang="ain-Latn">a</i> after each
		copy (<i lang="ain-Latn">V a V a</i>) <Ref k="kindaichi1936" paren />;
		<Ref k="refsing1986" p="192" paren />:
	</p>

	<Ex
		m="caricari wa isam ru-we ne kuni a=ramu kor"
		g="be.scattered CONJ be.gone track-POSS COP COMP 4.A=think while"
		tr="(while she was) thinking that (things) had been scattered and vanished,"
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 9 [aa-irc/009#127]"
	/>

	<Ex
		m="apeoy anak an hine ape ruyruy kor an"
		g="hearth TOP exist CONJ fire burn.vigorously while exist"
		tr="The hearth was there, and the fire was burning vigorously."
		cite="ilcaa1976"
		dial="SAR"
		place="Kawakami Matsuko, uwepeker 7 [aa-irc/005#52]"
		note="Full stem reduplication ruyruy expresses sustained intensity."
	/>

	<Ex
		m="nea cep pone tura a=kuykuy"
		g="that fish bone with 4.A=bite"
		tr="I bit the fish together with its bones."
		cite="shibatani1990:67"
		dial="HK"
		note="Reduplicated transitive verb kuykuy expresses iterative biting/chewing."
	/>

	<Ex
		m="ku=cis a ku=cis a ayne k=esikarun kor ku=cis patek ku=ki kor k=an"
		g="1SG.S=weep PFV 1SG.S=weep PFV CONJ 1SG.S=recall CONJ 1SG.S=weep only 1SG.A=do CONJ 1SG.S=exist"
		tr="I cried and cried, and finally, whenever I recalled it, I was doing nothing but weep."
		cite="ainukoraci1991"
		dial="SAR"
		place="丸野和子, 'Kuma turano k=an', Ainu Times 015/1"
		note="Clause-level verb repetition ku=cis a ku=cis a expresses durative/repeated action; also shows contracted k=esikarun and k=an."
	/>

	<p>
		Outside the verbal domain, reduplication is far less common: a small set of nouns denoting
		entities that naturally occur in multiples or masses are formed by reduplication—such as
		<A w="ramram" gl="scales" />, <A w="taktak" gl="lump" />, <i lang="ain-Latn">paspas</i>,
		<i lang="ain-Latn">kankan</i>, <i lang="ain-Latn">merimeri</i>, <i lang="ain-Latn">chaichai</i>,
		<i lang="ain-Latn">kaukau</i>, <i lang="ain-Latn">kaikai</i>, and
		<i lang="ain-Latn">pisepise</i> <Ref k="kindaichi1936" paren />;
		<Ref k="sato2008" p="277" paren />. In Shizunai, a few indefinite pronouns are formed by
		reduplicating an interrogative pronoun alongside the regular <i lang="ain-Latn">-ka</i> series
		<Ref k="refsing1986" p="104" paren />, while reduplication of adverbs or particles expresses
		emphasis <Ref k="kindaichi1936" paren />.
	</p>
</S>
