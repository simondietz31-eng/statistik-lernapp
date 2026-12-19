const UBST_CHAPTER5_TOPICS = [
  {
    id: "ubst-steuersaetze-tariftypen",
    chapter: 5,
    order: 1,
    title: "Grenz- und Durchschnittssteuersatz, Tariftypen",
    icon: "📈",
    summary: "Was Grenz- und Durchschnittssteuersatz aussagen, welcher für Entscheidungen relevant ist, und welche Tariftypen und „Leitplanken“ es gibt.",
    explanation: [
      { type: "p", text: "Für die Analyse eines Steuertarifs T(x) – Steuerschuld in Abhängigkeit vom zu versteuernden Einkommen x – unterscheidet man zwei Steuersätze:" },
      { type: "p", text: "Der Durchschnittssteuersatz gibt die Gesamtsteuerlast relativ zum Gesamteinkommen an:" },
      { type: "formula", tex: "\\bar{s}(x) = \\frac{T(x)}{x}" },
      { type: "p", text: "Der Grenzsteuersatz gibt an, wie viel Steuer auf den nächsten hinzuverdienten Euro entfällt:" },
      { type: "formula", tex: "s'(x) = \\frac{dT(x)}{dx} \\approx \\frac{\\Delta T}{\\Delta x}" },
      { type: "p", text: "Für Entscheidungen (zusätzliche Arbeit, Investition, Betriebsausgabe) ist in der Regel der Grenzsteuersatz maßgeblich, weil er zeigt, wie sich die Steuer durch die Entscheidung verändert. Der Durchschnittssteuersatz beschreibt dagegen die Gesamtbelastung." },
      { type: "p", text: "Tariftypen:" },
      { type: "list", items: [
        "Proportionaler Tarif: einheitlicher Grenzsteuersatz ohne Freibetrag; Grenz- und Durchschnittssteuersatz sind gleich. Beispiele: Körperschaftsteuer (15 %), Abgeltungsteuer auf private Kapitaleinkünfte (25 %, wenn man den Sparer-Pauschbetrag vernachlässigt).",
        "Indirekt progressiver Tarif: einheitlicher Grenzsteuersatz mit Freibetrag. Der Durchschnittssteuersatz steigt mit dem Einkommen und nähert sich dem Grenzsteuersatz an.",
        "Direkt progressiver Tarif: steigender Grenzsteuersatz. Beispiel: Einkommensteuer auf das „Normaleinkommen“ natürlicher Personen (Freibetrag und ansteigender Grenzsteuersatz)."
      ]},
      { type: "p", text: "Bei der Tarifgestaltung sind „Leitplanken“ zu beachten:" },
      { type: "list", items: [
        "Vorgabe des BVerfG zum Existenzminimum: Das Existenzminimum muss steuerfrei bleiben → Grundfreibetrag (2026: 12.348 €).",
        "Frühere Vorgabe des BVerfG („Halbteilungsgrundsatz“): Die Gesamtbelastung sollte in der Nähe einer hälftigen Teilung zwischen privater und öffentlicher Hand bleiben (rund 50 %). Das BVerfG hat diesen Grundsatz später relativiert.",
        "Vorgabe des internationalen Steuersatzwettbewerbs: Der Spitzensteuersatz muss „konkurrenzfähig“ sein."
      ]},
      { type: "p", text: "Außerdem gilt das Übermaßverbot als Besteuerungsgrundsatz." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ihr zu versteuerndes Einkommen beträgt 77.000 €, Ihre Einkommensteuer 21.204 €. (a) Bestimmen Sie Grenz- und Durchschnittssteuersatz (Tarif 2026). (b) Sie können entweder (A) 10.000 € zu einer steuerfreien Rendite von 6,5 % oder (B) 10.000 € zu einer voll steuerpflichtigen Rendite von 10 % anlegen. Wofür entscheiden Sie sich auf Basis des Grenz- bzw. des Durchschnittssteuersatzes? (Annahme: Der auf volle Prozentpunkte gerundete Durchschnittssteuersatz ändert sich durch das Zusatzeinkommen nicht.) Welche Entscheidungsgrundlage ist richtig?",
        solution: [
          { type: "p", text: "(a) Bei 77.000 € liegt man in der ersten oberen Proportionalzone (69.879–277.825 €) mit T(x) = 0,42 · x − 11.135,63. Grenzsteuersatz: 42 %." },
          { type: "formula", tex: "\\bar{s} = \\frac{21.204}{77.000} \\approx 27{,}5\\,\\% \\approx 28\\,\\%" },
          { type: "p", text: "(b) Zinsertrag A: 650 € steuerfrei. Zinsertrag B vor Steuern: 1.000 €." },
          { type: "list", items: [
            "Mit Grenzsteuersatz: B nach Steuern = 1.000 · (1 − 0,42) = 580 € < 650 € → Entscheidung für A.",
            "Mit Durchschnittssteuersatz: B nach Steuern = 1.000 · (1 − 0,28) = 720 € > 650 € → Entscheidung für B."
          ]},
          { type: "p", text: "Richtig ist der Grenzsteuersatz: Die zusätzlichen 1.000 € Zinsen erhöhen die Steuer tatsächlich um 420 € (Tarif im Bereich linear mit 42 %), nicht um 280 €. Wer mit dem Durchschnittssteuersatz rechnet, unterschätzt die Steuer auf das Zusatzeinkommen und wählt hier die schlechtere Alternative B." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Staat erhebt eine Einkommensteuer mit einem Freibetrag von 10.000 € und einem einheitlichen Grenzsteuersatz von 30 % auf das darüber liegende Einkommen. Berechnen Sie den Durchschnittssteuersatz bei 20.000 €, 50.000 € und 200.000 €. Um welchen Tariftyp handelt es sich?",
        solution: [
          { type: "formula", tex: "20.000: \\; \\frac{0{,}3 \\cdot 10.000}{20.000} = 15\\,\\%" },
          { type: "formula", tex: "50.000: \\; \\frac{0{,}3 \\cdot 40.000}{50.000} = 24\\,\\%" },
          { type: "formula", tex: "200.000: \\; \\frac{0{,}3 \\cdot 190.000}{200.000} = 28{,}5\\,\\%" },
          { type: "p", text: "Der Grenzsteuersatz ist konstant (30 %), der Durchschnittssteuersatz steigt mit dem Einkommen und nähert sich 30 % an. Es handelt sich um einen indirekt progressiven Tarif (Flat Tax mit Freibetrag)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was gibt der Grenzsteuersatz an?", options: ["Die Gesamtsteuer im Verhältnis zum gesamten zu versteuernden Einkommen", "Die Steuer auf den nächsten zusätzlich verdienten Euro", "Den höchsten gesetzlichen Steuersatz", "Die Steuer an der Grenze zum Ausland"], correctIndex: 1, explanation: "Der Grenzsteuersatz s'(x) = dT/dx misst die Steuerbelastung des letzten bzw. nächsten Euros Einkommen. Das Verhältnis Gesamtsteuer zu Gesamteinkommen ist der Durchschnittssteuersatz." },
      { id: "q2", question: "Welcher Steuersatz ist für Entscheidungen (z. B. über eine zusätzliche Investition) in der Regel maßgeblich?", options: ["Der Durchschnittssteuersatz", "Der Grenzsteuersatz", "Der Spitzensteuersatz von 45 %", "Der Eingangssteuersatz von 14 %"], correctIndex: 1, explanation: "Eine Entscheidung verändert das Einkommen am Rand. Wie stark sich die Steuer dadurch ändert, zeigt der Grenzsteuersatz – nicht der Durchschnitt über das gesamte Einkommen." },
      { id: "q3", question: "Was kennzeichnet einen indirekt progressiven Tarif?", options: ["Steigender Grenzsteuersatz ohne Freibetrag", "Einheitlicher Grenzsteuersatz mit Freibetrag", "Einheitlicher Grenzsteuersatz ohne Freibetrag", "Sinkender Grenzsteuersatz"], correctIndex: 1, explanation: "Durch den Freibetrag steigt der Durchschnittssteuersatz mit dem Einkommen, obwohl der Grenzsteuersatz konstant bleibt – die Progression entsteht „indirekt“." },
      { id: "q4", question: "Bei welchem Tarif sind Grenz- und Durchschnittssteuersatz stets gleich?", options: ["Beim direkt progressiven Tarif", "Beim indirekt progressiven Tarif mit Grundfreibetrag", "Beim proportionalen Tarif ohne Freibetrag", "Beim Stufentarif"], correctIndex: 2, explanation: "Ohne Freibetrag und mit konstantem Satz ist T(x) = s · x, also T(x)/x = s = dT/dx. Beispiel: Körperschaftsteuer mit 15 %." },
      { id: "q5", question: "Welche „Leitplanke“ verlangt einen steuerfreien Grundfreibetrag?", options: ["Der internationale Steuersatzwettbewerb um mobile Unternehmen und Fachkräfte", "Der Halbteilungsgrundsatz", "Die Vorgabe des BVerfG zur Steuerfreiheit des Existenzminimums", "Das Rückwirkungsverbot"], correctIndex: 2, explanation: "Nach der Rechtsprechung des BVerfG muss das Existenzminimum steuerfrei bleiben. Das wird durch den Grundfreibetrag (2026: 12.348 €) umgesetzt." },
      { id: "q6", question: "Bei einem zvE von 77.000 € beträgt die Einkommensteuer 21.204 €. Wie hoch ist der Durchschnittssteuersatz ungefähr?", options: ["42 %", "14 %", "35 %", "27,5 %"], correctIndex: 3, explanation: "21.204 / 77.000 ≈ 27,5 %. Der Grenzsteuersatz in diesem Bereich beträgt dagegen 42 %." },
      { id: "q7", question: "Welche Steuer ist ein Beispiel für einen proportionalen Tarif?", options: ["Einkommensteuer nach § 32a EStG", "Körperschaftsteuer mit 15 %", "Erbschaftsteuer", "Solidaritätszuschlag mit Gleitklausel"], correctIndex: 1, explanation: "Die Körperschaftsteuer wird mit einem einheitlichen Satz von 15 % auf das zu versteuernde Einkommen erhoben, ohne Freibetrag für Kapitalgesellschaften." },
      { id: "yn1", type: "yesno", question: "Ist bei einem progressiven Tarif der Grenzsteuersatz in der Regel höher als der Durchschnittssteuersatz?", correctAnswer: true, reasons: ["Ja, weil niedrigere Einkommensteile geringer belastet sind als der letzte Euro.", "Ja, weil der Grenzsteuersatz per Definition immer 45 % beträgt.", "Nein, weil der Durchschnittssteuersatz auch Sonderausgaben enthält.", "Nein, weil beide Sätze bei jedem Tarif identisch sind."], correctReasonIndex: 0, explanation: "Beim progressiven Tarif werden die ersten Einkommensteile (Grundfreibetrag, Eingangszone) niedrig belastet. Der Durchschnitt über das gesamte Einkommen liegt daher unter der Belastung des letzten Euros." }
    ]
  },
  {
    id: "ubst-est-tarif",
    chapter: 5,
    order: 2,
    title: "Der Einkommensteuertarif 2026 (§ 32a EStG)",
    icon: "📊",
    summary: "Die fünf Tarifzonen des Formeltarifs, Berechnung der Einkommensteuer und Verlauf von Grenz- und Durchschnittssteuersatz.",
    explanation: [
      { type: "p", text: "Der deutsche Einkommensteuertarif ist ein Formeltarif mit direkter und indirekter Progression. Für 2026 gilt (§ 32a Abs. 1 EStG):" },
      { type: "list", items: [
        "(1) Nullzone (Grundfreibetrag): zvE bis 12.348 € → Steuer 0 €, Grenzsteuersatz 0 %.",
        "(2) Untere (linear-progressive) Progressionszone: 12.349–17.799 € → Grenzsteuersatz steigt linear von 14 % auf ca. 24 %.",
        "(3) Obere (linear-progressive) Progressionszone: 17.800–69.878 € → Grenzsteuersatz steigt linear von ca. 24 % auf 42 %.",
        "(4) Erste obere Proportionalzone: 69.879–277.825 € → Grenzsteuersatz 42 %.",
        "(5) Zweite obere Proportionalzone („Reichensteuer“): ab 277.826 € → Grenzsteuersatz 45 %."
      ]},
      { type: "p", text: "Steuerformeln (Ergebnis auf volle Euro abrunden):" },
      { type: "formula", tex: "\\text{Zone 2: } T = (914{,}51 \\cdot y + 1.400) \\cdot y, \\quad y = \\frac{zvE - 12.348}{10.000}" },
      { type: "formula", tex: "\\text{Zone 3: } T = (173{,}10 \\cdot z + 2.397) \\cdot z + 1.034{,}87, \\quad z = \\frac{zvE - 17.799}{10.000}" },
      { type: "formula", tex: "\\text{Zone 4: } T = 0{,}42 \\cdot x - 11.135{,}63" },
      { type: "formula", tex: "\\text{Zone 5: } T = 0{,}45 \\cdot x - 19.470{,}38" },
      { type: "p", text: "In den Progressionszonen ist die Steuer quadratisch im Einkommen, der Grenzsteuersatz steigt daher linear (direkte Progression). In den Proportionalzonen ist der Grenzsteuersatz konstant, der Durchschnittssteuersatz steigt aber weiter, weil die Abzugsbeträge (11.135,63 € bzw. 19.470,38 €) wie Freibeträge wirken (indirekte Progression). Der Durchschnittssteuersatz nähert sich dem Spitzensteuersatz von 45 % an, erreicht ihn aber nie." },
      { type: "p", text: "Grenzsteuersätze in den Progressionszonen erhält man durch Ableitung:" },
      { type: "formula", tex: "s'_{\\text{Zone 3}} = \\frac{2 \\cdot 173{,}10 \\cdot z + 2.397}{10.000}" },
      { type: "p", text: "Tarifbezogene Reformen setzen typischerweise am Grundfreibetrag (Existenzminimum), an der Steilheit der Progressionszonen („Mittelstandsbauch“), am Einsetzen des Spitzensteuersatzes und an der Verschiebung der Tarifeckwerte zum Ausgleich der kalten Progression an. Alternativvorschläge waren etwa andere Formeltarife oder ein Stufensatztarif." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Berechnen Sie die Einkommensteuer 2026 sowie Durchschnitts- und Grenzsteuersatz für ein zvE von 30.000 €.",
        solution: [
          { type: "p", text: "30.000 € liegt in Zone 3:" },
          { type: "formula", tex: "z = \\frac{30.000 - 17.799}{10.000} = 1{,}2201" },
          { type: "formula", tex: "T = (173{,}10 \\cdot 1{,}2201 + 2.397) \\cdot 1{,}2201 + 1.034{,}87 \\approx 4.217 \\text{ €}" },
          { type: "formula", tex: "\\bar{s} = \\frac{4.217}{30.000} \\approx 14{,}1\\,\\%" },
          { type: "formula", tex: "s' = \\frac{2 \\cdot 173{,}10 \\cdot 1{,}2201 + 2.397}{10.000} \\approx 28{,}2\\,\\%" }
        ]
      },
      {
        id: "ex2",
        prompt: "Berechnen Sie die Einkommensteuer 2026 für ein zvE von (a) 12.000 €, (b) 15.000 €, (c) 100.000 €, (d) 300.000 €.",
        solution: [
          { type: "p", text: "(a) 12.000 € liegt im Grundfreibetrag → Steuer 0 €." },
          { type: "p", text: "(b) Zone 2: y = (15.000 − 12.348) / 10.000 = 0,2652" },
          { type: "formula", tex: "T = (914{,}51 \\cdot 0{,}2652 + 1.400) \\cdot 0{,}2652 \\approx 435 \\text{ €}" },
          { type: "p", text: "(c) Zone 4:" },
          { type: "formula", tex: "T = 0{,}42 \\cdot 100.000 - 11.135{,}63 = 30.864{,}37 \\rightarrow 30.864 \\text{ €} \\; (\\bar{s} \\approx 30{,}9\\,\\%)" },
          { type: "p", text: "(d) Zone 5:" },
          { type: "formula", tex: "T = 0{,}45 \\cdot 300.000 - 19.470{,}38 = 115.529{,}62 \\rightarrow 115.529 \\text{ €} \\; (\\bar{s} \\approx 38{,}5\\,\\%)" }
        ]
      },
      {
        id: "ex3",
        prompt: "Eine Angestellte mit einem zvE von 100.000 € erhält eine Gehaltserhöhung um 5.000 €. Wie viel Einkommensteuer zahlt sie zusätzlich, und wie viel bleibt ihr (ohne Sozialabgaben und Solidaritätszuschlag)?",
        solution: [
          { type: "p", text: "Sie bleibt in der Proportionalzone mit 42 % Grenzsteuersatz:" },
          { type: "formula", tex: "\\Delta T = 0{,}42 \\cdot 5.000 = 2.100 \\text{ €}" },
          { type: "p", text: "Ihr bleiben 5.000 − 2.100 = 2.900 €. Der Durchschnittssteuersatz (rund 31 %) würde die zusätzliche Steuer deutlich unterschätzen." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der Grundfreibetrag 2026?", options: ["11.784 €", "12.096 €", "12.348 €", "13.000 €"], correctIndex: 2, explanation: "Der Grundfreibetrag beträgt 2026 12.348 €. Bis zu diesem zvE fällt keine Einkommensteuer an (Nullzone)." },
      { id: "q2", question: "Mit welchem Grenzsteuersatz beginnt die Besteuerung oberhalb des Grundfreibetrags?", options: ["10 %", "14 %", "24 %", "42 %"], correctIndex: 1, explanation: "Der Eingangssteuersatz beträgt 14 %. In der unteren Progressionszone steigt er bis ca. 24 % an." },
      { id: "q3", question: "Ab welchem zvE (2026) gilt der Grenzsteuersatz von 42 %?", options: ["Ab 17.800 €", "Ab 50.000 €", "Ab 69.879 €", "Ab 277.826 €"], correctIndex: 2, explanation: "Die erste obere Proportionalzone mit 42 % beginnt 2026 bei 69.879 €. Ab 277.826 € gilt der Spitzensteuersatz von 45 % („Reichensteuer“)." },
      { id: "q4", question: "Warum steigt der Durchschnittssteuersatz auch in den Proportionalzonen weiter an?", options: ["Weil dort der Grenzsteuersatz ebenfalls steigt", "Weil die Abzugsbeträge in den Formeln wie Freibeträge wirken (indirekte Progression)", "Weil ab dort zusätzlich der Solidaritätszuschlag mit vollen 5,5 % hinzukommt", "Er steigt dort nicht mehr"], correctIndex: 1, explanation: "T(x) = 0,42 · x − 11.135,63 hat die Form „Satz mal Einkommen minus fester Betrag“. Der Durchschnittssteuersatz 0,42 − 11.135,63/x steigt mit x und nähert sich 42 % an – indirekte Progression." },
      { id: "q5", question: "Wie hoch ist die Einkommensteuer 2026 bei einem zvE von 100.000 €?", options: ["42.000 €", "30.864 €", "25.536 €", "38.864 €"], correctIndex: 1, explanation: "0,42 · 100.000 − 11.135,63 = 30.864,37 €, abgerundet 30.864 €. Das entspricht einem Durchschnittssteuersatz von rund 30,9 %." },
      { id: "q6", question: "Wie verläuft der Grenzsteuersatz in den Progressionszonen?", options: ["Er ist konstant", "Er steigt linear", "Er steigt exponentiell", "Er sinkt"], correctIndex: 1, explanation: "Die Steuerformeln in den Zonen 2 und 3 sind quadratisch in y bzw. z. Ihre Ableitung – der Grenzsteuersatz – steigt daher linear (linear-progressiver Tarif)." },
      { id: "q7", question: "Welche Bezeichnung trifft auf den deutschen Einkommensteuertarif zu?", options: ["Stufentarif mit ausschließlich indirekter Progression", "Proportionaler Tarif mit Freibetrag", "Formeltarif mit direkter und indirekter Progression", "Regressiver Tarif"], correctIndex: 2, explanation: "§ 32a EStG ist ein Formeltarif. In den Progressionszonen wirkt die direkte Progression (steigender Grenzsteuersatz), in den Proportionalzonen die indirekte (steigender Durchschnittssteuersatz bei konstantem Grenzsteuersatz)." },
      { id: "yn1", type: "yesno", question: "Erreicht der Durchschnittssteuersatz bei sehr hohen Einkommen irgendwann genau 45 %?", correctAnswer: false, reasons: ["Ja, denn ab 277.826 € wird das gesamte Einkommen mit 45 % besteuert.", "Nein, denn er nähert sich 45 % nur an, weil ein fester Betrag abgezogen wird.", "Ja, denn ab einem zvE von einer Million Euro gilt eine Sonderformel ohne Abzugsbetrag.", "Nein, denn der Durchschnittssteuersatz kann höchstens 42 % betragen."], correctReasonIndex: 1, explanation: "In Zone 5 gilt T = 0,45 · x − 19.470,38. Der Durchschnittssteuersatz 0,45 − 19.470,38/x nähert sich mit wachsendem Einkommen 45 % an, erreicht diesen Wert aber nie. Mit 45 % wird nur der Einkommensteil oberhalb von 277.825 € belastet." }
    ]
  },
  {
    id: "ubst-ehegattensplitting",
    chapter: 5,
    order: 3,
    title: "Veranlagungsformen und Ehegattensplitting",
    icon: "💍",
    summary: "Einzel- und Zusammenveranlagung, Funktionsweise und Wirkung des Splittingverfahrens sowie die Debatte um seine Abschaffung.",
    explanation: [
      { type: "p", text: "Grundsatz der Einkommensbesteuerung ist die Individualbesteuerung (Einzelveranlagung, §§ 26, 26a i. V. m. § 32a Abs. 1 EStG). Ausnahmsweise können Ehegatten zusammen veranlagt werden, wenn sie nach § 26 Abs. 1 EStG:" },
      { type: "list", items: [
        "rechtsgültig verheiratet sind (ggf. auch nur in dem Jahr),",
        "beide unbeschränkt steuerpflichtig sind und",
        "nicht dauernd getrennt leben."
      ]},
      { type: "p", text: "Ehegatten haben dann ein Wahlrecht zwischen Einzelveranlagung (§ 26a EStG) und Zusammenveranlagung mit Ehegattensplitting (§§ 26b, 32a Abs. 5 EStG). Jeder Ehegatte kann die Einzelveranlagung wählen (§ 26 Abs. 2 EStG). Daneben gibt es das „Gnadensplitting“ bzw. fortgesetzte Splitting im Todesjahr und im Folgejahr (§ 32a Abs. 6 EStG)." },
      { type: "p", text: "Das Ehegattensplitting funktioniert in drei Schritten:" },
      { type: "list", items: [
        "(1) Die Summe der eigenständig ermittelten Einkünfte beider Ehegatten (gemeinsames zvE) wird halbiert.",
        "(2) Für die Hälfte wird die Einkommensteuer nach der Grundtabelle ermittelt.",
        "(3) Die Steuer aus Schritt 2 wird verdoppelt."
      ]},
      { type: "formula", tex: "T_{\\text{Splitting}}(x_1 + x_2) = 2 \\cdot T\\left(\\frac{x_1 + x_2}{2}\\right)" },
      { type: "p", text: "Wirkung: Die Steuerlast ist unabhängig davon, wie die Ehegatten die Erwerbstätigkeit untereinander aufteilen. Der Splittingvorteil gegenüber der Einzelveranlagung hängt von der Einkommensverteilung ab: Er ist am größten, wenn ein Ehegatte allein verdient, und null, wenn beide gleich viel verdienen oder beide in derselben Proportionalzone liegen." },
      { type: "p", text: "Historie: Bis 1957 galt die zwangsweise Zusammenveranlagung ohne Splitting. Wegen der Progression wurden Ehepaare schlechter gestellt als Unverheiratete. Das BVerfG erklärte dies 1957 für verfassungswidrig (Verstoß gegen Art. 6 Abs. 1 GG – Schutz von Ehe und Familie). Das Argument der Einsparungen in der Haushaltsführung hielt es für „systemfremd“, den „Edukationseffekt“ (Staat drängt Ehefrauen aus dem Beruf) für einen Verstoß gegen Art. 3 GG. Seit 1958 gibt es das Splitting." },
      { type: "p", text: "Zivilrechtlich ist die Ehe (Zugewinngemeinschaft, Gütergemeinschaft) eine Erwerbs- und Wirtschaftsgemeinschaft: Jedem Ehegatten steht wirtschaftlich die Hälfte des Zugewinns zu – das Splitting bildet diese Position ab. Bei Gütertrennung fehlt die Erwerbsgemeinschaft, aber es bestehen weiterhin eheliche Pflichten (Unterhalt, Verantwortungsgemeinschaft)." },
      { type: "p", text: "Argumente in der Debatte: Kritiker sagen, das Splitting dämpfe Arbeitsanreize für Zweitverdiener (hohe Grenzsteuerlast, Steuerklasse V) und benachteilige Frauen. Befürworter entgegnen: Die Lohnsteuer ist nur eine Vorauszahlung, statt III/V sind IV/IV oder das Faktorverfahren wählbar; eine Abschaffung würde den 1957 beanstandeten Edukationseffekt wieder einführen; gleichgeschlechtliche Ehen sind bereits einbezogen; anderen Lebensgemeinschaften fehlt die rechtliche Bindung (Unterhaltspflicht). Vor einer Abschaffung müsste zudem Art. 6 GG berücksichtigt werden." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Frau Ypsilon ist Spitzenmanagerin und hat ein zvE von 150.000 €. Sie ist verheiratet und kinderlos. Ermitteln Sie den Splittingvorteil (Tarif 2026), wenn ihr Ehemann (a) kein eigenes Einkommen erzielt, (b) Professor ist und ein eigenes zvE von 80.000 € hat.",
        solution: [
          { type: "p", text: "(a) Einzelveranlagung:" },
          { type: "formula", tex: "T(150.000) = 0{,}42 \\cdot 150.000 - 11.135{,}63 = 51.864 \\text{ €}" },
          { type: "p", text: "Zusammenveranlagung mit Splitting:" },
          { type: "formula", tex: "2 \\cdot T(75.000) = 2 \\cdot (0{,}42 \\cdot 75.000 - 11.135{,}63) = 2 \\cdot 20.364 = 40.728 \\text{ €}" },
          { type: "formula", tex: "\\text{Splittingvorteil} = 51.864 - 40.728 = 11.136 \\text{ €}" },
          { type: "p", text: "(b) Einzelveranlagung:" },
          { type: "formula", tex: "T(150.000) + T(80.000) = 51.864 + 22.464 = 74.328 \\text{ €}" },
          { type: "p", text: "Zusammenveranlagung mit Splitting:" },
          { type: "formula", tex: "2 \\cdot T(115.000) = 2 \\cdot (0{,}42 \\cdot 115.000 - 11.135{,}63) = 2 \\cdot 37.164 = 74.328 \\text{ €}" },
          { type: "p", text: "Splittingvorteil: 0 €. Beide Einkommen (und auch ihr Durchschnitt) liegen in derselben Proportionalzone mit 42 % – die Halbierung bringt keinen Progressionsvorteil. Der Splittingvorteil hängt also stark von der Einkommensverteilung ab." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Ehepaar hat zusammen ein zvE von 80.000 €. Vergleichen Sie die Steuer bei Zusammenveranlagung, wenn (a) ein Partner 80.000 € und der andere 0 € verdient und (b) beide je 40.000 € verdienen. Vergleichen Sie jeweils mit der Einzelveranlagung. (T(80.000) = 22.464 €, T(40.000) = 7.209 €)",
        solution: [
          { type: "p", text: "Zusammenveranlagung – in beiden Fällen identisch:" },
          { type: "formula", tex: "2 \\cdot T(40.000) = 2 \\cdot 7.209 = 14.418 \\text{ €}" },
          { type: "p", text: "Einzelveranlagung:" },
          { type: "list", items: [
            "(a) 22.464 + 0 = 22.464 € → Splittingvorteil 8.046 €",
            "(b) 7.209 + 7.209 = 14.418 € → Splittingvorteil 0 €"
          ]},
          { type: "p", text: "Fazit: Bei Zusammenveranlagung ist die Steuer unabhängig von der Aufteilung der Einkommen. Der Vorteil gegenüber der Einzelveranlagung entsteht nur bei ungleicher Verteilung." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie wird die Einkommensteuer beim Ehegattensplitting ermittelt?", options: ["Jeder Ehegatte zahlt Steuer auf sein eigenes Einkommen", "Gemeinsames zvE halbieren, Steuer nach Grundtabelle ermitteln, Ergebnis verdoppeln", "Gemeinsames zvE verdoppeln, Steuer nach Grundtabelle ermitteln, Ergebnis halbieren", "Gemeinsames zvE mit einem festen Satz von 25 % besteuern"], correctIndex: 1, explanation: "Splitting: T = 2 · T(zvE/2). Durch die Halbierung wird jedes „halbe“ Einkommen nur mit der niedrigeren Progression belastet." },
      { id: "q2", question: "Wann ist der Splittingvorteil am größten?", options: ["Wenn beide Ehegatten gleich viel verdienen", "Wenn ein Ehegatte allein verdient", "Wenn beide im Grundfreibetrag liegen", "Wenn beide über 277.826 € verdienen"], correctIndex: 1, explanation: "Der Progressionsvorteil entsteht durch das Ausgleichen ungleicher Einkommen. Am größten ist er bei einem Alleinverdiener; bei gleichen Einkommen ist er null." },
      { id: "q3", question: "Welche Voraussetzung gehört NICHT zu § 26 Abs. 1 EStG?", options: ["Rechtsgültig geschlossene Ehe", "Beide Ehegatten sind unbeschränkt steuerpflichtig", "Die Ehegatten leben nicht dauernd getrennt", "Mindestens ein gemeinsames Kind"], correctIndex: 3, explanation: "Kinder sind keine Voraussetzung für die Zusammenveranlagung. Erforderlich sind Ehe, unbeschränkte Steuerpflicht beider Ehegatten und kein dauerndes Getrenntleben." },
      { id: "q4", question: "Seit wann gibt es das Ehegattensplitting in Deutschland?", options: ["Seit 1949", "Seit 1958", "Seit 1990", "Seit 2013"], correctIndex: 1, explanation: "Nachdem das BVerfG 1957 die zwangsweise Zusammenveranlagung ohne Splitting für verfassungswidrig erklärt hatte, wurde das Splitting zum 1.1.1958 eingeführt." },
      { id: "q5", question: "Warum erklärte das BVerfG 1957 die damalige Ehegattenbesteuerung für verfassungswidrig?", options: ["Weil Ehepaare durch die Progression schlechter gestellt wurden als Ledige", "Weil Ehepaare zu wenig Steuern zahlten", "Weil das damals bereits geltende Splitting erwerbstätige Ehefrauen diskriminierte", "Weil der Grundfreibetrag zu hoch war"], correctIndex: 0, explanation: "Die zwangsweise Zusammenveranlagung ohne Splitting führte durch die Progression zu einer Mehrbelastung von Ehepaaren. Das verstieß gegen den Schutz von Ehe und Familie (Art. 6 Abs. 1 GG)." },
      { id: "q6", question: "Was ist mit dem „Edukationseffekt“ gemeint?", options: ["Steuerliche Förderung von Bildungsausgaben für Kinder und Ehepartner", "Staatliche Lenkung des Erwerbsverhaltens von Ehepartnern über die Steuer", "Die Abzugsfähigkeit von Studienkosten", "Die Ausbildung von Finanzbeamten"], correctIndex: 1, explanation: "Der Gesetzgeber wollte vor 1958 erreichen, dass Ehefrauen nicht erwerbstätig sind. Das BVerfG sah darin einen unzulässigen „störenden Einfluss“ des Staates (Art. 3 GG)." },
      { id: "q7", question: "Ehefrau: zvE 150.000 €, Ehemann: zvE 80.000 €. Wie hoch ist der Splittingvorteil (Tarif 2026)?", options: ["11.136 €", "8.046 €", "0 €", "5.799 €"], correctIndex: 2, explanation: "Einzeln: 51.864 + 22.464 = 74.328 €. Splitting: 2 · T(115.000) = 74.328 €. Beide Einkommen und der Durchschnitt liegen in der 42-%-Zone, daher gibt es keinen Progressionsvorteil." },
      { id: "yn1", type: "yesno", question: "Hängt bei Zusammenveranlagung die gemeinsame Steuerlast davon ab, wie die Ehegatten das Einkommen untereinander aufteilen?", correctAnswer: false, reasons: ["Ja, denn wer mehr verdient, muss bei der Zusammenveranlagung den höheren Steuersatz zahlen.", "Nein, denn beim Splitting zählt nur das gemeinsame zvE, das halbiert wird.", "Ja, denn die Steuerklassen III und V bestimmen die endgültige Jahressteuer.", "Nein, denn verheiratete Paare zahlen grundsätzlich keine Einkommensteuer."], correctReasonIndex: 1, explanation: "Beim Splitting wird das gemeinsame zvE halbiert – die Aufteilung zwischen den Ehegatten ist daher egal. Die Steuerklassen beeinflussen nur den Lohnsteuerabzug (Vorauszahlung), nicht die endgültige Einkommensteuer." }
    ]
  },
  {
    id: "ubst-solz",
    chapter: 5,
    order: 4,
    title: "Solidaritätszuschlag",
    icon: "🤝",
    summary: "Zuschlagsteuer auf Einkommen- und Körperschaftsteuer: Bemessungsgrundlage, Freigrenze, Gleitklausel und die Reform 2021.",
    explanation: [
      { type: "p", text: "Der Solidaritätszuschlag (SolZ) ist eine Zuschlagsteuer auf die Einkommen- und Körperschaftsteuer (§ 51a EStG). Sein Aufkommen steht allein dem Bund zu. Er wurde zur Bewältigung der finanziellen Lasten der Wiedervereinigung eingeführt: zunächst befristet vom 01.07.1991 bis 30.06.1992, dann unbefristet ab VZ 1995 mit 7,5 % und seit 01.01.1998 mit 5,5 % der Bemessungsgrundlage." },
      { type: "p", text: "Bemessungsgrundlage (§ 3 Abs. 1 SolZG) sind u. a.:" },
      { type: "list", items: [
        "die festgesetzte Einkommen- bzw. Körperschaftsteuer und die Vorauszahlungen darauf",
        "die Lohnsteuer (laufender Arbeitslohn, sonstige Bezüge, Lohnsteuer-Jahresausgleich) sowie die pauschale Lohnsteuer (§§ 40–40b EStG)",
        "die Kapitalertragsteuer",
        "der Steuerabzugsbetrag nach § 50a EStG bei beschränkt Steuerpflichtigen"
      ]},
      { type: "p", text: "Freigrenze und Gleitklausel: Der SolZ wird erst erhoben, wenn die Bemessungsgrundlage eine Freigrenze übersteigt (§ 3 Abs. 3 SolZG). Wichtig: Freigrenze, nicht Freibetrag – nach Überschreiten würde der SolZ sofort auf die gesamte Bemessungsgrundlage erhoben. Um diesen Sprung zu vermeiden, gibt es die Gleitklausel (§ 4 S. 2 SolZG): Der SolZ beträgt höchstens 11,9 % des Unterschieds zwischen Bemessungsgrundlage und Freigrenze." },
      { type: "formula", tex: "\\text{SolZ} = \\min\\left(5{,}5\\,\\% \\cdot \\text{ESt};\\; 11{,}9\\,\\% \\cdot (\\text{ESt} - \\text{Freigrenze})\\right)" },
      { type: "p", text: "Reform 2021: Mit dem Gesetz zur Rückführung des Solidaritätszuschlags 1995 (10.12.2019) wurde die Freigrenze ab 2021 stark angehoben, sodass rund 90 % der bisherigen Zahler keinen SolZ mehr zahlen. Werte 2026:" },
      { type: "list", items: [
        "Grundtarif: kein SolZ bis 20.350 € ESt, Gleitklausel von 20.351 € bis 37.838 €, voller SolZ (5,5 %) ab 37.839 € ESt",
        "Splittingtarif: kein SolZ bis 40.700 €, Gleitklausel von 40.701 € bis 75.676 €, voller SolZ ab 75.677 € ESt",
        "Zum Vergleich bis 2020: Freigrenze 972 € (Grundtarif) bzw. 1.944 € (Splitting)"
      ]},
      { type: "p", text: "Ergebnis: Beim Grundtarif 2026 fällt SolZ erst ab einem zvE von etwa 75.000 € an, der volle Satz von 5,5 % gilt erst ab einem zvE von etwa 116.600 €. Für Körperschaftsteuer und Kapitalertragsteuer gilt die Freigrenze nicht – dort wird der SolZ weiterhin voll erhoben." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Der alleinstehende Steuerpflichtige A hat im VZ 2026 ein zvE von 80.000 €. (a) Berechnen Sie die Einkommensteuer. (b) Berechnen Sie den SolZ ohne Gleitklausel. (c) Berechnen Sie den SolZ mit Gleitklausel nach § 4 S. 2 SolZG.",
        solution: [
          { type: "p", text: "(a) Zone 4:" },
          { type: "formula", tex: "\\text{ESt} = 0{,}42 \\cdot 80.000 - 11.135{,}63 = 22.464{,}37 \\rightarrow 22.464 \\text{ €}" },
          { type: "p", text: "(b) Die ESt übersteigt die Freigrenze von 20.350 €. Ohne Gleitklausel wäre der SolZ auf die gesamte ESt zu erheben:" },
          { type: "formula", tex: "5{,}5\\,\\% \\cdot 22.464 = 1.235{,}52 \\text{ €}" },
          { type: "p", text: "(c) Mit Gleitklausel:" },
          { type: "formula", tex: "11{,}9\\,\\% \\cdot (22.464 - 20.350) = 11{,}9\\,\\% \\cdot 2.114 = 251{,}56 \\text{ €}" },
          { type: "p", text: "Der SolZ beträgt das Minimum beider Werte, also 251,56 €. Ohne Gleitklausel würde A wegen 2.114 € Überschreitung der Freigrenze sofort 1.235,52 € SolZ zahlen – ein unverhältnismäßiger Sprung." }
        ]
      },
      {
        id: "ex2",
        prompt: "Zeigen Sie rechnerisch, ab welcher Einkommensteuer (Grundtarif 2026, Freigrenze 20.350 €) der volle SolZ-Satz von 5,5 % gilt.",
        solution: [
          { type: "p", text: "Der volle Satz gilt, sobald die Gleitklausel nicht mehr niedriger ist als 5,5 % der ESt:" },
          { type: "formula", tex: "0{,}055 \\cdot B = 0{,}119 \\cdot (B - 20.350)" },
          { type: "formula", tex: "0{,}064 \\cdot B = 0{,}119 \\cdot 20.350 = 2.421{,}65 \\Rightarrow B \\approx 37.838 \\text{ €}" },
          { type: "p", text: "Ab einer ESt von 37.839 € wird der volle SolZ erhoben. Das entspricht einem zvE von etwa (37.839 + 11.135,63) / 0,42 ≈ 116.600 €." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der Satz des Solidaritätszuschlags seit 1998?", options: ["7,5 %", "5,5 %", "11,9 %", "3,5 %"], correctIndex: 1, explanation: "Seit dem 01.01.1998 beträgt der SolZ 5,5 % der Bemessungsgrundlage (vorher 7,5 %). 11,9 % ist der Satz der Gleitklausel." },
      { id: "q2", question: "Wem steht das Aufkommen des Solidaritätszuschlags zu?", options: ["Bund und Ländern je zur Hälfte", "Allein dem Bund", "Den neuen Bundesländern", "Den Gemeinden"], correctIndex: 1, explanation: "Der SolZ ist eine Ergänzungsabgabe im Sinne des Art. 106 Abs. 1 Nr. 6 GG; das Aufkommen steht allein dem Bund zu." },
      { id: "q3", question: "Was ist der Unterschied zwischen Freigrenze und Freibetrag?", options: ["Es gibt keinen Unterschied", "Über der Freigrenze wird alles belastet, beim Freibetrag nur der Mehrbetrag", "Ein Freibetrag gilt nur für Unternehmen", "Eine Freigrenze ist immer höher als ein vergleichbarer Freibetrag im Einkommensteuerrecht"], correctIndex: 1, explanation: "Ein Freibetrag bleibt immer steuerfrei. Bei einer Freigrenze wird nach Überschreiten die gesamte Bemessungsgrundlage belastet – deshalb braucht der SolZ die Gleitklausel, um den Sprung abzufedern." },
      { id: "q4", question: "Wie hoch ist der SolZ höchstens nach der Gleitklausel des § 4 S. 2 SolZG?", options: ["5,5 % der ESt", "11,9 % des Unterschieds zwischen ESt und Freigrenze", "11,9 % der gesamten Einkommensteuer, sobald die Freigrenze überschritten ist", "50 % der Freigrenze"], correctIndex: 1, explanation: "Der SolZ darf 11,9 % des Unterschiedsbetrags zwischen Bemessungsgrundlage und Freigrenze nicht übersteigen. Erhoben wird das Minimum aus diesem Wert und 5,5 % der Bemessungsgrundlage." },
      { id: "q5", question: "Wie hoch ist die SolZ-Freigrenze 2026 beim Grundtarif?", options: ["972 €", "20.350 €", "37.839 €", "40.700 €"], correctIndex: 1, explanation: "2026 beträgt die Freigrenze 20.350 € ESt beim Grundtarif (40.700 € beim Splittingtarif). 972 € war die Freigrenze bis 2020." },
      { id: "q6", question: "Ab welchem zvE (Grundtarif 2026) wird ungefähr der volle SolZ von 5,5 % erhoben?", options: ["Ab ca. 20.350 €", "Ab ca. 75.000 €", "Ab ca. 116.600 €", "Ab ca. 277.826 €"], correctIndex: 2, explanation: "SolZ fällt ab einem zvE von ca. 75.000 € an (Gleitklausel), der volle Satz gilt ab einer ESt von 37.839 €, also ab einem zvE von ca. 116.600 €." },
      { id: "q7", question: "Welche der folgenden Größen ist KEINE Bemessungsgrundlage des SolZ?", options: ["Festgesetzte Einkommensteuer", "Kapitalertragsteuer", "Umsatzsteuer", "Körperschaftsteuer"], correctIndex: 2, explanation: "Der SolZ ist ein Zuschlag zur Einkommen- und Körperschaftsteuer (einschließlich ihrer Erhebungsformen Lohn- und Kapitalertragsteuer). Auf die Umsatzsteuer wird kein SolZ erhoben." },
      { id: "yn1", type: "yesno", question: "Zahlt eine GmbH nach der Reform 2021 auf ihre Körperschaftsteuer weiterhin Solidaritätszuschlag?", correctAnswer: true, reasons: ["Ja, denn die erhöhte Freigrenze gilt nur für die Einkommensteuer, nicht für die KSt.", "Ja, denn Kapitalgesellschaften zahlen seit 2021 einen erhöhten SolZ von 11,9 %.", "Nein, denn der SolZ wurde zum 1.1.2021 für alle Steuerpflichtigen vollständig abgeschafft.", "Nein, denn auf die Körperschaftsteuer wurde noch nie SolZ erhoben."], correctReasonIndex: 0, explanation: "Die Reform hat nur die Freigrenze bei der Einkommensteuer angehoben. Auf die Körperschaftsteuer (und die Kapitalertragsteuer) wird der SolZ weiterhin mit 5,5 % erhoben. 11,9 % ist nur der Satz der Gleitklausel." }
    ]
  }
];
