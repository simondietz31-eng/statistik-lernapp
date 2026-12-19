const UBST_CHAPTER3_TOPICS = [
  {
    id: "ubst-erwerb-konsum",
    chapter: 3,
    order: 1,
    title: "Doppelnatur des Menschen: Erwerbs- und Konsumsphäre",
    icon: "🧑‍💼",
    summary: "Erwerbssphäre (Einkommenserzielung) vs. Konsumsphäre (Einkommensverwendung), die sieben Einkunftsarten und Aufwendungen im Grenzbereich.",
    explanation: [
      { type: "p", text: "Der Mensch hat steuerlich eine Doppelnatur: Er ist Erwerbsperson und Konsumperson." },
      { type: "list", items: [
        "Erwerbssphäre (betrieblich/beruflich) = Einkommenserzielung. Grundsatz: Alle erwerbsbezogenen Einnahmen und Ausgaben sind steuerlich relevant.",
        "Konsumsphäre (privat) = Einkommensverwendung. Grundsatz: Private Ausgaben sind steuerlich nicht relevant."
      ]},
      { type: "p", text: "Merkmale der Erwerbssphäre sind ein steuerlicher Totalerfolg (Einkünfteerzielungsabsicht) und Ausgaben, die mit der Einkünfteerzielung in Verbindung stehen. Zur Erwerbssphäre gehören die sieben Einkunftsarten:" },
      { type: "list", items: [
        "1. Land- und Forstwirtschaft",
        "2. Gewerbebetrieb",
        "3. Selbständige Arbeit",
        "4. Nichtselbständige Arbeit",
        "5. Kapitalvermögen",
        "6. Vermietung und Verpachtung",
        "7. Sonstige Einkünfte (§ 22 EStG)"
      ]},
      { type: "p", text: "Zur Konsumsphäre gehört, was keinen steuerlichen Totalerfolg erwarten lässt oder nicht mit der Einkünfteerzielung zusammenhängt. Verbundene Themen sind die Liebhaberei (Hobby), Sonderausgaben und außergewöhnliche Belastungen, private Schuldzinsen und der Familienlastenausgleich." },
      { type: "p", text: "Im Grenzbereich zwischen beiden Sphären liegen Aufwendungen, die sowohl beruflich als auch privat veranlasst sein können. Der Gesetzgeber hat sie in § 4 Abs. 5 EStG (und angrenzenden Vorschriften) besonders geregelt, z. B.:" },
      { type: "list", items: [
        "Geschenke an Geschäftsfreunde, falls über 50 € pro Empfänger und Jahr (dann nicht abziehbar)",
        "Bewirtungen aus geschäftlichem Anlass: nur 70 % der angemessenen Aufwendungen abziehbar",
        "Gästehäuser außerhalb des Betriebsortes sowie Jagd, Fischerei, Segel- oder Motoryachten",
        "Verpflegungsmehraufwand, Fahrten zwischen Wohnung und erster Tätigkeitsstätte, doppelte Haushaltsführung, häusliches Arbeitszimmer",
        "Geldbußen, Ordnungs- und Verwarnungsgelder, Zinsen auf hinterzogene Steuern, Schmiergeldzahlungen (nicht abziehbar)"
      ]},
      { type: "p", text: "Weil Erwerbsausgaben die Steuer mindern und Konsumausgaben nicht, haben Steuerpflichtige einen Anreiz, private Ausgaben in die Erwerbssphäre zu verlagern. Daraus entstehen Zuordnungsstreitigkeiten mit dem Finanzamt." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Nehmen Sie Stellung zur These: „Bei Erwerbsausgaben zahlt der Fiskus beim Steuersatz von 50 % die Hälfte dazu!“ Veranschaulichen Sie Ihre Überlegungen an einem einfachen Beispiel und gehen Sie auf die Anreize ein.",
        solution: [
          { type: "p", text: "Beispiel: Ein Selbständiger mit einem Grenzsteuersatz von 50 % kauft einen Laptop für 2.000 €." },
          { type: "list", items: [
            "Privat genutzt (Konsumsphäre): Die Ausgabe mindert die Steuer nicht. Die wirtschaftliche Belastung beträgt 2.000 €.",
            "Beruflich genutzt (Erwerbssphäre): Die Ausgabe mindert den Gewinn um 2.000 € (ggf. über Abschreibung verteilt), die Steuer sinkt um 1.000 €. Die Nettobelastung beträgt nur 1.000 €."
          ]},
          { type: "p", text: "Die These stimmt also in dem Sinne, dass die Steuerersparnis die Hälfte der Ausgabe ausmacht – allerdings nur, wenn genügend steuerpflichtiges Einkommen vorhanden ist und der Grenzsteuersatz tatsächlich 50 % beträgt. „Geschenkt“ ist die Ausgabe trotzdem nicht: Die Hälfte trägt der Steuerpflichtige weiterhin selbst." },
          { type: "p", text: "Anreize: Es lohnt sich, private Ausgaben als betrieblich darzustellen (z. B. Dienstwagen, Reisen, Arbeitszimmer). Gleichzeitig verleitet der Abzug zu Ausgaben, die man ohne Steuerersparnis nicht getätigt hätte („Steuersparmodelle“). Der Gesetzgeber begrenzt deshalb den Abzug bei Aufwendungen im Grenzbereich." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ordnen Sie zu, ob die Aufwendungen grundsätzlich der Erwerbssphäre, der Konsumsphäre oder dem Grenzbereich zuzuordnen sind: (a) Gehalt, das ein Unternehmen an seine Mitarbeiter zahlt, (b) Urlaubsreise einer Angestellten, (c) Geschäftsessen mit einem Kunden, (d) Bußgeld wegen zu schnellen Fahrens auf einer Dienstfahrt, (e) Kinokarte am Wochenende.",
        solution: [
          { type: "list", items: [
            "(a) Erwerbssphäre: Betriebsausgabe, voll abziehbar.",
            "(b) Konsumsphäre: Kosten der privaten Lebensführung (§ 12 EStG), nicht abziehbar.",
            "(c) Grenzbereich: Bewirtungsaufwand, nur zu 70 % abziehbar (§ 4 Abs. 5 S. 1 Nr. 2 EStG).",
            "(d) Grenzbereich: zwar beruflich veranlasst, aber Geldbußen sind nicht abziehbar (§ 4 Abs. 5 S. 1 Nr. 8 EStG).",
            "(e) Konsumsphäre: private Freizeitgestaltung, nicht abziehbar."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welcher Grundsatz gilt für Ausgaben in der Konsumsphäre?", options: ["Sie sind voll steuerlich abziehbar", "Sie sind grundsätzlich steuerlich nicht relevant", "Sie sind zu 50 % abziehbar", "Sie erhöhen das zu versteuernde Einkommen des Steuerpflichtigen"], correctIndex: 1, explanation: "Die Konsumsphäre betrifft die Einkommensverwendung. Private Ausgaben sind grundsätzlich unbeachtlich (§ 12 EStG). Ausnahmen sind Sonderausgaben und außergewöhnliche Belastungen." },
      { id: "q2", question: "Wie viele Einkunftsarten kennt das Einkommensteuergesetz?", options: ["Fünf", "Sechs", "Sieben", "Acht"], correctIndex: 2, explanation: "§ 2 Abs. 1 EStG nennt sieben Einkunftsarten: Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit, nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung sowie sonstige Einkünfte." },
      { id: "q3", question: "Bis zu welchem Betrag pro Empfänger und Jahr sind Geschenke an Geschäftsfreunde abziehbar?", options: ["35 €", "50 €", "70 €", "100 €"], correctIndex: 1, explanation: "Seit 2024 liegt die Grenze bei 50 € pro Empfänger und Wirtschaftsjahr (vorher 35 €). Wird sie überschritten, ist das gesamte Geschenk nicht abziehbar." },
      { id: "q4", question: "Zu welchem Anteil sind angemessene Bewirtungsaufwendungen aus geschäftlichem Anlass abziehbar?", options: ["Zu 100 %", "Zu 50 %", "Zu 30 %", "Zu 70 %"], correctIndex: 3, explanation: "Nach § 4 Abs. 5 S. 1 Nr. 2 EStG sind Bewirtungsaufwendungen aus geschäftlichem Anlass zu 70 % abziehbar, soweit sie angemessen sind. Der Rest wird als privat mitveranlasst angesehen." },
      { id: "q5", question: "Welche der folgenden Ausgaben ist trotz beruflicher Veranlassung NICHT abziehbar?", options: ["Fachliteratur für den Beruf", "Geldbuße wegen Falschparkens auf einer Dienstfahrt", "Beiträge zu einem Berufsverband", "Typische Berufskleidung (z. B. Arbeitsschutzkleidung)"], correctIndex: 1, explanation: "Geldbußen, Ordnungs- und Verwarnungsgelder sind nach § 4 Abs. 5 S. 1 Nr. 8 EStG nicht abziehbar – der Staat soll die Sanktion nicht über die Steuer mitfinanzieren." },
      { id: "q6", question: "Welchen Anreiz schafft die unterschiedliche Behandlung von Erwerbs- und Konsumausgaben?", options: ["Private Ausgaben möglichst in die Erwerbssphäre zu verlagern", "Möglichst wenig zu verdienen", "Erwerbsausgaben möglichst in die Konsumsphäre zu verschieben, um Steuern zu sparen", "Keine Ausgaben mehr zu tätigen"], correctIndex: 0, explanation: "Da nur Erwerbsausgaben die Steuer mindern, versuchen Steuerpflichtige, gemischt oder privat veranlasste Ausgaben als beruflich darzustellen. Das führt zu Zuordnungsstreitigkeiten." },
      { id: "q7", question: "Welches Merkmal kennzeichnet die Erwerbssphäre?", options: ["Kein steuerlicher Totalerfolg", "Ausgaben ohne jeden Zusammenhang mit der Einkünfteerzielung", "Ein steuerlicher Totalerfolg (Einkünfteerzielungsabsicht)", "Ausschließlich Ausgaben für die Familie"], correctIndex: 2, explanation: "Zur Erwerbssphäre gehört eine Tätigkeit, wenn sie auf einen positiven steuerlichen Totalerfolg ausgerichtet ist und die Ausgaben mit der Einkünfteerzielung zusammenhängen." },
      { id: "yn1", type: "yesno", question: "Kostet eine beruflich veranlasste Ausgabe von 1.000 € einen Steuerpflichtigen mit 42 % Grenzsteuersatz wirtschaftlich gar nichts?", correctAnswer: false, reasons: ["Ja, denn der Fiskus erstattet beruflich veranlasste Ausgaben vollständig.", "Nein, denn beruflich veranlasste Ausgaben dürfen niemals abgezogen werden.", "Nein, denn die Steuerersparnis beträgt nur 420 €, die restlichen 580 € trägt er selbst.", "Ja, denn sie verringert die festzusetzende Steuerschuld direkt um den vollen Betrag von 1.000 €."], correctReasonIndex: 2, explanation: "Erwerbsausgaben mindern die Bemessungsgrundlage, nicht die Steuer selbst. Die Ersparnis beträgt Ausgabe × Grenzsteuersatz = 420 €. Die Nettobelastung liegt bei 580 €." }
    ]
  },
  {
    id: "ubst-liebhaberei",
    chapter: 3,
    order: 2,
    title: "Liebhaberei",
    icon: "🎨",
    summary: "Wann eine Tätigkeit steuerlich als Hobby gilt: Einkünfteerzielungsabsicht und steuerlicher Totalerfolg.",
    explanation: [
      { type: "p", text: "Ob eine Tätigkeit der Einkommenserzielung oder der Einkommensverwendung zugeordnet wird, hängt davon ab, ob eine Einkünfteerzielungsabsicht vorliegt. Maßstab ist der steuerliche Totalerfolg vor Steuern über die gesamte Dauer der Tätigkeit:" },
      { type: "formula", tex: "\\text{Totalerfolg} = \\sum \\text{steuerlich relevante Einnahmen} - \\sum \\text{steuerlich relevante Ausgaben}" },
      { type: "list", items: [
        "Totalerfolg > 0: Zuordnung zur Einkommenserzielungssphäre → eine der sieben Einkunftsarten → Gewinne werden besteuert, Verluste können verrechnet werden.",
        "Totalerfolg ≤ 0: „Liebhaberei“ (Hobby) → Einkommensverwendungssphäre → keine ertragsteuerliche Beachtung, d. h. weder Besteuerung der Gewinne noch Verrechnung der Verluste."
      ]},
      { type: "p", text: "Wichtig: Es zählen nur steuerlich relevante Größen. Ein steuerfreier Veräußerungsgewinn im Privatvermögen (z. B. nach Ablauf der Veräußerungsfrist des § 23 EStG) geht nicht in den Totalerfolg ein, auch wenn er wirtschaftlich zum Erfolg beiträgt." },
      { type: "p", text: "Typische Liebhaberei-Fälle sind dauerhaft verlustbringende Tätigkeiten mit Bezug zur privaten Lebensführung, etwa Pferdezucht, ein Weingut als Hobby oder ein langjährig defizitärer Nebenbetrieb. Der Anreiz für den Steuerpflichtigen: Die Verluste sollen mit anderen Einkünften verrechnet werden – genau das verhindert die Einordnung als Liebhaberei." },
      { type: "p", text: "Bei kleinen Photovoltaikanlagen bis 30 kW(p) stellt sich die Frage heute nicht mehr, weil die Erträge nach § 3 Nr. 72 EStG steuerfrei sind." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ein Vermietungsobjekt wird in t0 für 100 gekauft und erwirtschaftet einen laufenden jährlichen Überschuss vor Abschreibungen und Zinsen von 4. Es wird linear über 50 Jahre abgeschrieben. Nach zwei Jahren (vereinfacht angenommene Veräußerungsfrist analog § 23 EStG) wird es für 106 verkauft. Prüfen Sie, ob Liebhaberei vorliegt, wenn das Objekt (1) vollständig mit Eigenkapital oder (2) vollständig über ein endfälliges Bankdarlehen mit 6 % Zinsen p. a. finanziert wird.",
        solution: [
          { type: "p", text: "Jährliche Abschreibung: 100 / 50 = 2. Der Veräußerungsgewinn ist steuerfrei, da die Veräußerungsfrist abgelaufen ist, und zählt daher nicht zum steuerlichen Totalerfolg." },
          { type: "p", text: "(1) Eigenfinanzierung:" },
          { type: "formula", tex: "\\text{Totalerfolg} = 2 \\cdot (4 - 2) = +4 > 0" },
          { type: "p", text: "→ Einkünfteerzielungsabsicht liegt vor. Einkünfte aus Vermietung und Verpachtung, keine Liebhaberei." },
          { type: "p", text: "(2) Fremdfinanzierung (Zinsen 6 % von 100 = 6 pro Jahr):" },
          { type: "formula", tex: "\\text{Totalerfolg} = 2 \\cdot (4 - 2 - 6) = -8 < 0" },
          { type: "p", text: "→ Kein positiver steuerlicher Totalerfolg, also Liebhaberei. Die Verluste von −4 pro Jahr dürfen nicht mit anderen Einkünften verrechnet werden." },
          { type: "p", text: "Anmerkung: Wirtschaftlich (vor Steuern) lohnt sich auch Variante 2: laufend 2 · (4 − 6) = −4 plus Wertsteigerung 6 ergibt +2. Steuerlich zählt jedoch nur der steuerpflichtige Teil – und der ist negativ." }
        ]
      },
      {
        id: "ex2",
        prompt: "Eine Lehrerin betreibt nebenbei eine Pferdezucht. In den letzten 15 Jahren hat sie jedes Jahr Verluste von rund 8.000 € erzielt, ohne ihr Konzept zu ändern. Sie möchte die Verluste mit ihrem Gehalt verrechnen. Wie ist das steuerlich zu beurteilen?",
        solution: [
          { type: "p", text: "Über die gesamte Dauer ist kein positiver Totalerfolg zu erwarten. Die dauerhaften Verluste ohne Gegenmaßnahmen und der Bezug zur privaten Lebensführung (Pferdeliebhaberei) sprechen gegen eine Einkünfteerzielungsabsicht." },
          { type: "p", text: "Die Pferdezucht ist daher Liebhaberei und gehört zur Einkommensverwendungssphäre. Die Verluste sind steuerlich unbeachtlich und können nicht mit den Einkünften aus nichtselbständiger Arbeit verrechnet werden." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wann liegt steuerlich Liebhaberei vor?", options: ["Wenn eine Tätigkeit Spaß macht", "Wenn kein positiver steuerlicher Totalerfolg zu erwarten ist", "Wenn in einem einzelnen Veranlagungsjahr ein steuerlicher Verlust entsteht", "Wenn die Tätigkeit nebenberuflich ausgeübt wird"], correctIndex: 1, explanation: "Entscheidend ist die Einkünfteerzielungsabsicht: Ist über die gesamte Dauer kein positiver steuerlicher Totalerfolg zu erwarten, liegt Liebhaberei vor. Ein einzelnes Verlustjahr reicht dafür nicht." },
      { id: "q2", question: "Welche Folge hat die Einordnung als Liebhaberei?", options: ["Verluste sind doppelt abziehbar", "Gewinne werden mit 25 % pauschal besteuert", "Keine ertragsteuerliche Beachtung – weder Gewinne noch Verluste", "Die Tätigkeit wird automatisch als gewerbesteuerpflichtiger Gewerbebetrieb behandelt"], correctIndex: 2, explanation: "Liebhaberei gehört zur Einkommensverwendung (Konsumsphäre). Weder Gewinne noch Verluste werden ertragsteuerlich berücksichtigt." },
      { id: "q3", question: "Wie wird der steuerliche Totalerfolg berechnet?", options: ["Steuerlich relevante Einnahmen minus steuerlich relevante Ausgaben über die gesamte Dauer", "Umsatz des ersten Jahres minus Kosten des ersten Jahres", "Wirtschaftlicher Gesamtgewinn einschließlich aller steuerfreien privaten Wertsteigerungen", "Durchschnittlicher Jahresgewinn der letzten drei Jahre"], correctIndex: 0, explanation: "Der Totalerfolg umfasst nur steuerlich relevante Einnahmen und Ausgaben über die gesamte Dauer der Tätigkeit. Steuerfreie Wertsteigerungen (z. B. private Veräußerungen nach Fristablauf) bleiben außen vor." },
      { id: "q4", question: "Warum zählt ein steuerfreier privater Veräußerungsgewinn nicht zum steuerlichen Totalerfolg?", options: ["Weil er wirtschaftlich keine Bedeutung hat", "Weil nur steuerlich relevante Einnahmen und Ausgaben in den Totalerfolg eingehen", "Weil Veräußerungsgewinne steuerlich immer erst nach Ablauf von 10 Jahren entstehen", "Weil er bereits in der Abschreibung enthalten ist"], correctIndex: 1, explanation: "Die Prüfung der Einkünfteerzielungsabsicht bezieht sich auf die steuerbaren Einkünfte. Was steuerlich nicht erfasst wird, kann auch keinen positiven steuerlichen Totalerfolg begründen." },
      { id: "q5", question: "Ein Vermietungsobjekt bringt bei Eigenfinanzierung einen Totalerfolg von +4, bei voller Fremdfinanzierung von −8. Was folgt daraus?", options: ["In beiden Fällen liegt Liebhaberei vor", "Bei Eigenfinanzierung liegt Liebhaberei vor, bei Fremdfinanzierung nicht", "In keinem Fall liegt Liebhaberei vor", "Bei Fremdfinanzierung liegt Liebhaberei vor, bei Eigenfinanzierung nicht"], correctIndex: 3, explanation: "Die Finanzierung beeinflusst den steuerlichen Totalerfolg: Schuldzinsen sind Werbungskosten und können den Totalerfolg negativ machen. Bei −8 fehlt die Einkünfteerzielungsabsicht, bei +4 liegt sie vor." },
      { id: "q6", question: "Warum ist die Einordnung als Liebhaberei für Steuerpflichtige meist nachteilig?", options: ["Weil dann Umsatzsteuer anfällt", "Weil die Verluste nicht mit anderen Einkünften verrechnet werden können", "Weil der Steuersatz auf 45 % steigt", "Weil die Tätigkeit dann beim Gewerbeamt abgemeldet und untersagt wird"], correctIndex: 1, explanation: "Hobby-Tätigkeiten erzeugen typischerweise Verluste. Ohne Einkünfteerzielungsabsicht entfällt die Verlustverrechnung mit anderen Einkünften, z. B. mit dem Gehalt." },
      { id: "yn1", type: "yesno", question: "Liegt automatisch Liebhaberei vor, wenn eine neu gegründete Tätigkeit in den ersten drei Jahren Verluste erzielt?", correctAnswer: false, reasons: ["Ja, denn mehr als zwei Verlustjahre in Folge führen gesetzlich zwingend zur Liebhaberei.", "Nein, denn entscheidend ist der über die gesamte Dauer erwartete steuerliche Totalerfolg.", "Ja, denn Anlaufverluste werden steuerlich nur bei Kapitalgesellschaften überhaupt anerkannt.", "Nein, denn Verluste werden ohnehin nie steuerlich berücksichtigt."], correctReasonIndex: 1, explanation: "Anlaufverluste sind bei neuen Tätigkeiten üblich. Maßgeblich ist, ob über die gesamte Dauer ein positiver steuerlicher Totalerfolg zu erwarten ist. Erst wenn das nicht der Fall ist (z. B. bei dauerhaften Verlusten ohne Gegensteuern), liegt Liebhaberei vor." }
    ]
  },
  {
    id: "ubst-ausgabenabzug",
    chapter: 3,
    order: 3,
    title: "Überblick Ausgabenabzug",
    icon: "➖",
    summary: "Betriebsausgaben und Werbungskosten als Regel, Abzugsverbote als Ausnahme; Sonderausgaben und außergewöhnliche Belastungen als Ausnahme in der Konsumsphäre.",
    explanation: [
      { type: "p", text: "Ausgaben zur Einkommenserzielung sind in der Regel abziehbar:" },
      { type: "list", items: [
        "Betriebsausgaben (§ 4 Abs. 4 EStG): Aufwendungen, die durch den Betrieb veranlasst sind – bei den Gewinneinkunftsarten 1–3.",
        "Werbungskosten (§ 9 Abs. 1 S. 1 EStG): Aufwendungen zur Erwerbung, Sicherung und Erhaltung der Einnahmen – bei den Überschusseinkunftsarten 4–7."
      ]},
      { type: "p", text: "Ausnahmsweise sind Erwerbsausgaben nur begrenzt oder gar nicht abziehbar (§ 3c, § 4 Abs. 5, 5b, 6, § 9, § 20 Abs. 9 EStG):" },
      { type: "list", items: [
        "Begrenzt abziehbar: z. B. Geschenke, Bewirtung, häusliches Arbeitszimmer",
        "Nicht abziehbar: z. B. Geldbußen, Schmiergelder, Gewerbesteuerzahlungen (§ 4 Abs. 5b EStG)",
        "Ausgaben im Zusammenhang mit (teilweise) steuerfreien Einnahmen sind entsprechend (teilweise) nicht abziehbar (§ 3c EStG)",
        "Bei Kapitaleinkünften ist nur der Sparer-Pauschbetrag von 1.000 € (2.000 € bei Zusammenveranlagung) abziehbar; tatsächliche Werbungskosten sind ausgeschlossen (§ 20 Abs. 9 EStG)"
      ]},
      { type: "p", text: "Ausgaben zur Einkommensverwendung sind in der Regel nicht abziehbar (§ 12 EStG): Kosten der privaten Lebensführung, freiwillige Zuwendungen bzw. Zuwendungen aufgrund freiwillig begründeter Rechtspflicht, Zuwendungen an Unterhaltsberechtigte, Personensteuern, Umsatzsteuer auf Entnahmen sowie Geldstrafen." },
      { type: "p", text: "Ausnahmsweise sind Konsumausgaben abziehbar, wenn der Staat sie fördern möchte oder sie die Leistungsfähigkeit zwangsläufig mindern:" },
      { type: "list", items: [
        "Sonderausgaben (§§ 10–10g EStG): grundsätzlich in beschränkter Höhe, teilweise unbeschränkt (z. B. Vorsorgeaufwendungen, Kirchensteuer, Spenden, Kosten der Erstausbildung)",
        "Außergewöhnliche Belastungen (§§ 33, 33a, 33b EStG): nicht typisierte (z. B. Krankheitskosten) in voller Höhe nach Kürzung um die zumutbare Belastung; typisierte (z. B. Unterhalt, Behinderten-Pauschbetrag) in beschränkter Höhe oder mit Pauschbeträgen"
      ]}
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie zu – Betriebsausgabe, Werbungskosten, Sonderausgabe, außergewöhnliche Belastung oder nicht abziehbar: (a) Fachbücher einer angestellten Steuerberaterin, (b) Kirchensteuer, (c) Miete für das Büro eines Gewerbetreibenden, (d) selbst getragene Kosten einer Zahnoperation, (e) Kleidung für den Alltag, (f) Gewerbesteuer einer OHG.",
        solution: [
          { type: "list", items: [
            "(a) Werbungskosten (Einkünfte aus nichtselbständiger Arbeit, § 9 EStG)",
            "(b) Sonderausgabe (§ 10 Abs. 1 Nr. 4 EStG), unbeschränkt abziehbar",
            "(c) Betriebsausgabe (§ 4 Abs. 4 EStG)",
            "(d) Außergewöhnliche Belastung (§ 33 EStG), abziehbar nach Kürzung um die zumutbare Belastung",
            "(e) Nicht abziehbar – Kosten der privaten Lebensführung (§ 12 EStG)",
            "(f) Nicht abziehbar (§ 4 Abs. 5b EStG), obwohl betrieblich veranlasst – dafür gibt es die Steuerermäßigung nach § 35 EStG"
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Warum ist es für den Steuerpflichtigen in der Regel günstiger, wenn eine Ausgabe als Werbungskosten statt als Sonderausgabe gilt?",
        solution: [
          { type: "list", items: [
            "Werbungskosten mindern bereits die Einkünfte und können zu negativen Einkünften führen, die mit anderen Einkünften verrechnet oder in andere Jahre vor- bzw. zurückgetragen werden (§ 10d EStG).",
            "Sonderausgaben werden erst vom Gesamtbetrag der Einkünfte abgezogen, der dadurch nicht negativ werden darf. Ein nicht ausgeschöpfter Abzug geht endgültig verloren.",
            "Viele Sonderausgaben sind der Höhe nach begrenzt (z. B. Erstausbildungskosten auf 6.000 € pro Jahr)."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie sind Betriebsausgaben definiert (§ 4 Abs. 4 EStG)?", options: ["Aufwendungen zur Erwerbung, Sicherung und Erhaltung der Einnahmen", "Aufwendungen, die durch den Betrieb veranlasst sind", "Alle Ausgaben eines Unternehmers im Kalenderjahr", "Kosten der privaten Lebensführung eines Unternehmers"], correctIndex: 1, explanation: "Betriebsausgaben sind Aufwendungen, die durch den Betrieb veranlasst sind (Veranlassungsprinzip). Die Formulierung „Erwerbung, Sicherung und Erhaltung der Einnahmen“ ist die Definition der Werbungskosten in § 9 EStG." },
      { id: "q2", question: "Bei welchen Einkunftsarten spricht man von Werbungskosten?", options: ["Bei den Einkunftsarten 1–3", "Nur bei Einkünften aus Gewerbebetrieb", "Bei den Überschusseinkunftsarten 4–7", "Bei allen sieben Einkunftsarten"], correctIndex: 2, explanation: "Werbungskosten gibt es bei den Überschusseinkunftsarten (nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte). Bei den Gewinneinkunftsarten heißen die Erwerbsausgaben Betriebsausgaben." },
      { id: "q3", question: "Welche der folgenden Ausgaben ist eine außergewöhnliche Belastung?", options: ["Spende an ein Tierheim", "Selbst getragene Krankheitskosten", "Beiträge zur Haftpflichtversicherung", "Kosten für ein Fitnessstudio"], correctIndex: 1, explanation: "Krankheitskosten sind zwangsläufige, außergewöhnliche Aufwendungen (§ 33 EStG). Sie sind nach Kürzung um die zumutbare Belastung abziehbar. Spenden und Haftpflichtbeiträge sind Sonderausgaben, das Fitnessstudio ist privat." },
      { id: "q4", question: "Welche Vorschrift regelt das grundsätzliche Abzugsverbot für Kosten der privaten Lebensführung?", options: ["§ 4 Abs. 4 EStG", "§ 9 EStG", "§ 10d EStG", "§ 12 EStG"], correctIndex: 3, explanation: "§ 12 EStG ordnet an, dass Aufwendungen für die private Lebensführung grundsätzlich nicht abziehbar sind – auch wenn sie die berufliche Tätigkeit fördern." },
      { id: "q5", question: "Warum sind Ausgaben im Zusammenhang mit steuerfreien Einnahmen nach § 3c EStG nicht abziehbar?", options: ["Damit nicht gleichzeitig die Einnahme steuerfrei und die Ausgabe steuermindernd ist", "Weil steuerfreie Einnahmen nach dem Gesetz stets als Liebhaberei gelten und daher unbeachtlich sind", "Weil diese Ausgaben immer privat veranlasst sind", "Weil sie stets als Sonderausgaben gelten"], correctIndex: 0, explanation: "Ein Steuerpflichtiger soll keinen doppelten Vorteil erhalten: steuerfreie Einnahmen und zugleich einen Abzug der zugehörigen Ausgaben. § 3c EStG stellt die Symmetrie her." },
      { id: "q6", question: "Wie werden nicht typisierte außergewöhnliche Belastungen berücksichtigt?", options: ["Gar nicht", "Mit einem festen, vom Einkommen abhängigen Pauschbetrag je Kalenderjahr", "In voller Höhe nach Kürzung um die zumutbare Belastung", "Nur zu 50 %"], correctIndex: 2, explanation: "Bei nicht typisierten agB (§ 33 EStG, z. B. Krankheitskosten) wird der Betrag um eine zumutbare Eigenbelastung gekürzt, die von Einkommen, Familienstand und Kinderzahl abhängt. Typisierte agB (§§ 33a, 33b EStG) gelten mit Höchst- oder Pauschbeträgen." },
      { id: "yn1", type: "yesno", question: "Darf ein Gewerbetreibender die gezahlte Gewerbesteuer als Betriebsausgabe abziehen?", correctAnswer: false, reasons: ["Nein, weil § 4 Abs. 5b EStG die Gewerbesteuer ausdrücklich vom Abzug ausschließt.", "Ja, weil alle betrieblich veranlassten Steuern als Betriebsausgaben voll abziehbar sind.", "Nein, weil die Gewerbesteuer zu den Kosten der privaten Lebensführung gehört.", "Ja, weil die Gewerbesteuer als Sonderausgabe gilt und deshalb unbegrenzt abziehbar ist."], correctReasonIndex: 0, explanation: "Seit 2008 sind die Gewerbesteuer und die darauf entfallenden Nebenleistungen nach § 4 Abs. 5b EStG keine Betriebsausgaben. Bei Personenunternehmen wird sie stattdessen über die Steuerermäßigung nach § 35 EStG weitgehend auf die Einkommensteuer angerechnet." }
    ]
  },
  {
    id: "ubst-studienkosten",
    chapter: 3,
    order: 4,
    title: "Studienbezogene Ausgaben: Werbungskosten oder Sonderausgaben?",
    icon: "🎓",
    summary: "Erstausbildung vs. Zweitausbildung, objektives und subjektives Nettoprinzip und die praktischen Folgen für Studierende.",
    explanation: [
      { type: "p", text: "Studienbezogene Ausgaben sind Ausgaben mit Veranlassungszusammenhang zum Studium, z. B. Studiengebühren und Semesterbeiträge, Fachliteratur, Laptop, Fahrtkosten zur Hochschule, Arbeitsmittel und ggf. Kosten einer doppelten Haushaltsführung. Miete für die eigene Wohnung am Studienort, Verpflegung oder Freizeit gehören dagegen zur privaten Lebensführung." },
      { type: "p", text: "Ob studienbezogene Ausgaben als Werbungskosten bzw. Betriebsausgaben oder nur als Sonderausgaben abziehbar sind, hängt davon ab, ob es sich um eine Erstausbildung handelt:" },
      { type: "list", items: [
        "Keine Erstausbildung (es wurde bereits ein Studium oder eine Berufsausbildung abgeschlossen) → Werbungskosten bzw. Betriebsausgaben (§ 9 Abs. 6, § 4 Abs. 9 EStG).",
        "Erstausbildung im Rahmen eines Dienstverhältnisses (z. B. duales Studium, betriebliche Ausbildung) → Werbungskosten.",
        "Erstausbildung außerhalb eines Dienstverhältnisses → nur Sonderausgaben (§ 10 Abs. 1 Nr. 7 EStG), maximal 6.000 € im Kalenderjahr."
      ]},
      { type: "p", text: "Eine abgeschlossene Berufsausbildung im Sinne des § 9 Abs. 6 EStG ist eine geordnete Ausbildung (auf Grundlage von Rechts- oder Verwaltungsvorschriften bzw. internen Vorschriften eines Bildungsträgers) von mindestens 12 Monaten in Vollzeit (durchschnittlich mindestens 20 Stunden pro Woche) mit Abschluss. Eine Abschlussprüfung muss nicht zwingend vorgesehen sein; es genügt auch, wenn nur die Prüfung bestanden wird." },
      { type: "p", text: "Die Unterschiede zwischen beiden Abzugsarten sind erheblich:" },
      { type: "list", items: [
        "Grundprinzip: Werbungskosten folgen dem objektiven Nettoprinzip (Erwerbsausgaben), Sonderausgaben dem subjektiven Nettoprinzip (geförderte Konsumausgaben).",
        "Rangfolge: Werbungskosten mindern vorrangig die Summe der Einkünfte, die negativ werden kann; Sonderausgaben werden nachrangig vom Gesamtbetrag der Einkünfte abgezogen, der nicht negativ werden darf.",
        "Zeitliche Wirkung: Bei Werbungskosten ist ein Verlustvor- bzw. -rücktrag in andere Jahre möglich; Sonderausgaben wirken nur im Entstehungsjahr, sonst geht das Potenzial unter.",
        "Betragliche Begrenzung: Werbungskosten keine; Sonderausgaben max. 6.000 € im Kalenderjahr."
      ]},
      { type: "p", text: "Da Studierende im Erststudium meist kaum Einkünfte haben, laufen die Sonderausgaben häufig ins Leere. Werbungskosten dagegen erzeugen einen vortragbaren Verlust, der die Steuer in den ersten Berufsjahren mindert." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Handelt es sich um eine Erst- oder Folgeausbildung, und sind die Ausgaben Werbungskosten oder Sonderausgaben? (1) Ausbildung zur Industriekauffrau nach dem Abitur, (2) Bachelor Mathematik nach dem Abitur (abgebrochen), (3) Bachelor BWL nach dem abgebrochenen Mathestudium, (4) Bachelor BWL nach abgeschlossener Ausbildung zum Industriekaufmann, (5) duales Bachelorstudium nach dem Abitur in Kooperation mit einem Versicherer, (6) paralleles Studium nach dem Abitur: Bachelor BWL (Abschluss März 2027) und Bachelor Informatik (Abschluss Oktober 2027), (7) Masterstudium BWL an der Hochschule Coburg.",
        solution: [
          { type: "list", items: [
            "(1) Erstausbildung, aber im Rahmen eines Dienstverhältnisses (Ausbildungsvertrag) → Werbungskosten.",
            "(2) Erstausbildung außerhalb eines Dienstverhältnisses → Sonderausgaben.",
            "(3) Weiterhin Erstausbildung, da das Mathestudium nicht abgeschlossen wurde → Sonderausgaben.",
            "(4) Folgeausbildung, da die Berufsausbildung abgeschlossen ist → Werbungskosten (vorab entstandene).",
            "(5) Erstausbildung im Rahmen eines Dienstverhältnisses → Werbungskosten.",
            "(6) Bis März 2027 sind beide Studiengänge Erstausbildung → Sonderausgaben. Nach dem BWL-Abschluss im März 2027 ist das weiterlaufende Informatikstudium eine Folgeausbildung → Ausgaben ab diesem Zeitpunkt sind Werbungskosten.",
            "(7) Folgeausbildung, da der Bachelor abgeschlossen ist → Werbungskosten."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Sie schließen im Oktober Ihr Studium ab. Im selben Jahr fallen 7.500 € studienbezogene Ausgaben an. Ab Dezember arbeiten Sie als Angestellte(r) und verdienen in diesem Jahr 5.000 € brutto. Welche steuerlichen Folgen ergeben sich in Fall 3 (BWL als Erststudium) und in Fall 4 (BWL nach abgeschlossener Ausbildung)? Arbeitnehmer-Pauschbetrag: 1.230 €.",
        solution: [
          { type: "p", text: "Fall 3 – Erststudium, Sonderausgaben:" },
          { type: "list", items: [
            "Einkünfte aus nichtselbständiger Arbeit: 5.000 − 1.230 (Pauschbetrag) = 3.770 €",
            "Sonderausgaben: max. 6.000 € (von 7.500 €), sie mindern den Gesamtbetrag der Einkünfte aber nur bis auf 0 €",
            "Einkommen: 0 €. Es fällt keine Steuer an, aber 6.000 − 3.770 = 2.230 € des Höchstbetrags und die übersteigenden 1.500 € verpuffen endgültig. Ein Vortrag in spätere Jahre ist nicht möglich."
          ]},
          { type: "p", text: "Fall 4 – Folgeausbildung, Werbungskosten:" },
          { type: "list", items: [
            "Die studienbezogenen Ausgaben sind (vorab entstandene) Werbungskosten ohne Höchstbetrag. Da sie den Pauschbetrag übersteigen, werden die tatsächlichen 7.500 € angesetzt.",
            "Einkünfte aus nichtselbständiger Arbeit: 5.000 − 7.500 = −2.500 €",
            "Der Verlust von 2.500 € wird festgestellt (§ 10d EStG) und kann in die Folgejahre vorgetragen werden, wo er das Einkommen aus dem neuen Job mindert – also tatsächlich Steuern spart."
          ]}
        ]
      },
      {
        id: "ex3",
        prompt: "Welche der folgenden Ausgaben einer Studentin haben einen Veranlassungszusammenhang mit dem Studium? Semesterbeitrag, Lehrbücher, Laptop (fast ausschließlich für das Studium genutzt), Miete der Wohnung am Heimatort, Fahrtkosten zur Hochschule, Kino-Abend mit Kommilitonen, Kosten für ein Auslandssemester (Studiengebühren, Flug).",
        solution: [
          { type: "list", items: [
            "Studienbezogen: Semesterbeitrag, Lehrbücher, Laptop, Fahrtkosten zur Hochschule, Studiengebühren und Flug für das Auslandssemester.",
            "Nicht studienbezogen (private Lebensführung): Miete der Wohnung am Heimatort, Kino-Abend."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der jährliche Höchstbetrag für Sonderausgaben für die eigene Erstausbildung?", options: ["4.000 €", "6.000 €", "8.000 €", "Unbegrenzt"], correctIndex: 1, explanation: "Nach § 10 Abs. 1 Nr. 7 EStG sind Aufwendungen für die eigene Erstausbildung bis zu 6.000 € im Kalenderjahr als Sonderausgaben abziehbar." },
      { id: "q2", question: "Ein Masterstudium nach abgeschlossenem Bachelor ist steuerlich …", options: ["… eine Erstausbildung, Kosten sind Sonderausgaben", "… eine Folgeausbildung, Kosten sind Werbungskosten", "… Liebhaberei, die Kosten sind daher nicht abziehbar", "… eine außergewöhnliche Belastung"], correctIndex: 1, explanation: "Mit dem Bachelor ist eine Erstausbildung abgeschlossen. Das Masterstudium ist daher eine Folgeausbildung, deren Kosten als (vorab entstandene) Werbungskosten abziehbar sind." },
      { id: "q3", question: "Unter welcher Voraussetzung sind Kosten einer Erstausbildung trotzdem Werbungskosten?", options: ["Wenn das Studium länger als die Regelstudienzeit von 6 Semestern dauert", "Wenn die Ausbildung im Rahmen eines Dienstverhältnisses stattfindet", "Wenn die Kosten 6.000 € übersteigen", "Wenn die Studierenden über 25 Jahre alt sind"], correctIndex: 1, explanation: "Findet die Erstausbildung im Rahmen eines Dienstverhältnisses statt (z. B. duales Studium mit Arbeitsvertrag, betriebliche Ausbildung), sind die Kosten Werbungskosten (§ 9 Abs. 6 EStG)." },
      { id: "q4", question: "Welcher Vorteil der Werbungskosten gegenüber den Sonderausgaben ist für Studierende besonders wichtig?", options: ["Werbungskosten sind auf 6.000 € begrenzt", "Werbungskosten können einen Verlust erzeugen, der in spätere Jahre vorgetragen wird", "Werbungskosten werden erst vom Einkommen abgezogen", "Werbungskosten werden nur bei Selbständigen und Gewerbetreibenden anerkannt"], correctIndex: 1, explanation: "Studierende haben meist kaum Einkünfte. Werbungskosten führen zu negativen Einkünften, die als Verlustvortrag (§ 10d EStG) später die Steuer im Beruf mindern. Sonderausgaben verfallen dagegen ungenutzt." },
      { id: "q5", question: "Welchem Grundprinzip folgen Sonderausgaben?", options: ["Objektives Nettoprinzip", "Subjektives Nettoprinzip", "Bruttoprinzip", "Zufluss- und Abflussprinzip"], correctIndex: 1, explanation: "Sonderausgaben sind (geförderte) Konsumausgaben und gehören zum subjektiven Nettoprinzip. Werbungskosten und Betriebsausgaben verwirklichen das objektive Nettoprinzip (Abzug der Erwerbsaufwendungen)." },
      { id: "q6", question: "Wie lange muss eine Berufsausbildung mindestens dauern, um als abgeschlossene Erstausbildung im Sinne des § 9 Abs. 6 EStG zu gelten?", options: ["6 Monate", "12 Monate", "24 Monate", "36 Monate"], correctIndex: 1, explanation: "Erforderlich ist eine geordnete Ausbildung mit einer vorgesehenen Dauer von mindestens 12 Monaten in Vollzeit (durchschnittlich mindestens 20 Wochenstunden)." },
      { id: "q7", question: "Jonas bricht ein Mathematikstudium ab und beginnt ein BWL-Studium. Wie sind die Kosten des BWL-Studiums zu behandeln?", options: ["Als Werbungskosten, da es sein zweites Studium ist", "Als Sonderausgaben, da noch keine Erstausbildung abgeschlossen wurde", "Als außergewöhnliche Belastung", "Gar nicht, da ein Studienfachwechsel steuerlich grundsätzlich nicht anerkannt wird"], correctIndex: 1, explanation: "Ein abgebrochenes Studium ist keine abgeschlossene Erstausbildung. Das BWL-Studium ist daher weiterhin Erstausbildung, die Kosten sind Sonderausgaben (max. 6.000 € pro Jahr)." },
      { id: "yn1", type: "yesno", question: "Kann ein nicht genutzter Sonderausgabenabzug für die Erstausbildung in spätere Jahre vorgetragen werden?", correctAnswer: false, reasons: ["Ja, denn alle Abzüge gehen automatisch in den Verlustvortrag nach § 10d EStG ein.", "Ja, denn Studierende dürfen nicht genutzte Sonderausgaben bis zu zehn Jahre lang vortragen.", "Nein, denn Sonderausgaben wirken nur im Entstehungsjahr und erzeugen keinen Verlust.", "Nein, denn für die Erstausbildung gibt es überhaupt keinen steuerlichen Abzug."], correctReasonIndex: 2, explanation: "Sonderausgaben werden vom Gesamtbetrag der Einkünfte abgezogen, der nicht negativ werden darf. Ein nicht ausgeschöpfter Abzug geht unter – anders als bei Werbungskosten, die einen vortragbaren Verlust erzeugen können." }
    ]
  }
];
