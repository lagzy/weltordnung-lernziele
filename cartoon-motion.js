(function () {
  'use strict';

  if (typeof Element === 'undefined' || !Element.prototype.animate) {
    window.ToonMotion = { create: function () { return []; }, errors: [] };
    return;
  }

  const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const EASE_IN_OUT = 'ease-in-out';
  const EASE_LINEAR = 'linear';

  function k(offset, transform, extra) {
    const frame = Object.assign(
      { offset: Math.max(0, Math.min(1, Number(offset.toFixed(4)))), transform: transform },
      extra || {}
    );
    return frame;
  }

  function walkIn(fromX, endFrac, steps, bob, tail) {
    const frames = [k(0, 'translateX(' + fromX + 'px) translateY(0px)')];
    for (let i = 1; i <= steps; i++) {
      const t = (i / steps) * endFrac;
      const x = fromX * (1 - i / steps);
      const y = i === steps ? 0 : (i % 2 ? -bob : 0);
      frames.push(k(t, 'translateX(' + x.toFixed(1) + 'px) translateY(' + y + 'px)'));
    }
    (tail || []).forEach(function (pair) {
      frames.push(k(pair[0], pair[1]));
    });
    frames.push(k(1, tail && tail.length ? tail[tail.length - 1][1] : 'translateX(0px) translateY(0px)'));
    return frames;
  }

  function walkForward(dx, endFrac, steps, bob, phase) {
    const frames = [k(0, 'translateX(0px) translateY(0px) rotate(0deg)')];
    for (let i = 1; i <= steps; i++) {
      const t = (i / steps) * endFrac;
      const x = dx * (i / steps);
      const y = i === steps ? 0 : (i % 2 ? -bob : 0);
      const r = i === steps ? 0 : (i % 2 ? -1.3 : 1.3);
      frames.push(k(t, 'translateX(' + x.toFixed(1) + 'px) translateY(' + y + 'px) rotate(' + r + 'deg)'));
    }
    frames.push(k(1, 'translateX(' + dx + 'px) translateY(0px) rotate(0deg)'));
    return frames;
  }

  function cheer(start, count, amp) {
    const frames = [];
    for (let i = 1; i <= count; i++) {
      const t = start + (1 - start) * (i / (count + 1));
      if (i % 2) frames.push([t, 'translateY(-' + amp + 'px) rotate(-1.5deg)']);
      else frames.push([t, 'translateY(0px) rotate(1.5deg)']);
    }
    return frames;
  }

  function shakeFrames(endFrac, amplitude, phase) {
    const frames = [];
    const count = 16;
    for (let i = 0; i <= count; i++) {
      const t = (i / count) * endFrac;
      const ramp = Math.min(1, 0.3 + t * 1.3);
      const dir = ((i + (phase || 0)) % 2 === 0) ? -1 : 1;
      frames.push(k(t, 'rotate(' + (dir * amplitude * ramp).toFixed(2) + 'deg) translate(' + (dir * 1.6 * ramp).toFixed(2) + 'px, 0px)'));
    }
    frames.push(k(Math.min(0.96, endFrac + 0.06), 'rotate(0deg) translate(0px, 0px)'));
    frames.push(k(1, 'rotate(0deg) translate(0px, 0px)'));
    return frames;
  }

  function hopEntry(fromX, start, arrive) {
    const span = arrive - start;
    return [
      k(0, 'translate(' + fromX + 'px, 0px)', { opacity: 0 }),
      k(Math.max(0, start - 0.004), 'translate(' + fromX + 'px, 0px)', { opacity: 0 }),
      k(start + span * 0.06, 'translate(' + (fromX * 0.78).toFixed(1) + 'px, -30px)', { opacity: 1 }),
      k(start + span * 0.22, 'translate(' + (fromX * 0.52).toFixed(1) + 'px, 0px)'),
      k(start + span * 0.36, 'translate(' + (fromX * 0.38).toFixed(1) + 'px, -24px)'),
      k(start + span * 0.52, 'translate(' + (fromX * 0.2).toFixed(1) + 'px, 0px)'),
      k(start + span * 0.68, 'translate(' + (fromX * 0.1).toFixed(1) + 'px, -16px)'),
      k(start + span * 0.84, 'translate(0px, 0px)'),
      k(start + span * 0.94, 'translate(0px, -5px)'),
      k(arrive, 'translate(0px, 0px)'),
      k(Math.min(0.97, arrive + 0.08), 'translate(0px, -4px)'),
      k(1, 'translate(0px, 0px)')
    ];
  }

  function popWave(start) {
    const frames = [
      k(0, 'scale(0.1) rotate(-8deg)', { opacity: 0 }),
      k(Math.max(0, start - 0.004), 'scale(0.1) rotate(-8deg)', { opacity: 0 }),
      k(start + 0.04, 'scale(1.14) rotate(4deg)', { opacity: 1 }),
      k(start + 0.075, 'scale(1) rotate(0deg)')
    ];
    for (let i = 1; i <= 6; i++) {
      const t = start + 0.1 + (1 - start - 0.1) * (i / 6);
      frames.push(k(Math.min(0.999, t), 'rotate(' + (i % 2 ? 3 : -3) + 'deg) translateY(' + (i % 2 ? -2 : 0) + 'px)'));
    }
    frames.push(k(1, 'rotate(-2deg) translateY(0px)'));
    return frames;
  }

  const scripts = {

    /* 1 – 1945: Sturm zieht ab, Supermächte marschieren ein, Flagge weht, Globus wackelt */
    1: function (scene, D, anim, q, qa) {
      anim(q('.mv-cloud'), [
        k(0, 'translate(0px, 0px) rotate(0deg) scale(1)', { opacity: 1 }),
        k(0.5, 'translate(-38px, -8px) rotate(-2deg) scale(0.97)', { opacity: 0.7 }),
        k(1, 'translate(-78px, -16px) rotate(-5deg) scale(0.92)', { opacity: 0.28 })
      ], { duration: D, easing: EASE_IN_OUT });

      anim(q('.mv-flag'), [
        k(0, 'translate(90px, 0px) rotate(-7deg)', { opacity: 0 }),
        k(0.06, 'translate(0px, 0px) rotate(3deg)', { opacity: 1 }),
        k(0.12, 'translate(0px, 0px) rotate(-3deg)'),
        k(0.2, 'translate(2px, -2px) rotate(3deg)'),
        k(0.3, 'translate(-2px, 0px) rotate(-2.5deg)'),
        k(0.4, 'translate(2px, -1px) rotate(2.5deg)'),
        k(0.5, 'translate(-1px, 0px) rotate(-2deg)'),
        k(0.6, 'translate(2px, -2px) rotate(3deg)'),
        k(0.7, 'translate(-2px, -1px) rotate(-3deg)'),
        k(0.8, 'translate(2px, 0px) rotate(2.5deg)'),
        k(0.9, 'translate(-1px, -1px) rotate(-2deg)'),
        k(1, 'translate(0px, 0px) rotate(2deg)')
      ], { duration: D });

      anim(q('.mv-globe'), [
        k(0, 'scale(0.25) rotate(-10deg)', { opacity: 0 }),
        k(0.08, 'scale(1.08) rotate(3deg)', { opacity: 1 }),
        k(0.13, 'scale(1) rotate(0deg)'),
        k(0.35, 'translateY(0px) rotate(-3deg)'),
        k(0.55, 'translateY(-5px) rotate(3deg)'),
        k(0.75, 'translateY(0px) rotate(-2deg)'),
        k(1, 'translateY(-2px) rotate(0deg)')
      ], { duration: D });

      anim(q('.mv-usa'), walkIn(-230, 0.26, 7, 7, [
        [0.44, 'translateX(0px) translateY(-3px)'],
        [0.52, 'translateX(9px) translateY(0px)'],
        [0.62, 'translateX(9px) translateY(-2px)'],
        [0.74, 'translateX(0px) translateY(0px)'],
        [0.84, 'translateX(0px) translateY(-2px)'],
        [0.9, 'translateX(0px) translateY(0px)'],
        [0.97, 'translateX(0px) translateY(-2px)']
      ]), { duration: D, easing: EASE_IN_OUT });

      anim(q('.mv-ussr'), walkIn(230, 0.28, 7, 7, [
        [0.46, 'translateX(0px) translateY(-3px)'],
        [0.54, 'translateX(-9px) translateY(0px)'],
        [0.64, 'translateX(-9px) translateY(-2px)'],
        [0.76, 'translateX(0px) translateY(0px)'],
        [0.86, 'translateX(0px) translateY(-2px)'],
        [0.92, 'translateX(0px) translateY(0px)'],
        [0.98, 'translateX(0px) translateY(-2px)']
      ]), { duration: D, easing: EASE_IN_OUT });
    },

    /* 2 – UNO: Delegierte wippen, Taube fliegt über den Saal, VETO-Stempel schlägt zweimal zu */
    2: function (scene, D, anim, q, qa) {
      qa('.mv-delegate').forEach(function (el, i) {
        anim(el, [
          k(0, 'translateY(0px) rotate(0deg)'),
          k(0.25, 'translateY(-5px) rotate(-2deg)'),
          k(0.5, 'translateY(0px) rotate(0deg)'),
          k(0.75, 'translateY(-4px) rotate(2deg)'),
          k(1, 'translateY(0px) rotate(0deg)')
        ], { duration: 1700 + i * 130, iterations: Infinity, easing: EASE_IN_OUT, delay: i * 140 });
      });

      anim(q('.mv-dove'), [
        k(0, 'translate(-540px, 30px) rotate(-10deg)', { opacity: 0 }),
        k(0.06, 'translate(-460px, 5px) rotate(-4deg)', { opacity: 1 }),
        k(0.2, 'translate(-280px, -18px) rotate(4deg)'),
        k(0.35, 'translate(-90px, 4px) rotate(-3deg)'),
        k(0.5, 'translate(80px, -16px) rotate(3deg)'),
        k(0.65, 'translate(240px, 6px) rotate(-3deg)'),
        k(0.8, 'translate(380px, -10px) rotate(2deg)'),
        k(0.92, 'translate(500px, 2px) rotate(-2deg)', { opacity: 1 }),
        k(1, 'translate(560px, -12px) rotate(2deg)', { opacity: 0 })
      ], { duration: D, easing: EASE_LINEAR });

      anim(q('.mv-paper'), [
        k(0, 'translate(140px, -20px) rotate(6deg) scale(0.8)', { opacity: 0 }),
        k(0.09, 'translate(0px, 0px) rotate(0deg) scale(1.06)', { opacity: 1 }),
        k(0.13, 'scale(1)'),
        k(1, 'translate(0px, 0px) rotate(0deg) scale(1)', { opacity: 1 })
      ], { duration: D, easing: EASE_OUT });

      anim(q('.mv-veto'), [
        k(0, 'translateY(-180px) rotate(-12deg)', { opacity: 0 }),
        k(0.13, 'translateY(-180px) rotate(-12deg)', { opacity: 0 }),
        k(0.18, 'translateY(-46px) rotate(-4deg)', { opacity: 1 }),
        k(0.22, 'translateY(0px) rotate(0deg) scale(1.12)', { opacity: 1 }),
        k(0.25, 'translateY(-18px) rotate(2deg) scale(1)'),
        k(0.29, 'translateY(0px) rotate(0deg) scale(1)'),
        k(0.5, 'translateY(0px) rotate(0deg) scale(1)'),
        k(0.55, 'translateY(-52px) rotate(4deg) scale(1)'),
        k(0.58, 'translateY(-52px) rotate(4deg) scale(1)'),
        k(0.62, 'translateY(0px) rotate(0deg) scale(1.11)'),
        k(0.65, 'translateY(-12px) rotate(-1deg) scale(1)'),
        k(0.69, 'translateY(0px) rotate(0deg) scale(1)'),
        k(1, 'translateY(0px) rotate(0deg) scale(1)', { opacity: 1 })
      ], { duration: D });
    },

    /* 3 – Hiroshima: Explosionsringe wandern nach aussen, Raketen starten nacheinander, Erde wankt */
    3: function (scene, D, anim, q, qa) {
      anim(q('.mv-ring1'), [
        k(0, 'scale(0.72)', { opacity: 0.1 }),
        k(0.55, 'scale(1.05)', { opacity: 0.65 }),
        k(1, 'scale(1.32)', { opacity: 0 })
      ], { duration: 3400, iterations: Infinity, easing: EASE_OUT });

      anim(q('.mv-ring2'), [
        k(0, 'scale(0.45)', { opacity: 0.85 }),
        k(0.55, 'scale(1.02)', { opacity: 0.75 }),
        k(1, 'scale(1.3)', { opacity: 0 })
      ], { duration: 3000, iterations: Infinity, easing: EASE_OUT, delay: 500 });

      anim(q('.mv-core3'), [
        k(0, 'scale(1)', { opacity: 1 }),
        k(0.5, 'scale(1.12)', { opacity: 0.72 }),
        k(1, 'scale(1)', { opacity: 1 })
      ], { duration: 2100, iterations: Infinity, easing: EASE_IN_OUT });

      qa('.mv-rocket3').forEach(function (el, i) {
        const launch = 0.12 + i * 0.22;
        const drift = ['-12px', '18px', '-6px'][i];
        const mid = ['-4px', '6px', '-4px'][i];
        const late = ['-8px', '12px', '-8px'][i];
        anim(el, [
          k(0, 'translate(0px, 0px) translateX(0px)', { opacity: 1 }),
          k(launch - 0.04, 'translate(0px, 0px) translateX(0px)', { opacity: 1 }),
          k(launch, 'translate(0px, -10px) translateX(' + (i === 1 ? 4 : -2) + 'px)', { opacity: 1 }),
          k(launch + 0.08, 'translate(0px, -80px) translateX(' + mid + ')', { opacity: 1 }),
          k(launch + 0.16, 'translate(0px, -210px) translateX(' + late + ')', { opacity: 1 }),
          k(launch + 0.24, 'translate(0px, -470px) translateX(' + drift + ')', { opacity: 1 }),
          k(launch + 0.3, 'translate(0px, -520px) translateX(' + drift + ')', { opacity: 1 }),
          k(1, 'translate(0px, -520px) translateX(' + drift + ')', { opacity: 0 })
        ], { duration: D, easing: EASE_IN_OUT });
      });

      anim(q('.mv-earth3'), [
        k(0, 'scale(0.3) rotate(-10deg)', { opacity: 0 }),
        k(0.14, 'scale(1.06) rotate(3deg)', { opacity: 1 }),
        k(0.19, 'scale(1) rotate(0deg)'),
        k(0.38, 'translateY(-4px) rotate(-5deg)'),
        k(0.55, 'translateY(0px) rotate(4deg)'),
        k(0.72, 'translateY(-5px) rotate(-3deg)'),
        k(0.88, 'translateY(0px) rotate(2deg)'),
        k(1, 'translateY(-2px) rotate(0deg)')
      ], { duration: D });
    },

    /* 4 – Kalter Krieg: Schnee fällt ununterbrochen, Gegner rücken ein und zittern, Waage schwankt */
    4: function (scene, D, anim, q, qa) {
      qa('.anim-float').forEach(function (el, i) {
        anim(el, [
          k(0, 'translate(-8px, -14px)', { opacity: 0 }),
          k(0.45, 'translate(5px, 2px)', { opacity: 1 }),
          k(1, 'translate(12px, 24px)', { opacity: 0 })
        ], {
          duration: 3600 + i * 460,
          iterations: Infinity,
          easing: EASE_LINEAR,
          delay: i * 360,
          fill: 'both'
        });
      });

      anim(q('.mv-usa4'), walkIn(-260, 0.17, 5, 8, [
        [0.3, 'translateX(0px) translateY(-3px)'],
        [0.35, 'translateX(0px) translateY(0px)'],
        [0.43, 'translateX(10px) translateY(0px)'],
        [0.48, 'translateX(10px) translateY(-2px)'],
        [0.53, 'translateX(10px) translateY(0px)'],
        [0.64, 'translateX(0px) translateY(0px)'],
        [0.74, 'translateX(0px) translateY(-3px)'],
        [0.8, 'translateX(0px) translateY(0px)'],
        [0.9, 'translateX(0px) translateY(-2px)'],
        [0.96, 'translateX(0px) translateY(0px)']
      ]), { duration: D, easing: EASE_IN_OUT });

      anim(q('.mv-ussr4'), walkIn(260, 0.18, 5, 8, [
        [0.32, 'translateX(0px) translateY(-3px)'],
        [0.37, 'translateX(0px) translateY(0px)'],
        [0.45, 'translateX(-10px) translateY(0px)'],
        [0.5, 'translateX(-10px) translateY(-2px)'],
        [0.55, 'translateX(-10px) translateY(0px)'],
        [0.66, 'translateX(0px) translateY(0px)'],
        [0.76, 'translateX(0px) translateY(-3px)'],
        [0.82, 'translateX(0px) translateY(0px)'],
        [0.92, 'translateX(0px) translateY(-2px)'],
        [0.97, 'translateX(0px) translateY(0px)']
      ]), { duration: D, easing: EASE_IN_OUT });
    },

    /* 5 – Mauer: Menschen marschieren ein und jubeln, Steine fallen über die ganze Szene, Mauer wackelt */
    5: function (scene, D, anim, q, qa) {
      anim(q('.mv-wall5'), [
        k(0, 'translateY(18px)', { opacity: 0 }),
        k(0.07, 'translateY(0px)', { opacity: 1 }),
        k(0.28, 'translateX(0px)'),
        k(0.295, 'translateX(-3px)'),
        k(0.31, 'translateX(3px)'),
        k(0.325, 'translateX(0px)'),
        k(0.55, 'translateX(0px)'),
        k(0.565, 'translateX(-4px)'),
        k(0.58, 'translateX(4px)'),
        k(0.595, 'translateX(0px)'),
        k(1, 'translateX(0px)', { opacity: 1 })
      ], { duration: D });

      anim(q('.mv-chunk5'), [
        k(0, 'translate(0px, 0px) rotate(0deg)'),
        k(0.16, 'translate(0px, 0px) rotate(0deg)'),
        k(0.3, 'translate(4px, 8px) rotate(4deg)'),
        k(0.46, 'translate(8px, 16px) rotate(9deg)'),
        k(0.62, 'translate(12px, 24px) rotate(13deg)'),
        k(1, 'translate(14px, 28px) rotate(15deg)')
      ], { duration: D, easing: EASE_IN_OUT });

      qa('.mv-brick').forEach(function (el, i) {
        const fall = 0.16 + i * 0.1;
        anim(el, [
          k(0, 'translate(0px, -90px) rotate(0deg)', { opacity: 0 }),
          k(fall, 'translate(0px, -90px) rotate(-26deg)', { opacity: 0 }),
          k(fall + 0.02, 'translate(0px, -90px) rotate(-30deg)', { opacity: 1 }),
          k(fall + 0.08, 'translate(0px, 0px) rotate(10deg)', { opacity: 1 }),
          k(fall + 0.11, 'translate(0px, -12px) rotate(4deg)'),
          k(fall + 0.15, 'translate(0px, 0px) rotate(0deg)'),
          k(1, 'translate(0px, 0px) rotate(0deg)', { opacity: 1 })
        ], { duration: D, easing: EASE_IN_OUT });
      });

      const people = qa('.mv-person5');
      const entries = [
        { from: -200, end: 0.16, cheerStart: 0.32, amp: 13 },
        { from: -310, end: 0.2, cheerStart: 0.35, amp: 11 },
        { from: 190, end: 0.17, cheerStart: 0.33, amp: 12 },
        { from: 235, end: 0.22, cheerStart: 0.36, amp: 10 }
      ];
      people.forEach(function (el, i) {
        const cfg = entries[i] || entries[entries.length - 1];
        anim(el, walkIn(cfg.from, cfg.end, 5, 8, cheer(cfg.cheerStart, 9, cfg.amp)), { duration: D, easing: EASE_IN_OUT });
      });
    },

    /* 6 – Kubakrise: Schiffe fahren auf die Blockade zu, Raketen vibrieren, Deal-Umschlag kommt später */
    6: function (scene, D, anim, q, qa) {
      anim(q('.mv-calendar6'), [
        k(0, 'translate(0px, -150px) rotate(-8deg)', { opacity: 0 }),
        k(0.06, 'translate(0px, 0px) rotate(3deg)', { opacity: 1 }),
        k(0.09, 'translate(0px, -10px) rotate(-2deg)'),
        k(0.12, 'translate(0px, 0px) rotate(0deg)'),
        k(0.28, 'translate(0px, 0px) rotate(-3deg)'),
        k(0.4, 'translate(0px, -2px) rotate(3deg)'),
        k(0.52, 'translate(0px, 0px) rotate(-3deg)'),
        k(0.64, 'translate(0px, -2px) rotate(3deg)'),
        k(0.76, 'translate(0px, 0px) rotate(-2deg)'),
        k(0.88, 'translate(0px, -1px) rotate(2deg)'),
        k(1, 'translate(0px, 0px) rotate(0deg)')
      ], { duration: D });

      anim(q('.mv-ship-soviet'), [
        k(0, 'translateX(-100px) translateY(0px) rotate(-2deg)', { opacity: 0 }),
        k(0.02, 'translateX(-92px) translateY(0px) rotate(-1deg)', { opacity: 1 }),
        k(0.07, 'translateX(-55px) translateY(-3px) rotate(1deg)'),
        k(0.12, 'translateX(-15px) translateY(2px) rotate(-1deg)'),
        k(0.16, 'translateX(10px) translateY(0px) rotate(0deg)'),
        k(0.22, 'translateX(10px) translateY(-5px) rotate(-1.5deg)'),
        k(0.28, 'translateX(10px) translateY(4px) rotate(1.5deg)'),
        k(0.34, 'translateX(10px) translateY(-4px) rotate(-1.5deg)'),
        k(0.4, 'translateX(10px) translateY(3px) rotate(1.5deg)'),
        k(0.48, 'translateX(10px) translateY(-4px) rotate(-1.5deg)'),
        k(0.54, 'translateX(10px) translateY(4px) rotate(1.5deg)'),
        k(0.62, 'translateX(0px) translateY(-4px) rotate(0deg)'),
        k(0.74, 'translateX(-10px) translateY(3px) rotate(1deg)'),
        k(0.86, 'translateX(-16px) translateY(-3px) rotate(-1deg)'),
        k(1, 'translateX(-12px) translateY(0px) rotate(0deg)')
      ], { duration: D });

      anim(q('.mv-ship-us'), [
        k(0, 'translateX(150px) translateY(0px) rotate(2deg)', { opacity: 0 }),
        k(0.02, 'translateX(140px) translateY(0px) rotate(1deg)', { opacity: 1 }),
        k(0.07, 'translateX(90px) translateY(3px) rotate(-1deg)'),
        k(0.12, 'translateX(30px) translateY(-2px) rotate(1deg)'),
        k(0.16, 'translateX(0px) translateY(0px) rotate(0deg)'),
        k(0.22, 'translateX(0px) translateY(-4px) rotate(1deg)'),
        k(0.28, 'translateX(0px) translateY(4px) rotate(-1deg)'),
        k(0.34, 'translateX(0px) translateY(-3px) rotate(1deg)'),
        k(0.4, 'translateX(0px) translateY(3px) rotate(-1deg)'),
        k(0.48, 'translateX(0px) translateY(-4px) rotate(1deg)'),
        k(0.56, 'translateX(0px) translateY(3px) rotate(-1deg)'),
        k(0.64, 'translateX(0px) translateY(-3px) rotate(1deg)'),
        k(0.74, 'translateX(0px) translateY(3px) rotate(-1deg)'),
        k(0.86, 'translateX(0px) translateY(-2px) rotate(1deg)'),
        k(1, 'translateX(0px) translateY(0px) rotate(0deg)')
      ], { duration: D });

      qa('.mv-rocket6').forEach(function (el, i) {
        anim(el, shakeFrames(0.58, 3.4, i), { duration: D, easing: EASE_IN_OUT });
      });

      anim(q('.mv-envelope6'), [
        k(0, 'translate(120px, 10px) rotate(8deg) scale(0.7)', { opacity: 0 }),
        k(0.52, 'translate(120px, 10px) rotate(8deg) scale(0.7)', { opacity: 0 }),
        k(0.57, 'translate(0px, 0px) rotate(-4deg) scale(1.06)', { opacity: 1 }),
        k(0.61, 'translate(0px, -6px) rotate(2deg) scale(1)'),
        k(0.65, 'translate(0px, 0px) rotate(-2deg)'),
        k(0.72, 'translate(0px, 0px) rotate(2deg)'),
        k(0.79, 'translate(0px, 0px) rotate(-2deg)'),
        k(0.86, 'translate(0px, 0px) rotate(2deg)'),
        k(1, 'translate(0px, 0px) rotate(0deg)', { opacity: 1 })
      ], { duration: D });
    },

    /* 7 – Zeitstrahl: Die Lokomotive fährt los und durchquert die ganze Szene */
    7: function (scene, D, anim, q, qa) {
      anim(q('.mv-train'), [
        k(0, 'translateX(-320px)'),
        k(1, 'translateX(520px)')
      ], { duration: 7000, iterations: Infinity, easing: EASE_LINEAR, fill: 'none' });
    },

    /* 8 – Entkolonialisierung: Globus dreht sich, alte Flagge fällt, neue Flaggen wehen, Geld fliesst */
    8: function (scene, D, anim, q, qa) {
      anim(q('.mv-globe8'), [
        k(0, 'rotate(0deg)'),
        k(1, 'rotate(360deg)')
      ], { duration: 16000, iterations: Infinity, easing: EASE_LINEAR, fill: 'none' });

      anim(q('.mv-flag-old'), [
        k(0, 'rotate(0deg) translateY(0px)', { opacity: 1 }),
        k(0.05, 'rotate(-6deg) translateY(0px)', { opacity: 1 }),
        k(0.1, 'rotate(-14deg) translateY(4px)', { opacity: 1 }),
        k(0.22, 'rotate(-64deg) translateY(30px)', { opacity: 0.65 }),
        k(0.32, 'rotate(-72deg) translateY(36px)', { opacity: 0.5 }),
        k(1, 'rotate(-72deg) translateY(36px)', { opacity: 0.45 })
      ], { duration: D });

      qa('.mv-flag-new').forEach(function (el, i) {
        anim(el, popWave(0.08 + i * 0.1), { duration: D });
      });

      qa('.mv-coin').forEach(function (el, i) {
        anim(el, [
          k(0, 'translate(0px, 0px) scale(0.6) rotate(0deg)', { opacity: 0 }),
          k(0.15, 'translate(-15px, -8px) scale(1) rotate(-6deg)', { opacity: 1 }),
          k(0.75, 'translate(-115px, -52px) scale(1.1) rotate(-22deg)', { opacity: 1 }),
          k(1, 'translate(-140px, -68px) scale(1) rotate(-30deg)', { opacity: 0 })
        ], { duration: 2600, iterations: Infinity, easing: EASE_IN_OUT, delay: i * 700 });
      });
    },

    /* 9 – Schweiz: Schild atmet, Fichen-Lupe sucht, Genfer Sprechblasen schweben, Bunkerlicht blinkt */
    9: function (scene, D, anim, q, qa) {
      anim(q('.mv-shield9'), [
        k(0, 'scale(0.2) rotate(-10deg)', { opacity: 0 }),
        k(0.07, 'scale(1.1) rotate(2deg)', { opacity: 1 }),
        k(0.11, 'scale(1) rotate(0deg)'),
        k(0.26, 'translateY(0px) rotate(0deg) scale(1)'),
        k(0.38, 'translateY(-5px) rotate(1.5deg) scale(1.02)'),
        k(0.5, 'translateY(0px) rotate(0deg) scale(1)'),
        k(0.62, 'translateY(-5px) rotate(-1.5deg) scale(1.02)'),
        k(0.74, 'translateY(0px) rotate(0deg) scale(1)'),
        k(0.86, 'translateY(-4px) rotate(1.5deg) scale(1.02)'),
        k(1, 'translateY(0px) rotate(0deg) scale(1)')
      ], { duration: D });

      anim(q('.mv-fichen9'), [
        k(0, 'translate(0px, 0px) rotate(0deg)'),
        k(0.25, 'translate(8px, 1px) rotate(3deg)'),
        k(0.5, 'translate(0px, 2px) rotate(0deg)'),
        k(0.75, 'translate(-6px, 1px) rotate(-3deg)'),
        k(1, 'translate(0px, 0px) rotate(0deg)')
      ], { duration: 3200, iterations: Infinity, easing: EASE_IN_OUT });

      anim(q('.mv-genf9'), [
        k(0, 'translate(0px, 0px) rotate(0deg)'),
        k(0.5, 'translate(-4px, -7px) rotate(-2deg)'),
        k(1, 'translate(0px, 0px) rotate(0deg)')
      ], { duration: 3600, iterations: Infinity, easing: EASE_IN_OUT });

      anim(q('.mv-beacon'), [
        k(0, 'scale(1)', { opacity: 1 }),
        k(0.5, 'scale(1.5)', { opacity: 0.25 }),
        k(1, 'scale(1)', { opacity: 1 })
      ], { duration: 1100, iterations: Infinity, easing: EASE_IN_OUT });
    },

    /* 10 – Globalisierung: Globus dreht sich, Waren/Geld/Daten/Menschen kreisen um die Erde */
    10: function (scene, D, anim, q, qa) {
      anim(q('.mv-globe10'), [
        k(0, 'rotate(0deg)'),
        k(1, 'rotate(-360deg)')
      ], { duration: 22000, iterations: Infinity, easing: EASE_LINEAR, fill: 'none' });

      anim(q('.mv-orbit10'), [
        k(0, 'rotate(0deg)'),
        k(1, 'rotate(360deg)')
      ], { duration: 14000, iterations: Infinity, easing: EASE_LINEAR, fill: 'none' });
    },

    /* 11 – Flucht: Drei Menschen gehen Schritt für Schritt zum UNHCR-Zelt, Helfer winkt */
    11: function (scene, D, anim, q, qa) {
      const moves = [150, 130, 110];
      qa('.mv-refugee').forEach(function (el, i) {
        anim(el, walkForward(moves[i] || 120, 0.72, 10, 5, i), { duration: D, easing: EASE_IN_OUT });
      });

      anim(q('.mv-helper'), [
        k(0, 'scale(0.2)', { opacity: 0 }),
        k(0.07, 'scale(1.1)', { opacity: 1 }),
        k(0.11, 'scale(1) rotate(0deg)', { opacity: 1 }),
        k(0.2, 'rotate(0deg)'),
        k(0.27, 'rotate(4deg) translateY(-2px)'),
        k(0.34, 'rotate(-4deg) translateY(0px)'),
        k(0.41, 'rotate(4deg) translateY(-2px)'),
        k(0.48, 'rotate(-4deg) translateY(0px)'),
        k(0.55, 'rotate(4deg) translateY(-2px)'),
        k(0.62, 'rotate(-4deg) translateY(0px)'),
        k(0.69, 'rotate(4deg) translateY(-2px)'),
        k(0.76, 'rotate(-4deg) translateY(0px)'),
        k(0.83, 'rotate(4deg) translateY(-2px)'),
        k(0.9, 'rotate(-4deg) translateY(0px)'),
        k(1, 'rotate(0deg) translateY(0px)', { opacity: 1 })
      ], { duration: D });
    },

    /* 12 – 1945 bis heute: Die vier Symbole hüpfen über die Brücke, Konfetti regnet weiter */
    12: function (scene, D, anim, q, qa) {
      const icons = qa('.mv-icon');
      const hops = [
        { from: -170, start: 0.04, arrive: 0.26 },
        { from: -150, start: 0.17, arrive: 0.4 },
        { from: -135, start: 0.3, arrive: 0.53 },
        { from: -120, start: 0.43, arrive: 0.66 }
      ];
      icons.forEach(function (el, i) {
        const cfg = hops[i] || hops[hops.length - 1];
        anim(el, hopEntry(cfg.from, cfg.start, cfg.arrive), { duration: D, easing: EASE_IN_OUT });
      });

      qa('.mv-confetti > g').forEach(function (el, i) {
        const sway = i % 2 ? 18 : -18;
        const rot = i % 2 ? 300 : -300;
        anim(el, [
          k(0, 'translate(' + (-sway) + 'px, -36px) rotate(0deg)', { opacity: 0 }),
          k(0.12, 'translate(' + (-sway * 0.5) + 'px, -12px) rotate(' + (rot * 0.2) + 'deg)', { opacity: 1 }),
          k(0.5, 'translate(' + (sway * 0.4) + 'px, 18px) rotate(' + (rot * 0.6) + 'deg)', { opacity: 1 }),
          k(0.88, 'translate(' + sway + 'px, 52px) rotate(' + rot + 'deg)', { opacity: 1 }),
          k(1, 'translate(' + (sway * 1.1) + 'px, 64px) rotate(' + (rot * 1.1) + 'deg)', { opacity: 0 })
        ], {
          duration: 3600 + (i % 4) * 450,
          iterations: Infinity,
          easing: EASE_LINEAR,
          delay: i * 260,
          fill: 'both'
        });
      });
    }
  };

  const errors = [];

  window.ToonMotion = {
    errors: errors,
    create: function (sceneEl, index, duration) {
      const animations = [];
      const script = scripts[index + 1];
      if (!script || !sceneEl) return animations;

      function anim(el, keyframes, options) {
        if (!el) return null;
        try {
          const animation = el.animate(keyframes, Object.assign({
            duration: duration,
            easing: EASE_IN_OUT,
            fill: 'both'
          }, options || {}));
          animations.push(animation);
          return animation;
        } catch (error) {
          errors.push('Szene ' + (index + 1) + ': ' + error.message);
          if (window.console && console.warn) console.warn('ToonMotion', error);
          return null;
        }
      }

      try {
        script(sceneEl, duration, anim, function (sel) { return sceneEl.querySelector(sel); }, function (sel) {
          return Array.prototype.slice.call(sceneEl.querySelectorAll(sel));
        });
      } catch (error) {
        errors.push('Szene ' + (index + 1) + ': ' + error.message);
        if (window.console && console.warn) console.warn('ToonMotion', error);
      }

      return animations;
    }
  };
})();
