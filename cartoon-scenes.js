(function () {
  'use strict';

  const scenes = [];

  /* ============================================================
     Szene 1 – 1945: Alles anders!
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="1" aria-label="1945 – Der grosse Einschnitt">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s1-title toon-s1-desc">
        <title id="toon-s1-title">1945 – Alles anders</title>
        <desc id="toon-s1-desc">Die Sonne geht über einer geteilten Welt auf. USA und UdSSR stehen sich als Supermächte gegenüber, die UNO hisst ihre Flagge, das Atomzeitalter beginnt.</desc>
        <defs>
          <linearGradient id="toon-s1-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s1-sky)"/>
        <path d="M0 356 Q170 326 340 350 T800 342 V450 H0 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="7"/>

        <!-- Gewitterwolke links -->
        <g transform="translate(118 92)">
          <g class="anim-drift mv-cloud" style="--d:0s">
            <circle cx="-55" cy="6" r="38" fill="#6c777c" stroke="#1b2732" stroke-width="7"/>
            <circle cx="-12" cy="-18" r="44" fill="#8b979d" stroke="#1b2732" stroke-width="7"/>
            <circle cx="38" cy="-4" r="38" fill="#6c777c" stroke="#1b2732" stroke-width="7"/>
            <rect x="-72" y="2" width="140" height="42" rx="21" fill="#6c777c" stroke="#1b2732" stroke-width="7"/>
            <path class="anim-pulse" style="--d:.4s" d="M8 42 L-12 80 H8 L-6 114 L34 68 H12 L28 42 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
          </g>
        </g>

        <!-- Sonne rechts -->
        <g transform="translate(718 74)">
          <g class="anim-spin">
            <path d="M0 -56 V-44 M0 44 V56 M-56 0 H-44 M44 0 H56 M-40 -40 L-31 -31 M31 31 L40 40 M40 -40 L31 -31 M-31 31 L-40 40" stroke="#f4b942" stroke-width="8" stroke-linecap="round"/>
          </g>
          <circle r="34" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <circle cx="-11" cy="-5" r="4" fill="#1b2732"/>
          <circle cx="11" cy="-5" r="4" fill="#1b2732"/>
          <path d="M-11 8 Q0 19 11 8" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round"/>
        </g>

        <!-- 1945-Stempel -->
        <g class="anim-stamp" style="--d:.25s">
          <rect x="304" y="28" width="192" height="84" rx="20" fill="#e4573f" stroke="#1b2732" stroke-width="7"/>
          <text class="toon-svg-word" x="400" y="91" text-anchor="middle" font-size="58">1945</text>
        </g>

        <!-- UNO-Flagge -->
        <g transform="translate(516 128)">
          <g class="anim-slide-right mv-flag" style="--d:.9s">
            <rect x="-6" y="-4" width="8" height="128" rx="4" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <path d="M2 4 H92 V58 Q46 42 2 58 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <text class="toon-svg-word" x="47" y="42" text-anchor="middle" font-size="28">UNO</text>
          </g>
        </g>

        <!-- Weltkugel in der Mitte, geteilt -->
        <g class="anim-pop mv-globe" style="--d:.55s">
          <circle cx="400" cy="270" r="84" fill="#bfe6f2" stroke="#1b2732" stroke-width="7"/>
          <path d="M348 222 Q386 204 424 226 Q452 250 430 284 Q402 302 368 288 Q336 268 348 222 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
          <path d="M458 262 Q480 284 464 316 Q450 332 436 314 Q448 288 458 262 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
          <path d="M402 186 L390 222 L416 248 L390 276 L412 304 L398 354" fill="none" stroke="#1b2732" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
          <circle cx="400" cy="270" r="84" fill="none" stroke="#1b2732" stroke-width="7"/>
        </g>

        <!-- Atom-Symbol -->
        <g transform="translate(292 138)">
          <g class="anim-pulse" style="--d:.8s">
            <ellipse rx="34" ry="14" fill="none" stroke="#2f7ea0" stroke-width="5" transform="rotate(30)"/>
            <ellipse rx="34" ry="14" fill="none" stroke="#2f7ea0" stroke-width="5" transform="rotate(-30)"/>
            <ellipse rx="34" ry="14" fill="none" stroke="#2f7ea0" stroke-width="5"/>
            <circle r="7" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
          </g>
        </g>

        <!-- USA-Figur -->
        <g class="anim-rise mv-usa" style="--d:.65s">
          <path d="M82 356 V262 Q82 206 142 206 Q202 206 202 262 V356 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="7"/>
          <circle cx="142" cy="166" r="46" fill="#f6c9a8" stroke="#1b2732" stroke-width="7"/>
          <path d="M98 152 Q118 116 162 130 Q184 138 188 160 Q156 142 124 164 Z" fill="#2f596e" stroke="#1b2732" stroke-width="6"/>
          <circle cx="128" cy="166" r="5" fill="#1b2732"/>
          <circle cx="158" cy="166" r="5" fill="#1b2732"/>
          <path d="M126 184 Q142 196 160 182" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M142 240 L151 260 L173 263 L156 278 L161 300 L142 288 L123 300 L128 278 L111 263 L133 260 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
          <path d="M84 266 L48 242" fill="none" stroke="#1b2732" stroke-width="14" stroke-linecap="round"/>
          <rect x="24" y="222" width="58" height="44" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="7"/>
          <text class="toon-svg-label" x="142" y="334" text-anchor="middle" font-size="30">USA</text>
        </g>

        <!-- UdSSR-Figur -->
        <g class="anim-rise mv-ussr" style="--d:.85s">
          <path d="M598 356 V262 Q598 206 658 206 Q718 206 718 262 V356 Z" fill="#e4573f" stroke="#1b2732" stroke-width="7"/>
          <circle cx="658" cy="166" r="46" fill="#f6c9a8" stroke="#1b2732" stroke-width="7"/>
          <path d="M606 150 Q620 106 682 116 Q714 124 714 160 Q670 138 612 168 Z" fill="#8a2a1e" stroke="#1b2732" stroke-width="6"/>
          <path d="M618 120 Q628 94 662 98 Q692 96 700 120 Z" fill="#b13a2a" stroke="#1b2732" stroke-width="6"/>
          <circle cx="642" cy="166" r="5" fill="#1b2732"/>
          <circle cx="672" cy="166" r="5" fill="#1b2732"/>
          <path d="M644 184 H676" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M658 240 L666 260 L688 262 L671 278 L676 300 L658 288 L640 300 L645 278 L628 262 L650 260 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
          <path d="M716 266 L754 244" fill="none" stroke="#1b2732" stroke-width="14" stroke-linecap="round"/>
          <rect x="718" y="224" width="58" height="44" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="7"/>
          <text class="toon-svg-label" x="658" y="334" text-anchor="middle" font-size="28">UDSSR</text>
        </g>

        <!-- Kleines Schild -->
        <g class="anim-drop" style="--d:1.3s">
          <rect x="350" y="386" width="100" height="38" rx="12" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="400" y="412" text-anchor="middle" font-size="19">geteilt</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 01 · 1945</span>
        <h3 class="toon-scene-title">1945: Alles anders!</h3>
        <p class="toon-line"><span class="toon-key">Kriegsende</span> · UNO · Atombombe</p>
        <p class="toon-line">USA &amp; UdSSR teilen die Welt</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 2 – Die UNO: Frieden mit Vetorecht
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="2" aria-label="Die UNO – Frieden mit Vetorecht">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s2-title toon-s2-desc">
        <title id="toon-s2-title">Die UNO – Frieden mit Vetorecht</title>
        <desc id="toon-s2-desc">Ein runder Tisch mit fünf ständigen Mitgliedern des Sicherheitsrats. Ein grosser roter VETO-Stempel fällt auf ein Dokument, während eine Friedenstaube darüber fliegt.</desc>
        <defs>
          <linearGradient id="toon-s2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dfeaef"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s2-sky)"/>
        <circle cx="400" cy="260" r="190" fill="#fff7e6" opacity="0.5"/>
        <path d="M0 350 Q200 322 400 342 T800 336 V450 H0 Z" fill="#bfe6f2" stroke="#1b2732" stroke-width="6"/>

        <!-- Schild 193 Staaten -->
        <g class="anim-slide-left" style="--d:.1s">
          <rect x="24" y="22" width="224" height="62" rx="18" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="136" y="64" text-anchor="middle" font-size="34">193 Staaten</text>
        </g>

        <!-- Schild 1 Staat = 1 Stimme -->
        <g class="anim-slide-right" style="--d:.2s">
          <rect x="510" y="22" width="266" height="62" rx="18" fill="#bfe6f2" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="643" y="63" text-anchor="middle" font-size="27">1 Staat = 1 Stimme</text>
        </g>

        <!-- Friedenstaube -->
        <g transform="translate(406 40) scale(.68)">
          <g class="anim-float mv-dove">
            <path d="M-42 4 Q-18 -22 12 -6 Q30 -26 52 -14 Q34 0 42 18 Q16 14 0 28 Q-16 14 -42 4 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="-4" cy="2" r="4" fill="#1b2732"/>
            <path d="M-34 6 Q-52 14 -58 30" fill="none" stroke="#5fa36b" stroke-width="7" stroke-linecap="round"/>
            <path d="M-50 20 Q-68 18 -72 6 M-52 26 Q-66 32 -80 28" fill="none" stroke="#5fa36b" stroke-width="5" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Runder Tisch -->
        <g class="anim-rise" style="--d:.25s">
          <rect x="372" y="330" width="56" height="94" rx="12" fill="#2f596e" stroke="#1b2732" stroke-width="7"/>
          <ellipse cx="400" cy="312" rx="262" ry="78" fill="#e9b36a" stroke="#1b2732" stroke-width="8"/>
          <ellipse cx="400" cy="300" rx="226" ry="58" fill="#f3e6c7" stroke="#1b2732" stroke-width="5"/>
        </g>

        <!-- Fünf ständige Sitze -->
        <g transform="translate(122 176) rotate(-9)">
          <g class="anim-pop" style="--d:.5s">
            <rect x="-48" y="-26" width="96" height="52" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-label" x="0" y="9" text-anchor="middle" font-size="27">USA</text>
          </g>
        </g>
        <g transform="translate(238 118) rotate(-4)">
          <g class="anim-pop" style="--d:.62s">
            <rect x="-48" y="-26" width="96" height="52" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-label" x="0" y="9" text-anchor="middle" font-size="27">GB</text>
          </g>
        </g>
        <g transform="translate(400 96)">
          <g class="anim-pop" style="--d:.74s">
            <rect x="-48" y="-26" width="96" height="52" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-label" x="0" y="9" text-anchor="middle" font-size="27">CHN</text>
          </g>
        </g>
        <g transform="translate(562 118) rotate(4)">
          <g class="anim-pop" style="--d:.86s">
            <rect x="-48" y="-26" width="96" height="52" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-label" x="0" y="9" text-anchor="middle" font-size="27">F</text>
          </g>
        </g>
        <g transform="translate(684 176) rotate(9)">
          <g class="anim-pop" style="--d:.98s">
            <rect x="-52" y="-26" width="104" height="52" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-label" x="0" y="9" text-anchor="middle" font-size="25">RUS</text>
          </g>
        </g>

        <!-- Dokument auf dem Tisch -->
        <g transform="translate(555 290) rotate(5)">
          <g class="anim-rise mv-paper" style="--d:1.2s">
            <rect x="-88" y="-38" width="176" height="76" rx="10" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M-62 -18 H44 M-62 -2 H62 M-62 14 H36" fill="none" stroke="#b9ac98" stroke-width="6" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Grosser VETO-Stempel -->
        <g transform="translate(548 246) rotate(-7)">
          <g class="anim-stamp mv-veto" style="--d:1.7s">
            <rect x="-98" y="-44" width="196" height="88" rx="18" fill="#e4573f" stroke="#1b2732" stroke-width="8"/>
            <rect x="-30" y="-58" width="60" height="20" rx="10" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-word" x="0" y="18" text-anchor="middle" font-size="55">VETO!</text>
          </g>
        </g>
        <g class="anim-pulse" style="--d:2.3s" fill="none" stroke="#e4573f" stroke-width="7" stroke-linecap="round">
          <path d="M676 300 L700 322 M702 286 L726 294 M648 316 L660 336"/>
        </g>

        <!-- Delegierte am Tisch -->
        <g transform="translate(256 352)"><g class="mv-delegate"><circle cx="0" cy="-14" r="15" fill="#f6c9a8" stroke="#1b2732" stroke-width="5"/><path d="M-18 26 V6 Q-18 -4 0 -4 Q18 -4 18 6 V26 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/><path d="M14 0 L30 -28" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round"/><rect x="26" y="-32" width="26" height="18" rx="4" fill="#fff7e6" stroke="#1b2732" stroke-width="4"/></g></g>
        <g transform="translate(318 364)"><g class="mv-delegate"><circle cx="0" cy="-14" r="15" fill="#f6c9a8" stroke="#1b2732" stroke-width="5"/><path d="M-18 26 V6 Q-18 -4 0 -4 Q18 -4 18 6 V26 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/><path d="M13 -2 L26 -26" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round"/><rect x="22" y="-30" width="24" height="17" rx="4" fill="#f4b942" stroke="#1b2732" stroke-width="4"/></g></g>
        <g transform="translate(482 364)"><g class="mv-delegate"><circle cx="0" cy="-14" r="15" fill="#f6c9a8" stroke="#1b2732" stroke-width="5"/><path d="M-18 26 V6 Q-18 -4 0 -4 Q18 -4 18 6 V26 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5"/><path d="M-13 -2 L-26 -26" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round"/><rect x="-48" y="-30" width="24" height="17" rx="4" fill="#fff7e6" stroke="#1b2732" stroke-width="4"/></g></g>
        <g transform="translate(544 352)"><g class="mv-delegate"><circle cx="0" cy="-14" r="15" fill="#f6c9a8" stroke="#1b2732" stroke-width="5"/><path d="M-18 26 V6 Q-18 -4 0 -4 Q18 -4 18 6 V26 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><path d="M-14 0 L-30 -28" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round"/><rect x="-54" y="-32" width="26" height="18" rx="4" fill="#fff7e6" stroke="#1b2732" stroke-width="4"/></g></g>

        <text class="toon-svg-micro" x="400" y="430" text-anchor="middle" font-size="22">Sicherheitsrat: 15 Sitze · 5 mit Veto</text>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 02 · UNO</span>
        <h3 class="toon-scene-title">Frieden – mit Veto!</h3>
        <p class="toon-line"><span class="toon-key">193 Staaten</span> · 1 Staat = 1 Stimme</p>
        <p class="toon-line">Sicherheitsrat: 15 Sitze, 5 mit Veto</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 3 – Hiroshima und das Atomzeitalter
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="3" aria-label="Hiroshima und das Atomzeitalter">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s3-title toon-s3-desc">
        <title id="toon-s3-title">Hiroshima und das Atomzeitalter</title>
        <desc id="toon-s3-desc">Konzentrische Ringe erinnern an die Explosion über Hiroshima. Daneben wachsen Raketen empor und eine Weltkugel mit Warnschild zeigt die Atomwaffen von heute.</desc>
        <defs>
          <linearGradient id="toon-s3-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#273647"/>
            <stop offset="0.65" stop-color="#594355"/>
            <stop offset="1" stop-color="#e0785e"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s3-sky)"/>
        <path d="M0 392 Q200 370 400 388 T800 380 V450 H0 Z" fill="#1b2732"/>

        <!-- Datum -->
        <g class="anim-stamp" style="--d:.2s">
          <rect x="24" y="22" width="214" height="58" rx="16" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="131" y="62" text-anchor="middle" font-size="31">6.8.1945</text>
        </g>
        <text class="toon-svg-word" x="130" y="116" text-anchor="middle" font-size="31">HIROSHIMA</text>

        <!-- Explosionsringe -->
        <g transform="translate(232 252)">
          <g class="anim-pulse mv-ring1" style="--d:0s">
            <circle r="148" fill="none" stroke="#f4b942" stroke-width="5" stroke-dasharray="12 12" opacity="0.75"/>
          </g>
          <g class="anim-pulse mv-ring2" style="--d:.45s">
            <circle r="108" fill="#f28b6a" opacity="0.28"/>
            <circle r="108" fill="none" stroke="#f4b942" stroke-width="6"/>
          </g>
          <g class="anim-glow mv-core3" style="--d:.2s">
            <circle r="66" fill="#e4573f" stroke="#1b2732" stroke-width="7"/>
            <circle r="36" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          </g>
        </g>
        <g class="anim-drop" style="--d:1.1s">
          <rect x="82" y="390" width="300" height="40" rx="12" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="232" y="417" text-anchor="middle" font-size="19">80 % zerstört · 140'000 Tote</text>
        </g>

        <!-- Pfeil nach rechts -->
        <g class="anim-slide-right" style="--d:.8s">
          <path d="M422 238 H510" fill="none" stroke="#fff7e6" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 12"/>
          <path d="M500 216 L532 238 L500 260 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
        </g>

        <!-- Raketen -->
        <g transform="translate(494 384)">
          <g class="anim-rise mv-rocket3" style="--d:1.2s">
            <path d="M0 -116 Q26 -82 22 -28 Q20 -10 14 4 H-14 Q-20 -10 -22 -28 Q-26 -82 0 -116 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M-16 -14 L-38 12 L-14 4 Z M16 -14 L38 12 L14 4 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="0" cy="-52" r="11" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
            <path d="M-12 4 Q0 40 12 4" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          </g>
        </g>
        <g transform="translate(552 384)">
          <g class="anim-rise mv-rocket3" style="--d:1.55s">
            <path d="M0 -92 Q21 -64 18 -22 Q16 -8 11 4 H-11 Q-16 -8 -18 -22 Q-21 -64 0 -92 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M-12 -10 L-30 10 L-11 4 Z M12 -10 L30 10 L11 4 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="0" cy="-42" r="9" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
          </g>
        </g>
        <g transform="translate(606 384)">
          <g class="anim-rise mv-rocket3" style="--d:1.8s">
            <path d="M0 -74 Q17 -52 14 -18 Q13 -6 9 4 H-9 Q-13 -6 -14 -18 Q-17 -52 0 -74 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M-10 -8 L-24 8 L-9 3 Z M10 -8 L24 8 L9 3 Z" fill="#f28b6a" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <circle cx="0" cy="-34" r="7" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
          </g>
        </g>

        <!-- Erdball mit Warnschild -->
        <g class="anim-pop mv-earth3" style="--d:1.9s">
          <circle cx="688" cy="146" r="76" fill="#2f7ea0" stroke="#1b2732" stroke-width="7"/>
          <path d="M646 132 Q672 108 700 128 Q724 146 708 176 Q684 194 660 178 Q634 162 646 132 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
          <path d="M730 190 L758 236 H702 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
          <text class="toon-svg-label" x="730" y="228" text-anchor="middle" font-size="27">!</text>
        </g>
        <g class="anim-drop" style="--d:2.2s">
          <rect x="506" y="388" width="266" height="56" rx="16" fill="#1b2732" stroke="#f4b942" stroke-width="6"/>
          <text class="toon-svg-word" x="639" y="416" text-anchor="middle" font-size="28">12'200</text>
          <text class="toon-svg-micro" x="639" y="437" text-anchor="middle" font-size="15.5">Atomwaffen · 9 Staaten</text>
        </g>
        <text class="toon-svg-micro" x="608" y="46" text-anchor="middle" font-size="21">1949: UdSSR-Bombe · Wettrüsten</text>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 03 · HIROSHIMA</span>
        <h3 class="toon-scene-title">Das Atomzeitalter</h3>
        <p class="toon-line"><span class="toon-key">6.8.1945</span> · 80 % zerstört · bis 140'000 Tote</p>
        <p class="toon-line">Heute: ~12'200 Atomwaffen · Wettrüsten</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 4 – Kalter Krieg und Gleichgewicht des Schreckens
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="4" aria-label="Kalter Krieg und Gleichgewicht des Schreckens">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s4-title toon-s4-desc">
        <title id="toon-s4-title">Die Waage des Schreckens</title>
        <desc id="toon-s4-desc">Im Schnee stehen sich zwei Supermächte gegenüber. Zwischen ihnen balanciert eine Waage zwei Raketen exakt aus.</desc>
        <defs>
          <linearGradient id="toon-s4-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#f4f9fb"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s4-sky)"/>
        <path d="M0 342 Q180 320 350 338 T800 332 V450 H0 Z" fill="#f4f9fb" stroke="#1b2732" stroke-width="7"/>

        <!-- Schneeflocken -->
        <g fill="#fff7e6" stroke="#1b2732" stroke-width="4">
          <g class="anim-float" style="--d:0s"><circle cx="62" cy="112" r="9"/></g>
          <g class="anim-float" style="--d:.5s"><circle cx="278" cy="74" r="8"/></g>
          <g class="anim-float" style="--d:1s"><circle cx="400" cy="128" r="7"/></g>
          <g class="anim-float" style="--d:.3s"><circle cx="520" cy="88" r="9"/></g>
          <g class="anim-float" style="--d:.8s"><circle cx="742" cy="132" r="8"/></g>
          <g class="anim-float" style="--d:1.2s"><circle cx="330" cy="392" r="7"/></g>
        </g>

        <!-- Schilder -->
        <g class="anim-drop" style="--d:.2s">
          <rect x="20" y="20" width="206" height="52" rx="15" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="123" y="55" text-anchor="middle" font-size="25">NATO 1949</text>
        </g>
        <g class="anim-drop" style="--d:.32s">
          <rect x="520" y="20" width="260" height="52" rx="15" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="650" y="54" text-anchor="middle" font-size="22">WARSCHAUER PAKT 1955</text>
        </g>

        <!-- Waage -->
        <g class="anim-rise" style="--d:.4s">
          <rect x="392" y="242" width="16" height="124" rx="8" fill="#2f596e" stroke="#1b2732" stroke-width="6"/>
          <path d="M338 376 H462 L446 396 H354 Z" fill="#2f596e" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
          <circle cx="400" cy="238" r="13" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
        </g>
        <g transform="translate(400 238)">
          <g class="anim-sway">
            <path d="M-134 0 H134" fill="none" stroke="#1b2732" stroke-width="10" stroke-linecap="round"/>
            <path d="M-112 0 V54 M112 0 V54" fill="none" stroke="#1b2732" stroke-width="5"/>
            <path d="M-164 54 Q-112 104 -60 54" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
            <path d="M60 54 Q112 104 164 54" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
            <g transform="translate(-112 66)">
              <path d="M0 -58 Q16 -36 13 -8 Q12 0 8 8 H-8 Q-12 0 -13 -8 Q-16 -36 0 -58 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
              <path d="M-8 0 L-20 12 L-8 8 Z M8 0 L20 12 L8 8 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
              <circle cx="0" cy="-28" r="6" fill="#2f7ea0" stroke="#1b2732" stroke-width="4"/>
            </g>
            <g transform="translate(112 66)">
              <path d="M0 -58 Q16 -36 13 -8 Q12 0 8 8 H-8 Q-12 0 -13 -8 Q-16 -36 0 -58 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
              <path d="M-8 0 L-20 12 L-8 8 Z M8 0 L20 12 L8 8 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
              <circle cx="0" cy="-28" r="6" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
            </g>
          </g>
        </g>
        <g class="anim-pop" style="--d:1s">
          <rect x="294" y="92" width="212" height="42" rx="14" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="400" y="120" text-anchor="middle" font-size="20">Gleichgewicht!</text>
        </g>

        <!-- USA-Figur -->
        <g class="anim-rise mv-usa4" style="--d:.55s">
          <path d="M64 360 V250 Q64 196 128 196 Q192 196 192 250 V360 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="7"/>
          <circle cx="128" cy="156" r="47" fill="#f6c9a8" stroke="#1b2732" stroke-width="7"/>
          <path d="M82 142 Q102 102 152 116 Q178 124 182 152 Q148 132 112 156 Z" fill="#2f596e" stroke="#1b2732" stroke-width="6"/>
          <circle cx="112" cy="156" r="5" fill="#1b2732"/>
          <circle cx="144" cy="156" r="5" fill="#1b2732"/>
          <path d="M106 140 L122 148 M150 140 L134 148" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M112 176 Q128 166 144 178" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M128 228 L137 248 L159 251 L142 266 L147 288 L128 276 L109 288 L114 266 L97 251 L119 248 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
          <text class="toon-svg-micro" x="128" y="330" text-anchor="middle" font-size="23">USA</text>
          <g class="anim-pulse" style="--d:.6s">
            <circle cx="208" cy="170" r="14" fill="#fff7e6" opacity="0.85"/>
            <circle cx="228" cy="152" r="10" fill="#fff7e6" opacity="0.7"/>
          </g>
        </g>

        <!-- UdSSR-Figur -->
        <g class="anim-rise mv-ussr4" style="--d:.7s">
          <path d="M608 360 V250 Q608 196 672 196 Q736 196 736 250 V360 Z" fill="#e4573f" stroke="#1b2732" stroke-width="7"/>
          <circle cx="672" cy="156" r="47" fill="#f6c9a8" stroke="#1b2732" stroke-width="7"/>
          <path d="M622 142 Q636 100 692 110 Q724 118 726 152 Q682 132 630 160 Z" fill="#8a2a1e" stroke="#1b2732" stroke-width="6"/>
          <path d="M632 112 Q644 86 676 90 Q706 88 714 112 Z" fill="#b13a2a" stroke="#1b2732" stroke-width="6"/>
          <circle cx="656" cy="156" r="5" fill="#1b2732"/>
          <circle cx="688" cy="156" r="5" fill="#1b2732"/>
          <path d="M650 140 L666 148 M694 140 L678 148" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M656 178 Q672 168 688 178" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M672 228 L681 248 L703 251 L686 266 L691 288 L672 276 L653 288 L658 266 L641 251 L663 248 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
          <text class="toon-svg-micro" x="672" y="330" text-anchor="middle" font-size="23">UDSSR</text>
          <g class="anim-pulse" style="--d:.6s">
            <circle cx="592" cy="170" r="14" fill="#fff7e6" opacity="0.85"/>
            <circle cx="572" cy="152" r="10" fill="#fff7e6" opacity="0.7"/>
          </g>
        </g>

        <!-- KALT-Schild -->
        <g class="anim-pop" style="--d:1.35s">
          <rect x="26" y="386" width="98" height="40" rx="12" fill="#bfe6f2" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-label" x="75" y="415" text-anchor="middle" font-size="25">KALT</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 04 · KALTER KRIEG</span>
        <h3 class="toon-scene-title">Die Waage des Schreckens</h3>
        <p class="toon-line"><span class="toon-key">NATO 1949</span> vs. Warschauer Pakt 1955</p>
        <p class="toon-line">Wer zuerst schiesst, stirbt als Zweiter.</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 5 – Mauer auf, Mauer fällt
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="5" aria-label="Mauerbau und Mauerfall">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s5-title toon-s5-desc">
        <title id="toon-s5-title">Mauer auf – Mauer fällt</title>
        <desc id="toon-s5-desc">Eine Berliner Mauer mit Wachturm bröckelt. Menschen halten Schilder hoch, die Sonne mit Gorbatschows Namen scheint, und Mauersteine purzeln zu Boden.</desc>
        <defs>
          <linearGradient id="toon-s5-west" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
          <linearGradient id="toon-s5-east" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e9d2cb"/>
            <stop offset="1" stop-color="#f6e9e2"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="400" height="450" fill="url(#toon-s5-west)"/>
        <rect x="400" y="0" width="400" height="450" fill="url(#toon-s5-east)"/>
        <rect x="398" y="0" width="4" height="450" fill="#1b2732" opacity="0.18"/>
        <path d="M0 360 Q200 336 400 354 T800 348 V450 H0 Z" fill="#8fb98d" stroke="#1b2732" stroke-width="7"/>

        <!-- Datums-Schider -->
        <g class="anim-drop" style="--d:.1s">
          <rect x="24" y="22" width="180" height="52" rx="15" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="114" y="57" text-anchor="middle" font-size="26">13.8.1961</text>
        </g>
        <g class="anim-drop" style="--d:.25s">
          <rect x="592" y="22" width="182" height="52" rx="15" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="683" y="57" text-anchor="middle" font-size="26">9.11.1989</text>
        </g>

        <!-- Gorbatschow-Sonne -->
        <g transform="translate(668 150)">
          <g class="anim-spin">
            <path d="M0 -88 V-68 M0 68 V88 M-88 0 H-68 M68 0 H88 M-62 -62 L-48 -48 M48 48 L62 62 M62 -62 L48 -48 M-48 48 L-62 62" stroke="#f4b942" stroke-width="8" stroke-linecap="round"/>
          </g>
          <g class="anim-float">
            <circle r="52" fill="#f4b942" stroke="#1b2732" stroke-width="7"/>
            <path d="M-24 -11 Q-15 -21 -6 -11 M8 -11 Q17 -21 26 -11" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
            <path d="M-22 12 Q0 34 22 12" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
            <path d="M-34 -16 Q-18 -32 2 -30 Q24 -30 36 -12" fill="none" stroke="#fff7e6" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
          </g>
        </g>
        <text class="toon-svg-label" x="668" y="228" text-anchor="middle" font-size="23">Gorbatschow</text>

        <!-- Wachturm -->
        <g class="anim-pop" style="--d:.5s">
          <rect x="478" y="182" width="60" height="164" fill="#d9cfc2" stroke="#1b2732" stroke-width="7"/>
          <path d="M468 182 L508 144 L548 182 Z" fill="#6c777c" stroke="#1b2732" stroke-width="7" stroke-linejoin="round"/>
          <rect x="492" y="204" width="32" height="26" rx="4" fill="#bfe6f2" stroke="#1b2732" stroke-width="5"/>
          <path d="M478 250 H538 M478 292 H538" fill="none" stroke="#b9ac98" stroke-width="4"/>
        </g>

        <!-- Stehende Mauer -->
        <g class="anim-rise mv-wall5" style="--d:.35s">
          <rect x="268" y="196" width="138" height="170" rx="3" fill="#efe3cf" stroke="#1b2732" stroke-width="8"/>
          <path d="M268 232 H406 M268 268 H406 M268 304 H406 M268 340 H406 M314 196 V232 M360 196 V232 M290 232 V268 M336 232 V268 M382 232 V268 M314 268 V304 M360 268 V304 M290 304 V340 M336 304 V340 M382 304 V340" fill="none" stroke="#b9ac98" stroke-width="4"/>
          <path d="M286 196 L300 170 L314 196 M360 196 L374 170 L388 196" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <text class="toon-svg-label" x="337" y="284" text-anchor="middle" font-size="23">1961</text>
        </g>

        <!-- Einbrechende Mauer -->
        <g transform="translate(430 300) rotate(11)">
          <g class="anim-shake mv-chunk5" style="--d:.8s">
            <rect x="-36" y="-68" width="72" height="104" rx="3" fill="#efe3cf" stroke="#1b2732" stroke-width="7"/>
            <path d="M-36 -34 H36 M-36 0 H36 M-10 -68 V-34 M18 -68 V-34 M-18 -34 V0 M14 -34 V0 M-8 0 V36 M20 0 V36" fill="none" stroke="#b9ac98" stroke-width="4"/>
          </g>
        </g>

        <!-- Fallende Steine -->
        <g fill="#efe3cf" stroke="#1b2732" stroke-width="6" stroke-linejoin="round">
          <g class="anim-drop mv-brick" style="--d:1s"><rect x="500" y="252" width="44" height="28" rx="4" transform="rotate(18 522 266)"/></g>
          <g class="anim-drop mv-brick" style="--d:1.25s"><rect x="552" y="292" width="40" height="26" rx="4" transform="rotate(-24 572 305)"/></g>
          <g class="anim-drop mv-brick" style="--d:1.45s"><rect x="472" y="322" width="42" height="28" rx="4" transform="rotate(32 493 336)"/></g>
          <g class="anim-drop mv-brick" style="--d:1.65s"><rect x="542" y="350" width="38" height="24" rx="4" transform="rotate(-12 561 362)"/></g>
          <g class="anim-drop mv-brick" style="--d:1.85s"><rect x="604" y="330" width="36" height="24" rx="4" transform="rotate(40 622 342)"/></g>
        </g>
        <text class="toon-svg-label" x="602" y="276" text-anchor="middle" font-size="25">Mauer fällt!</text>

        <!-- Menschen mit Schildern links -->
        <g class="anim-rise mv-person5" style="--d:.95s">
          <circle cx="94" cy="334" r="24" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
          <path d="M68 438 V370 Q68 354 94 354 Q120 354 120 370 V438 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <path d="M70 374 L40 344" fill="none" stroke="#1b2732" stroke-width="8" stroke-linecap="round"/>
          <rect x="18" y="286" width="160" height="42" rx="8" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="98" y="314" text-anchor="middle" font-size="17">WIR SIND DAS VOLK</text>
        </g>
        <g class="anim-rise mv-person5" style="--d:1.15s">
          <circle cx="176" cy="354" r="21" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
          <path d="M152 438 V386 Q152 372 176 372 Q200 372 200 386 V438 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="6"/>
          <path d="M198 390 L230 360" fill="none" stroke="#1b2732" stroke-width="8" stroke-linecap="round"/>
          <rect x="176" y="306" width="122" height="40" rx="8" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="237" y="333" text-anchor="middle" font-size="18">FREIHEIT!</text>
        </g>

        <!-- Menschen rechts -->
        <g class="anim-rise mv-person5" style="--d:1.35s">
          <circle cx="704" cy="356" r="21" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
          <path d="M680 438 V388 Q680 374 704 374 Q728 374 728 388 V438 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
          <path d="M702 388 L672 360" fill="none" stroke="#1b2732" stroke-width="8" stroke-linecap="round"/>
          <path d="M730 390 L758 362" fill="none" stroke="#1b2732" stroke-width="8" stroke-linecap="round"/>
          <rect x="636" y="310" width="124" height="40" rx="8" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="698" y="337" text-anchor="middle" font-size="18">MAUER WEG!</text>
        </g>
        <g class="anim-rise mv-person5" style="--d:1.55s">
          <circle cx="610" cy="372" r="19" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
          <path d="M588 438 V400 Q588 388 610 388 Q632 388 632 400 V438 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 05 · MAUER</span>
        <h3 class="toon-scene-title">Mauer auf – Mauer fällt</h3>
        <p class="toon-line"><span class="toon-key">13.8.1961</span> Mauer stoppt die Flucht</p>
        <p class="toon-line">9.11.1989: Proteste + Gorbatschow → Mauer fällt!</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 6 – Die Kubakrise
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="6" aria-label="Die Kubakrise 1962">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s6-title toon-s6-desc">
        <title id="toon-s6-title">13 Tage am Abgrund</title>
        <desc id="toon-s6-desc">Auf Kuba stehen Raketen. Vor der Insel liegen US-Schiffe mit einer Blockade, ein sowjetisches Schiff fährt darauf zu. Ein Kalender zeigt 13 Tage, unten liegt ein geheimer Umschlag.</desc>
        <defs>
          <linearGradient id="toon-s6-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#eaf6ef"/>
          </linearGradient>
          <linearGradient id="toon-s6-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#6fc0d8"/>
            <stop offset="1" stop-color="#2f7ea0"/>
          </linearGradient>
        </defs>
        <rect width="800" height="232" fill="url(#toon-s6-sky)"/>
        <rect y="232" width="800" height="218" fill="url(#toon-s6-sea)"/>
        <path d="M0 232 Q100 220 200 232 T400 232 T600 232 T800 232" fill="none" stroke="#fff7e6" stroke-width="7" opacity="0.8"/>
        <path d="M40 286 Q90 276 140 286 M280 392 Q340 382 400 392 M520 414 Q580 404 640 414 M80 418 Q140 408 200 418" fill="none" stroke="#bfe6f2" stroke-width="6" stroke-linecap="round" opacity="0.8"/>

        <!-- Kalender 13 Tage -->
        <g transform="translate(400 78)">
          <g class="anim-drop mv-calendar6" style="--d:.2s">
            <rect x="-89" y="-58" width="178" height="116" rx="14" fill="#fff7e6" stroke="#1b2732" stroke-width="7"/>
            <path d="M-89 -28 H89" fill="none" stroke="#e4573f" stroke-width="11"/>
            <rect x="-58" y="-70" width="14" height="24" rx="5" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <rect x="44" y="-70" width="14" height="24" rx="5" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <text class="toon-svg-label" x="0" y="34" text-anchor="middle" font-size="55">13</text>
            <text class="toon-svg-micro" x="0" y="54" text-anchor="middle" font-size="19">TAGE</text>
          </g>
        </g>

        <!-- Kuba-Insel -->
        <g class="anim-rise" style="--d:.35s">
          <path d="M28 318 Q82 272 156 288 Q222 286 252 318 Q208 356 130 346 Q64 348 28 318 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="7"/>
          <path d="M88 318 Q96 280 112 266" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/>
          <path d="M112 266 Q80 250 60 266 M112 266 Q140 244 164 262 M112 266 Q116 238 98 224 M112 266 Q140 280 142 300" fill="none" stroke="#2f5d43" stroke-width="8" stroke-linecap="round"/>
          <text class="toon-svg-label" x="142" y="328" text-anchor="middle" font-size="26">KUBA</text>
        </g>

        <!-- Raketen auf Kuba -->
        <g transform="translate(188 276)">
          <g class="anim-shake mv-rocket6" style="--d:1.2s">
            <path d="M0 -58 Q16 -36 13 -8 Q12 0 8 8 H-8 Q-12 0 -13 -8 Q-16 -36 0 -58 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
            <path d="M-8 0 L-20 12 L-8 8 Z M8 0 L20 12 L8 8 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="0" cy="-28" r="6" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
          </g>
        </g>
        <g transform="translate(222 262)">
          <g class="anim-shake mv-rocket6" style="--d:1.45s">
            <path d="M0 -62 Q17 -38 14 -8 Q13 0 9 8 H-9 Q-13 0 -14 -8 Q-17 -38 0 -62 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
            <path d="M-9 0 L-21 12 L-9 8 Z M9 0 L21 12 L9 8 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="0" cy="-30" r="6" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
          </g>
        </g>

        <!-- Sowjetisches Schiff -->
        <g transform="translate(300 346)">
          <g class="anim-float mv-ship-soviet" style="--d:.2s">
            <path d="M-86 10 H88 L68 40 H-66 Z" fill="#b13a2a" stroke="#1b2732" stroke-width="7" stroke-linejoin="round"/>
            <rect x="-28" y="-34" width="64" height="46" rx="6" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <rect x="-14" y="-58" width="22" height="28" rx="4" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <rect x="8" y="-24" width="14" height="14" rx="3" fill="#bfe6f2" stroke="#1b2732" stroke-width="4"/>
            <path d="M-28 -34 L-48 -56 L-10 -34" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <text class="toon-svg-word" x="0" y="28" text-anchor="middle" font-size="19">UDSSR</text>
          </g>
        </g>

        <!-- Blockade-Linie -->
        <g class="anim-pulse" style="--d:.7s">
          <path d="M430 282 V392" fill="none" stroke="#f4b942" stroke-width="10" stroke-dasharray="14 14" stroke-linecap="round"/>
          <circle cx="430" cy="286" r="15" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <circle cx="430" cy="388" r="15" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
        </g>
        <g class="anim-pop" style="--d:1.1s">
          <rect x="372" y="212" width="116" height="38" rx="12" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="430" y="239" text-anchor="middle" font-size="19">BLOCKADE</text>
        </g>

        <!-- US-Schiff -->
        <g transform="translate(632 336)">
          <g class="anim-float mv-ship-us" style="--d:0s">
            <path d="M-112 12 H112 L88 46 H-88 Z" fill="#2f596e" stroke="#1b2732" stroke-width="7" stroke-linejoin="round"/>
            <rect x="-28" y="-42" width="76" height="54" rx="7" fill="#f4f9fb" stroke="#1b2732" stroke-width="6"/>
            <rect x="-6" y="-70" width="26" height="32" rx="4" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <rect x="24" y="-28" width="16" height="14" rx="3" fill="#bfe6f2" stroke="#1b2732" stroke-width="4"/>
            <path d="M-28 -42 L-52 -68 L-10 -42" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <text class="toon-svg-word" x="10" y="28" text-anchor="middle" font-size="20">USA</text>
          </g>
        </g>

        <!-- Deal-Leiste unten -->
        <g class="anim-rise" style="--d:1.7s">
          <rect x="30" y="392" width="222" height="42" rx="13" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="141" y="421" text-anchor="middle" font-size="19">RAKETEN RAUS</text>
          <rect x="506" y="392" width="264" height="42" rx="13" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="638" y="420" text-anchor="middle" font-size="18">GEHEIM: JUPITER → TÜRKEI</text>
        </g>
        <g class="anim-pop mv-envelope6" style="--d:2s">
          <rect x="272" y="398" width="86" height="48" rx="8" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <path d="M272 398 L315 426 L358 398" fill="none" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
          <circle cx="315" cy="424" r="10" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 06 · KUBAKRISE</span>
        <h3 class="toon-scene-title">13 Tage am Abgrund</h3>
        <p class="toon-line">Seeblockade · Raketen auf Kuba</p>
        <p class="toon-line">Deal: <span class="toon-key">Raketen raus</span> · keine Invasion · geheim: Jupiter aus der Türkei</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 7 – Der Kalte Krieg auf dem Zeitstrahl
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="7" aria-label="Zeitstrahl des Kalten Krieges 1956 bis 1991">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s7-title toon-s7-desc">
        <title id="toon-s7-title">1956 bis 1991 auf dem Zeitstrahl</title>
        <desc id="toon-s7-desc">Zwölf Jahres-Schilder von 1956 bis 1991 in drei Farben: rot für Konfrontation, blau für Entspannung, gold für die Wende. Darunter fährt eine kleine Cartoon-Lokomotive.</desc>
        <defs>
          <linearGradient id="toon-s7-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dff0f5"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s7-sky)"/>
        <circle cx="708" cy="58" r="38" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
        <path d="M418 82 Q450 56 482 76 Q508 48 544 70 Q566 62 580 84 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
        <text class="toon-svg-label" x="30" y="66" font-size="45">1956 → 1991</text>

        <!-- Jahres-Schilder -->
        <g>
          <g transform="translate(62 156)"><g class="anim-pop" style="--d:.2s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1956</text></g></g>
          <g transform="translate(122 156)"><g class="anim-pop" style="--d:.3s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1957</text></g></g>
          <g transform="translate(182 156)"><g class="anim-pop" style="--d:.4s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1961</text></g></g>
          <g transform="translate(242 156)"><g class="anim-pop" style="--d:.5s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1962</text></g></g>
          <g transform="translate(302 156)"><g class="anim-pop" style="--d:.6s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1968</text></g></g>
          <g transform="translate(362 156)"><g class="anim-pop" style="--d:.7s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1975</text></g></g>
          <g transform="translate(422 156)"><g class="anim-pop" style="--d:.8s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#e4573f" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1979</text></g></g>
          <g transform="translate(482 156)"><g class="anim-pop" style="--d:.9s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1985</text></g></g>
          <g transform="translate(542 156)"><g class="anim-pop" style="--d:1s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-word" x="0" y="8" text-anchor="middle" font-size="20">1987</text></g></g>
          <g transform="translate(602 156)"><g class="anim-pop" style="--d:1.1s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#f4b942" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-micro" x="0" y="8" text-anchor="middle" font-size="21">1989</text></g></g>
          <g transform="translate(662 156)"><g class="anim-pop" style="--d:1.2s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#f4b942" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-micro" x="0" y="8" text-anchor="middle" font-size="21">1990</text></g></g>
          <g transform="translate(722 156)"><g class="anim-pop" style="--d:1.3s"><rect x="-29" y="-23" width="58" height="46" rx="12" fill="#f4b942" stroke="#1b2732" stroke-width="5"/><text class="toon-svg-micro" x="0" y="8" text-anchor="middle" font-size="21">1991</text></g></g>
        </g>
        <path d="M34 156 H760" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 12" opacity="0.65"/>

        <!-- Drei Phasen-Karten -->
        <g class="anim-slide-left" style="--d:.5s">
          <rect x="26" y="196" width="234" height="132" rx="16" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
          <path d="M26 212 Q26 196 42 196 H244 Q260 196 260 212 V232 H26 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="143" y="222" text-anchor="middle" font-size="20">KONFRONTATION</text>
          <text class="toon-svg-micro" x="42" y="254" font-size="16.5">1956 Ungarn · 57 Sputnik</text>
          <text class="toon-svg-micro" x="42" y="276" font-size="16.5">61 Mauer · 62 Kuba</text>
          <text class="toon-svg-micro" x="42" y="298" font-size="16.5">64–75 Vietnam · 68 Prag</text>
          <text class="toon-svg-micro" x="42" y="320" font-size="16.5">79 Afghanistan</text>
        </g>
        <g class="anim-rise" style="--d:.65s">
          <rect x="278" y="196" width="234" height="132" rx="16" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
          <path d="M278 212 Q278 196 294 196 H496 Q512 196 512 212 V232 H278 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="395" y="222" text-anchor="middle" font-size="20">ENTSPANNUNG</text>
          <text class="toon-svg-micro" x="294" y="254" font-size="16.5">1975 Helsinki</text>
          <text class="toon-svg-micro" x="294" y="276" font-size="16.5">1985 Gorbatschow</text>
          <text class="toon-svg-micro" x="294" y="298" font-size="16.5">1987 INF-Vertrag</text>
          <text class="toon-svg-micro" x="294" y="320" font-size="16.5">Abrüstung</text>
        </g>
        <g class="anim-slide-right" style="--d:.8s">
          <rect x="530" y="196" width="246" height="132" rx="16" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
          <path d="M530 212 Q530 196 546 196 H760 Q776 196 776 212 V232 H530 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="653" y="222" text-anchor="middle" font-size="21">WENDE</text>
          <text class="toon-svg-micro" x="548" y="254" font-size="16.5">1989 Mauerfall</text>
          <text class="toon-svg-micro" x="548" y="276" font-size="16.5">1990 Wiedervereinigung</text>
          <text class="toon-svg-micro" x="548" y="298" font-size="16.5">1991 Warschauer Pakt</text>
          <text class="toon-svg-micro" x="548" y="320" font-size="16.5">1991 UdSSR-Ende</text>
        </g>

        <!-- Lokomotive -->
        <g>
          <path d="M22 426 H778" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <path d="M40 418 H760" fill="none" stroke="#b9ac98" stroke-width="4" stroke-dasharray="10 12"/>
          <g class="mv-train">
          <g transform="translate(88 386)">
            <rect x="-46" y="-24" width="92" height="46" rx="10" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
            <rect x="8" y="-54" width="26" height="32" rx="6" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <rect x="-36" y="-6" width="26" height="22" rx="4" fill="#bfe6f2" stroke="#1b2732" stroke-width="4"/>
            <g transform="translate(-24 30)"><g class="anim-spin"><circle r="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/><path d="M-12 0 H12 M0 -12 V12" fill="none" stroke="#1b2732" stroke-width="4"/></g></g>
            <g transform="translate(26 30)"><g class="anim-spin" style="--d:.2s"><circle r="14" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/><path d="M-12 0 H12 M0 -12 V12" fill="none" stroke="#1b2732" stroke-width="4"/></g></g>
          </g>
          <g transform="translate(186 392)">
            <rect x="-36" y="-20" width="72" height="34" rx="9" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
          </g>
          <g transform="translate(264 392)">
            <rect x="-30" y="-20" width="60" height="34" rx="9" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          </g>
          <g class="anim-float" style="--d:.1s" fill="#fff7e6" stroke="#1b2732" stroke-width="4">
            <circle cx="130" cy="354" r="8"/><circle cx="150" cy="344" r="9"/><circle cx="172" cy="338" r="6"/>
          </g>
          </g>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 07 · ZEITSTRAHL</span>
        <h3 class="toon-scene-title">1956 → 1991</h3>
        <p class="toon-line"><span class="toon-key">Konfrontation</span> → Kriege/Entspannung → Wende</p>
        <p class="toon-line toon-line--compact">1956 Ungarn · 1957 Sputnik · 1961 Mauer · 1962 Kuba · 1968 Prag · 1975 Helsinki · 1979 Afghanistan · 1985 Gorbatschow · 1987 INF · 1989 Mauerfall · 1990 Einheit · 1991 Schluss</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 8 – Entkolonialisierung und Nord-Süd-Konflikt
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="8" aria-label="Entkolonialisierung und Nord-Süd-Konflikt">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s8-title toon-s8-desc">
        <title id="toon-s8-title">Frei – aber abhängig?</title>
        <desc id="toon-s8-desc">Um einen Globus gehen neue Flaggen auf. Daneben steht eine grosse Truhe Norden neben einer kleinen Kiste Süden, aus der Rohstoffe nach Norden fliessen.</desc>
        <defs>
          <linearGradient id="toon-s8-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dff0f5"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s8-sky)"/>
        <path d="M0 372 Q200 350 400 368 T800 360 V450 H0 Z" fill="#f3e6c7" stroke="#1b2732" stroke-width="6"/>

        <!-- Globus -->
        <g transform="translate(180 250)">
          <g class="anim-float mv-globe8" style="--d:.2s">
            <circle r="112" fill="#2f7ea0" stroke="#1b2732" stroke-width="8"/>
            <path d="M-76 -46 Q-34 -78 14 -58 Q52 -42 48 -6 Q44 26 2 34 Q-32 42 -58 20 Q-88 -4 -76 -46 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <path d="M42 46 Q74 36 84 62 Q68 90 40 84 Q28 64 42 46 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <path d="M-26 52 Q-4 46 8 68 Q-8 88 -30 78 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <path d="M-102 0 H102 M0 -104 V104" fill="none" stroke="#bfe6f2" stroke-width="5" opacity="0.65"/>
          </g>
          <g class="anim-spin">
            <circle r="128" fill="none" stroke="#1b2732" stroke-width="4" stroke-dasharray="8 14" opacity="0.5"/>
          </g>
        </g>

        <!-- Kolonialflagge fällt -->
        <g transform="translate(50 106)">
          <g class="anim-drop mv-flag-old" style="--d:.3s">
            <rect x="0" y="0" width="6" height="88" rx="3" fill="#6c777c" stroke="#1b2732" stroke-width="4"/>
            <path d="M6 4 H78 V46 Q42 34 6 46 Z" fill="#b9ac98" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <text class="toon-svg-micro" x="42" y="32" text-anchor="middle" font-size="14">Kolonie</text>
          </g>
        </g>

        <!-- Neue Flaggen -->
        <g transform="translate(296 98)">
          <g class="anim-pop mv-flag-new" style="--d:.7s">
            <rect x="-3" y="0" width="6" height="86" rx="3" fill="#1b2732"/>
            <path d="M3 4 H76 V30 H3 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <path d="M3 30 H76 V54 H3 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
            <path d="M3 54 H76 V78 H3 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <circle cx="39" cy="41" r="8" fill="none" stroke="#2f7ea0" stroke-width="4"/>
          </g>
        </g>
        <g transform="translate(64 286)">
          <g class="anim-pop mv-flag-new" style="--d:.9s">
            <rect x="-3" y="0" width="6" height="80" rx="3" fill="#1b2732"/>
            <path d="M3 4 H74 V70 H3 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="38" cy="37" r="15" fill="#f4b942" stroke="#1b2732" stroke-width="4"/>
          </g>
        </g>
        <g transform="translate(278 286)">
          <g class="anim-pop mv-flag-new" style="--d:1.1s">
            <rect x="-3" y="0" width="6" height="76" rx="3" fill="#1b2732"/>
            <path d="M3 4 H72 V34 H3 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5"/>
            <path d="M3 34 H72 V64 H3 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
            <path d="M3 64 H72 V68 H3 Z" fill="#f4b942" stroke="#1b2732" stroke-width="4"/>
          </g>
        </g>
        <g class="anim-pop" style="--d:1.3s">
          <rect x="102" y="386" width="198" height="42" rx="13" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="201" y="414" text-anchor="middle" font-size="19">1947 · 1960 · 1962</text>
        </g>
        <text class="toon-svg-label" x="206" y="54" text-anchor="middle" font-size="27">UNABHÄNGIG!</text>

        <!-- Nord-Truhe -->
        <g transform="translate(474 302)">
          <g class="anim-rise" style="--d:.5s">
            <path d="M14 6 L72 -52 H98 L150 6 Z" fill="#6c777c" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <path d="M72 -52 V-72 H98 V-52" fill="#8b979d" stroke="#1b2732" stroke-width="6"/>
            <circle class="anim-float" style="--d:1.2s" cx="32" cy="-52" r="13" fill="#fff7e6" opacity="0.8"/>
            <circle class="anim-float" style="--d:1.8s" cx="122" cy="-62" r="16" fill="#fff7e6" opacity="0.75"/>
            <rect x="0" y="-48" width="176" height="118" rx="14" fill="#2f7ea0" stroke="#1b2732" stroke-width="8"/>
            <rect x="0" y="-64" width="176" height="40" rx="13" fill="#3d93b8" stroke="#1b2732" stroke-width="8"/>
            <rect x="70" y="-36" width="36" height="34" rx="8" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-word" x="88" y="34" text-anchor="middle" font-size="30">NORDEN</text>
            <g class="anim-rise" style="--d:1.4s">
              <circle cx="40" cy="-46" r="14" fill="#f4b942" stroke="#1b2732" stroke-width="4"/>
              <text class="toon-svg-micro" x="40" y="-40" text-anchor="middle" font-size="16">$</text>
              <circle cx="144" cy="-46" r="14" fill="#f4b942" stroke="#1b2732" stroke-width="4"/>
              <text class="toon-svg-micro" x="144" y="-40" text-anchor="middle" font-size="16">$</text>
            </g>
          </g>
        </g>

        <!-- Süd-Kiste -->
        <g transform="translate(672 334)">
          <g class="anim-rise" style="--d:.75s">
            <rect x="0" y="-40" width="112" height="92" rx="12" fill="#e9b36a" stroke="#1b2732" stroke-width="7"/>
            <rect x="-4" y="-54" width="120" height="30" rx="9" fill="#f3c88b" stroke="#1b2732" stroke-width="7"/>
            <circle cx="30" cy="-48" r="13" fill="#8a5a2b" stroke="#1b2732" stroke-width="4"/>
            <circle cx="62" cy="-52" r="15" fill="#5fa36b" stroke="#1b2732" stroke-width="4"/>
            <path d="M84 -42 Q96 -58 110 -44 Q98 -32 84 -42 Z" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
            <text class="toon-svg-label" x="56" y="30" text-anchor="middle" font-size="27">SÜDEN</text>
          </g>
        </g>

        <!-- Flowing Coins -->
        <g class="mv-coins" aria-hidden="true">
          <g class="mv-coin"><circle cx="662" cy="296" r="12" fill="#f4b942" stroke="#1b2732" stroke-width="4"/><text class="toon-svg-micro" x="662" y="302" text-anchor="middle" font-size="14">$</text></g>
          <g class="mv-coin"><circle cx="638" cy="310" r="10" fill="#f4b942" stroke="#1b2732" stroke-width="4"/><text class="toon-svg-micro" x="638" y="315" text-anchor="middle" font-size="12">$</text></g>
          <g class="mv-coin"><circle cx="686" cy="286" r="11" fill="#f4b942" stroke="#1b2732" stroke-width="4"/><text class="toon-svg-micro" x="686" y="292" text-anchor="middle" font-size="13">$</text></g>
        </g>

        <!-- Pfeil Rohstoffe nach Norden -->
        <g class="anim-pulse" style="--d:1s">
          <path d="M662 262 H570" fill="none" stroke="#e4573f" stroke-width="13" stroke-linecap="round"/>
          <path d="M566 240 L532 262 L566 284 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
        </g>
        <text class="toon-svg-micro" x="608" y="240" text-anchor="middle" font-size="18">Rohstoffe</text>
        <g class="anim-drop" style="--d:1.5s">
          <rect x="318" y="386" width="150" height="42" rx="13" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="393" y="414" text-anchor="middle" font-size="19">Nord-Süd-Konflikt</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 08 · ENTKOLONIALISIERUNG</span>
        <h3 class="toon-scene-title">Frei – aber abhängig?</h3>
        <p class="toon-line">Kolonien werden unabhängig</p>
        <p class="toon-line"><span class="toon-key">Nord-Süd-Konflikt</span>: ungleicher Reichtum · fairer Handel · Schulden</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 9 – Die Schweiz im Kalten Krieg
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="9" aria-label="Die Schweiz im Kalten Krieg">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s9-title toon-s9-desc">
        <title id="toon-s9-title">Neutral, aber nicht untätig</title>
        <desc id="toon-s9-desc">Ein grosses Schweizer Schild mit weissem Kreuz steht in der Mitte. Vier Karten zeigen Neutralität, Bunker mit 370'000 Schutzräumen, die Fichenaffäre mit 900'000 Karteikarten und Genf als Diplomatie-Stadt.</desc>
        <defs>
          <linearGradient id="toon-s9-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s9-sky)"/>
        <path d="M0 372 Q120 334 232 372 Q336 326 430 376 Q540 328 654 372 Q734 342 800 366 V450 H0 Z" fill="#f4f9fb" stroke="#1b2732" stroke-width="6"/>
        <path d="M234 450 L318 366 L354 400 L394 344 L450 415 L478 396 L538 450 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5" stroke-linejoin="round" opacity="0.85"/>
        <path d="M396 450 L510 374 L566 450 Z" fill="#f4f9fb" stroke="#1b2732" stroke-width="5" stroke-linejoin="round" opacity="0.7"/>

        <!-- Sonnenstrahlen hinter dem Schild -->
        <g transform="translate(400 226)">
          <g class="anim-spin">
            <path d="M0 -146 V-120 M0 120 V146 M-146 0 H-120 M120 0 H146 M-104 -104 L-84 -84 M84 84 L104 104 M104 -104 L84 -84 M-84 84 L-104 104" stroke="#f4b942" stroke-width="10" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Schweizer Schild -->
        <g class="anim-pop mv-shield9" style="--d:.25s">
          <path d="M400 114 L482 140 V226 Q482 294 400 338 Q318 294 318 226 V140 Z" fill="#e4573f" stroke="#1b2732" stroke-width="8" stroke-linejoin="round"/>
          <rect x="380" y="158" width="40" height="122" rx="4" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <rect x="332" y="198" width="136" height="42" rx="4" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <rect x="383" y="161" width="34" height="116" fill="#fff7e6"/>
          <rect x="335" y="201" width="130" height="36" fill="#fff7e6"/>
        </g>

        <!-- Karte Neutralität -->
        <g transform="translate(24 86)">
          <g class="anim-pop" style="--d:.55s">
            <rect width="194" height="108" rx="18" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M48 26 L74 34 V58 Q74 78 48 90 Q22 78 22 58 V34 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5"/>
            <rect x="44" y="42" width="8" height="30" fill="#fff7e6"/>
            <rect x="33" y="53" width="30" height="8" fill="#fff7e6"/>
            <text class="toon-svg-label" x="134" y="52" text-anchor="middle" font-size="23">NEUTRAL</text>
            <text class="toon-svg-micro" x="134" y="82" text-anchor="middle" font-size="19">seit 1815</text>
          </g>
        </g>

        <!-- Karte Bunker -->
        <g transform="translate(582 86)">
          <g class="anim-pop" style="--d:.7s">
            <rect width="194" height="108" rx="18" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M16 84 L54 22 L94 84 Z" fill="#bfe6f2" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <path d="M31 66 L40 38 L49 66 Z" fill="#fff7e6"/>
            <rect x="49" y="54" width="28" height="30" rx="5" fill="#8b979d" stroke="#1b2732" stroke-width="4"/>
            <path d="M54 84 V54" fill="none" stroke="#1b2732" stroke-width="4"/>
            <circle class="mv-beacon" cx="84" cy="46" r="5" fill="#f4b942" stroke="#1b2732" stroke-width="3"/>
            <text class="toon-svg-label" x="134" y="48" text-anchor="middle" font-size="23">BUNKER</text>
            <text class="toon-svg-micro" x="134" y="78" text-anchor="middle" font-size="20">370'000</text>
          </g>
        </g>

        <!-- Karte Fichen -->
        <g transform="translate(24 292)">
          <g class="anim-pop" style="--d:.85s">
            <rect width="194" height="112" rx="18" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <g class="anim-float mv-fichen9" style="--d:.4s">
              <rect x="28" y="20" width="46" height="62" rx="6" fill="#f4b942" stroke="#1b2732" stroke-width="5" transform="rotate(-7 51 51)"/>
              <rect x="42" y="26" width="46" height="62" rx="6" fill="#fff7e6" stroke="#1b2732" stroke-width="5" transform="rotate(5 65 57)"/>
              <path d="M52 42 H78 M52 54 H78 M52 66 H70" fill="none" stroke="#6c777c" stroke-width="4" stroke-linecap="round"/>
              <circle cx="88" cy="64" r="17" fill="#bfe6f2" stroke="#1b2732" stroke-width="5"/>
              <path d="M100 77 L114 92" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
            </g>
            <text class="toon-svg-label" x="138" y="48" text-anchor="middle" font-size="23">FICHEN</text>
            <text class="toon-svg-micro" x="138" y="78" text-anchor="middle" font-size="20">900'000</text>
            <text class="toon-svg-micro" x="138" y="94" text-anchor="middle" font-size="13.5">Karteikarten</text>
          </g>
        </g>

        <!-- Karte Genf -->
        <g transform="translate(582 292)">
          <g class="anim-pop" style="--d:1s">
            <rect width="194" height="112" rx="18" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <g class="anim-float mv-genf9" style="--d:.2s">
              <path d="M16 32 H70 V64 H40 L28 78 V64 H16 Z" fill="#bfe6f2" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
              <path d="M54 64 H114 V98 H96 L86 110 V98 H54 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
              <path d="M68 82 H100 M68 90 H88" fill="none" stroke="#1b2732" stroke-width="4" stroke-linecap="round"/>
            </g>
            <text class="toon-svg-label" x="142" y="44" text-anchor="middle" font-size="24">GENF</text>
            <text class="toon-svg-micro" x="142" y="72" text-anchor="middle" font-size="15">UNO · WHO</text>
            <text class="toon-svg-micro" x="142" y="93" text-anchor="middle" font-size="15">ICRC</text>
          </g>
        </g>

        <!-- Schild unten -->
        <g class="anim-drop" style="--d:1.3s">
          <rect x="302" y="382" width="196" height="48" rx="15" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="400" y="415" text-anchor="middle" font-size="27">SCHWEIZ</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 09 · SCHWEIZ</span>
        <h3 class="toon-scene-title">Neutral, aber nicht untätig!</h3>
        <p class="toon-line"><span class="toon-key">Bunker &amp; Réduit</span>: 370'000 Schutzräume</p>
        <p class="toon-line">Fichen: 900'000 Karten · Genf: Diplomatie</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 10 – Globalisierung
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="10" aria-label="Globalisierung – eine vernetzte Welt">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s10-title toon-s10-desc">
        <title id="toon-s10-title">Eine vernetzte Welt</title>
        <desc id="toon-s10-desc">Ein Globus mit Waren, Geld, Daten und Menschen kreist in der Mitte. Links stehen grüne Chancen-Karten, rechts rote Risiko-Karten.</desc>
        <defs>
          <linearGradient id="toon-s10-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dff0f5"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s10-sky)"/>

        <!-- Chancen-Panel -->
        <g transform="translate(22 86)">
          <g class="anim-slide-left" style="--d:.3s">
            <rect width="190" height="292" rx="20" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M0 20 Q0 0 20 0 H170 Q190 0 190 20 V56 H0 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-word" x="95" y="39" text-anchor="middle" font-size="25">CHANCEN</text>
            <g class="anim-pop" style="--d:.8s">
              <circle cx="34" cy="96" r="21" fill="#e2ebe0" stroke="#1b2732" stroke-width="5"/>
              <path d="M24 96 L32 105 L46 88" fill="none" stroke="#2f5d43" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
              <text class="toon-svg-micro" x="62" y="101" font-size="18">Wohlstand</text>
            </g>
            <g class="anim-pop" style="--d:.95s">
              <circle cx="34" cy="154" r="21" fill="#e2ebe0" stroke="#1b2732" stroke-width="5"/>
              <path d="M24 154 H44 M34 144 V164" fill="none" stroke="#2f5d43" stroke-width="6" stroke-linecap="round"/>
              <text class="toon-svg-micro" x="62" y="160" font-size="18">Wissen</text>
            </g>
            <g class="anim-pop" style="--d:1.1s">
              <circle cx="34" cy="212" r="21" fill="#e2ebe0" stroke="#1b2732" stroke-width="5"/>
              <path d="M22 216 Q34 198 46 216" fill="none" stroke="#2f5d43" stroke-width="6" stroke-linecap="round"/>
              <path d="M22 224 Q34 212 46 224" fill="none" stroke="#5fa36b" stroke-width="5" stroke-linecap="round"/>
              <text class="toon-svg-micro" x="62" y="218" font-size="18">Austausch</text>
            </g>
            <text class="toon-svg-micro" x="95" y="266" text-anchor="middle" font-size="16">günstige Güter</text>
            <text class="toon-svg-micro" x="95" y="284" text-anchor="middle" font-size="16">&amp; Kooperation</text>
          </g>
        </g>

        <!-- Risiko-Panel -->
        <g transform="translate(588 86)">
          <g class="anim-slide-right" style="--d:.3s">
            <rect width="190" height="292" rx="20" fill="#fff7e6" stroke="#1b2732" stroke-width="6"/>
            <path d="M0 20 Q0 0 20 0 H170 Q190 0 190 20 V56 H0 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
            <text class="toon-svg-word" x="95" y="39" text-anchor="middle" font-size="25">RISIKEN</text>
            <g class="anim-pop" style="--d:.9s">
              <circle cx="34" cy="96" r="21" fill="#f2dcd6" stroke="#1b2732" stroke-width="5"/>
              <path d="M18 102 L30 86 L40 98 L49 82" fill="none" stroke="#b13a2a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <text class="toon-svg-micro" x="62" y="101" font-size="17.5">Ungleichheit</text>
            </g>
            <g class="anim-pop" style="--d:1.05s">
              <circle cx="34" cy="154" r="21" fill="#f2dcd6" stroke="#1b2732" stroke-width="5"/>
              <path d="M22 154 L28 166 L36 152 L44 164" fill="none" stroke="#b13a2a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <text class="toon-svg-micro" x="62" y="160" font-size="17.5">Abhängigkeit</text>
            </g>
            <g class="anim-pop" style="--d:1.2s">
              <circle cx="34" cy="212" r="21" fill="#f2dcd6" stroke="#1b2732" stroke-width="5"/>
              <path d="M22 220 Q30 196 38 214 Q44 200 48 218" fill="none" stroke="#b13a2a" stroke-width="6" stroke-linecap="round"/>
              <text class="toon-svg-micro" x="62" y="218" font-size="18">Umwelt</text>
            </g>
            <text class="toon-svg-micro" x="95" y="266" text-anchor="middle" font-size="16">Löhne, Krisen,</text>
            <text class="toon-svg-micro" x="95" y="284" text-anchor="middle" font-size="16">Klima</text>
          </g>
        </g>

        <!-- Globus mit Orbit -->
        <g transform="translate(400 232)">
          <g class="anim-spin">
            <circle r="128" fill="none" stroke="#1b2732" stroke-width="4" stroke-dasharray="8 14" opacity="0.5"/>
          </g>
          <g class="anim-float mv-globe10" style="--d:.2s">
            <circle r="92" fill="#2f7ea0" stroke="#1b2732" stroke-width="8"/>
            <path d="M-60 -42 Q-28 -68 12 -52 Q44 -40 42 -8 Q38 20 2 28 Q-26 34 -48 18 Q-72 -2 -60 -42 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <path d="M36 42 Q62 34 70 56 Q56 78 34 72 Q24 56 36 42 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <path d="M-22 46 Q-4 40 6 58 Q-8 74 -24 66 Z" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <ellipse rx="82" ry="30" fill="none" stroke="#bfe6f2" stroke-width="5" opacity="0.65"/>
            <ellipse rx="34" ry="84" fill="none" stroke="#bfe6f2" stroke-width="5" opacity="0.65"/>
          </g>
          <!-- Vier Kreisläufe -->
          <g class="mv-orbit10">
          <g transform="translate(0 -132)">
            <g class="anim-pulse" style="--d:.2s">
              <rect x="-34" y="-20" width="68" height="40" rx="9" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
              <rect x="-18" y="-10" width="18" height="12" fill="#2f7ea0" stroke="#1b2732" stroke-width="3"/>
              <rect x="4" y="-10" width="18" height="12" fill="#e4573f" stroke="#1b2732" stroke-width="3"/>
            </g>
          </g>
          <g transform="translate(132 0)">
            <g class="anim-pulse" style="--d:.55s">
              <circle r="24" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
              <text class="toon-svg-micro" x="0" y="7" text-anchor="middle" font-size="23">$</text>
            </g>
          </g>
          <g transform="translate(0 132)">
            <g class="anim-pulse" style="--d:.9s">
              <path d="M-34 8 Q-34 -18 0 -18 Q34 -18 34 8 Q34 26 0 26 Q-34 26 -34 8 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
              <path d="M-18 6 H18 M-12 -6 H12" fill="none" stroke="#2f7ea0" stroke-width="5" stroke-linecap="round"/>
            </g>
          </g>
          <g transform="translate(-132 0)">
            <g class="anim-pulse" style="--d:1.2s">
              <circle cx="-10" cy="-10" r="12" fill="#f6c9a8" stroke="#1b2732" stroke-width="4"/>
              <path d="M-26 20 Q-26 2 -10 2 Q6 2 6 20 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="4"/>
              <circle cx="14" cy="-4" r="10" fill="#f6c9a8" stroke="#1b2732" stroke-width="4"/>
              <path d="M2 22 Q2 8 14 8 Q26 8 26 22 Z" fill="#f4b942" stroke="#1b2732" stroke-width="4"/>
            </g>
          </g>
          </g>
        </g>

        <g class="anim-pop" style="--d:1.4s">
          <rect x="246" y="390" width="308" height="40" rx="13" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="400" y="417" text-anchor="middle" font-size="18">Waren · Geld · Daten · Menschen</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 10 · GLOBALISIERUNG</span>
        <h3 class="toon-scene-title">Eine vernetzte Welt</h3>
        <p class="toon-line">Waren · Geld · Daten · Menschen</p>
        <p class="toon-line"><span class="toon-key">Chancen</span>: Wohlstand &amp; Austausch · <span class="toon-key">Risiken</span>: Ungleichheit &amp; Abhängigkeit</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 11 – Flucht und UNHCR
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="11" aria-label="Flucht und UNHCR">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s11-title toon-s11-desc">
        <title id="toon-s11-title">Flucht und UNHCR</title>
        <desc id="toon-s11-desc">Drei Menschen mit Bündeln wandern über einen Weg auf ein UNHCR-Zelt zu. Drei Wegweiser zeigen Rückkehr, Integration und Neuansiedlung.</desc>
        <defs>
          <linearGradient id="toon-s11-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f8dcb4"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s11-sky)"/>
        <g transform="translate(112 96)">
          <g class="anim-spin">
            <path d="M0 -76 V-58 M0 58 V76 M-76 0 H-58 M58 0 H76 M-54 -54 L-42 -42 M42 42 L54 54 M54 -54 L42 -42 M-42 42 L-54 54" stroke="#f4b942" stroke-width="8" stroke-linecap="round"/>
          </g>
          <circle r="44" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <path d="M-18 4 Q0 22 18 4" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          <circle cx="-14" cy="-6" r="4" fill="#1b2732"/>
          <circle cx="14" cy="-6" r="4" fill="#1b2732"/>
        </g>
        <path d="M0 338 Q150 310 300 330 T560 326 T800 322 V450 H0 Z" fill="#b7cf9d" stroke="#1b2732" stroke-width="7"/>
        <path d="M0 390 Q160 356 330 378 T700 370 T800 374 V450 H0 Z" fill="#8fbb85" stroke="#1b2732" stroke-width="6"/>
        <path d="M60 450 Q150 392 248 398 Q340 390 438 420 Q486 432 520 450" fill="none" stroke="#f3e6c7" stroke-width="26" stroke-linecap="round"/>
        <path d="M60 450 Q150 392 248 398 Q340 390 438 420 Q486 432 520 450" fill="none" stroke="#1b2732" stroke-width="4" stroke-dasharray="10 12" stroke-linecap="round" opacity="0.5"/>

        <!-- UNHCR-Zelt -->
        <g transform="translate(540 280)">
          <g class="anim-pop" style="--d:.3s">
            <path d="M-104 108 L0 -54 L104 108 Z" fill="#fff7e6" stroke="#1b2732" stroke-width="8" stroke-linejoin="round"/>
            <path d="M0 -54 L38 108 H-38 Z" fill="#bfe6f2" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
            <path d="M-18 108 V58 Q0 40 18 58 V108 Z" fill="#1b2732"/>
            <path d="M0 -54 V-142" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
            <g class="anim-float" style="--d:.2s">
              <path d="M0 -140 H88 V-96 Q44 -110 0 -96 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6" stroke-linejoin="round"/>
              <path d="M28 -118 Q44 -132 60 -118" fill="none" stroke="#fff7e6" stroke-width="6" stroke-linecap="round"/>
              <circle cx="44" cy="-118" r="6" fill="#f4b942" stroke="#1b2732" stroke-width="3"/>
            </g>
            <text class="toon-svg-label" x="0" y="92" text-anchor="middle" font-size="24">UNHCR</text>
          </g>
          <g class="anim-pop mv-helper" style="--d:1.1s">
            <circle cx="126" cy="48" r="22" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
            <path d="M106 108 V80 Q106 68 126 68 Q146 68 146 80 V108 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
            <path d="M146 82 L170 66" fill="none" stroke="#1b2732" stroke-width="8" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Menschen auf dem Weg -->
        <g transform="translate(112 342)">
          <g class="anim-rise mv-refugee" style="--d:.5s">
            <circle cx="0" cy="0" r="22" fill="#c98f6b" stroke="#1b2732" stroke-width="6"/>
            <path d="M-24 86 V36 Q-24 22 0 22 Q24 22 24 36 V86 Z" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
            <rect x="-48" y="26" width="24" height="38" rx="9" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <path d="M-10 86 V106 M12 86 V106" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(180 352)">
          <g class="anim-rise mv-refugee" style="--d:.7s">
            <circle cx="0" cy="0" r="20" fill="#f6c9a8" stroke="#1b2732" stroke-width="6"/>
            <path d="M-22 80 V34 Q-22 20 0 20 Q22 20 22 34 V80 Z" fill="#2f7ea0" stroke="#1b2732" stroke-width="6"/>
            <rect x="24" y="24" width="22" height="34" rx="8" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <path d="M-9 80 V98 M11 80 V98" fill="none" stroke="#1b2732" stroke-width="7" stroke-linecap="round"/>
          </g>
        </g>
        <g transform="translate(246 346)">
          <g class="anim-rise mv-refugee" style="--d:.9s">
            <circle cx="0" cy="0" r="17" fill="#a86f4f" stroke="#1b2732" stroke-width="6"/>
            <path d="M-19 76 V30 Q-19 17 0 17 Q19 17 19 30 V76 Z" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
            <rect x="-42" y="22" width="20" height="30" rx="7" fill="#e4573f" stroke="#1b2732" stroke-width="5"/>
            <path d="M-8 76 V94 M8 76 V94" fill="none" stroke="#1b2732" stroke-width="6" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Wegweiser -->
        <g transform="translate(650 210)">
          <g class="anim-drop" style="--d:1.2s">
            <rect x="36" y="-8" width="8" height="198" rx="4" fill="#1b2732"/>
            <rect x="-2" y="0" width="132" height="42" rx="11" fill="#5fa36b" stroke="#1b2732" stroke-width="5"/>
            <text class="toon-svg-word" x="64" y="29" text-anchor="middle" font-size="20">Rückkehr</text>
          </g>
          <g class="anim-drop" style="--d:1.4s">
            <rect x="-12" y="58" width="132" height="42" rx="11" fill="#f4b942" stroke="#1b2732" stroke-width="5"/>
            <text class="toon-svg-micro" x="54" y="86" text-anchor="middle" font-size="20">Integration</text>
          </g>
          <g class="anim-drop" style="--d:1.6s">
            <rect x="-6" y="116" width="148" height="42" rx="11" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
            <text class="toon-svg-word" x="68" y="144" text-anchor="middle" font-size="15.5">Neuansiedlung</text>
          </g>
        </g>

        <g class="anim-pop" style="--d:1.8s">
          <rect x="216" y="142" width="284" height="42" rx="13" fill="#fff7e6" stroke="#1b2732" stroke-width="5"/>
          <text class="toon-svg-micro" x="358" y="170" text-anchor="middle" font-size="17">Binnenflucht = häufigste Form</text>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 11 · FLUCHT</span>
        <h3 class="toon-scene-title">Flucht &amp; UNHCR</h3>
        <p class="toon-line">Erzwungen: Krieg, Verfolgung, Armut, Klima</p>
        <p class="toon-line">UNHCR: schützen · Rückkehr · Integration · Neuansiedlung</p>
        <p class="toon-line toon-line--compact">Asyl in der Schweiz entscheidet das SEM.</p>
      </div>
    </article>
  `);

  /* ============================================================
     Szene 12 – 1945 bis heute
     ============================================================ */
  scenes.push(`
    <article class="toon-scene" data-scene="12" aria-label="1945 wirkt bis heute">
      <svg class="toon-art" viewBox="0 0 800 450" role="img" aria-labelledby="toon-s12-title toon-s12-desc">
        <title id="toon-s12-title">1945 wirkt weiter</title>
        <desc id="toon-s12-desc">Eine Brücke führt von 1945 in die Gegenwart. Auf der Brücke stehen vier grosse Symbole für Atomwaffen, UNO-Veto, Flucht und Klimawandel. Konfetti fällt.</desc>
        <defs>
          <linearGradient id="toon-s12-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#bfe6f2"/>
            <stop offset="1" stop-color="#fff7e6"/>
          </linearGradient>
          <linearGradient id="toon-s12-river" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#6fc0d8"/>
            <stop offset="1" stop-color="#2f7ea0"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#toon-s12-sky)"/>
        <g transform="translate(118 92)">
          <g class="anim-spin">
            <path d="M0 -60 V-44 M0 44 V60 M-60 0 H-44 M44 0 H60 M-42 -42 L-31 -31 M31 31 L42 42 M42 -42 L31 -31 M-31 31 L-42 42" stroke="#f4b942" stroke-width="8" stroke-linecap="round"/>
          </g>
          <circle r="36" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
        </g>
        <g class="anim-drift" fill="#fff7e6" stroke="#1b2732" stroke-width="5" stroke-linejoin="round">
          <path d="M150 110 Q176 86 204 104 Q228 80 258 102 Q278 98 290 116 Z"/>
          <path d="M590 72 Q614 50 640 66 Q662 46 690 66 Q710 62 720 78 Z"/>
        </g>
        <rect x="0" y="332" width="800" height="118" fill="url(#toon-s12-river)"/>
        <path d="M0 350 Q110 338 220 350 T440 350 T660 350 T800 350" fill="none" stroke="#bfe6f2" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
        <path d="M36 394 Q110 382 180 394 M330 410 Q410 398 490 410 M600 390 Q680 378 760 390" fill="none" stroke="#fff7e6" stroke-width="6" stroke-linecap="round" opacity="0.75"/>

        <!-- Ufer -->
        <path d="M0 334 Q80 300 166 332 V450 H0 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="7" stroke-linejoin="round"/>
        <path d="M800 334 Q720 300 634 332 V450 H800 Z" fill="#5fa36b" stroke="#1b2732" stroke-width="7" stroke-linejoin="round"/>

        <!-- Brücke -->
        <g class="anim-rise" style="--d:.25s">
          <path d="M132 322 Q400 190 668 322" fill="none" stroke="#1b2732" stroke-width="26" stroke-linecap="round"/>
          <path d="M132 322 Q400 190 668 322" fill="none" stroke="#f4b942" stroke-width="14" stroke-linecap="round"/>
          <path d="M132 352 H668" fill="none" stroke="#1b2732" stroke-width="22" stroke-linecap="round"/>
          <path d="M132 352 H668" fill="none" stroke="#fff7e6" stroke-width="11" stroke-linecap="round"/>
          <path d="M206 352 V310 M298 352 V278 M400 352 V266 M502 352 V278 M594 352 V310" fill="none" stroke="#1b2732" stroke-width="7"/>
        </g>

        <!-- Brücken-Schilder -->
        <g class="anim-stamp" style="--d:.5s">
          <rect x="44" y="252" width="116" height="58" rx="16" fill="#f4b942" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-label" x="102" y="292" text-anchor="middle" font-size="32">1945</text>
        </g>
        <g class="anim-stamp" style="--d:.65s">
          <rect x="640" y="252" width="122" height="58" rx="16" fill="#e4573f" stroke="#1b2732" stroke-width="6"/>
          <text class="toon-svg-word" x="701" y="292" text-anchor="middle" font-size="31">HEUTE</text>
        </g>

        <!-- Vier Symbole -->
        <g transform="translate(226 288)">
          <g class="anim-pop mv-icon mv-icon-1" style="--d:.9s">
            <circle r="40" fill="#fff7e6" stroke="#1b2732" stroke-width="7"/>
            <ellipse rx="24" ry="10" fill="none" stroke="#2f7ea0" stroke-width="4" transform="rotate(30)"/>
            <ellipse rx="24" ry="10" fill="none" stroke="#2f7ea0" stroke-width="4" transform="rotate(-30)"/>
            <ellipse rx="24" ry="10" fill="none" stroke="#2f7ea0" stroke-width="4"/>
            <circle r="6" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
            <text class="toon-svg-micro" x="0" y="62" text-anchor="middle" font-size="17">Atom</text>
          </g>
        </g>
        <g transform="translate(336 260)">
          <g class="anim-pop mv-icon mv-icon-2" style="--d:1.05s">
            <circle r="40" fill="#f2dcd6" stroke="#1b2732" stroke-width="7"/>
            <rect x="-28" y="-18" width="56" height="36" rx="8" fill="#e4573f" stroke="#1b2732" stroke-width="5"/>
            <text class="toon-svg-chip" x="0" y="7" text-anchor="middle" font-size="16">VETO</text>
            <text class="toon-svg-micro" x="0" y="62" text-anchor="middle" font-size="17">UNO</text>
          </g>
        </g>
        <g transform="translate(462 256)">
          <g class="anim-pop mv-icon mv-icon-3" style="--d:1.2s">
            <circle r="40" fill="#fff7e6" stroke="#1b2732" stroke-width="7"/>
            <path d="M-27 16 H27 L18 30 H-18 Z" fill="#e4573f" stroke="#1b2732" stroke-width="5" stroke-linejoin="round"/>
            <path d="M-4 16 V-14 M-4 -14 L18 -4 L-4 4" fill="none" stroke="#1b2732" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <text class="toon-svg-micro" x="0" y="64" text-anchor="middle" font-size="17">Flucht</text>
          </g>
        </g>
        <g transform="translate(564 286)">
          <g class="anim-pop mv-icon mv-icon-4" style="--d:1.35s">
            <circle r="40" fill="#e2ebe0" stroke="#1b2732" stroke-width="7"/>
            <circle cx="0" cy="0" r="21" fill="#2f7ea0" stroke="#1b2732" stroke-width="5"/>
            <path d="M-14 -8 Q0 -18 12 -8 M-18 2 Q0 8 16 0" fill="none" stroke="#5fa36b" stroke-width="5" stroke-linecap="round"/>
            <rect x="22" y="-26" width="10" height="34" rx="5" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
            <circle cx="27" cy="14" r="9" fill="#e4573f" stroke="#1b2732" stroke-width="4"/>
            <text class="toon-svg-micro" x="0" y="64" text-anchor="middle" font-size="17">Klima</text>
          </g>
        </g>

        <!-- GESCHAFFT-Ribbon -->
        <g class="anim-drop" style="--d:.1s">
          <rect x="286" y="22" width="228" height="58" rx="17" fill="#f4b942" stroke="#1b2732" stroke-width="7"/>
          <text class="toon-svg-label" x="400" y="62" text-anchor="middle" font-size="33">GESCHAFFT!</text>
        </g>

        <!-- Konfetti -->
        <g class="mv-confetti">
          <g class="anim-drop" style="--d:.8s"><rect x="70" y="176" width="14" height="22" rx="4" fill="#e4573f" stroke="#1b2732" stroke-width="4" transform="rotate(24 77 187)"/></g>
          <g class="anim-drop" style="--d:1s"><rect x="700" y="170" width="14" height="22" rx="4" fill="#2f7ea0" stroke="#1b2732" stroke-width="4" transform="rotate(-28 707 181)"/></g>
          <g class="anim-drop" style="--d:1.2s"><rect x="186" y="80" width="13" height="20" rx="4" fill="#5fa36b" stroke="#1b2732" stroke-width="4" transform="rotate(-18 192 90)"/></g>
          <g class="anim-drop" style="--d:1.4s"><rect x="606" y="130" width="13" height="20" rx="4" fill="#f4b942" stroke="#1b2732" stroke-width="4" transform="rotate(32 612 140)"/></g>
          <g class="anim-float" style="--d:.5s"><circle cx="336" cy="128" r="8" fill="#f6a6b2" stroke="#1b2732" stroke-width="4"/></g>
          <g class="anim-float" style="--d:1s"><circle cx="484" cy="140" r="7" fill="#f4b942" stroke="#1b2732" stroke-width="4"/></g>
          <g class="anim-float" style="--d:.8s"><circle cx="742" cy="210" r="8" fill="#f6a6b2" stroke="#1b2732" stroke-width="4"/></g>
          <g class="anim-float" style="--d:1.3s"><circle cx="44" cy="210" r="7" fill="#bfe6f2" stroke="#1b2732" stroke-width="4"/></g>
        </g>
      </svg>
      <div class="toon-bubble">
        <span class="toon-scene-tag">LERNZIEL 12 · HEUTE</span>
        <h3 class="toon-scene-title">1945 wirkt weiter</h3>
        <p class="toon-line"><span class="toon-key">Atomwaffen</span> · UNO-Veto · Flucht · Klimawandel</p>
        <p class="toon-line">Du kennst die Welt von heute!</p>
      </div>
    </article>
  `);

  window.TOON_SCENES_HTML = scenes.join('');
})();
