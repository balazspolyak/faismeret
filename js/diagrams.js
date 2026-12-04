/* Clean technical schematic SVGs (no giveaway text labels) for Faiskolai termesztés */
window.FAISKOLA_DIAGRAMS = {
  t_szemzes: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Szaporítási eljárás sematikus ábrája">
      <rect x="28" y="18" width="22" height="84" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="32" y1="36" x2="46" y2="36" stroke="currentColor" stroke-width="2.2"/>
      <line x1="39" y1="36" x2="39" y2="64" stroke="currentColor" stroke-width="2.2"/>
      <text x="39" y="116" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <rect x="102" y="18" width="22" height="84" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M107 36 L119 36 M113 36 L113 62" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2,2"/>
      <path d="M138 36 C148 42 148 58 138 64 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M144 48 C150 45 152 48 146 52" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="135" y1="50" x2="127" y2="50" stroke="currentColor" stroke-width="1.4"/>
      <polygon points="128,47 123,50 128,53" fill="currentColor"/>
      <text x="122" y="116" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <rect x="190" y="18" width="22" height="84" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="189" y1="32" x2="213" y2="40" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="41" x2="213" y2="49" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="54" x2="213" y2="62" stroke="currentColor" stroke-width="1.6"/>
      <line x1="189" y1="63" x2="213" y2="71" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="201" cy="50" r="2.6" fill="currentColor"/>
      <text x="201" y="116" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>

      <path d="M276 42 L298 32 L298 102 L276 102 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M298 38 C310 32 318 20 326 12" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M312 26 C312 16 323 16 320 25 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M318 20 C328 18 332 26 322 27 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="258" y1="102" x2="334" y2="102" stroke="currentColor" stroke-width="1.4"/>
      <text x="292" y="116" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">4.</text>
    </svg>`
  },

  hajtasdugvany: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Szaporítási eljárás sematikus ábrája">
      <line x1="65" y1="14" x2="65" y2="104" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="50" cy="26" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="32" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="48" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="54" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="70" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="76" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="50" cy="90" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="80" cy="94" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="46" y1="17" x2="84" y2="17" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="46" y1="100" x2="84" y2="100" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="65" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <line x1="175" y1="18" x2="175" y2="102" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="160" cy="30" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="190" cy="36" rx="13" ry="5.5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <ellipse cx="160" cy="48" rx="12" ry="5" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <text x="175" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <line x1="285" y1="18" x2="285" y2="102" stroke="currentColor" stroke-width="2"/>
      <path d="M285 30 Q273 24 266 26 L266 34 Q273 36 285 30 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="266" y1="20" x2="266" y2="40" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5,2"/>
      <path d="M285 37 Q297 31 304 33 L304 41 Q297 43 285 37 Z" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="304" y1="27" x2="304" y2="47" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.5,2"/>
      <text x="285" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>
    </svg>`
  },

  fasdugvany_vagas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Dugványvágás sematikus ábrája">
      <path d="M168 26 L192 16 L192 104 L168 104 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M192 29 C201 25 201 34 192 36" fill="currentColor"/>
      <line x1="152" y1="33" x2="208" y2="10" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,2"/>
      <path d="M168 60 C159 56 159 65 168 67" fill="currentColor"/>
      <path d="M192 92 C201 88 201 97 192 99" fill="currentColor"/>
      <line x1="148" y1="104" x2="214" y2="104" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
    </svg>`
  },

  angolnyelves_parositas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Oltási eljárás sematikus ábrája">
      <path d="M98 12 L116 12 L116 42 L98 60 L98 12 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="107" y1="51" x2="107" y2="34" stroke="currentColor" stroke-width="2"/>
      <path d="M116 24 C123 21 123 28 116 30" fill="currentColor"/>
      <path d="M98 86 L116 68 L116 112 L98 112 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="107" y1="77" x2="107" y2="94" stroke="currentColor" stroke-width="2"/>

      <line x1="152" y1="62" x2="204" y2="62" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="204,58 212,62 204,66" fill="currentColor"/>

      <rect x="242" y="16" width="18" height="94" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M242 72 L251 63 L251 50 L260 41" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M260 28 C267 25 267 32 260 34" fill="currentColor"/>
    </svg>`
  },

  taskas_lapozas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Oltási eljárás sematikus ábrája">
      <path d="M74 42 L108 42 L108 110 L74 110 L74 84 L84 92 L84 52 L74 42 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M128 16 L144 16 L144 72 L134 80 L128 68 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M144 30 C151 27 151 34 144 36" fill="currentColor"/>

      <line x1="176" y1="64" x2="212" y2="64" stroke="currentColor" stroke-width="1.6"/>
      <polygon points="212,60 220,64 212,68" fill="currentColor"/>

      <path d="M250 44 L284 44 L284 110 L250 110 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M250 16 L266 16 L266 76 L250 86 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M266 28 C273 25 273 32 266 34" fill="currentColor"/>
      <line x1="246" y1="52" x2="288" y2="58" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
      <line x1="246" y1="68" x2="288" y2="74" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
    </svg>`
  },

  chip_szemzes: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Szemzési eljárás sematikus ábrája">
      <path d="M62 16 L86 16 L86 104 L62 104 L62 72 L72 66 L72 40 L62 34 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="62" y1="72" x2="74" y2="66" stroke="currentColor" stroke-width="2"/>
      <text x="74" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <path d="M158 34 L168 40 L168 66 L158 72 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M158 50 C150 46 150 55 158 57" fill="currentColor"/>
      <text x="162" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <rect x="252" y="16" width="24" height="88" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M252 34 L262 40 L262 66 L252 72" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <path d="M252 50 C244 46 244 55 252 57" fill="currentColor"/>
      <line x1="248" y1="38" x2="280" y2="44" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <line x1="248" y1="62" x2="280" y2="68" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,2"/>
      <text x="264" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>
    </svg>`
  },

  hej_ala_oltas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Oltási eljárás sematikus ábrája">
      <rect x="68" y="46" width="44" height="60" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <line x1="90" y1="46" x2="90" y2="82" stroke="currentColor" stroke-width="2"/>
      <path d="M90 46 Q82 62 90 82" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2,2"/>
      <path d="M90 46 Q98 62 90 82" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2,2"/>
      <text x="90" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <path d="M172 16 L184 16 L184 54 L172 80 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M184 26 C190 23 190 30 184 32" fill="currentColor"/>
      <path d="M172 40 C166 37 166 44 172 46" fill="currentColor"/>
      <text x="178" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <rect x="256" y="52" width="44" height="54" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M252 14 L264 14 L264 52 L256 82 L252 52 Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M264 26 C270 23 270 30 264 32" fill="currentColor"/>
      <line x1="250" y1="60" x2="304" y2="60" stroke="currentColor" stroke-width="1.5"/>
      <line x1="250" y1="70" x2="304" y2="70" stroke="currentColor" stroke-width="1.5"/>
      <text x="278" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>
    </svg>`
  },

  feltolteses_bujtas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Bujtási eljárás sematikus ábrája">
      <line x1="30" y1="92" x2="330" y2="92" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
      <path d="M68 92 Q180 20 292 92" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.8"/>
      <rect x="164" y="82" width="32" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M170 96 Q154 108 140 116 M180 96 L180 118 M190 96 Q206 108 220 116" fill="none" stroke="currentColor" stroke-width="1.6"/>
      <line x1="168" y1="82" x2="146" y2="16" stroke="currentColor" stroke-width="1.8"/>
      <line x1="176" y1="82" x2="172" y2="12" stroke="currentColor" stroke-width="1.8"/>
      <line x1="184" y1="82" x2="192" y2="13" stroke="currentColor" stroke-width="1.8"/>
      <line x1="192" y1="82" x2="216" y2="18" stroke="currentColor" stroke-width="1.8"/>
      <path d="M159 58 L147 66 M162 66 L152 74 M174 54 L166 64 M188 56 L198 65 M201 60 L213 68" stroke="currentColor" stroke-width="1.3"/>
    </svg>`
  },

  kozonseges_bujtas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Bujtási eljárás sematikus ábrája">
      <line x1="24" y1="72" x2="336" y2="72" stroke="currentColor" stroke-width="1.5"/>
      <line x1="90" y1="72" x2="90" y2="24" stroke="currentColor" stroke-width="2.6"/>
      <line x1="90" y1="46" x2="66" y2="20" stroke="currentColor" stroke-width="1.8"/>
      <line x1="90" y1="40" x2="112" y2="18" stroke="currentColor" stroke-width="1.8"/>
      <path d="M90 72 Q74 94 58 106 M90 72 L90 112 M90 72 Q106 94 118 106" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M90 64 Q146 64 176 94 Q204 112 234 72 L244 22" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <path d="M196 84 L196 110 M191 90 Q196 82 201 90" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <line x1="254" y1="18" x2="254" y2="104" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3,2"/>
      <path d="M204 100 L198 116 M210 98 L214 116 M216 94 L226 110" stroke="currentColor" stroke-width="1.4"/>
    </svg>`
  },

  vesszofektetes: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Bujtási eljárás sematikus ábrája">
      <line x1="24" y1="74" x2="336" y2="74" stroke="currentColor" stroke-width="1.5"/>
      <line x1="68" y1="74" x2="68" y2="30" stroke="currentColor" stroke-width="2.4"/>
      <path d="M68 74 Q52 96 42 108 M68 74 L68 112 M68 74 Q82 96 92 108" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M68 66 Q92 88 126 88 L292 88" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="140" y1="88" x2="140" y2="22" stroke="currentColor" stroke-width="1.8"/>
      <line x1="192" y1="88" x2="192" y2="18" stroke="currentColor" stroke-width="1.8"/>
      <line x1="244" y1="88" x2="244" y2="24" stroke="currentColor" stroke-width="1.8"/>
      <line x1="286" y1="88" x2="286" y2="30" stroke="currentColor" stroke-width="1.8"/>
      <path d="M140 88 L134 110 M140 88 L146 110 M192 88 L186 110 M192 88 L198 110 M244 88 L238 110 M244 88 L250 110 M286 88 L281 108" stroke="currentColor" stroke-width="1.3"/>
    </svg>`
  },

  fejbujtas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Bujtási eljárás sematikus ábrája">
      <line x1="24" y1="80" x2="336" y2="80" stroke="currentColor" stroke-width="1.5"/>
      <line x1="92" y1="80" x2="92" y2="36" stroke="currentColor" stroke-width="2.4"/>
      <path d="M92 80 Q76 100 66 110 M92 80 L92 114 M92 80 Q106 100 116 110" fill="none" stroke="currentColor" stroke-width="1.4"/>
      <path d="M92 60 Q162 8 236 96" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <path d="M236 96 Q246 94 252 40" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <path d="M236 96 L224 114 M236 96 L238 116 M236 96 L250 113" stroke="currentColor" stroke-width="1.4"/>
    </svg>`
  },

  legbujtas: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Bujtási eljárás sematikus ábrája">
      <line x1="60" y1="108" x2="292" y2="22" stroke="currentColor" stroke-width="4"/>
      <ellipse cx="178" cy="64" rx="44" ry="26" transform="rotate(-20 178 64)" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4,2"/>
      <path d="M174 66 L166 51 M176 66 L186 49 M180 64 L194 73 M172 67 L162 79" stroke="currentColor" stroke-width="1.4"/>
      <line x1="130" y1="73" x2="140" y2="89" stroke="currentColor" stroke-width="2"/>
      <line x1="216" y1="41" x2="226" y2="57" stroke="currentColor" stroke-width="2"/>
      <ellipse cx="272" cy="17" rx="11" ry="5" transform="rotate(-35 272 17)" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <ellipse cx="298" cy="33" rx="11" ry="5" transform="rotate(15 298 33)" fill="none" stroke="currentColor" stroke-width="1.5"/>
    </svg>`
  },

  szemre_metszes: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Metszési eljárás sematikus ábrája">
      <rect x="166" y="14" width="26" height="32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3,3" opacity="0.5"/>
      <path d="M166 56 L192 42 L192 108 L166 108 Z" fill="none" stroke="currentColor" stroke-width="2"/>
      <path d="M192 50 C202 44 204 54 192 58" fill="currentColor"/>
      <line x1="154" y1="62" x2="204" y2="36" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,2"/>
      <path d="M152 68 C148 75 156 75 152 68 Z" fill="currentColor" opacity="0.7"/>
    </svg>`
  },

  retegezogodor: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Magkezelési eljárás sematikus metszete">
      <line x1="26" y1="30" x2="108" y2="30" stroke="currentColor" stroke-width="1.6"/>
      <line x1="252" y1="30" x2="334" y2="30" stroke="currentColor" stroke-width="1.6"/>
      <rect x="108" y="30" width="144" height="78" fill="none" stroke="currentColor" stroke-width="2"/>
      <rect x="113" y="34" width="134" height="70" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2,2"/>
      <line x1="113" y1="50" x2="247" y2="50" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="62" x2="247" y2="62" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="80" x2="247" y2="80" stroke="currentColor" stroke-width="1.2"/>
      <line x1="113" y1="92" x2="247" y2="92" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="132" cy="56" r="2.5" fill="currentColor"/><circle cx="156" cy="56" r="2.5" fill="currentColor"/><circle cx="180" cy="56" r="2.5" fill="currentColor"/><circle cx="204" cy="56" r="2.5" fill="currentColor"/><circle cx="228" cy="56" r="2.5" fill="currentColor"/>
      <circle cx="132" cy="86" r="2.5" fill="currentColor"/><circle cx="156" cy="86" r="2.5" fill="currentColor"/><circle cx="180" cy="86" r="2.5" fill="currentColor"/><circle cx="204" cy="86" r="2.5" fill="currentColor"/><circle cx="228" cy="86" r="2.5" fill="currentColor"/>
    </svg>`
  },

  szakitott_kalapacsos: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Dugványtípusok sematikus ábrája">
      <path d="M96 18 L110 18 L110 88 C110 94 118 98 122 100 L92 104 C94 98 96 92 96 86 Z" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M110 36 C117 33 117 40 110 42" fill="currentColor"/>
      <path d="M96 62 C89 59 89 66 96 68" fill="currentColor"/>
      <text x="106" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">A)</text>

      <rect x="248" y="18" width="14" height="70" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <rect x="226" y="88" width="58" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M262 36 C269 33 269 40 262 42" fill="currentColor"/>
      <path d="M248 62 C241 59 241 66 248 68" fill="currentColor"/>
      <text x="255" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">B)</text>
    </svg>`
  },

  knipp_fa: {
    svg: `<svg viewBox="0 0 360 124" class="diagram-svg" role="img" aria-label="Koronaalakítás sematikus ábrája">
      <line x1="50" y1="104" x2="132" y2="104" stroke="currentColor" stroke-width="1.4"/>
      <line x1="90" y1="104" x2="90" y2="56" stroke="currentColor" stroke-width="2.6"/>
      <line x1="90" y1="56" x2="90" y2="18" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3,3" opacity="0.5"/>
      <line x1="74" y1="56" x2="106" y2="56" stroke="currentColor" stroke-width="1.6"/>
      <text x="90" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <line x1="150" y1="62" x2="190" y2="62" stroke="currentColor" stroke-width="1.5"/>
      <polygon points="190,58 198,62 190,66" fill="currentColor"/>

      <line x1="210" y1="104" x2="330" y2="104" stroke="currentColor" stroke-width="1.4"/>
      <line x1="270" y1="104" x2="270" y2="14" stroke="currentColor" stroke-width="2.4"/>
      <line x1="270" y1="62" x2="232" y2="54" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="58" x2="310" y2="50" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="46" x2="236" y2="40" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="42" x2="306" y2="36" stroke="currentColor" stroke-width="1.6"/>
      <line x1="270" y1="30" x2="246" y2="26" stroke="currentColor" stroke-width="1.5"/>
      <line x1="270" y1="28" x2="294" y2="24" stroke="currentColor" stroke-width="1.5"/>
      <text x="270" y="118" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>
    </svg>`
  },

  athidalas: {
    svg: `<svg viewBox="0 0 360 128" class="diagram-svg" role="img" aria-label="Törzssérülés oltásos kezelésének sematikus ábrája">
      <!-- 1. Girdled trunk (bark chewed around middle) -->
      <line x1="36" y1="108" x2="108" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <path d="M56 18 L56 50 L61 52 L61 76 L56 78 L56 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M84 18 L84 50 L79 52 L79 76 L84 78 L84 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <line x1="56" y1="50" x2="84" y2="50" stroke="currentColor" stroke-width="1.2"/>
      <line x1="56" y1="78" x2="84" y2="78" stroke="currentColor" stroke-width="1.2"/>
      <line x1="65" y1="54" x2="65" y2="74" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2" opacity="0.7"/>
      <line x1="74" y1="54" x2="74" y2="74" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2,2" opacity="0.7"/>
      <text x="70" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <!-- 2. Cleaned wound + vertical bark slits + 2 prepared shoots -->
      <line x1="138" y1="108" x2="226" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <path d="M156 18 L156 50 L160 50 L160 78 L156 78 L156 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M184 18 L184 50 L180 50 L180 78 L184 78 L184 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <line x1="156" y1="50" x2="184" y2="50" stroke="currentColor" stroke-width="1.3"/>
      <line x1="156" y1="78" x2="184" y2="78" stroke="currentColor" stroke-width="1.3"/>
      <line x1="164" y1="36" x2="164" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="176" y1="36" x2="176" y2="48" stroke="currentColor" stroke-width="1.4"/>
      <line x1="164" y1="80" x2="164" y2="92" stroke="currentColor" stroke-width="1.4"/>
      <line x1="176" y1="80" x2="176" y2="92" stroke="currentColor" stroke-width="1.4"/>
      <!-- 2 bridging scion shoots tapered at both ends -->
      <path d="M204 34 L208 42 L208 86 L204 94 L202 86 L202 42 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <path d="M216 34 L220 42 L220 86 L216 94 L214 86 L214 42 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <text x="182" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <!-- 3. Trunk with bridging scions inserted above and below the wound -->
      <line x1="252" y1="108" x2="328" y2="108" stroke="currentColor" stroke-width="1.4"/>
      <path d="M276 18 L276 50 L280 50 L280 78 L276 78 L276 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <path d="M304 18 L304 50 L300 50 L300 78 L304 78 L304 108" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <line x1="276" y1="50" x2="304" y2="50" stroke="currentColor" stroke-width="1.2"/>
      <line x1="276" y1="78" x2="304" y2="78" stroke="currentColor" stroke-width="1.2"/>
      <!-- 3 arched bridge scions -->
      <path d="M282 38 C270 54 270 74 282 90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M290 36 C288 54 288 74 290 92" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M298 38 C310 54 310 74 298 90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <text x="290" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>
    </svg>`
  },

  kozonseges_parositas: {
    svg: `<svg viewBox="0 0 360 128" class="diagram-svg" role="img" aria-label="Azonos vastagságú alany és nemes ferde metszlapos illesztésének sematikus ábrája">
      <!-- 1. Scion with simple oblique basal cut (no tongue) -->
      <path d="M98 16 L112 16 L112 64 L98 92 Z" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <ellipse cx="105" cy="78" rx="4.5" ry="13" transform="rotate(26 105 78)" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2,2"/>
      <path d="M112 34 C119 31 119 38 112 40" fill="currentColor"/>
      <text x="105" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">1.</text>

      <!-- 2. Equal-diameter stock with matching oblique top cut (no tongue) -->
      <path d="M174 64 L188 36 L188 108 L174 108 Z" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <ellipse cx="181" cy="50" rx="4.5" ry="13" transform="rotate(26 181 50)" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2,2"/>
      <path d="M174 82 C167 79 167 86 174 88" fill="currentColor"/>
      <text x="181" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">2.</text>

      <!-- 3. Joined together -->
      <rect x="252" y="16" width="14" height="92" fill="none" stroke="currentColor" stroke-width="1.9"/>
      <line x1="252" y1="74" x2="266" y2="46" stroke="currentColor" stroke-width="1.8"/>
      <path d="M266 32 C273 29 273 36 266 38" fill="currentColor"/>
      <path d="M252 84 C245 81 245 88 252 90" fill="currentColor"/>
      <text x="259" y="120" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">3.</text>
    </svg>`
  }
};
