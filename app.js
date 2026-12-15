/* =========================================================
   Weltordnung im Wandel – Navigation, Lernfortschritt, Quiz
   ========================================================= */

(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const TOTAL_LESSONS = 12;
  const STORAGE_KEY = 'weltordnung-progress-v1';
  const DEFAULT_VIEW = 'ziel-1';
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const liveStatus = $('#live-status');
  let liveTimer = null;

  function announce(message) {
    if (!liveStatus) return;
    window.clearTimeout(liveTimer);
    liveStatus.textContent = '';
    liveTimer = window.setTimeout(function () {
      liveStatus.textContent = message;
    }, 40);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[character];
    });
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  /* ---------------------------------------------------------
     Fortschritt
     --------------------------------------------------------- */

  const completed = new Set();

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      parsed.forEach(function (value) {
        const number = Number(value);
        if (Number.isInteger(number) && number >= 1 && number <= TOTAL_LESSONS) {
          completed.add(number);
        }
      });
    } catch (error) {
      /* localStorage kann bei file:// oder im Privatmodus gesperrt sein. */
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(Array.from(completed).sort(function (a, b) {
          return a - b;
        }))
      );
    } catch (error) {
      /* Fortschritt bleibt dann nur für diese Sitzung erhalten. */
    }
  }

  function updateProgressUI() {
    const count = completed.size;
    const countEl = $('#progress-count');
    const fill = $('#progress-fill');
    const progress = $('.progress');

    if (countEl) countEl.textContent = String(count);
    if (fill) fill.style.width = String((count / TOTAL_LESSONS) * 100) + '%';
    if (progress) {
      progress.setAttribute(
        'aria-label',
        'Lernfortschritt: ' + count + ' von ' + TOTAL_LESSONS + ' Lernzielen gelernt'
      );
    }

    $$('.lesson').forEach(function (lesson) {
      const number = Number(lesson.dataset.lesson);
      const box = $('[data-complete]', lesson);
      if (box) box.checked = completed.has(number);
    });

    $$('.nav-item[data-view^="ziel-"]').forEach(function (link) {
      const number = Number(link.dataset.view.split('-')[1]);
      link.classList.toggle('is-done', completed.has(number));
    });
  }

  function initProgress() {
    loadProgress();

    $$('.lesson [data-complete]').forEach(function (box) {
      box.addEventListener('change', function () {
        const lesson = box.closest('.lesson');
        if (!lesson) return;
        const number = Number(lesson.dataset.lesson);
        if (box.checked) {
          completed.add(number);
          announce('Lernziel ' + number + ' als gelernt markiert.');
        } else {
          completed.delete(number);
          announce('Lernziel ' + number + ' nicht mehr als gelernt markiert.');
        }
        saveProgress();
        updateProgressUI();
      });
    });

    updateProgressUI();
  }

  /* ---------------------------------------------------------
     Quizdaten
     --------------------------------------------------------- */

  const quizData = [
    {
      id: 'q1',
      ziel: 1,
      type: 'single',
      prompt: 'Warum gilt 1945 als Zäsur?',
      options: [
        'Weil der Zweite Weltkrieg endete und gleichzeitig eine neue Weltordnung entstand: UNO, Kalter Krieg, Atomzeitalter und Entkolonialisierung.',
        'Weil Deutschland die UNO gründete und die Sowjetunion besiegte.',
        'Weil der Kalte Krieg endete und die Berliner Mauer fiel.',
        'Weil alle Kolonien bereits 1945 unabhängig wurden.'
      ],
      correct: 0,
      explanation:
        '1945 ist mehr als das Kriegsende: Die USA und die UdSSR wurden Supermächte, Europa und Deutschland wurden geteilt, die UNO entstand, das Atomzeitalter begann und die Entkolonialisierung gewann an Fahrt.'
    },
    {
      id: 'q2',
      ziel: 2,
      type: 'single',
      prompt: 'Welche fünf Staaten sind ständige Mitglieder des UNO-Sicherheitsrats?',
      options: [
        'USA, Grossbritannien, Frankreich, Russland, China',
        'USA, Grossbritannien, Frankreich, Deutschland, Japan',
        'USA, Russland, China, Indien, Brasilien',
        'Frankreich, Grossbritannien, Italien, USA, Kanada'
      ],
      correct: 0,
      explanation:
        'Die fünf ständigen Mitglieder sind USA, Grossbritannien, Frankreich, Russland (früher UdSSR) und China. Jedes hat ein Vetorecht. Dazu kommen zehn nichtständige Mitglieder, die für zwei Jahre gewählt werden.'
    },
    {
      id: 'q3',
      ziel: 2,
      type: 'single',
      prompt: 'Welche Aussage über den Aufbau der UNO ist richtig?',
      options: [
        'Die Generalversammlung hat 193 Mitglieder; jeder Staat hat eine Stimme.',
        'Der Sicherheitsrat besteht aus fünf Mitgliedern, die alle ein Vetorecht haben.',
        'Der Generalsekretär wird direkt vom Sicherheitsrat gewählt.',
        'Die UNO hat eine eigene Armee und kann Staaten zum Krieg zwingen.'
      ],
      correct: 0,
      explanation:
        'In der Generalversammlung sitzen alle 193 Staaten mit je einer Stimme. Der Sicherheitsrat hat 15 Mitglieder: 5 ständige mit Veto und 10 nichtständige für zwei Jahre. Der Generalsekretär wird von der Generalversammlung auf Vorschlag des Sicherheitsrats gewählt. Die UNO hat keine eigene Armee; Mitgliedstaaten stellen Blauhelme.'
    },
    {
      id: 'q4',
      ziel: 3,
      type: 'single',
      prompt: 'Warum setzten die USA die Atombombe auf Hiroshima ein?',
      options: [
        'Um Japan schnell zur Kapitulation zu zwingen und eine verlustreiche Invasion zu vermeiden; die neue Waffe sollte ihre Wirkung zeigen.',
        'Um die Sowjetunion an der Invasion Japans zu hindern und Deutschland zu bestrafen.',
        'Weil Japan bereits kapituliert hatte und die USA die Bombe testen wollten.',
        'Weil die UNO den Einsatz von Atomwaffen gegen Japan beschlossen hatte.'
      ],
      correct: 0,
      explanation:
        'Die USA fürchteten bei einer Invasion Japans hunderttausende eigene Tote und wollten den Krieg schnell beenden. Zugleich demonstrierte die Bombe die neue Macht. Die Abwürfe sind historisch umstritten: Auch der Kriegseintritt der UdSSR und die Schwäche Japans spielten eine Rolle.'
    },
    {
      id: 'q5',
      ziel: 3,
      type: 'single',
      prompt: 'Welche Folge hatte Hiroshima für die Menschheit?',
      options: [
        'Das Atomzeitalter begann: Es folgten Wettrüsten, Abschreckung und eine bis heute bestehende nukleare Bedrohung.',
        'Atomwaffen wurden sofort weltweit verboten und vollständig abgeschafft.',
        'Nur Hiroshima wurde getroffen; Nagasaki blieb verschont.',
        'Die USA verloren sofort ihre Vormachtstellung.'
      ],
      correct: 0,
      explanation:
        'Hiroshima (6. August 1945) und Nagasaki (9. August 1945) trugen zum Kriegsende bei und begannen das Atomzeitalter. Die UdSSR testete 1949 ihre erste Atombombe, weitere Staaten folgten. Heute gibt es rund 12\'200 Atomwaffen; seit 1945 wurde keine mehr im Krieg eingesetzt.'
    },
    {
      id: 'q6',
      ziel: 4,
      type: 'single',
      prompt: 'Was bedeutet «Gleichgewicht des Schreckens»?',
      options: [
        'Beide Supermächte konnten die andere auch nach einem Erstschlag vernichten; deshalb traute sich keine Seite anzugreifen.',
        'Die USA und die UdSSR teilten ihre Atomwaffen und griffen gemeinsam andere Staaten an.',
        'Atomwaffen waren so schwach, dass sie kaum Schaden anrichteten.',
        'Die UNO verbot allen Staaten Atomwaffen; deshalb gab es keinen Krieg.'
      ],
      correct: 0,
      explanation:
        'Das Gleichgewicht beruhte auf Abschreckung: Wer zuerst schiesst, wird selbst vernichtet. Deshalb griff keine Supermacht direkt an. Der Frieden beruhte auf Angst – Stellvertreterkriege wie in Korea und Vietnam gingen weiter.'
    },
    {
      id: 'q7',
      ziel: 4,
      type: 'multi',
      prompt: 'Welche Aussagen beschreiben den Kalten Krieg?',
      hint: 'Mehrere Antworten sind richtig.',
      options: [
        'Die USA und die UdSSR führten einen direkten Krieg mit ihren Armeen gegeneinander.',
        'Es gab ein Wettrüsten mit Atomwaffen und einen Wettlauf ins All.',
        'Konflikte wurden über Stellvertreterkriege ausgetragen, zum Beispiel in Korea und Vietnam.',
        'Die Welt war in zwei Blöcke geteilt: NATO im Westen, Warschauer Pakt im Osten.',
        'Die UNO trat aus Protest gegen den Kalten Krieg aus.'
      ],
      correct: [1, 2, 3],
      explanation:
        'Der Kalte Krieg war kein direkter Krieg zwischen den Supermächten. Stattdessen gab es Wettrüsten, Propaganda, Spionage, Bündnisse und Stellvertreterkriege. Die NATO entstand 1949, der Warschauer Pakt 1955.'
    },
    {
      id: 'q8',
      ziel: 5,
      type: 'single',
      prompt: 'Welche Aussage verbindet den Mauerbau mit dem Mauerfall richtig?',
      options: [
        'Die DDR baute die Mauer, um die Flucht in den Westen zu stoppen. Sie fiel 1989, als die Proteste zunahmen und Gorbatschow auf sowjetische Gewalt verzichtete.',
        'Der Westen baute die Mauer, um die DDR zu isolieren. Sie fiel nach dem Beitritt der DDR zur NATO.',
        'Die Mauer war ein Symbol der Entspannung. Die UNO baute sie 1989 ab.',
        'Die Mauer wurde 1945 gebaut und 1961 wieder abgerissen.'
      ],
      correct: 0,
      explanation:
        'Am 13. August 1961 riegelte die DDR die Grenze ab, um die Massenflucht zu stoppen. Gorbatschows Reformen (Glasnost, Perestroika) und der Verzicht auf sowjetische Gewalt ermutigten die Proteste. Am 9. November 1989 fiel die Mauer; am 3. Oktober 1990 wurde Deutschland wiedervereinigt.'
    },
    {
      id: 'q9',
      ziel: 6,
      type: 'single',
      prompt: 'Wie wurde die Kubakrise 1962 gelöst?',
      options: [
        'Durch eine Seeblockade und geheime Verhandlungen: Die UdSSR zog die Raketen ab, die USA versprachen, Kuba nicht anzugreifen, und zogen heimlich Raketen aus der Türkei ab.',
        'Die USA besetzten Kuba und zerstörten die Raketen mit einem Atomangriff.',
        'Die UNO zwang beide Seiten mit Blauhelmen zum Abzug.',
        'Die UdSSR durfte die Raketen behalten, weil die USA nachgaben.'
      ],
      correct: 0,
      explanation:
        '13 Tage lang stand die Welt am Rand des Atomkriegs. Die USA verhängten eine Seeblockade und verhandelten geheim. Der Kompromiss: UdSSR-Raketen raus aus Kuba, US-Versprechen der Nicht-Invasion, geheimer Abzug der US-Jupiter-Raketen aus der Türkei. 1963 folgten der «heisse Draht» und ein begrenzter Atomteststopp-Vertrag.'
    },
    {
      id: 'q10',
      ziel: 7,
      type: 'order',
      prompt: 'Bringe die Ereignisse in die richtige zeitliche Reihenfolge – von früh nach spät.',
      hint: 'Klicke die Ereignisse nacheinander an. Mit «Auswahl zurücksetzen» kannst du neu beginnen.',
      items: [
        'Ungarn-Aufstand',
        'Sputnik 1',
        'Mauerbau in Berlin',
        'Kubakrise',
        'Mauerfall',
        'Auflösung der UdSSR'
      ],
      explanation:
        '1956 Ungarn-Aufstand, 1957 Sputnik 1, 1961 Mauerbau, 1962 Kubakrise, 1989 Mauerfall, 1991 Auflösung der UdSSR. Weitere wichtige Daten: 1968 Prager Frühling, 1975 Helsinki-Abschlussakte, 1979 Afghanistan, 1985 Gorbatschow, 1987 INF-Vertrag.'
    },
    {
      id: 'q11',
      ziel: 8,
      type: 'single',
      prompt: 'Wie hängen Entkolonialisierung und Nord-Süd-Konflikt zusammen?',
      options: [
        'Kolonien wurden politisch unabhängig; viele blieben aber wirtschaftlich von den ehemaligen Kolonialmächten abhängig – daraus entstand der Nord-Süd-Konflikt.',
        'Entkolonialisierung bedeutet, dass Kolonialmächte neue Kolonien eroberten; der Nord-Süd-Konflikt ist ein Krieg am Nordpol.',
        'Alle afrikanischen Staaten wurden 1945 unabhängig; deshalb gibt es keinen Nord-Süd-Konflikt.',
        'Die UNO verbot 1945 alle Kolonien; mit der UNO-Gründung endete der Nord-Süd-Konflikt.'
      ],
      correct: 0,
      explanation:
        'Entkolonialisierung heisst: Kolonien werden politisch unabhängig, z. B. Indien/Pakistan 1947, Ghana 1957, «Afrika-Jahr» 1960, Algerien 1962. Viele neue Staaten blieben wirtschaftlich abhängig: Rohstoffe gegen Industriegüter, Schulden, ungleicher Handel. Daraus entstand der Nord-Süd-Konflikt zwischen reichem Norden und ärmerem Süden.'
    },
    {
      id: 'q12',
      ziel: 9,
      type: 'multi',
      prompt: 'Welche Aussagen zur Schweiz im Kalten Krieg sind richtig?',
      hint: 'Mehrere Antworten sind richtig.',
      options: [
        'Die Schweiz verfolgte eine bewaffnete Neutralität und baute Bunker sowie Réduit-Anlagen.',
        'Die Schweiz war Gründungsmitglied der NATO.',
        'Die Fichenaffäre zeigte, dass die Bundespolizei Hunderttausende Menschen und Organisationen überwachte.',
        'Genf war ein wichtiger Ort für internationale Verhandlungen und UNO-Organisationen.',
        'Die Schweiz trat 1945 der UNO bei.'
      ],
      correct: [0, 2, 3],
      explanation:
        'Die Schweiz war neutral und weder in der NATO noch im Warschauer Pakt; der UNO trat sie erst 2002 bei. Sie rüstete aber stark auf (Réduit, rund 370\'000 Schutzräume). 1989 wurde die Fichenaffäre bekannt: rund 900\'000 Karteikarten über Menschen und Organisationen. Genf war und ist ein Zentrum der Diplomatie und internationaler Organisationen.'
    },
    {
      id: 'q13',
      ziel: 10,
      type: 'multi',
      prompt: 'Welche beiden Aussagen nennen Risiken der Globalisierung?',
      hint: 'Wähle genau zwei Antworten.',
      options: [
        'Globale Lieferketten können Brüche und Krisen schnell auf andere Länder übertragen.',
        'Menschen erhalten leichter Zugang zu günstigeren Produkten, Wissen und Medikamenten.',
        'Durch weltweite Produktion und Transport steigen Umweltbelastung und Ressourcenverbrauch.',
        'Kultureller Austausch und internationale Wissenschaftskooperation werden gefördert.'
      ],
      correct: [0, 2],
      explanation:
        'Die Aussagen zu günstigeren Produkten und zum kulturellen Austausch sind Chancen. Risiken sind brüchige Lieferketten und die Belastung von Umwelt und Klima; dazu kommt die wachsende Ungleichheit zwischen Gewinnern und Verlierern der Globalisierung.'
    },
    {
      id: 'q14',
      ziel: 11,
      type: 'single',
      prompt: 'Welche Aussage verbindet Motive, Formen und UNHCR korrekt?',
      options: [
        'Motive sind z. B. Krieg und Verfolgung; Formen sind z. B. Binnenflucht oder Flucht ins Ausland; UNHCR schützt und sucht dauerhafte Lösungen.',
        'Binnenflucht ist ein Motiv; Krieg ist eine Form; UNHCR entscheidet über Asyl in der Schweiz.',
        'Motive sind Tourismus und Studium; Formen sind Visum und Asyl; UNHCR führt Friedensmissionen.',
        'Flucht ist immer freiwillig; UNHCR hilft nur bei wirtschaftlicher Migration.'
      ],
      correct: 0,
      explanation:
        'Flucht ist erzwungen; Motive sind Krieg, Verfolgung, Gewalt, Armut und Klima. Formen sind Binnenflucht, Flucht ins Ausland oder Asyl. UNHCR schützt, leistet Nothilfe und sucht drei dauerhafte Lösungen: Rückkehr, Integration, Neuansiedlung. Über Asyl in der Schweiz entscheidet das SEM, nicht der UNHCR.'
    },
    {
      id: 'q15',
      ziel: 12,
      type: 'single',
      prompt: 'Welcher Bezug zwischen 1945 und heute ist richtig?',
      options: [
        'Das UNO-Veto kann bis heute Entscheidungen blockieren; Atomwaffen, Flucht und Klimawandel sind weitere Nachwirkungen der Nachkriegsordnung.',
        'Seit 1945 gibt es keine Kriege und keine Flüchtlinge mehr.',
        'Die UNO hat das Vetorecht 1991 abgeschafft; deshalb ist der Sicherheitsrat heute immer handlungsfähig.',
        'Atomwaffen wurden 1945 verboten; heute gibt es keine mehr.'
      ],
      correct: 0,
      explanation:
        '1945 wirkt nach: Das Veto der fünf ständigen Sicherheitsratsmitglieder blockiert bis heute Entscheidungen. Rund 12\'200 Atomwaffen existieren weiter, über 120 Millionen Menschen sind vertrieben, und der Klimawandel verschärft globale Ungleichheit. Deshalb ist 1945 der Anfang unserer Gegenwart.'
    }
  ];

  /* ---------------------------------------------------------
     Quiz-Logik
     --------------------------------------------------------- */

  const quizStage = $('#quiz-stage');
  const quizResult = $('#quiz-result');
  const quizCounter = $('#quiz-counter');
  const quizScore = $('#quiz-score');
  const quizFill = $('#quiz-progress-fill');
  const quizRestart = $('#quiz-restart');

  let quiz = null;

  function defaultHint(type) {
    if (type === 'multi') return 'Alle richtigen Aussagen auswählen.';
    if (type === 'order') return 'Klicke die Ereignisse in der richtigen Reihenfolge an.';
    return 'Eine Antwort auswählen.';
  }

  function questionTypeLabel(type) {
    if (type === 'multi') return 'Mehrere Antworten';
    if (type === 'order') return 'Reihenfolge';
    return 'Eine Antwort';
  }

  function updateQuizMeta() {
    if (!quiz) return;
    const total = quiz.questions.length;
    const answeredCorrect = quiz.answers.filter(function (answer) {
      return answer.correct;
    }).length;
    const position = Math.min(quiz.index + 1, total);

    if (quizCounter) quizCounter.textContent = 'Frage ' + position + ' von ' + total;
    if (quizScore) quizScore.textContent = answeredCorrect + ' richtig';
    if (quizFill) {
      const ratio = quiz.checked ? position / total : quiz.index / total;
      quizFill.style.width = String(Math.round(ratio * 100)) + '%';
    }
  }

  function orderItems(q) {
    return q.items.map(function (label, index) {
      return { id: index, label: label, correct: false };
    });
  }

  function renderOrderUI() {
    if (!quiz) return;
    const q = quiz.questions[quiz.index];
    const chosenEl = $('#order-chosen');
    const poolEl = $('#order-pool');
    if (!chosenEl || !poolEl) return;

    if (quiz.orderChosen.length === 0) {
      chosenEl.innerHTML = '<span class="order-empty">Noch nichts ausgewählt.</span>';
    } else {
      chosenEl.innerHTML = quiz.orderChosen.map(function (item, position) {
        let extraClass = '';
        if (quiz.checked) extraClass = item.correct ? ' is-correct' : ' is-wrong';
        return (
          '<span class="order-picked' + extraClass + '">' +
          '<span>' + (position + 1) + '</span>' +
          escapeHtml(item.label) +
          '</span>'
        );
      }).join('');
    }

    poolEl.hidden = quiz.checked;
    poolEl.innerHTML = quiz.orderAvailable.map(function (item) {
      return (
        '<button type="button" class="order-token" data-order-id="' + item.id + '"' +
        (quiz.checked ? ' disabled' : '') + '>' +
        escapeHtml(item.label) +
        '</button>'
      );
    }).join('');

    if (quiz.checked) {
      const tools = $('.order-tools');
      if (tools) tools.hidden = true;
    }
  }

  function questionMarkup(q) {
    const typeLabel = questionTypeLabel(q.type);
    const hintText = q.hint || defaultHint(q.type);
    let body = '';

    if (q.type === 'single' || q.type === 'multi') {
      const inputType = q.type === 'single' ? 'radio' : 'checkbox';
      const optionClass = q.type === 'multi' ? ' option--multi' : '';
      body =
        '<fieldset class="options" aria-describedby="answer-hint">' +
        '<legend class="sr-only">' +
        (q.type === 'single' ? 'Wähle eine Antwort' : 'Wähle die zutreffenden Antworten') +
        '</legend>' +
        q.options.map(function (option, index) {
          return (
            '<label class="option' + optionClass + '" data-option="' + index + '">' +
            '<input type="' + inputType + '" name="answer" value="' + index + '">' +
            '<span class="option-marker" aria-hidden="true"></span>' +
            '<span class="option-text">' + escapeHtml(option) + '</span>' +
            '<span class="option-status" aria-hidden="true"></span>' +
            '</label>'
          );
        }).join('') +
        '</fieldset>';
    } else {
      body =
        '<div class="order-area">' +
        '<p class="order-label" id="answer-hint-label">Deine Reihenfolge</p>' +
        '<div id="order-chosen" class="order-chosen" aria-live="polite"></div>' +
        '<p class="order-label">Ereignisse</p>' +
        '<div id="order-pool" class="order-pool"></div>' +
        '<div class="order-tools">' +
        '<button type="button" class="text-button" id="order-reset">Auswahl zurücksetzen</button>' +
        '</div>' +
        '</div>';
    }

    return (
      '<div class="question">' +
      '<div class="question-meta">' +
      '<span class="eyebrow">Lernziel ' + String(q.ziel).padStart(2, '0') + '</span>' +
      '<span class="question-kind">' + typeLabel + '</span>' +
      '</div>' +
      '<h3 id="quiz-question-heading" tabindex="-1">' + escapeHtml(q.prompt) + '</h3>' +
      '<form id="quiz-form" novalidate>' +
      body +
      '<div class="question-actions">' +
      '<p class="question-hint" id="answer-hint">' + escapeHtml(hintText) + '</p>' +
      '<button class="button check-button" type="submit" id="check-answer" disabled>Antwort prüfen</button>' +
      '</div>' +
      '</form>' +
      '<div id="answer-feedback" class="feedback" hidden></div>' +
      '<div class="next-row" id="next-row" hidden>' +
      '<button class="button" type="button" id="next-question">Nächste Frage →</button>' +
      '</div>' +
      '</div>'
    );
  }

  function updateCheckButton() {
    if (!quiz) return;
    const button = $('#check-answer');
    if (!button) return;
    const q = quiz.questions[quiz.index];
    let ready = false;

    if (q.type === 'single') ready = quiz.selected.length === 1;
    else if (q.type === 'multi') ready = quiz.selected.length > 0;
    else ready = quiz.orderChosen.length === q.items.length;

    button.disabled = !ready || quiz.checked;
  }

  function renderQuestion(focusHeading) {
    if (!quiz || !quizStage) return;
    const q = quiz.questions[quiz.index];

    quiz.checked = false;
    quiz.selected = [];
    quiz.orderChosen = [];
    quiz.orderAvailable = [];
    if (q.type === 'order') {
      quiz.orderShuffled = shuffle(orderItems(q));
      quiz.orderAvailable = shuffle(quiz.orderShuffled);
    }

    quizStage.hidden = false;
    quizStage.innerHTML = questionMarkup(q);

    if (q.type === 'order') renderOrderUI();
    updateCheckButton();
    updateQuizMeta();

    if (focusHeading) {
      const heading = $('#quiz-question-heading');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  function scrollQuizTarget(target) {
    if (!target || typeof target.scrollIntoView !== 'function') return;
    target.scrollIntoView({
      block: 'start',
      inline: 'nearest',
      behavior: 'auto'
    });
  }

  function startQuiz(questions, options) {
    if (!quizStage || !quizResult) return;
    const settings = options || {};
    const selectedQuestions = questions && questions.length ? questions : quizData;

    quiz = {
      questions: selectedQuestions.slice(),
      index: 0,
      answers: [],
      checked: false,
      selected: [],
      orderShuffled: [],
      orderChosen: [],
      orderAvailable: []
    };

    quizResult.hidden = true;
    quizResult.innerHTML = '';
    quizStage.hidden = false;
    quizStage.innerHTML = '';
    if (quizRestart) quizRestart.textContent = 'Neu starten';

    renderQuestion(true);
    if (settings.scroll !== false) scrollQuizTarget($('.quiz-shell'));
    announce('Test gestartet. ' + quiz.questions.length + ' Fragen.');
  }

  function ensureQuiz() {
    if (!quiz) startQuiz(quizData, { scroll: false });
  }

  function markOptions(q) {
    const correctSet = new Set(q.type === 'multi' ? q.correct : [q.correct]);

    $$('.option', quizStage).forEach(function (optionEl) {
      const index = Number(optionEl.dataset.option);
      const input = $('input', optionEl);
      const selected = Boolean(input && input.checked);
      const shouldBeCorrect = correctSet.has(index);

      optionEl.classList.toggle('is-correct', shouldBeCorrect);
      optionEl.classList.toggle('is-wrong', selected && !shouldBeCorrect);

      const status = $('.option-status', optionEl);
      if (status) {
        if (shouldBeCorrect) status.textContent = selected ? 'Richtig' : 'Richtige Antwort';
        else if (selected) status.textContent = 'Falsch';
      }

      if (input) input.disabled = true;
    });
  }

  function checkAnswer() {
    if (!quiz || quiz.checked) return;
    const q = quiz.questions[quiz.index];
    let isCorrect = false;

    if (q.type === 'single') {
      isCorrect = quiz.selected.length === 1 && quiz.selected[0] === q.correct;
    } else if (q.type === 'multi') {
      const chosen = quiz.selected.slice().sort(function (a, b) { return a - b; });
      const expected = q.correct.slice().sort(function (a, b) { return a - b; });
      isCorrect = chosen.length === expected.length && chosen.every(function (value, index) {
        return value === expected[index];
      });
    } else {
      isCorrect =
        quiz.orderChosen.length === q.items.length &&
        quiz.orderChosen.every(function (item, index) { return item.id === index; });
      quiz.orderChosen.forEach(function (item, index) {
        item.correct = item.id === index;
      });
    }

    quiz.checked = true;
    quiz.answers.push({
      question: q,
      correct: isCorrect,
      selected: quiz.selected.slice(),
      order: quiz.orderChosen.map(function (item) { return item.id; })
    });

    if (q.type === 'order') renderOrderUI();
    else markOptions(q);

    const checkButton = $('#check-answer');
    if (checkButton) checkButton.hidden = true;
    const hint = $('#answer-hint');
    if (hint) hint.hidden = true;

    const feedback = $('#answer-feedback');
    const nextRow = $('#next-row');
    const nextButton = $('#next-question');
    const isLast = quiz.index === quiz.questions.length - 1;

    if (feedback) {
      const sequence =
        q.type === 'order' && !isCorrect
          ? '<div class="correct-sequence"><strong>Richtige Reihenfolge:</strong> ' +
            escapeHtml(q.items.join(' → ')) + '</div>'
          : '';
      const extraNote =
        q.type === 'multi' && !isCorrect && quiz.selected.length < q.correct.length
          ? '<p>Du hast nicht alle richtigen Aussagen ausgewählt.</p>'
          : '';

      feedback.className = 'feedback ' + (isCorrect ? 'is-correct' : 'is-wrong');
      feedback.innerHTML =
        '<div class="feedback-icon" aria-hidden="true">' + (isCorrect ? '✓' : '!') + '</div>' +
        '<div>' +
        '<h4 tabindex="-1">' + (isCorrect ? 'Richtig.' : 'Leider falsch.') + '</h4>' +
        '<p>' + escapeHtml(q.explanation) + '</p>' +
        extraNote +
        sequence +
        '<a class="feedback-link" href="#ziel-' + q.ziel + '">Lernziel ' + q.ziel + ' noch einmal ansehen →</a>' +
        '</div>';
      feedback.hidden = false;
    }

    if (nextButton) nextButton.textContent = isLast ? 'Ergebnis ansehen →' : 'Nächste Frage →';
    if (nextRow) nextRow.hidden = false;

    updateQuizMeta();
    announce((isCorrect ? 'Richtig. ' : 'Leider falsch. ') + q.explanation);

    const feedbackHeading = feedback ? $('h4', feedback) : null;
    if (feedbackHeading) feedbackHeading.focus();
  }

  function showResults() {
    if (!quiz || !quizStage || !quizResult) return;
    const total = quiz.questions.length;
    const score = quiz.answers.filter(function (answer) { return answer.correct; }).length;
    const percent = total ? Math.round((score / total) * 100) : 0;
    const wrong = quiz.answers.filter(function (answer) { return !answer.correct; });

    let title = 'Nochmals durchgehen.';
    let text = 'Starte mit den Lernzielen, lies die Merksätze und schau dir die Schaubilder an. Danach den Test wiederholen.';
    if (percent >= 87) {
      title = 'Prüfungsreif.';
      text = 'Du kennst die wichtigsten Zusammenhänge und kannst sie erklären. Wiederhole höchstens noch die offenen Punkte.';
    } else if (percent >= 67) {
      title = 'Gute Basis.';
      text = 'Die meisten Lernziele sitzen. Schau dir die falschen Fragen noch einmal an und teste dich erneut.';
    } else if (percent >= 40) {
      title = 'Noch Lücken.';
      text = 'Die Grundlagen sind da, aber einige Lernziele musst du nochmals lesen und mit eigenen Worten erklären.';
    }

    quizStage.hidden = true;
    quizStage.innerHTML = '';
    quizResult.hidden = false;
    if (quizCounter) quizCounter.textContent = 'Test abgeschlossen';
    if (quizScore) quizScore.textContent = score + ' von ' + total + ' richtig';
    if (quizFill) quizFill.style.width = '100%';
    if (quizRestart) quizRestart.textContent = 'Test wiederholen';

    const wrongHtml = wrong.length
      ? '<div class="result-list">' +
        '<h4>Das solltest du noch wiederholen</h4>' +
        '<ul>' +
        wrong.map(function (answer) {
          const q = answer.question;
          return (
            '<li><a href="#ziel-' + q.ziel + '">Lernziel ' + q.ziel + ': ' +
            escapeHtml(q.prompt) + '</a></li>'
          );
        }).join('') +
        '</ul>' +
        '</div>'
      : '';

    quizResult.innerHTML =
      '<div class="result">' +
      '<div class="result-card">' +
      '<div class="result-score"><strong>' + score + '/' + total + '</strong><span>' + percent + ' % richtig</span></div>' +
      '<div class="result-copy">' +
      '<p class="eyebrow">Dein Ergebnis</p>' +
      '<h3 class="result-title" id="result-title" tabindex="-1">' + title + '</h3>' +
      '<p>' + text + '</p>' +
      '<div class="result-meter" aria-hidden="true"><span style="width:' + percent + '%"></span></div>' +
      '</div>' +
      '</div>' +
      wrongHtml +
      '<div class="result-actions">' +
      (wrong.length ? '<button class="button" type="button" id="retry-wrong">Nur falsche Fragen üben</button>' : '') +
      '<button class="button' + (wrong.length ? ' button--ghost' : '') + '" type="button" id="retry-all">Test wiederholen</button>' +
      '<a class="button button--ghost" href="#ziel-1">Zu den Lernzielen</a>' +
      '</div>' +
      '</div>';

    const resultTitle = $('#result-title');
    if (resultTitle) resultTitle.focus();
    scrollQuizTarget($('.quiz-shell'));
    announce('Test beendet: ' + score + ' von ' + total + ' richtig.');
  }

  function nextQuestion() {
    if (!quiz) return;
    if (quiz.index < quiz.questions.length - 1) {
      quiz.index += 1;
      renderQuestion(true);
      scrollQuizTarget($('.quiz-shell'));
    } else {
      showResults();
    }
  }

  function handleQuizChange(event) {
    if (!quiz || quiz.checked) return;
    const input = event.target.closest ? event.target.closest('input[name="answer"]') : null;
    if (!input) return;
    const q = quiz.questions[quiz.index];
    const value = Number(input.value);

    if (q.type === 'single') {
      quiz.selected = [value];
    } else {
      const selectedSet = new Set(quiz.selected);
      if (input.checked) selectedSet.add(value);
      else selectedSet.delete(value);
      quiz.selected = Array.from(selectedSet);
    }
    updateCheckButton();
  }

  function handleQuizSubmit(event) {
    const form = event.target.closest ? event.target.closest('#quiz-form') : null;
    if (!form) return;
    event.preventDefault();
    const checkButton = $('#check-answer');
    if (!quiz || quiz.checked || (checkButton && checkButton.disabled)) return;
    checkAnswer();
  }

  function handleQuizStageClick(event) {
    if (!quiz) return;

    const nextButton = event.target.closest('#next-question');
    if (nextButton) {
      nextQuestion();
      return;
    }

    const token = event.target.closest('.order-token');
    if (token) {
      if (quiz.checked) return;
      const id = Number(token.dataset.orderId);
      const index = quiz.orderAvailable.findIndex(function (item) { return item.id === id; });
      if (index === -1) return;
      const chosen = quiz.orderAvailable.splice(index, 1)[0];
      quiz.orderChosen.push(chosen);
      renderOrderUI();
      updateCheckButton();

      const nextToken = $('#order-pool .order-token');
      if (nextToken) nextToken.focus();
      else {
        const checkButton = $('#check-answer');
        if (checkButton && !checkButton.disabled) checkButton.focus();
      }
      return;
    }

    const resetButton = event.target.closest('#order-reset');
    if (resetButton) {
      if (quiz.checked) return;
      quiz.orderChosen = [];
      quiz.orderAvailable = shuffle(quiz.orderShuffled);
      renderOrderUI();
      updateCheckButton();
      const firstToken = $('#order-pool .order-token');
      if (firstToken) firstToken.focus();
    }
  }

  function handleQuizClick(event) {
    if (event.target.closest('#quiz-restart')) {
      startQuiz(quizData);
      return;
    }

    if (event.target.closest('#retry-all')) {
      startQuiz(quizData);
      return;
    }

    const retryWrong = event.target.closest('#retry-wrong');
    if (retryWrong && quiz) {
      const wrongQuestions = quiz.answers
        .filter(function (answer) { return !answer.correct; })
        .map(function (answer) { return answer.question; });
      if (wrongQuestions.length) startQuiz(wrongQuestions);
    }
  }

  function initQuiz() {
    if (!quizStage || !quizResult) return;
    quizStage.addEventListener('change', handleQuizChange);
    quizStage.addEventListener('submit', handleQuizSubmit);
    quizStage.addEventListener('click', handleQuizStageClick);

    const quizSection = $('#test');
    if (quizSection) quizSection.addEventListener('click', handleQuizClick);
  }

  /* ---------------------------------------------------------
     Navigation zwischen Lernzielen und Test
     --------------------------------------------------------- */

  const views = new Map();
  $$('.lesson').forEach(function (lesson) {
    views.set(lesson.id, lesson);
  });
  const quizSection = $('#test');
  if (quizSection) views.set('test', quizSection);

  let currentView = DEFAULT_VIEW;

  function getHashView() {
    const raw = window.location.hash.replace(/^#/, '');
    try {
      return decodeURIComponent(raw);
    } catch (error) {
      return raw;
    }
  }

  function normalizeView(id) {
    return views.has(id) ? id : DEFAULT_VIEW;
  }

  function syncActiveLinks(viewId) {
    $$('[data-view]').forEach(function (link) {
      const active = link.getAttribute('data-view') === viewId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function activateView(id, options) {
    const settings = options || {};
    const viewId = normalizeView(id);

    views.forEach(function (view, key) {
      view.hidden = key !== viewId;
    });
    currentView = viewId;
    syncActiveLinks(viewId);
    document.body.dataset.view = viewId;

    if (settings.push && window.location.hash !== '#' + viewId) {
      try {
        window.history.pushState({ view: viewId }, '', '#' + viewId);
      } catch (error) {
        window.location.hash = viewId;
      }
    }

    if (viewId === 'test') ensureQuiz();

    if (settings.focus) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      const heading = $('h2', views.get(viewId));
      if (heading) {
        if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
      }
    }

    const activeMobileLink = $('.mobile-nav a.is-active');
    const mobileNav = activeMobileLink ? activeMobileLink.closest('.mobile-nav') : null;
    if (mobileNav && mobileNav.getClientRects().length) {
      const navRect = mobileNav.getBoundingClientRect();
      const linkRect = activeMobileLink.getBoundingClientRect();
      const targetLeft =
        mobileNav.scrollLeft +
        (linkRect.left - navRect.left) -
        (navRect.width - linkRect.width) / 2;
      if (typeof mobileNav.scrollTo === 'function') {
        mobileNav.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      } else {
        mobileNav.scrollLeft = Math.max(0, targetLeft);
      }
    }
  }

  function initNavigation() {
    document.addEventListener('click', function (event) {
      const link = event.target.closest ? event.target.closest('a[href]') : null;
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      const id = href.slice(1);
      if (!views.has(id)) return;
      event.preventDefault();
      activateView(id, { push: true, focus: true });
    });

    window.addEventListener('popstate', function () {
      activateView(getHashView(), { focus: false });
    });

    window.addEventListener('hashchange', function () {
      const id = getHashView();
      if (id !== currentView) activateView(id, { focus: false });
    });

    activateView(getHashView(), { focus: false });
  }

  function init() {
    initProgress();
    initQuiz();
    initNavigation();

    const printButton = $('#print-button');
    if (printButton) {
      printButton.addEventListener('click', function () {
        window.print();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
