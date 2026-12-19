const UBST_CHAPTER4_TOPICS = [
  {
    id: "ubst-prinzipien-einkuenfte",
    chapter: 4,
    order: 1,
    title: "Prinzipien der Einkünfteermittlung und Schema des zvE",
    icon: "🧮",
    summary: "Synthetische Einkommensteuer, Abschnittsbesteuerung, Nettoprinzip und weitere Prinzipien sowie das Schema vom Einkommen zum zu versteuernden Einkommen.",
    explanation: [
      { type: "p", text: "Die Einkünfteermittlung folgt mehreren Grundprinzipien (jeweils mit Gegenmodell):" },
      { type: "list", items: [
        "A – Synthetische Einkommensermittlung vs. Schedulensteuer: Die Einkünfte aller Einkunftsarten werden zusammengefasst und einem einheitlichen Tarif unterworfen. Bei einer Schedulensteuer wird jede Einkunftsquelle gesondert besteuert. Die Abgeltungsteuer auf private Kapitalerträge (25 %) ist eine Durchbrechung, deshalb steht die Einkunftsart 5 im Schema „in Klammern“.",
        "B – Unbeachtlichkeit der Kosten der privaten Lebensführung (§ 12 EStG).",
        "C – (Perioden-)Abschnittsbesteuerung vs. Abschlussbesteuerung: Es wird jährlich besteuert (Veranlagungszeitraum = Kalenderjahr), nicht erst am Ende einer Tätigkeit auf Basis des Totalerfolgs.",
        "D – Nettoprinzip vs. Bruttobesteuerung: Besteuert werden Einnahmen abzüglich der Erwerbsausgaben (objektives Nettoprinzip) und abzüglich unvermeidbarer privater Aufwendungen (subjektives Nettoprinzip).",
        "E – Nichtrelevanz der Angemessenheit von Erwerbsausgaben: Ob eine Ausgabe notwendig, üblich oder zweckmäßig ist, spielt grundsätzlich keine Rolle (Ausnahme z. B. unangemessene Repräsentationsaufwendungen).",
        "F – „Ability-to-pay“ vs. Leistungsfähigkeit im wörtlichen Sinne: Besteuert wird das tatsächlich erzielte Einkommen, nicht das, was jemand aufgrund seiner Fähigkeiten erzielen könnte."
      ]},
      { type: "p", text: "Das Nettoprinzip gilt innerperiodisch (Ausgaben eines Jahres werden mit Einnahmen desselben Jahres verrechnet) und interperiodisch (Verluste werden über den Verlustrücktrag und Verlustvortrag nach § 10d EStG mit Einkünften anderer Jahre verrechnet). Der Verlustrücktrag ist zeitlich (in die zwei vorangegangenen Jahre) und betragsmäßig begrenzt; der Verlustvortrag ist zeitlich unbegrenzt, aber durch die Mindestbesteuerung eingeschränkt." },
      { type: "p", text: "Schema zur Ermittlung des zu versteuernden Einkommens (§ 2 EStG):" },
      { type: "list", items: [
        "Gewinneinkunftsarten (Haupteinkunftsarten): (1) Land- und Forstwirtschaft, (2) Gewerbebetrieb, (3) selbständige Arbeit",
        "+ Überschusseinkunftsarten: (4) nichtselbständige Arbeit, [(5) Kapitalvermögen], (6) Vermietung und Verpachtung, (7) sonstige Einkünfte (subsidiär, Nebeneinkunftsarten)",
        "= Summe der Einkünfte",
        "± Zu-/Abrechnungen (z. B. Altersentlastungsbetrag, Entlastungsbetrag für Alleinerziehende)",
        "= Gesamtbetrag der Einkünfte",
        "− Verlustabzug (§ 10d EStG)",
        "− Sonderausgaben",
        "− außergewöhnliche Belastungen",
        "= Einkommen",
        "− Freibeträge und sonstige abziehbare Beträge (z. B. Kinderfreibeträge)",
        "= zu versteuerndes Einkommen (zvE)"
      ]},
      { type: "p", text: "Bis zum Gesamtbetrag der Einkünfte bewegt man sich in der Erwerbssphäre („Einkommenserzielung“), danach mit Sonderausgaben und außergewöhnlichen Belastungen in der Konsumsphäre („Einkommensverwendung“)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ein Steuerpflichtiger hat vier Jahre lang steuerpflichtige Einnahmen von 400 € und veranlasste Ausgaben von 300 €. Erläutern Sie das innerperiodische Nettoprinzip. Verdeutlichen Sie anschließend Notwendigkeit und Wirkungen des interperiodischen Nettoprinzips anhand zweier Alternativen: Alternative 1: Jahr 1: −500, Jahr 2: 0, Jahr 3: 0, Jahr 4: +900. Alternative 2: Jahr 1: +900, Jahr 2: 0, Jahr 3: 0, Jahr 4: −500.",
        solution: [
          { type: "p", text: "Innerperiodisch: In jedem Jahr werden die Ausgaben mit den Einnahmen verrechnet. Bemessungsgrundlage pro Jahr: 400 − 300 = 100 €, über vier Jahre insgesamt 400 €." },
          { type: "p", text: "In beiden Alternativen beträgt der Totalerfolg ebenfalls −500 + 900 = 400 €. Wird aber nur jahresbezogen besteuert, ergibt sich eine Bemessungsgrundlage von 900 € (das Verlustjahr bleibt unberücksichtigt) – mehr als das Doppelte des tatsächlichen Erfolgs." },
          { type: "p", text: "Alternative 1 (Verlust vor Gewinn): Über den Verlustvortrag (§ 10d Abs. 2 EStG) wird der Verlust aus Jahr 1 in Jahr 4 verrechnet: 900 − 500 = 400 €. Das interperiodische Nettoprinzip wird verwirklicht, allerdings erst später (Zinsnachteil)." },
          { type: "p", text: "Alternative 2 (Gewinn vor Verlust): Ein Verlustrücktrag ist nur in die zwei vorangegangenen Jahre möglich. Jahr 1 liegt drei Jahre zurück – der Rücktrag dorthin scheidet aus. Der Verlust kann nur vorgetragen werden und wirkt nur, wenn künftig wieder positive Einkünfte entstehen. Das interperiodische Nettoprinzip ist hier nur eingeschränkt verwirklicht." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ermitteln Sie das zu versteuernde Einkommen: Einkünfte aus Gewerbebetrieb 40.000 €, Einkünfte aus Vermietung und Verpachtung −5.000 €, Sonderausgaben 4.000 €, außergewöhnliche Belastungen (nach Kürzung) 1.000 €, keine Zu-/Abrechnungen, kein Verlustabzug, keine Freibeträge.",
        solution: [
          { type: "formula", tex: "\\text{Summe der Einkünfte} = 40.000 - 5.000 = 35.000 \\text{ €} = \\text{Gesamtbetrag der Einkünfte}" },
          { type: "formula", tex: "\\text{Einkommen} = 35.000 - 4.000 - 1.000 = 30.000 \\text{ €} = \\text{zvE}" },
          { type: "p", text: "Der Vermietungsverlust wird im Rahmen des innerperiodischen Verlustausgleichs mit den gewerblichen Einkünften verrechnet (synthetische Einkommensteuer)." }
        ]
      },
      {
        id: "ex3",
        prompt: "Erläutern Sie, warum die Abgeltungsteuer auf private Kapitalerträge eine Durchbrechung der synthetischen Einkommensteuer ist.",
        solution: [
          { type: "p", text: "Bei der synthetischen Einkommensteuer werden alle Einkünfte zusammengefasst und einem einheitlichen, progressiven Tarif unterworfen. Private Kapitalerträge werden aber grundsätzlich gesondert mit einem festen Satz von 25 % (zzgl. Solidaritätszuschlag und ggf. Kirchensteuer) besteuert (§ 32d EStG), meist direkt an der Quelle durch die Bank (§ 43 Abs. 5 EStG)." },
          { type: "p", text: "Für diese Einkunftsart gilt damit ein eigener Tarif – ein Element einer Schedulensteuer. Zudem sind Verluste aus Kapitalvermögen nur eingeschränkt mit anderen Einkünften verrechenbar, und tatsächliche Werbungskosten sind ausgeschlossen." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was versteht man unter einer synthetischen Einkommensteuer?", options: ["Jede Einkunftsart wird mit einem eigenen Steuersatz belegt", "Die Einkünfte aller Einkunftsarten werden zusammengefasst und einheitlich besteuert", "Es wird nur das Einkommen aus künstlichen Quellen besteuert", "Die Steuer wird erst am Lebensende einmalig auf den gesamten Totalerfolg erhoben"], correctIndex: 1, explanation: "Synthetisch bedeutet: Alle Einkünfte werden zur Summe der Einkünfte zusammengefasst und einem einheitlichen Tarif unterworfen. Das Gegenmodell ist die Schedulensteuer mit eigenen Tarifen je Einkunftsquelle." },
      { id: "q2", question: "Welche Größe ergibt sich im Schema direkt nach Abzug von Sonderausgaben und außergewöhnlichen Belastungen?", options: ["Summe der Einkünfte", "Gesamtbetrag der Einkünfte", "Einkommen", "Zu versteuerndes Einkommen"], correctIndex: 2, explanation: "Gesamtbetrag der Einkünfte − Verlustabzug − Sonderausgaben − außergewöhnliche Belastungen = Einkommen. Erst nach Abzug von Freibeträgen (z. B. Kinderfreibeträgen) erhält man das zu versteuernde Einkommen." },
      { id: "q3", question: "Was bedeutet das Prinzip der Abschnittsbesteuerung?", options: ["Die Steuer wird jährlich für den Veranlagungszeitraum ermittelt", "Die Steuer wird in Raten über das Jahr gezahlt", "Einkünfte werden nach den einzelnen Abschnitten des EStG getrennt besteuert", "Die Steuer wird nur am Ende einer Tätigkeit erhoben"], correctIndex: 0, explanation: "Bei der (Perioden-)Abschnittsbesteuerung wird jedes Kalenderjahr gesondert veranlagt. Das Gegenmodell wäre die Abschlussbesteuerung auf Basis des Totalerfolgs am Ende." },
      { id: "q4", question: "Welche Regelung verwirklicht das interperiodische Nettoprinzip?", options: ["Der Grundfreibetrag", "Der Verlustvor- und -rücktrag nach § 10d EStG", "Die Abgeltungsteuer", "Das Ehegattensplitting nach § 32a Abs. 5 EStG"], correctIndex: 1, explanation: "Über den Verlustrücktrag und -vortrag werden Verluste mit Gewinnen anderer Jahre verrechnet. So wird annähernd der Totalerfolg besteuert, trotz jährlicher Abschnittsbesteuerung." },
      { id: "q5", question: "Was besagt das Prinzip der Nichtrelevanz der Angemessenheit von Erwerbsausgaben?", options: ["Nur angemessene Ausgaben sind abziehbar", "Das Finanzamt prüft jede einzelne Ausgabe auf ihre betriebliche Notwendigkeit und Üblichkeit", "Ob eine Erwerbsausgabe notwendig oder zweckmäßig ist, spielt keine Rolle", "Erwerbsausgaben sind nur bis 1.000 € abziehbar"], correctIndex: 2, explanation: "Der Steuerpflichtige entscheidet selbst, welche Ausgaben er für seinen Erwerb tätigt. Ausnahmen gibt es bei unangemessenen Aufwendungen, die die private Lebensführung berühren (§ 4 Abs. 5 S. 1 Nr. 7 EStG)." },
      { id: "q6", question: "Warum steht die Einkunftsart „Kapitalvermögen“ im Schema in Klammern?", options: ["Weil sie seit 2009 abgeschafft ist", "Weil private Kapitalerträge meist gesondert besteuert werden (Abgeltungsteuer)", "Weil sie nur bei Kapitalgesellschaften und nie bei natürlichen Personen vorkommt", "Weil Kapitalerträge immer steuerfrei sind"], correctIndex: 1, explanation: "Private Kapitalerträge unterliegen grundsätzlich dem gesonderten Steuersatz von 25 % (§ 32d EStG) und werden nicht in die Summe der Einkünfte einbezogen – eine Durchbrechung der synthetischen Einkommensteuer." },
      { id: "q7", question: "Welche Einkunftsarten sind die Gewinneinkunftsarten?", options: ["Nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung", "Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit", "Gewerbebetrieb, Kapitalvermögen, sonstige Einkünfte", "Alle sieben Einkunftsarten"], correctIndex: 1, explanation: "Gewinneinkunftsarten sind die Einkunftsarten 1–3 (§ 2 Abs. 2 S. 1 Nr. 1 EStG). Bei ihnen wird der Gewinn ermittelt; bei den Einkunftsarten 4–7 der Überschuss der Einnahmen über die Werbungskosten." },
      { id: "yn1", type: "yesno", question: "Darf der Gesamtbetrag der Einkünfte durch Sonderausgaben negativ werden?", correctAnswer: false, reasons: ["Ja, denn Sonderausgaben werden wie Werbungskosten bei der Summe der Einkünfte abgezogen.", "Nein, denn Sonderausgaben mindern ihn nur bis auf null; ein Überhang geht verloren.", "Ja, denn ein negatives Ergebnis wird automatisch als Verlust in das Folgejahr vorgetragen.", "Nein, denn Sonderausgaben dürfen grundsätzlich gar nicht abgezogen werden."], correctReasonIndex: 1, explanation: "Sonderausgaben gehören zur Konsumsphäre und werden nachrangig vom Gesamtbetrag der Einkünfte abgezogen. Sie können das Einkommen höchstens auf null mindern und erzeugen keinen vortragbaren Verlust." }
    ]
  },
  {
    id: "ubst-methoden-ermittlung",
    chapter: 4,
    order: 2,
    title: "Methoden der Einkünfteermittlung",
    icon: "📒",
    summary: "Betriebsvermögensvergleich, Einnahmen-Überschuss-Rechnung nach § 4 Abs. 3 EStG und Überschuss der Einnahmen über die Werbungskosten.",
    explanation: [
      { type: "p", text: "Einkünfte können über Bestandsgrößen (Vermögensvergleich) oder Stromgrößen (Erträge/Aufwendungen bzw. Einnahmen/Ausgaben) ermittelt werden. Im deutschen Einkommensteuerrecht gibt es drei Grundmethoden:" },
      { type: "list", items: [
        "Methode 1 – Betriebsvermögensvergleich (§ 4 Abs. 1, § 5 EStG): vollständige Bilanz bzw. GuV (Erträge − Aufwendungen). Regel im Betriebsvermögen (Gewinneinkunftsarten).",
        "Methode 2a – Einnahmen-Überschuss-Rechnung (§ 4 Abs. 3 EStG, „4-III-Rechnung“): Betriebseinnahmen − Betriebsausgaben. Entspricht einer verkürzten Bilanz (ohne bestimmtes Umlaufvermögen, Rückstellungen und Rechnungsabgrenzungsposten). Ausnahme im Betriebsvermögen.",
        "Methode 2b – Überschuss der Einnahmen über die Werbungskosten (§§ 8, 9, 9a EStG): Regel im Privatvermögen (Überschusseinkunftsarten). Entspricht einem Vermögensvergleich, der bestimmtes Vermögen aufnimmt, bestimmte Veräußerungserfolge aber ausgrenzt."
      ]},
      { type: "p", text: "Die 4-III-Rechnung dürfen Land- und Forstwirte und Gewerbetreibende nur, wenn sie nicht zur Buchführung verpflichtet sind (bedingt); bei Selbständigen (Freiberuflern) ist sie typisch. Grundsätzlich gilt das Zu- und Abflussprinzip (§ 11 EStG), es gibt aber Abweichungen:" },
      { type: "list", items: [
        "Anlagevermögen und bestimmtes Umlaufvermögen: Anschaffungs- und Herstellungskosten werden umperiodisiert, abnutzbares Anlagevermögen wird über die Nutzungsdauer abgeschrieben.",
        "Reine Finanzierungsvorgänge (z. B. Kreditaufnahme und -tilgung) und durchlaufende Posten werden nicht erfasst. Umsatzsteuerzahlungen werden dagegen als Betriebseinnahmen bzw. -ausgaben behandelt.",
        "Sacheinlagen und Sachentnahmen werden mit ihrem Wert erfasst; Bareinlagen und -entnahmen bleiben unberücksichtigt.",
        "Teilwertabschreibungen, Rückstellungen und Rechnungsabgrenzungsposten sind nicht möglich.",
        "Gewillkürtes Betriebsvermögen ist seit dem BFH-Urteil vom 02.10.2003 (IV R 13/03) auch bei der 4-III-Rechnung möglich."
      ]},
      { type: "p", text: "Schema der 4-III-Rechnung:" },
      { type: "list", items: [
        "Betriebseinnahmen − Betriebsausgaben = Überschuss",
        "+ Ausgaben für Wirtschaftsgüter des Anlagevermögens und bestimmte des Umlaufvermögens",
        "− Abschreibung auf abnutzbare Wirtschaftsgüter des Anlagevermögens",
        "− (Rest-)Buchwert veräußerter und entnommener aktivierter Wirtschaftsgüter",
        "= korrigierter Überschuss",
        "+ (Sach-)Entnahmen − (Sach-)Einlagen",
        "= Gewinn/Verlust i. S. d. § 4 Abs. 3 EStG"
      ]},
      { type: "p", text: "In Sonderfällen kommen weitere Methoden zum Einsatz: Schätzung (§ 162 AO), Durchschnittssätze für Land- und Forstwirte (§ 13a EStG) und die Tonnagebesteuerung für Seeschiffe (§ 5a EStG)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Eine Ärztin ermittelt ihren Gewinn nach § 4 Abs. 3 EStG. Im Jahr: Honorareingänge 180.000 €, laufende Praxisausgaben 70.000 €, Kauf eines Ultraschallgeräts am 1.1. für 30.000 € (Nutzungsdauer 5 Jahre, linear), Aufnahme eines Bankkredits über 30.000 €, Tilgung 5.000 €, Zinsen 1.200 €. Ermitteln Sie den Gewinn.",
        solution: [
          { type: "list", items: [
            "Betriebseinnahmen: 180.000 € (der Kredit ist ein Finanzierungsvorgang und keine Betriebseinnahme)",
            "Laufende Betriebsausgaben: 70.000 €",
            "Ultraschallgerät: nicht sofort abziehbar, sondern AfA 30.000 / 5 = 6.000 €",
            "Tilgung: reiner Finanzierungsvorgang, keine Betriebsausgabe",
            "Zinsen: Betriebsausgabe 1.200 €"
          ]},
          { type: "formula", tex: "\\text{Gewinn} = 180.000 - 70.000 - 6.000 - 1.200 = 102.800 \\text{ €}" }
        ]
      },
      {
        id: "ex2",
        prompt: "Ordnen Sie den folgenden Einkunftsarten die Regelmethode der Einkünfteermittlung zu: (a) Einkünfte einer buchführungspflichtigen GmbH & Co. KG aus Gewerbebetrieb, (b) Einkünfte eines freiberuflichen Architekten, (c) Mieteinnahmen einer Privatperson, (d) Gehalt einer Angestellten.",
        solution: [
          { type: "list", items: [
            "(a) Betriebsvermögensvergleich (§§ 4 Abs. 1, 5 EStG) – Regel bei Buchführungspflicht",
            "(b) Einnahmen-Überschuss-Rechnung (§ 4 Abs. 3 EStG) – typisch für Selbständige, da keine Buchführungspflicht",
            "(c) Überschuss der Einnahmen über die Werbungskosten",
            "(d) Überschuss der Einnahmen über die Werbungskosten (mindestens Arbeitnehmer-Pauschbetrag)"
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welche Methode ist die Regel bei den Gewinneinkunftsarten?", options: ["Einnahmen-Überschuss-Rechnung", "Betriebsvermögensvergleich", "Überschuss der Einnahmen über die Werbungskosten", "Schätzung nach § 162 AO"], correctIndex: 1, explanation: "Im Betriebsvermögen ist der Betriebsvermögensvergleich (§ 4 Abs. 1, § 5 EStG) die Regel. Die 4-III-Rechnung ist die Ausnahme für nicht buchführungspflichtige Steuerpflichtige." },
      { id: "q2", question: "Wie wird bei der 4-III-Rechnung eine Kreditaufnahme behandelt?", options: ["Als Betriebseinnahme im Jahr der Auszahlung des Kredits", "Als Betriebsausgabe", "Gar nicht – reiner Finanzierungsvorgang", "Als Entnahme"], correctIndex: 2, explanation: "Reine Finanzierungsvorgänge wie Kreditaufnahme und Tilgung werden in der 4-III-Rechnung nicht erfasst. Nur die Zinsen sind Betriebsausgaben." },
      { id: "q3", question: "Wie werden Anschaffungskosten für eine abnutzbare Maschine bei der 4-III-Rechnung berücksichtigt?", options: ["Sofort in voller Höhe im Zeitpunkt der Zahlung als Betriebsausgabe", "Über Abschreibungen verteilt auf die Nutzungsdauer", "Erst bei Verkauf der Maschine", "Gar nicht"], correctIndex: 1, explanation: "Beim Anlagevermögen wird das Zu-/Abflussprinzip durchbrochen: Die Anschaffungskosten abnutzbarer Wirtschaftsgüter werden über die Nutzungsdauer abgeschrieben (AfA)." },
      { id: "q4", question: "Was ist bei der 4-III-Rechnung NICHT möglich?", options: ["Abschreibung abnutzbarer Wirtschaftsgüter", "Bildung von Rückstellungen", "Erfassung von Sachentnahmen", "Abzug von Zinsen"], correctIndex: 1, explanation: "Rückstellungen, Rechnungsabgrenzungsposten und Teilwertabschreibungen sind Instrumente der Bilanzierung und bei der 4-III-Rechnung nicht vorgesehen." },
      { id: "q5", question: "Wie wird die vereinnahmte Umsatzsteuer bei der 4-III-Rechnung behandelt?", options: ["Als durchlaufender Posten ohne jede Erfassung in der Gewinnermittlung", "Als Betriebseinnahme; die Zahlung ans Finanzamt ist Betriebsausgabe", "Als Entnahme", "Sie wird nur in der Bilanz erfasst"], correctIndex: 1, explanation: "Anders als echte durchlaufende Posten werden Umsatzsteuerzahlungen bei der 4-III-Rechnung als Betriebseinnahmen bzw. Betriebsausgaben behandelt." },
      { id: "q6", question: "Welche Sondermethode gibt es für Seeschiffe?", options: ["Durchschnittssätze nach § 13a EStG", "Tonnagebesteuerung nach § 5a EStG", "Pauschalbesteuerung nach § 37b EStG", "Abgeltungsteuer"], correctIndex: 1, explanation: "Bei der Tonnagebesteuerung (§ 5a EStG) wird der Gewinn pauschal nach der Nettoraumzahl (Größe) der Schiffe ermittelt – unabhängig vom tatsächlichen Gewinn. § 13a EStG gilt für Land- und Forstwirte." },
      { id: "yn1", type: "yesno", question: "Darf ein buchführungspflichtiger Gewerbetreibender seinen Gewinn per Einnahmen-Überschuss-Rechnung ermitteln?", correctAnswer: false, reasons: ["Ja, weil jeder Gewerbetreibende die Gewinnermittlungsmethode jedes Jahr frei wählen darf.", "Ja, weil die 4-III-Rechnung bei Gewerbetreibenden die Regelmethode ist.", "Nein, weil Gewerbetreibende überhaupt keinen Gewinn ermitteln müssen.", "Nein, weil die 4-III-Rechnung nur ohne Buchführungspflicht zulässig ist."], correctReasonIndex: 3, explanation: "§ 4 Abs. 3 EStG setzt voraus, dass keine Pflicht zur Buchführung besteht und auch nicht freiwillig Bücher geführt werden. Buchführungspflichtige Gewerbetreibende müssen den Betriebsvermögensvergleich anwenden." }
    ]
  },
  {
    id: "ubst-dualismus",
    chapter: 4,
    order: 3,
    title: "Dualismus der Einkünfteermittlung: Totalerfolgslücke",
    icon: "⚖️",
    summary: "Unterschiedliche Behandlung von Betriebs- und Privatvermögen: laufende Einkünfte vs. einmalige Veräußerungserfolge.",
    explanation: [
      { type: "p", text: "Der „Dualismus der Einkünfteermittlung“ bezeichnet die unterschiedlichen Methoden für betriebliche (Gewinn-) und private (Überschuss-)Einkunftsarten. Daraus entstehen zwei Lücken:" },
      { type: "list", items: [
        "Totalerfolgslücke: Unterschiede zwischen Betriebs- und Privatvermögen bei einmaligen Erfolgen (Veräußerungsgewinnen).",
        "Periodisierungslücke: Unterschiede zwischen Bilanzierung (Ertrag/Aufwand) und Überschussrechnung (Einnahme/Ausgabe) – siehe nächstes Thema."
      ]},
      { type: "p", text: "Laufende Einkünfte sind sowohl im Betriebs- als auch im Privatvermögen voll steuerpflichtig. Bei einmaligen Erfolgen (Wertveränderungen des Vermögensstamms) unterscheiden sich die Bereiche:" },
      { type: "list", items: [
        "Betriebsvermögen (Einkunftsarten 1–3) – Regel: voll steuerpflichtig. Ausnahmen mit Begünstigung: Reinvestitionsrücklage (§ 6b EStG), Rücklage für Ersatzbeschaffung (R 6.6 EStR), Veräußerung von Betrieben, Teilbetrieben und Mitunternehmeranteilen mit Freibetrag (§ 16 Abs. 4 EStG) sowie Fünftelregelung oder ermäßigtem Steuersatz von 56 % des Durchschnittssteuersatzes (§ 34 EStG).",
        "Privatvermögen (Einkunftsarten 4–7) – Regel: steuerfrei (= Totalerfolgslücke). Ausnahmen mit voller Steuerpflicht: Veräußerung wesentlicher Beteiligungen an Kapitalgesellschaften (§ 17 EStG, ab 1 % Beteiligung), Veräußerung von Kapitalvermögen (§ 20 Abs. 2 EStG) und private Veräußerungsgeschäfte innerhalb der Veräußerungsfrist (§ 23 EStG, z. B. Immobilien innerhalb von 10 Jahren; andere Wirtschaftsgüter wie Gold, Devisen oder Kryptowährungen innerhalb von 1 Jahr)."
      ]},
      { type: "p", text: "Die Totalerfolgslücke bedeutet: Wertsteigerungen im Privatvermögen bleiben außerhalb der Fristen steuerlich unbeachtlich – Wertverluste allerdings auch. Das schafft Anreize, Wirtschaftsgüter mit erwarteten Wertsteigerungen im Privatvermögen zu halten." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Prüfen Sie, ob der Veräußerungsgewinn steuerpflichtig ist: (a) Ein Gewerbetreibender verkauft ein betriebliches Grundstück nach 15 Jahren mit Gewinn. (b) Eine Privatperson verkauft eine vermietete Eigentumswohnung nach 12 Jahren mit Gewinn. (c) Eine Privatperson verkauft eine vermietete Wohnung nach 6 Jahren mit Gewinn. (d) Eine Privatperson verkauft Bitcoin nach 8 Monaten mit Gewinn. (e) Eine Privatperson verkauft Aktien nach 3 Jahren mit Gewinn.",
        solution: [
          { type: "list", items: [
            "(a) Steuerpflichtig – im Betriebsvermögen sind Veräußerungsgewinne grundsätzlich voll steuerpflichtig (ggf. Übertragung nach § 6b EStG möglich).",
            "(b) Steuerfrei – Privatvermögen, Veräußerungsfrist von 10 Jahren (§ 23 EStG) abgelaufen.",
            "(c) Steuerpflichtig – privates Veräußerungsgeschäft innerhalb von 10 Jahren (§ 23 Abs. 1 Nr. 1 EStG).",
            "(d) Steuerpflichtig – privates Veräußerungsgeschäft innerhalb der Einjahresfrist (§ 23 Abs. 1 Nr. 2 EStG).",
            "(e) Steuerpflichtig – Veräußerung von Kapitalvermögen nach § 20 Abs. 2 EStG (seit 2009 unabhängig von einer Haltedauer, Abgeltungsteuer)."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Erläutern Sie, warum ein Unternehmer, der eine Immobilie mit hohem Wertsteigerungspotenzial erwirbt, überlegen sollte, ob er sie dem Betriebs- oder dem Privatvermögen zuordnet. Welche Gegenargumente gibt es?",
        solution: [
          { type: "p", text: "Für das Privatvermögen spricht die Totalerfolgslücke: Nach Ablauf von 10 Jahren ist ein Veräußerungsgewinn steuerfrei. Im Betriebsvermögen wäre er stets voll steuerpflichtig (und ggf. gewerbesteuerpflichtig)." },
          { type: "p", text: "Dagegen spricht: Im Betriebsvermögen sind laufende Aufwendungen und Wertverluste (z. B. durch Teilwertabschreibung) und Veräußerungsverluste steuerlich nutzbar. Zudem kann die Zuordnung nicht frei gewählt werden – Wirtschaftsgüter, die zu mehr als 50 % betrieblich genutzt werden, sind notwendiges Betriebsvermögen." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was versteht man unter der „Totalerfolgslücke“?", options: ["Laufende Einkünfte im Privatvermögen sind grundsätzlich nicht steuerpflichtig", "Einmalige Wertsteigerungen im Privatvermögen sind grundsätzlich steuerfrei", "Betriebliche Veräußerungsgewinne werden grundsätzlich nie besteuert, laufende Gewinne schon", "Verluste können nicht vorgetragen werden"], correctIndex: 1, explanation: "Im Privatvermögen werden grundsätzlich nur laufende Erträge besteuert; Veräußerungsgewinne (Wertveränderungen des Vermögensstamms) bleiben außerhalb der Ausnahmetatbestände steuerfrei. Im Betriebsvermögen sind sie dagegen steuerpflichtig." },
      { id: "q2", question: "Wie lange beträgt die Veräußerungsfrist für private Immobilien nach § 23 EStG?", options: ["1 Jahr", "2 Jahre", "5 Jahre", "10 Jahre"], correctIndex: 3, explanation: "Grundstücke im Privatvermögen sind steuerpflichtig, wenn zwischen Anschaffung und Veräußerung nicht mehr als 10 Jahre liegen (Ausnahme: eigene Wohnnutzung)." },
      { id: "q3", question: "Ab welcher Beteiligungshöhe ist die Veräußerung von GmbH-Anteilen aus dem Privatvermögen nach § 17 EStG steuerpflichtig?", options: ["Ab 1 %", "Ab 10 %", "Ab 25 %", "Ab 50 %"], correctIndex: 0, explanation: "§ 17 EStG erfasst die Veräußerung von Anteilen an Kapitalgesellschaften, wenn der Veräußerer innerhalb der letzten fünf Jahre zu mindestens 1 % beteiligt war." },
      { id: "q4", question: "Wie werden Veräußerungsgewinne im Betriebsvermögen grundsätzlich behandelt?", options: ["Steuerfrei nach Ablauf von 10 Jahren", "Grundsätzlich voll steuerpflichtig", "Nur zur Hälfte steuerpflichtig", "Steuerfrei bis 100.000 €"], correctIndex: 1, explanation: "Im Betriebsvermögen sind Veräußerungsgewinne grundsätzlich voll steuerpflichtig. Begünstigungen bestehen nur in Ausnahmefällen (§ 6b EStG, §§ 16, 34 EStG)." },
      { id: "q5", question: "Welche Frist gilt für private Veräußerungsgeschäfte mit Kryptowährungen?", options: ["Keine Frist, immer steuerpflichtig", "1 Jahr", "10 Jahre", "Kryptowährungen sind immer steuerfrei"], correctIndex: 1, explanation: "Kryptowährungen sind „andere Wirtschaftsgüter“ i. S. d. § 23 Abs. 1 Nr. 2 EStG. Gewinne sind steuerpflichtig, wenn zwischen Anschaffung und Veräußerung nicht mehr als ein Jahr liegt." },
      { id: "q6", question: "Was regelt § 6b EStG?", options: ["Die Übertragung stiller Reserven aus Veräußerungsgewinnen auf Reinvestitionsgüter", "Die Besteuerung privater Veräußerungsgeschäfte mit Grundstücken und anderen Wirtschaftsgütern", "Den Freibetrag bei Betriebsaufgabe", "Die Abgeltungsteuer"], correctIndex: 0, explanation: "Nach § 6b EStG können Gewinne aus der Veräußerung bestimmter Wirtschaftsgüter (z. B. Grund und Boden, Gebäude) auf Reinvestitionsgüter übertragen werden. Die Besteuerung wird dadurch aufgeschoben." },
      { id: "yn1", type: "yesno", question: "Sind laufende Mieteinnahmen aus einer privat gehaltenen Wohnung wegen der Totalerfolgslücke steuerfrei?", correctAnswer: false, reasons: ["Ja, denn im Privatvermögen sind alle Einkünfte grundsätzlich steuerfrei.", "Ja, denn Mieteinnahmen gehören zur Konsumsphäre und sind daher unbeachtlich.", "Nein, denn die Totalerfolgslücke betrifft nur Veräußerungsgewinne, nicht laufende Mieten.", "Nein, denn Mieteinnahmen sind Einkünfte aus Gewerbebetrieb."], correctReasonIndex: 2, explanation: "Laufende Einkünfte sind im Privatvermögen voll steuerpflichtig (hier: Vermietung und Verpachtung, § 21 EStG). Die Totalerfolgslücke betrifft nur einmalige Erfolge aus der Veräußerung des Vermögensstamms." }
    ]
  },
  {
    id: "ubst-periodisierung",
    chapter: 4,
    order: 4,
    title: "Periodisierungslücke, zinsloser Steuerkredit und Nettozinseffekt",
    icon: "⏳",
    summary: "Wirtschaftliche Verursachung vs. Zu- und Abflussprinzip, Zuflusszeitpunkte, Korrespondenzlücken und wie man einen zinslosen Steuerkredit vom Staat bekommt.",
    explanation: [
      { type: "p", text: "Bei der Periodenzuordnung von Einnahmen und Ausgaben gelten zwei unterschiedliche Konzepte:" },
      { type: "list", items: [
        "Bilanzielle Gewinnermittlung (§§ 4 Abs. 1, 5 EStG): nach der wirtschaftlichen Entstehung von Ertrag und Aufwand.",
        "Überschussermittlung (§ 11 EStG): nach dem Zu- bzw. Abfluss von Zahlungen."
      ]},
      { type: "p", text: "Ein steuerlicher Zufluss liegt z. B. vor bei:" },
      { type: "list", items: [
        "Barzahlung oder Gutschrift auf dem Bankkonto des Empfängers",
        "Gutschrift in den Büchern des Verpflichteten, wenn der Betrag dem Berechtigten zur freien Verfügung steht",
        "Novation: Schuldner und Gläubiger vereinbaren, dass der Betrag fortan aus einem anderen Rechtsgrund geschuldet wird (bei freiem Entschluss des Gläubigers)",
        "Zahlung des geschuldeten Betrags auf Weisung des Gläubigers an einen Dritten („abgekürzter Zahlungsweg“)",
        "Verschaffung eines unmittelbaren, unentziehbaren Rechtsanspruchs gegenüber einem Dritten"
      ]},
      { type: "p", text: "Treffen beide Konzepte bei einem Geschäft aufeinander, kann die zeitliche Korrespondenz durchbrochen werden („Korrespondenzlücke“). Beispiel: Ein gewerblicher Mieter (Bilanzierer) bucht die Dezember-Miete als Aufwand im Jahr 01 und spart sofort Steuern. Der private Vermieter (Überschussrechner) erhält die Zahlung erst Mitte Januar 02 und versteuert sie deshalb erst in 02. Der Fiskus erstattet also in 01 und kassiert erst in 02." },
      { type: "p", text: "Die Folge ist ein zinsloser Steuerkredit: Die Steuerpflichtigen können den Steuerbetrag in der Zwischenzeit verzinslich anlegen. Der daraus entstehende Vermögensvorteil heißt Nettozinseffekt. Allgemein bei Steuerbetrag S, Kapitalmarktzins i und Steuersatz s über eine Periode:" },
      { type: "formula", tex: "\\text{Nettozinseffekt} = S \\cdot i \\cdot (1 - s)" },
      { type: "p", text: "Neben dem Zinseffekt kann ein Steuersatzeffekt auftreten: Ist der Steuersatz im Jahr der Entlastung höher als im Jahr der Belastung, entsteht ein zusätzlicher Vorteil; im umgekehrten Fall ein Nachteil, der den Zinseffekt aufzehren kann." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Die zeitliche Korrespondenz zwischen Steuerentlastung und Steuerbelastung wird durchbrochen: Eine Ausgabe von 100 mindert die Steuer in t1, die korrespondierende Einnahme wird erst in t2 besteuert. Zeigen Sie an einem Zwei-Zeitpunkte-Beispiel die Vermögenseffekte des zinslosen Steuerkredits. Steuersatz in t1 und t2: 40 %, Kapitalmarktzins: 10 %.",
        solution: [
          { type: "p", text: "t1: Steuerentlastung von 100 · 40 % = 40. Dieser Betrag wird zu 10 % angelegt." },
          { type: "p", text: "t2: Die Steuerbelastung von 40 wird fällig. Aus der Anlage stehen 40 + 4 Zinsen zur Verfügung. Die Zinsen von 4 sind steuerpflichtig:" },
          { type: "formula", tex: "\\text{Nettozinseffekt} = 40 \\cdot 10\\,\\% \\cdot (1 - 40\\,\\%) = 2{,}4" },
          { type: "p", text: "Ohne Durchbrechung der Korrespondenz (Entlastung und Belastung im selben Jahr) gäbe es keinen Effekt. Der Steuerpflichtige hat also durch den zinslosen Steuerkredit des Fiskus ein Mehrvermögen von 2,4 in t2. Bezogen auf t1 (Barwert bei Nachsteuerzins 6 %): 40 − 40 / 1,06 ≈ 2,26." },
          { type: "p", text: "Ergänzung: Weichen die Steuersätze ab, kommt ein Steuersatzeffekt hinzu. Gründe sind z. B. Tarifänderungen, Progression bei schwankendem Einkommen oder Verlustjahre. Beispiel: Entlastung in t1 zu 40 %, Belastung in t2 zu 30 % → zusätzlicher Vorteil von 10. Umgekehrt (30 % → 40 %) würde ein Nachteil von 10 den Zinsvorteil von 2,4 übersteigen." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Zahnarzt ermittelt seinen Gewinn nach § 4 Abs. 3 EStG und kauft in t0 Gold für 100 GE. In t1 verkauft er es für 110 GE. Ermitteln Sie Vor- und Nachsteuerrendite bei einem Steuersatz von 40 %, wenn das Gold (a) dem Anlagevermögen oder (b) dem Umlaufvermögen zugeordnet wird (vereinfachend Sofortabzug der Anschaffungskosten beim Umlaufvermögen). Wie beurteilen Sie das Ergebnis?",
        solution: [
          { type: "p", text: "Vorsteuerrendite in beiden Fällen: (110 − 100) / 100 = 10 %." },
          { type: "p", text: "(a) Anlagevermögen: Gold ist nicht abnutzbar. Die Anschaffungskosten werden erst bei der Veräußerung abgezogen. Gewinn in t1: 110 − 100 = 10, Steuer 4." },
          { type: "formula", tex: "t_0: -100, \\quad t_1: 110 - 4 = 106 \\Rightarrow r_{\\text{nach}} = 6\\,\\%" },
          { type: "p", text: "(b) Umlaufvermögen: Die Anschaffungskosten sind bei Zahlung in t0 Betriebsausgabe und erzeugen eine Steuerersparnis von 40. Der Verkaufserlös in t1 ist voll Betriebseinnahme, Steuer 44." },
          { type: "formula", tex: "t_0: -100 + 40 = -60, \\quad t_1: 110 - 44 = 66 \\Rightarrow r_{\\text{nach}} = \\frac{66}{60} - 1 = 10\\,\\%" },
          { type: "p", text: "Beurteilung: Die Vermögensmehrung ist in beiden Fällen identisch (10 GE vor Steuern), die Besteuerung aber nicht. Im Umlaufvermögen entsteht durch den Sofortabzug ein zinsloser Steuerkredit – die Nachsteuerrendite entspricht der Vorsteuerrendite, die Steuer ist faktisch „neutralisiert“. Das verletzt die Gleichmäßigkeit und Neutralität der Besteuerung und war Grundlage von „Goldfinger“-Steuersparmodellen. Der Gesetzgeber hat solche Modelle inzwischen eingeschränkt (u. a. § 15b Abs. 3a EStG)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Nach welchem Prinzip werden Einnahmen bei der Überschussermittlung zeitlich zugeordnet?", options: ["Nach der wirtschaftlichen Verursachung", "Nach dem Zu- und Abflussprinzip (§ 11 EStG)", "Nach dem Datum der Rechnungsstellung durch den Leistenden", "Nach dem Ende des Wirtschaftsjahres"], correctIndex: 1, explanation: "Bei der Überschussermittlung gilt grundsätzlich das Zu- und Abflussprinzip: Einnahmen sind im Jahr des Zuflusses, Ausgaben im Jahr des Abflusses zu erfassen. Bilanzierer ordnen dagegen nach wirtschaftlicher Verursachung zu." },
      { id: "q2", question: "Was ist ein „zinsloser Steuerkredit“?", options: ["Ein Darlehen des Finanzamts zu 0 % Zinsen auf Antrag", "Der Vorteil, dass die Steuerentlastung vor der Steuerbelastung eintritt", "Eine Stundung der Steuerschuld wegen vorübergehender Zahlungsschwierigkeiten", "Ein Kredit, dessen Zinsen nicht steuerlich abziehbar sind"], correctIndex: 1, explanation: "Fallen Steuerentlastung und -belastung zeitlich auseinander (frühere Entlastung, spätere Belastung), stellt der Fiskus dem Steuerpflichtigen faktisch zinslos Liquidität zur Verfügung." },
      { id: "q3", question: "Steuerentlastung in t1: 40; Belastung in t2: 40; Zins 10 %; Steuersatz 40 %. Wie hoch ist der Nettozinseffekt in t2?", options: ["4,0", "1,6", "2,4", "0"], correctIndex: 2, explanation: "Zinsen auf 40 bei 10 %: 4. Diese sind mit 40 % zu versteuern, es bleiben 4 · (1 − 0,4) = 2,4." },
      { id: "q4", question: "Wann liegt nach der Rechtsprechung ein Zufluss vor?", options: ["Wenn eine Rechnung geschrieben wurde", "Wenn der Vertrag unterschrieben ist", "Wenn der Empfänger wirtschaftlich über den Betrag verfügen kann", "Am Ende des Kalenderjahres, in dem die vereinbarte Leistung erbracht wurde"], correctIndex: 2, explanation: "Zufluss bedeutet Erlangung der wirtschaftlichen Verfügungsmacht, z. B. durch Barzahlung, Gutschrift auf dem Konto oder eine frei verfügbare Gutschrift in den Büchern des Schuldners." },
      { id: "q5", question: "Wo entsteht typischerweise eine Korrespondenzlücke?", options: ["Zwischen zwei bilanzierenden Unternehmen", "Zwischen bilanzierendem Mieter und privatem Vermieter", "Zwischen zwei Arbeitnehmern", "Nur bei der Umsatzsteuer"], correctIndex: 1, explanation: "Treffen Bilanzierung (wirtschaftliche Verursachung) und Überschussrechnung (Zahlungszeitpunkt) aufeinander, können Aufwand beim einen und Einnahme beim anderen in verschiedene Jahre fallen." },
      { id: "q6", question: "Was passiert, wenn der Steuersatz im Jahr der Belastung deutlich höher ist als im Jahr der Entlastung?", options: ["Der Vorteil aus dem zinslosen Steuerkredit wird dadurch noch deutlich größer", "Es entsteht ein negativer Steuersatzeffekt, der den Zinsvorteil aufzehren kann", "Es gibt keinen Einfluss", "Die Steuerbelastung entfällt vollständig"], correctIndex: 1, explanation: "Neben dem Zinseffekt wirkt ein Steuersatzeffekt: Wird zu einem niedrigen Satz entlastet und zu einem höheren Satz belastet, entsteht ein Nachteil, der den Zinsvorteil übersteigen kann." },
      { id: "yn1", type: "yesno", question: "Ist die Nachsteuerrendite einer Goldanlage im Umlaufvermögen eines 4-III-Rechners mit Sofortabzug höher als im Anlagevermögen?", correctAnswer: true, reasons: ["Ja, weil Gold im Umlaufvermögen gesetzlich steuerfrei ist.", "Ja, weil der Sofortabzug wie ein zinsloser Steuerkredit wirkt.", "Nein, weil beide Varianten zur gleichen Steuer zum gleichen Zeitpunkt führen.", "Nein, weil Gold im Umlaufvermögen höher besteuert wird."], correctReasonIndex: 1, explanation: "Im Umlaufvermögen werden die Anschaffungskosten sofort abgezogen (Steuerersparnis in t0), der Erlös erst später besteuert. Die Steuer wirkt wie ein zinsloser Kredit – die Nachsteuerrendite steigt im Beispiel von 6 % (Anlagevermögen) auf 10 %." }
    ]
  }
];
