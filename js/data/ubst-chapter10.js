const UBST_CHAPTER10_TOPICS = [
  {
    id: "ubst-kapitaleinkuenfte-steckbrief",
    chapter: 10,
    order: 1,
    title: "Einkünfte aus Kapitalvermögen: Steckbrief und Kapitalformen",
    icon: "💰",
    summary: "Was zu den Einkünften aus Kapitalvermögen gehört, Eigen-, Fremd- und Mezzanine-Kapital, Abgeltungsteuer und Sonderregeln.",
    explanation: [
      { type: "p", text: "§ 20 EStG enthält keine Legaldefinition, erfasst aber alle Einkünfte aus der Überlassung von (Geld-)Kapital – sowohl laufende (Quellen-)Einkünfte (§ 20 Abs. 1 EStG) als auch einmalige (Stamm-)Einkünfte aus Veräußerungen (§ 20 Abs. 2 EStG):" },
      { type: "list", items: [
        "Eigenkapital: Einkünfte aus Beteiligungen an juristischen Personen, z. B. Dividenden",
        "Zwischenkapital (Mezzanine-Kapital): z. B. Einkünfte aus stillen Beteiligungen und Genussrechten",
        "Fremdkapital: Einkünfte aus gewährten Krediten und gekauften Anleihen, z. B. Zinsen"
      ]},
      { type: "p", text: "Besonderheiten der Einkunftsart:" },
      { type: "list", items: [
        "Subsidiarität (§ 20 Abs. 8 EStG): Gehören die Kapitalerträge zu einer anderen Einkunftsart (z. B. Anteile im Betriebsvermögen), gehen diese vor.",
        "Überschussermittlung, aber in der Regel nur Sparer-Pauschbetrag von 1.000 € (2.000 € bei Zusammenveranlagung); tatsächliche Werbungskosten sind nicht abziehbar (§ 20 Abs. 9 S. 1 EStG).",
        "Grundsätzlich Ausnahme von der synthetischen Einkommensteuer: gesonderter Tarif von 25 % (Abgeltungsteuer, § 32d EStG – Schedulenbesteuerung).",
        "Verluste aus Kapitalvermögen dürfen nur mit positiven Kapitaleinkünften verrechnet werden; zusätzlich gelten Beschränkungen, z. B. für Aktienveräußerungsverluste (§ 20 Abs. 6 EStG).",
        "Quellenabzug durch die (meist abgeltende) Kapitalertragsteuer (§§ 43 ff. EStG)."
      ]},
      { type: "p", text: "Weitere Sonderthemen: partielle Steuerfreiheit bei bestimmten Kapitallebensversicherungen (§ 20 Abs. 1 Nr. 6 EStG), Steuerpausen durch fehlende zeitliche Korrespondenz, Abgrenzungsprobleme zwischen laufenden Erträgen und Veräußerungsgewinnen sowie Gestaltungen wegen der Belastungsunterschiede zwischen Eigen- und Fremdkapital." },
      { type: "p", text: "Eigen- und Fremdkapital unterscheiden sich in den gewährten Rechten:" },
      { type: "list", items: [
        "Eigenkapital in Reinform (z. B. GmbH-Anteil, Aktie): Teilhabe an Gewinn, Verlust und Liquidationserlös sowie mitgliedschaftliche Verwaltungsrechte (Stimmrecht). Stimmrechtslose Vorzugsaktien sind bereits eine Abschwächung.",
        "Zwischenformen: stille Beteiligung/Genussrecht mit Teilhabe an Gewinn und ggf. Verlust und Liquidationserfolg; partiarisches Darlehen nur mit Gewinnbeteiligung.",
        "Fremdkapital in Reinform (Festdarlehen): nur schuldrechtlicher Anspruch auf fixen Zins und Rückzahlung."
      ]},
      { type: "p", text: "Ausgangsfrage: Kann eine Kapitalüberlassung gleichzeitig Eigen- und Fremdkapital sein, und warum sollte man das wollen? – Ja: Mezzanine-Instrumente werden so gestaltet, dass sie handels- bzw. aufsichtsrechtlich als Eigenkapital gelten (bessere Bonität, Eigenkapitalquote), steuerlich aber als Fremdkapital (abziehbare Zinsen). Früher dienten Finanzinnovationen auch dazu, laufende Erträge in steuerfreie Veräußerungsgewinne umzuwandeln (Totalerfolgslücke). Seit 2009 werden Veräußerungsgewinne bei Kapitalvermögen deshalb umfassend erfasst (Reinvermögenszugangstheorie)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie die Kapitalüberlassungen als Eigenkapital, Zwischenform oder Fremdkapital ein: (a) Kauf einer Bundesanleihe, (b) Kauf von Stammaktien, (c) typisch stille Beteiligung an einem Einzelunternehmen mit Gewinn- und Verlustbeteiligung, (d) Darlehen mit festem Zins und fester Rückzahlung, (e) Genussrecht mit Gewinnbeteiligung und Teilnahme am Liquidationserlös.",
        solution: [
          { type: "list", items: [
            "(a) Fremdkapital – fixer Zins und Rückzahlung",
            "(b) Eigenkapital in Reinform – Gewinn-, Verlust- und Liquidationsbeteiligung plus Stimmrecht",
            "(c) Zwischenform (Mezzanine) – Gewinn- und Verlustbeteiligung, aber keine Mitgliedschaftsrechte",
            "(d) Fremdkapital in Reinform (Festdarlehen)",
            "(e) Zwischenform mit starkem Eigenkapitalcharakter (Genussrecht mit Teilhabe am Liquidationserlös)"
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Ein lediger Anleger erzielt 2026 Zinsen von 800 €, Dividenden von 1.500 € und einen Verlust aus dem Verkauf einer Anleihe von 300 €. Depotgebühren betragen 120 €. Ermitteln Sie die Abgeltungsteuer (ohne SolZ und KiSt).",
        solution: [
          { type: "p", text: "Der Anleiheverlust ist mit positiven Kapitalerträgen verrechenbar (kein Aktienverlust). Die Depotgebühren sind als tatsächliche Werbungskosten nicht abziehbar (§ 20 Abs. 9 EStG)." },
          { type: "formula", tex: "800 + 1.500 - 300 - 1.000 \\text{ (Sparer-Pauschbetrag)} = 1.000 \\text{ €}" },
          { type: "formula", tex: "\\text{Abgeltungsteuer} = 1.000 \\cdot 25\\,\\% = 250 \\text{ €}" }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der Sparer-Pauschbetrag für Ledige?", options: ["801 €", "1.000 €", "1.230 €", "2.000 €"], correctIndex: 1, explanation: "Seit 2023 beträgt der Sparer-Pauschbetrag 1.000 € für Ledige und 2.000 € für zusammenveranlagte Ehegatten. Tatsächliche Werbungskosten sind daneben nicht abziehbar." },
      { id: "q2", question: "Was bedeutet die Subsidiarität der Einkünfte aus Kapitalvermögen (§ 20 Abs. 8 EStG)?", options: ["Kapitaleinkünfte sind immer vorrangig zu erfassen", "Gehören Kapitalerträge zu einer anderen Einkunftsart, geht diese vor", "Kapitaleinkünfte werden nur subsidiär vom Staat gefördert", "Verluste dürfen nur mit Gewinnen aus Gewerbebetrieb verrechnet werden"], correctIndex: 1, explanation: "Dividenden aus Anteilen im Betriebsvermögen sind z. B. Einkünfte aus Gewerbebetrieb und nicht aus Kapitalvermögen." },
      { id: "q3", question: "Welche Rechte gewährt Fremdkapital in Reinform?", options: ["Gewinn-, Verlust- und Liquidationsbeteiligung sowie Stimmrecht", "Nur einen schuldrechtlichen Anspruch auf fixen Zins und Rückzahlung", "Ein Stimmrecht ohne Gewinnbeteiligung", "Eine Beteiligung am Verlust und an den stillen Reserven, aber nicht am laufenden Gewinn"], correctIndex: 1, explanation: "Ein Festdarlehen gibt dem Gläubiger nur Anspruch auf vereinbarte Zinsen und Rückzahlung – keine Mitgliedschaftsrechte, keine Erfolgsbeteiligung." },
      { id: "q4", question: "Warum ist Mezzanine-Kapital für Unternehmen attraktiv?", options: ["Weil es steuerlich als Eigenkapital und handelsrechtlich als Fremdkapital gilt", "Weil es handelsrechtlich als Eigenkapital und steuerlich als Fremdkapital gelten kann", "Weil es keiner Besteuerung unterliegt", "Weil es den Gesellschaftern in der Hauptversammlung stets ein volles Stimmrecht verschafft"], correctIndex: 1, explanation: "Mezzanine-Instrumente verbessern als Eigenkapital die Bonität und Eigenkapitalquote, während die Vergütung steuerlich als Zinsaufwand abziehbar bleibt." },
      { id: "q5", question: "Mit welchen Einkünften dürfen Verluste aus Kapitalvermögen verrechnet werden?", options: ["Mit allen anderen Einkünften", "Nur mit positiven Kapitaleinkünften", "Nur mit Einkünften aus nichtselbständiger Arbeit", "Gar nicht"], correctIndex: 1, explanation: "Wegen des gesonderten Tarifs dürfen Kapitalverluste nicht mit anderen Einkunftsarten verrechnet werden (§ 20 Abs. 6 EStG); Aktienveräußerungsverluste sogar nur mit Aktienveräußerungsgewinnen." },
      { id: "q6", question: "Was änderte sich 2009 bei der Besteuerung privater Kapitaleinkünfte?", options: ["Einführung der Abgeltungsteuer und umfassende Erfassung von Veräußerungsgewinnen", "Abschaffung der Kapitalertragsteuer", "Einführung des Vollanrechnungsverfahrens", "Erhöhung der Spekulationsfrist für Wertpapiere und Immobilien auf einheitlich 10 Jahre"], correctIndex: 0, explanation: "Mit der Abgeltungsteuer werden seit 2009 auch Gewinne aus der Veräußerung von Kapitalanlagen unabhängig von einer Haltedauer erfasst (Reinvermögenszugangstheorie). Die Totalerfolgslücke wurde dadurch verkleinert." },
      { id: "yn1", type: "yesno", question: "Kann ein Anleger neben dem Sparer-Pauschbetrag seine tatsächlichen Depotgebühren als Werbungskosten abziehen?", correctAnswer: false, reasons: ["Ja, denn bei Überschusseinkünften sind alle tatsächlichen Werbungskosten abziehbar.", "Nein, denn § 20 Abs. 9 EStG schließt den Abzug tatsächlicher Werbungskosten aus.", "Ja, denn Depotgebühren sind stets als Sonderausgaben abziehbar.", "Nein, denn Depotgebühren sind beim Anleger steuerfreie Einnahmen der Bank."], correctReasonIndex: 1, explanation: "Bei Kapitaleinkünften im Privatvermögen wird nur der Sparer-Pauschbetrag gewährt; der Abzug tatsächlicher Werbungskosten ist ausgeschlossen. Ausnahme: Bei Option zum Teileinkünfteverfahren (§ 32d Abs. 2 Nr. 3 EStG) sind Werbungskosten zu 60 % abziehbar." }
    ]
  },
  {
    id: "ubst-zinsen-dividenden",
    chapter: 10,
    order: 2,
    title: "Besteuerung von Zinsen und Dividenden",
    icon: "📑",
    summary: "Fremd- und Eigenkapitalentgelte im Betriebs- und Privatvermögen: Abgeltungsteuer, Ausnahmen, Teileinkünfteverfahren und § 8b KStG.",
    explanation: [
      { type: "p", text: "Einkünfte aus Fremdkapitaltiteln (Zinsen):" },
      { type: "list", items: [
        "Betriebsvermögen einer KapG: 100 % steuerpflichtig (Körperschaftsteuer)",
        "Betriebsvermögen eines PersU: 100 % steuerpflichtig (individuelle Einkommensteuer)",
        "Privatvermögen – Regel: 100 % steuerpflichtig mit 25 % Abgeltungsteuer (auf Antrag Günstigerprüfung, § 32d Abs. 6 EStG)",
        "Privatvermögen – Ausnahmen (§ 32d Abs. 2 Nr. 1 EStG): persönlicher Steuersatz bei Darlehen zwischen nahestehenden Personen (soweit beim Schuldner abziehbar), bei Zinsen an Anteilseigner mit Beteiligung ≥ 10 % (oder ihnen nahestehende Personen) und bei Back-to-back-Finanzierungen"
      ]},
      { type: "p", text: "Einkünfte aus Eigenkapitalbeteiligungen an KapG:" },
      { type: "list", items: [
        "Anteile im Betriebsvermögen einer KapG (§ 8b KStG): Veräußerungsgewinne zu 5 % steuerpflichtig; Dividenden bei Beteiligung ≥ 10 % zu 5 % steuerpflichtig (95 % steuerfrei), bei < 10 % (Streubesitz) zu 100 % steuerpflichtig",
        "Anteile im Betriebsvermögen eines PersU: Teileinkünfteverfahren – 60 % steuerpflichtig mit dem individuellen ESt-Satz (§ 3 Nr. 40 EStG); Ausgaben zu 60 % abziehbar (§ 3c Abs. 2 EStG)",
        "Anteile im Privatvermögen – Gewinnausschüttungen: grundsätzlich 25 % Abgeltungsteuer; auf Antrag Teileinkünfteverfahren bei Beteiligung ≥ 25 % oder ≥ 1 % mit beruflicher Tätigkeit für die KapG (§ 32d Abs. 2 Nr. 3 EStG)",
        "Anteile im Privatvermögen – Veräußerungsgewinne: Teileinkünfteverfahren, wenn innerhalb der letzten 5 Jahre eine Beteiligung ≥ 1 % bestand (§ 17 EStG); sonst 25 % Abgeltungsteuer"
      ]},
      { type: "p", text: "Ein komplexes Geflecht von Regeln – vor allem zur Missbrauchsvermeidung, weil der niedrige Abgeltungsteuersatz Anreize schafft, Gewinne als Zinsen statt als Gehalt oder Dividende abzuziehen." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Sie legen Kapital in einer Aktiengesellschaft an – als (a) Fremdkapital (Anleihe/Darlehen) oder (b) Eigenkapital (Aktien). Die AG (Ertragsteuersatz s = 30 %) zahlt Ihnen ausgehend von einem auf Sie entfallenden Gewinnteil von 100 Zinsen bzw. Dividenden. Welches Nettoeinkommen erzielen Sie bei einer Beteiligung von (i) 0,5 % bzw. (ii) 25 %? Abgeltungsteuersatz 25 %, persönlicher ESt-Satz 35 %. (Die Zinsen liegen im GewSt-Freibetrag, keine Hinzurechnung.)",
        solution: [
          { type: "p", text: "(a) Fremdkapital: Die Zinsen sind bei der AG abziehbar – keine Steuer auf Gesellschaftsebene, Sie erhalten 100." },
          { type: "list", items: [
            "(i) 0,5 %: Abgeltungsteuer 25 → netto 75",
            "(ii) 25 %: Beteiligung ≥ 10 % → keine Abgeltungsteuer, persönlicher Satz 35 % → netto 65"
          ]},
          { type: "p", text: "(b) Eigenkapital: Die AG zahlt 30 Steuern, Dividende 70." },
          { type: "list", items: [
            "(i) 0,5 %: Abgeltungsteuer 70 · 25 % = 17,5 → netto 52,5",
            "(ii) 25 %: Option zum Teileinkünfteverfahren möglich: 70 · 60 % · 35 % = 14,7 → netto 55,3 (besser als Abgeltungsteuer mit 52,5)"
          ]},
          { type: "p", text: "Ergebnis: Fremdkapital ist in beiden Fällen günstiger. Beim Kleinanleger ist der Vorteil am größten (75 vs. 52,5). Beim wesentlich Beteiligten mildert der Ausschluss der Abgeltungsteuer den Vorteil (65 vs. 55,3)." }
        ]
      },
      {
        id: "ex2",
        prompt: "Eine GmbH erhält (a) eine Dividende von 100.000 € aus einer 20 %-Beteiligung, (b) eine Dividende von 100.000 € aus einer 5 %-Beteiligung und (c) einen Gewinn von 100.000 € aus dem Verkauf einer 5 %-Beteiligung. Wie viel davon ist jeweils körperschaftsteuerpflichtig?",
        solution: [
          { type: "list", items: [
            "(a) ≥ 10 %: steuerfrei nach § 8b Abs. 1 KStG, aber 5 % gelten als nicht abziehbare Betriebsausgaben → 5.000 € steuerpflichtig",
            "(b) Streubesitzdividende < 10 % (§ 8b Abs. 4 KStG) → 100.000 € voll steuerpflichtig",
            "(c) Veräußerungsgewinn: unabhängig von der Beteiligungshöhe steuerfrei (§ 8b Abs. 2 KStG), 5 % nicht abziehbar (§ 8b Abs. 3 KStG) → 5.000 € steuerpflichtig"
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie werden Zinsen aus einer Bundesanleihe im Privatvermögen grundsätzlich besteuert?", options: ["Mit dem persönlichen ESt-Satz", "Mit 25 % Abgeltungsteuer", "Zu 60 % im Teileinkünfteverfahren", "Gar nicht"], correctIndex: 1, explanation: "Private Zinserträge unterliegen grundsätzlich der Abgeltungsteuer von 25 % (zzgl. SolZ, ggf. KiSt). Auf Antrag ist eine Günstigerprüfung möglich." },
      { id: "q2", question: "Wann gilt für Zinsen aus einem Gesellschafterdarlehen der persönliche Steuersatz statt der Abgeltungsteuer?", options: ["Wenn der Gläubiger zu mindestens 10 % an der Gesellschaft beteiligt ist", "Wenn die Zinsen 1.000 € übersteigen", "Wenn der Gläubiger jünger als 25 Jahre ist", "Wenn das Darlehen länger als ein Jahr läuft und mehr als 10.000 € beträgt"], correctIndex: 0, explanation: "§ 32d Abs. 2 Nr. 1 Buchst. b EStG schließt die Abgeltungsteuer aus, wenn Zinsen an einen Anteilseigner mit einer Beteiligung von mindestens 10 % gezahlt werden." },
      { id: "q3", question: "Wie viel einer Dividende aus einer 20 %-Beteiligung ist bei einer empfangenden Kapitalgesellschaft effektiv steuerpflichtig?", options: ["100 %", "60 %", "5 %", "0 %"], correctIndex: 2, explanation: "Nach § 8b Abs. 1 und 5 KStG ist die Dividende steuerfrei, 5 % gelten aber als nicht abziehbare Betriebsausgaben – effektiv sind 5 % steuerpflichtig." },
      { id: "q4", question: "Welches Verfahren gilt für Dividenden aus Anteilen im Betriebsvermögen eines Einzelunternehmers?", options: ["Abgeltungsteuer 25 %", "Teileinkünfteverfahren (60 % steuerpflichtig)", "95 % steuerfrei nach § 8b KStG (Beteiligungsprivileg)", "Voll steuerfrei"], correctIndex: 1, explanation: "Bei natürlichen Personen bzw. PersU im Betriebsvermögen gilt das Teileinkünfteverfahren: 60 % der Dividende werden mit dem persönlichen Steuersatz besteuert (§ 3 Nr. 40 EStG)." },
      { id: "q5", question: "Unter welcher Voraussetzung kann ein Privatanleger für Dividenden zum Teileinkünfteverfahren optieren?", options: ["Bei jeder Beteiligung ab 0,1 %", "Bei Beteiligung ≥ 25 % oder ≥ 1 % mit beruflicher Tätigkeit für die KapG", "Nur bei Aktien ausländischer Gesellschaften", "Nur bei einem persönlichen Grenzsteuersatz über 42 % und Aktien im Privatvermögen"], correctIndex: 1, explanation: "§ 32d Abs. 2 Nr. 3 EStG erlaubt die Option bei einer Beteiligung von mindestens 25 % oder mindestens 1 % in Verbindung mit einer beruflichen Tätigkeit für die Gesellschaft." },
      { id: "q6", question: "AG-Steuersatz 30 %, Gewinnteil 100, Beteiligung 0,5 %, Abgeltungsteuer 25 %. Wie hoch ist das Nettoeinkommen aus einer Dividende?", options: ["75", "65", "55,3", "52,5"], correctIndex: 3, explanation: "Dividende nach Gesellschaftsteuern: 70; Abgeltungsteuer 17,5; netto 52,5. Als Zinsen (Fremdkapital) hätte der Anleger netto 75 erhalten." },
      { id: "q7", question: "Wie werden Streubesitzdividenden (Beteiligung unter 10 %) bei einer empfangenden Kapitalgesellschaft behandelt?", options: ["Zu 95 % steuerfrei", "Zu 100 % steuerpflichtig", "Zu 60 % steuerpflichtig", "Mit Abgeltungsteuer von 25 %"], correctIndex: 1, explanation: "Seit 2013 sind Streubesitzdividenden nach § 8b Abs. 4 KStG voll körperschaftsteuerpflichtig. Veräußerungsgewinne bleiben dagegen unabhängig von der Beteiligungshöhe zu 95 % steuerfrei." },
      { id: "yn1", type: "yesno", question: "Erzielt ein Kleinanleger (0,5 %) mit Fremdkapital an einer AG ein höheres Nettoeinkommen als mit Eigenkapital, wenn der auf ihn entfallende Gewinnteil gleich ist?", correctAnswer: true, reasons: ["Ja, weil Zinsen bei der AG abziehbar sind und nur einmal beim Anleger besteuert werden.", "Ja, weil Zinsen beim Anleger grundsätzlich vollständig steuerfrei bleiben.", "Nein, weil Dividenden beim Anleger nur zu 60 % besteuert werden.", "Nein, weil Zinsen beim Anleger stets mit dem persönlichen Spitzensteuersatz von 45 % besteuert werden."], correctReasonIndex: 0, explanation: "Zinsen: 100 − 25 % = 75. Dividende: 100 − 30 % = 70, davon 25 % Abgeltungsteuer → 52,5. Die Vorbelastung auf Gesellschaftsebene entfällt beim Fremdkapital." }
    ]
  }
];
