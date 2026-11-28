/* Botanical technical schematic SVGs for Faiskolai termesztés test sets */
window.FAISKOLA_DIAGRAMS = {
  t_szemzes: {
    caption: "Szaporítási eljárás lépései",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Szaporítási mód sémája">
      <!-- 1. T-bevágás az alanyon -->
      <rect x="28" y="20" width="22" height="86" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="32" y1="38" x2="46" y2="38" stroke="currentColor" stroke-width="2.2"/>
      <line x1="39" y1="38" x2="39" y2="66" stroke="currentColor" stroke-width="2.2"/>
      <text x="39" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">1.</text>

      <!-- 2. Szempajzs behelyezése -->
      <rect x="102" y="20" width="22" height="86" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M107 38 L119 38 M113 38 L113 64" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2,2"/>
      <path d="M138 38 C148 44 148 60 138 66 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M144 50 C150 47 152 50 146 54" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="135" y1="52" x2="127" y2="52" stroke="currentColor" stroke-width="1.4"/>
      <polygon points="128,49 123,52 128,55" fill="currentColor"/>
      <text x="122" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">2.</text>

      <!-- 3. Lekötözés -->
      <rect x="190" y="20" width="22" height="86" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="189" y1="34" x2="213" y2="42" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="43" x2="213" y2="51" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="56" x2="213" y2="64" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="65" x2="213" y2="73" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="201" cy="52" r="2.6" fill="currentColor"/>
      <text x="201" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">3.</text>

      <!-- 4. Szemre metszés és kihajtás -->
      <path d="M276 44 L298 34 L298 106 L276 106 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M298 40 C310 34 318 22 326 14" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M312 28 C312 18 323 18 320 27 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M318 22 C328 20 332 28 322 29 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="258" y1="106" x2="334" y2="106" stroke="currentColor" stroke-width="1.4"/>
      <text x="292" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">4.</text>
    </svg>`
  },

  hajtasdugvany: {
    caption: "Dugvány előkészítése",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Leveles dugvány előkészítése">
      <!-- 1. Teljes hajtás levelekkel és vágásvonalakkal -->
      <line x1="65" y1="16" x2="65" y2="108" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="50" cy="28" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="34" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="50" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="56" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="72" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="78" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="92" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="96" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="46" y1="19" x2="84" y2="19" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="46" y1="103" x2="84" y2="103" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="65" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">1.</text>

      <!-- 2. Alsó 2/3 levelek eltávolítva -->
      <line x1="175" y1="20" x2="175" y2="106" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="160" cy="32" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="190" cy="38" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="160" cy="50" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <text x="175" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">2.</text>

      <!-- 3. Nagy levelek felére kurtítva -->
      <line x1="285" y1="20" x2="285" y2="106" stroke="currentColor" stroke-width="2"/>
      <path d="M285 32 Q273 26 266 28 L266 36 Q273 38 285 32 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="266" y1="22" x2="266" y2="42" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5,2"/>
      <path d="M285 39 Q297 33 304 35 L304 43 Q297 45 285 39 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="304" y1="29" x2="304" y2="49" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5,2"/>
      <text x="285" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">3.</text>
    </svg>`
  },

  fasdugvany_vagas: {
    caption: "Lombtalan dugvány vágásmódja",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Fás dugvány helyes metszlapjai">
      <!-- Fás dugvány szár -->
      <path d="M168 28 L192 18 L192 104 L168 104 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- Felső rügy és ferde vágás -->
      <path d="M192 31 C201 27 201 36 192 38" fill="currentColor"/>
      <line x1="154" y1="34" x2="206" y2="12" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="218" y="25" font-size="10.5" fill="currentColor">Ferde vágás rügy felett</text>
      <!-- Középső rügy -->
      <path d="M168 62 C159 58 159 67 168 69" fill="currentColor"/>
      <!-- Alsó rügy és egyenes metszlap -->
      <path d="M192 93 C201 89 201 98 192 100" fill="currentColor"/>
      <line x1="150" y1="104" x2="212" y2="104" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
      <text x="218" y="106" font-size="10.5" fill="currentColor">Egyenes vágás rügy alatt</text>
      <!-- Méret jelzés -->
      <line x1="120" y1="22" x2="120" y2="104" stroke="currentColor" stroke-width="1.2"/>
      <line x1="115" y1="22" x2="125" y2="22" stroke="currentColor" stroke-width="1.2"/>
      <line x1="115" y1="104" x2="125" y2="104" stroke="currentColor" stroke-width="1.2"/>
      <text x="86" y="66" font-size="10.5" fill="currentColor">15–30 cm</text>
    </svg>`
  },

  angolnyelves_parositas: {
    caption: "Azonos vastagságú alany és nemes összeillesztése",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Angolnyelves párosítás sémája">
      <!-- Bal oldalon: szétválasztott komponensek -->
      <!-- Nemes -->
      <path d="M88 12 L106 12 L106 42 L88 60 L88 12 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="97" y1="51" x2="97" y2="34" stroke="currentColor" stroke-width="2"/>
      <path d="M106 24 C113 21 113 28 106 30" fill="currentColor"/>
      <text x="58" y="34" font-size="10" fill="currentColor" opacity="0.8">Nemes</text>
      <!-- Alany -->
      <path d="M88 86 L106 68 L106 114 L88 114 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="97" y1="77" x2="97" y2="94" stroke="currentColor" stroke-width="2"/>
      <text x="58" y="102" font-size="10" fill="currentColor" opacity="0.8">Alany</text>

      <!-- Nyíl -->
      <line x1="145" y1="64" x2="195" y2="64" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="195,60 203,64 195,68" fill="currentColor"/>

      <!-- Jobb oldalon: összeillesztve -->
      <rect x="236" y="16" width="18" height="96" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M236 74 L245 65 L245 52 L254 43" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M254 28 C261 25 261 32 254 34" fill="currentColor"/>
      <text x="270" y="64" font-size="10" fill="currentColor" opacity="0.8">Azonos átmérő</text>
      <text x="270" y="77" font-size="10" fill="currentColor" opacity="0.8">+ nyelves bevágás</text>
    </svg>`
  },

  taskas_lapozas: {
    caption: "Vastagabb alany és vékonyabb oltócsap illesztése",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Táskás lapozás sémája">
      <!-- Vastag alany (1.5-2x) -->
      <path d="M72 44 L106 44 L106 112 L72 112 L72 86 L82 94 L82 54 L72 44 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <text x="89" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Vastagabb alany</text>

      <!-- Vékonyabb oltócsap -->
      <path d="M126 16 L142 16 L142 74 L132 82 L126 70 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M142 30 C149 27 149 34 142 36" fill="currentColor"/>
      <text x="148" y="54" font-size="10" fill="currentColor" opacity="0.75">Oltócsap</text>

      <!-- Nyíl -->
      <line x1="176" y1="68" x2="212" y2="68" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="212,64 220,68 212,72" fill="currentColor"/>

      <!-- Összeillesztve -->
      <path d="M252 46 L286 46 L286 112 L252 112 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M252 16 L268 16 L268 78 L252 88 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M268 28 C275 25 275 32 268 34" fill="currentColor"/>
      <line x1="248" y1="54" x2="290" y2="60" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="248" y1="70" x2="290" y2="76" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
    </svg>`
  },

  chip_szemzes: {
    caption: "Egyrügyes illesztés fás résszel (héj elválása nélkül is)",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Chip szemzés sémája">
      <!-- 1. Alany bevágása fás részbe -->
      <path d="M62 18 L86 18 L86 110 L62 110 L62 76 L72 70 L72 44 L62 38 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="62" y1="76" x2="74" y2="70" stroke="currentColor" stroke-width="2"/>
      <text x="74" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">1. Bevágás</text>

      <!-- 2. Fás résszel kimetszett szem -->
      <path d="M148 38 L158 44 L158 70 L148 76 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M148 54 C140 50 140 59 148 61" fill="currentColor"/>
      <text x="152" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">2. Fás szempajzs</text>

      <!-- 3. Beillesztve és kötözve -->
      <rect x="242" y="18" width="24" height="92" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M242 38 L252 44 L252 70 L242 76" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M242 54 C234 50 234 59 242 61" fill="currentColor"/>
      <line x1="238" y1="42" x2="270" y2="48" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="238" y1="66" x2="270" y2="72" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="254" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">3. Illesztés</text>
    </svg>`
  },

  hej_ala_oltas: {
    caption: "Vastag alany oltása megindult nedvkeringésnél",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Héj alá oltás sémája">
      <!-- Vastag alany -->
      <rect x="74" y="48" width="44" height="64" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <!-- Felnyitott kéreg -->
      <line x1="96" y1="48" x2="96" y2="84" stroke="currentColor" stroke-width="2"/>
      <path d="M96 48 Q88 64 96 84" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2,2"/>
      <path d="M96 48 Q104 64 96 84" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="96" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Alany (adja a héját)</text>

      <!-- Oltócsap egyoldali metszlappal -->
      <path d="M168 18 L180 18 L180 56 L168 82 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M180 28 C186 25 186 32 180 34" fill="currentColor"/>
      <path d="M168 42 C162 39 162 46 168 48" fill="currentColor"/>
      <text x="174" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Oltócsap</text>

      <!-- Összeillesztve -->
      <rect x="252" y="54" width="44" height="58" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M248 16 L260 16 L260 54 L252 84 L248 54 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M260 28 C266 25 266 32 260 34" fill="currentColor"/>
      <line x1="246" y1="62" x2="300" y2="62" stroke="currentColor" stroke-width="1.5"/>
      <line x1="246" y1="72" x2="300" y2="72" stroke="currentColor" stroke-width="1.5"/>
      <text x="274" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Háncs alá csúsztatva</text>
    </svg>`
  },

  feltolteses_bujtas: {
    caption: "Alanycsemete-előállítás anyatelepen",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Feltöltéses bujtás sémája">
      <!-- Eredeti talajszint -->
      <line x1="30" y1="98" x2="330" y2="98" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
      <!-- Bakhát -->
      <path d="M68 98 Q180 26 292 98" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.8"/>
      <!-- Tőkefej és gyökérzet -->
      <rect x="164" y="88" width="32" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M170 102 Q154 114 140 120 M180 102 L180 122 M190 102 Q206 114 220 120" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <!-- Feltörő hajtások és új gyökerek a bakhátban -->
      <line x1="168" y1="88" x2="146" y2="20" stroke="currentColor" stroke-width="1.8"/>
      <line x1="176" y1="88" x2="172" y2="14" stroke="currentColor" stroke-width="1.8"/>
      <line x1="184" y1="88" x2="192" y2="15" stroke="currentColor" stroke-width="1.8"/>
      <line x1="192" y1="88" x2="216" y2="22" stroke="currentColor" stroke-width="1.8"/>
      <!-- Járulékos gyökerek a bakhátban -->
      <path d="M159 64 L147 72 M162 72 L152 80 M174 60 L166 70 M188 62 L198 71 M201 66 L213 74" stroke="currentColor" stroke-width="1.3"/>
      <text x="275" y="64" font-size="10" fill="currentColor" opacity="0.8">Bakhát (55–60 cm)</text>
      <text x="58" y="116" font-size="10" fill="currentColor" opacity="0.7">Anyatő</text>
    </svg>`
  },

  kozonseges_bujtas: {
    caption: "Egy vesszőből egy gyökeres egyed előállítása",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Közönséges bujtás sémája">
      <!-- Talajszint -->
      <line x1="24" y1="74" x2="336" y2="74" stroke="currentColor" stroke-width="1.5"/>
      <!-- Anyanövény -->
      <line x1="90" y1="74" x2="90" y2="26" stroke="currentColor" stroke-width="2.6"/>
      <line x1="90" y1="48" x2="66" y2="22" stroke="currentColor" stroke-width="1.8"/>
      <line x1="90" y1="42" x2="112" y2="20" stroke="currentColor" stroke-width="1.8"/>
      <path d="M90 74 Q74 96 58 106 M90 74 L90 112 M90 74 Q106 96 118 106" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- Leívelt vessző -->
      <path d="M90 66 Q146 66 176 96 Q204 114 234 74 L244 26" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Rögzítő kampó -->
      <path d="M196 86 L196 112 M191 92 Q196 84 201 92" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <!-- Karó -->
      <line x1="252" y1="22" x2="252" y2="106" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
      <!-- Gyökerek a hajlatnál -->
      <path d="M204 102 L198 118 M210 100 L214 118 M216 96 L226 112" stroke="currentColor" stroke-width="1.4"/>
      <text x="64" y="122" font-size="10" fill="currentColor" opacity="0.75">Anyanövény</text>
      <text x="230" y="122" font-size="10" fill="currentColor" opacity="0.75">Új egyed</text>
    </svg>`
  },

  vesszofektetes: {
    caption: "Vízszintes barázdában történő gyökereztetés",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Vesszőfektetéses bujtás sémája">
      <line x1="24" y1="78" x2="336" y2="78" stroke="currentColor" stroke-width="1.5"/>
      <!-- Anyatő -->
      <line x1="68" y1="78" x2="68" y2="34" stroke="currentColor" stroke-width="2.4"/>
      <path d="M68 78 Q52 98 42 108 M68 78 L68 112 M68 78 Q82 98 92 108" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- Fektetett vessző -->
      <path d="M68 70 Q92 92 126 92 L292 92" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Több nóduszból felfelé törő hajtások és gyökerek -->
      <line x1="140" y1="92" x2="140" y2="26" stroke="currentColor" stroke-width="1.8"/>
      <line x1="192" y1="92" x2="192" y2="22" stroke="currentColor" stroke-width="1.8"/>
      <line x1="244" y1="92" x2="244" y2="28" stroke="currentColor" stroke-width="1.8"/>
      <line x1="286" y1="92" x2="286" y2="34" stroke="currentColor" stroke-width="1.8"/>
      <path d="M140 92 L134 112 M140 92 L146 112 M192 92 L186 112 M192 92 L198 112 M244 92 L238 112 M244 92 L250 112 M286 92 L281 110" stroke="currentColor" stroke-width="1.3"/>
      <text x="206" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Minden nóduszon gyökeresedő hajtások</text>
    </svg>`
  },

  fejbujtas: {
    caption: "Leívelő hajtáscsúcs gyökereztetése (pl. szeder)",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Fejbujtás sémája">
      <line x1="24" y1="84" x2="336" y2="84" stroke="currentColor" stroke-width="1.5"/>
      <!-- Anyatő -->
      <line x1="88" y1="84" x2="88" y2="40" stroke="currentColor" stroke-width="2.4"/>
      <path d="M88 84 Q72 102 62 112 M88 84 L88 114 M88 84 Q102 102 112 112" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <!-- Leívelő hajtás, amelynek csúcsa a talajba kerül -->
      <path d="M88 64 Q158 10 232 98" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Csúcsból növő új hajtás és gyökerek -->
      <path d="M232 98 Q242 96 248 44" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M232 98 L220 116 M232 98 L234 118 M232 98 L246 115" stroke="currentColor" stroke-width="1.4"/>
      <text x="234" y="34" font-size="10" fill="currentColor" opacity="0.8">10–15 cm árok</text>
      <text x="176" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">Hajtáscsúcs legyökereztetése</text>
    </svg>`
  },

  legbujtas: {
    caption: "Gyökereztetés az anyanövény ágán, talajtól függetlenül",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Légbujtás sémája">
      <!-- Ág -->
      <line x1="60" y1="108" x2="292" y2="24" stroke="currentColor" stroke-width="4"/>
      <!-- Fólia gömb közeggel -->
      <ellipse cx="178" cy="65" rx="44" ry="26" transform="rotate(-20 178 65)" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4,2"/>
      <!-- Háncsgyűrűzés és gyökerek belül -->
      <path d="M174 67 L166 52 M176 67 L186 50 M180 65 L194 74 M172 68 L162 80" stroke="currentColor" stroke-width="1.4"/>
      <!-- Kötözés két oldalon -->
      <line x1="130" y1="74" x2="140" y2="90" stroke="currentColor" stroke-width="2"/>
      <line x1="216" y1="42" x2="226" y2="58" stroke="currentColor" stroke-width="2"/>
      <!-- Levelek felül -->
      <ellipse cx="272" cy="18" rx="11" ry="5" transform="rotate(-35 272 18)" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="298" cy="34" rx="11" ry="5" transform="rotate(15 298 34)" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="180" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">Háncsgyűrűzés + nedves közeg + fólia (kb. 6 hét)</text>
    </svg>`
  },

  szemre_metszes: {
    caption: "Kora tavaszi munkaművelet az alvószemzés 2. évében",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Szemre metszés ferde vágásának iránya">
      <!-- Alany törzs (felső rész eltávolítva szaggatottan) -->
      <rect x="158" y="16" width="26" height="32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,3" opacity="0.5"/>
      <path d="M158 58 L184 44 L184 110 L158 110 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- Nemes szem a magasabb oldalon -->
      <path d="M184 52 C194 46 196 56 184 60" fill="currentColor"/>
      <!-- Vízcsepp lefolyása az ellentétes oldal felé -->
      <line x1="150" y1="62" x2="192" y2="40" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
      <path d="M148 68 C144 74 152 74 148 68 Z" fill="currentColor" opacity="0.7"/>
      <text x="206" y="56" font-size="10.5" fill="currentColor">Nemes szem (csúcsi helyzet)</text>
      <text x="36" y="72" font-size="10" fill="currentColor" opacity="0.8">Víz lefolyása</text>
      <text x="36" y="84" font-size="10" fill="currentColor" opacity="0.8">(szemmel ellentétes oldal)</text>
    </svg>`
  },

  retegezogodor: {
    caption: "Magnyugalom feloldása szabadföldön",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Rétegezőgödör metszete">
      <!-- Talajfelszín -->
      <line x1="26" y1="36" x2="108" y2="36" stroke="currentColor" stroke-width="1.6"/>
      <line x1="252" y1="36" x2="334" y2="36" stroke="currentColor" stroke-width="1.6"/>
      <!-- Gödör + pocokháló -->
      <rect x="108" y="36" width="144" height="76" fill="none" stroke="currentColor" stroke-width="2"/>
      <rect x="113" y="40" width="134" height="68" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2,2"/>
      <!-- Rétegek: közeg - mag - közeg - mag - közeg -->
      <line x1="113" y1="54" x2="247" y2="54" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="66" x2="247" y2="66" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="82" x2="247" y2="82" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="94" x2="247" y2="94" stroke="currentColor" stroke-width="1.2"/>
      <!-- Magok -->
      <circle cx="132" cy="60" r="2.5" fill="currentColor"/><circle cx="156" cy="60" r="2.5" fill="currentColor"/><circle cx="180" cy="60" r="2.5" fill="currentColor"/><circle cx="204" cy="60" r="2.5" fill="currentColor"/><circle cx="228" cy="60" r="2.5" fill="currentColor"/>
      <circle cx="132" cy="88" r="2.5" fill="currentColor"/><circle cx="156" cy="88" r="2.5" fill="currentColor"/><circle cx="180" cy="88" r="2.5" fill="currentColor"/><circle cx="204" cy="88" r="2.5" fill="currentColor"/><circle cx="228" cy="88" r="2.5" fill="currentColor"/>
      <text x="180" y="50" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Rétegzőközeg (homok / fűrészpor)</text>
      <text x="180" y="77" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">Rétegzőközeg</text>
      <text x="262" y="64" font-size="9.5" fill="currentColor" opacity="0.8">Pocokháló</text>
      <text x="262" y="92" font-size="9.5" fill="currentColor" opacity="0.8">Magréteg</text>
    </svg>`
  },

  szakitott_kalapacsos: {
    caption: "Nehezen gyökeresedő fajok fás dugványtípusai",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Szakított és kalapácsos dugvány">
      <!-- Bal: Szakított dugvány (talpas) -->
      <path d="M96 20 L110 20 L110 92 C110 98 118 102 122 104 L92 108 C94 102 96 96 96 90 Z" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M110 38 C117 35 117 42 110 44" fill="currentColor"/>
      <path d="M96 64 C89 61 89 68 96 70" fill="currentColor"/>
      <text x="106" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">A) Talpas / szakított</text>

      <!-- Jobb: Kalapácsos dugvány -->
      <rect x="248" y="20" width="14" height="72" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <rect x="226" y="92" width="58" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M262 38 C269 35 269 42 262 44" fill="currentColor"/>
      <path d="M248 64 C241 61 241 68 248 70" fill="currentColor"/>
      <text x="255" y="124" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.8">B) Kalapácsos</text>
    </svg>`
  },

  knipp_fa: {
    caption: "Törzsmegújított kétéves koronaalakítás",
    svg: `<svg viewBox="0 0 360 130" class="diagram-svg" role="img" aria-label="Knipp-fa kialakítása">
      <!-- 1. Suháng visszavágása -->
      <line x1="50" y1="108" x2="132" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <line x1="90" y1="108" x2="90" y2="60" stroke="currentColor" stroke-width="2.6"/>
      <line x1="90" y1="60" x2="90" y2="20" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.5"/>
      <line x1="74" y1="60" x2="106" y2="60" stroke="currentColor" stroke-width="1.6"/>
      <text x="90" y="122" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">1. Visszavágás (50–70 cm)</text>

      <!-- Nyíl -->
      <line x1="150" y1="66" x2="190" y2="66" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="190,62 198,66 190,70" fill="currentColor"/>

      <!-- 2. Megújított törzs + széles szögállású oldalágak -->
      <line x1="210" y1="108" x2="330" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <line x1="270" y1="108" x2="270" y2="16" stroke="currentColor" stroke-width="2.4"/>
      <!-- Széles szögállású harmadrendű/másodrendű oldalágak -->
      <line x1="270" y1="64" x2="232" y2="56" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="60" x2="310" y2="52" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="48" x2="236" y2="42" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="44" x2="306" y2="38" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="32" x2="246" y2="28" stroke="currentColor" stroke-width="1.5"/>
      <line x1="270" y1="30" x2="294" y2="26" stroke="currentColor" stroke-width="1.5"/>
      <text x="270" y="122" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">2. Széles szögállású elágazások</text>
    </svg>`
  }
};
