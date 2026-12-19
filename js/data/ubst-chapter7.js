const UBST_CHAPTER7_TOPICS = [
  {
    id: "ubst-einkunftsarten-zuordnung",
    chapter: 7,
    order: 1,
    title: "Einkunftsarten, Steuererhebung und Folgen der Zuordnung",
    icon: "🧭",
    summary: "Steuersubjekte und Einkunftsarten, Veranlagung vs. Quellenabzug und warum die Zuordnung zu einer Einkunftsart so viel ausmacht.",
    explanation: [
      { type: "p", text: "Natürliche Personen können Einkünfte aus allen sieben Einkunftsarten erzielen. Kapitalgesellschaften erzielen ausschließlich Einkünfte aus Gewerbebetrieb (§ 8 Abs. 2 KStG); andere Körperschaften können (fast) alle Einkunftsarten haben." },
      { type: "p", text: "Ermittlung: Bei den Gewinneinkunftsarten I–III gilt als Regel der Vermögensvergleich, als Ausnahme die 4-III-Rechnung; bei den Überschusseinkunftsarten IV–VII die Überschussrechnung. Zwischen beiden Welten bestehen Periodisierungs- und Totalerfolgsunterschiede. Die Totalerfolgslücke wurde 2009 mit der Abgeltungsteuer für private Kapitaleinkünfte erheblich verkleinert." },
      { type: "p", text: "Steuererhebung durch Veranlagung und/oder Quellenabzug:" },
      { type: "list", items: [
        "Einkünfte aus nichtselbständiger Arbeit: Quellenabzug durch Lohnsteuer (laut Tabelle), ggf. Veranlagung",
        "Einkünfte aus Kapitalvermögen: Quellenabzug durch Kapitalertragsteuer, meist mit Abgeltungswirkung („Abgeltungsteuer“)",
        "Übrige Einkunftsarten: Veranlagung ohne Quellenabzug",
        "Körperschaften: Veranlagung zur Körperschaftsteuer; bei Gewinnausschüttung oder Anteilsveräußerung Erfassung beim Anteilseigner"
      ]},
      { type: "p", text: "Die Zuordnung zu einer Einkunftsart hat weitreichende Folgen:" },
      { type: "list", items: [
        "(1) Einkünfte, die keiner Einkunftsart zugeordnet werden können, sind nicht steuerbar.",
        "(2) Unterschiedliche Ermittlungsmethoden („Dualismus der Einkünfteermittlung“).",
        "(3) Beginn und Ende des Wirtschaftsjahres (z. B. abweichendes Wirtschaftsjahr bei Land- und Forstwirten).",
        "(4) Spezifische Freigrenzen und Freibeträge je Einkunftsart.",
        "(5) Eigene Werbungskostenpauschalen sowie Ausgaben- und Verlustabzugsbeschränkungen.",
        "(6) Quellensteuerabzug nur in manchen Einkunftsarten (Lohnsteuer, Kapitalertragsteuer).",
        "(7) Sondersteuern in manchen Einkunftsarten, z. B. Gewerbesteuer oder Abgeltungsteuer."
      ]},
      { type: "p", text: "Bewertung: In Deutschland gibt es faktisch keine synthetische Einkommensteuer mehr. Das System verstößt gegen Besteuerungsprinzipien – Entscheidungsneutralität (Verzerrungen, Gestaltungsanreize), Gerechtigkeit (Leistungsfähigkeit, Nettoprinzip, Gleichmäßigkeit) sowie Einfachheit und Effizienz." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Eine Programmiererin könnte dieselbe Tätigkeit (a) als Angestellte, (b) als selbständige Softwareentwicklerin (Freiberuflerin) oder (c) als Gewerbetreibende mit eigenem Software-Shop ausüben. Nennen Sie je zwei steuerliche Unterschiede, die sich allein aus der Einkunftsart ergeben.",
        solution: [
          { type: "list", items: [
            "(a) Nichtselbständige Arbeit: Lohnsteuerabzug an der Quelle; Werbungskosten mindestens in Höhe des Arbeitnehmer-Pauschbetrags; Überschussrechnung nach Zufluss.",
            "(b) Selbständige Arbeit: Veranlagung ohne Quellenabzug (Vorauszahlungen); Gewinnermittlung meist per 4-III-Rechnung; keine Gewerbesteuer.",
            "(c) Gewerbebetrieb: zusätzlich Gewerbesteuer (mit Anrechnung nach § 35 EStG); Buchführungspflicht ab bestimmten Grenzen; Veräußerungsgewinne aus dem Betriebsvermögen voll steuerpflichtig."
          ]},
          { type: "p", text: "Wirtschaftlich gleiche Tätigkeiten werden also unterschiedlich behandelt – ein Verstoß gegen Neutralität und Gleichmäßigkeit." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welche Einkünfte erzielt eine Kapitalgesellschaft?", options: ["Alle sieben Einkunftsarten", "Ausschließlich Einkünfte aus Gewerbebetrieb", "Nur Einkünfte aus Kapitalvermögen", "Einkünfte aus Gewerbebetrieb und Vermietung"], correctIndex: 1, explanation: "Nach § 8 Abs. 2 KStG sind alle Einkünfte einer unbeschränkt steuerpflichtigen Kapitalgesellschaft als Einkünfte aus Gewerbebetrieb zu behandeln – auch Mieten oder Zinsen." },
      { id: "q2", question: "Bei welcher Einkunftsart wird die Steuer typischerweise durch Kapitalertragsteuer mit Abgeltungswirkung erhoben?", options: ["Gewerbebetrieb", "Nichtselbständige Arbeit", "Kapitalvermögen", "Vermietung und Verpachtung"], correctIndex: 2, explanation: "Private Kapitalerträge unterliegen der Kapitalertragsteuer, die die Einkommensteuer grundsätzlich abgilt (Abgeltungsteuer, § 43 Abs. 5 EStG)." },
      { id: "q3", question: "Was gilt für Einkünfte, die keiner der sieben Einkunftsarten zugeordnet werden können?", options: ["Sie sind mit 25 % pauschal zu versteuern", "Sie gelten automatisch als sonstige Einkünfte", "Sie sind nicht steuerbar", "Sie unterliegen der Gewerbesteuer"], correctIndex: 2, explanation: "Das EStG besteuert nur, was unter eine der sieben Einkunftsarten fällt. Lotteriegewinne oder Erbschaften sind daher z. B. nicht einkommensteuerbar." },
      { id: "q4", question: "Welche Sondersteuer fällt nur bei bestimmten Einkunftsarten an?", options: ["Solidaritätszuschlag", "Gewerbesteuer", "Umsatzsteuer", "Kirchensteuer"], correctIndex: 1, explanation: "Die Gewerbesteuer belastet nur Einkünfte aus Gewerbebetrieb. Selbständige und Land- und Forstwirte zahlen sie nicht – ein wesentlicher Unterschied zwischen den Einkunftsarten." },
      { id: "q5", question: "Warum spricht man davon, dass es in Deutschland faktisch keine synthetische Einkommensteuer mehr gibt?", options: ["Weil Einkunftsarten nach Methoden, Freibeträgen und Sondersteuern unterschiedlich behandelt werden", "Weil seit 2009 alle sieben Einkunftsarten einheitlich mit der Abgeltungsteuer von 25 % besteuert werden", "Weil die Einkommensteuer abgeschafft wurde", "Weil nur noch Kapitalgesellschaften besteuert werden"], correctIndex: 0, explanation: "Unterschiedliche Ermittlungsmethoden, eigene Pauschalen, Verlustbeschränkungen, Quellensteuern sowie Sondersteuern (GewSt, Abgeltungsteuer) führen zu einer schedulenartigen Besteuerung je Einkunftsart." },
      { id: "yn1", type: "yesno", question: "Ist die Zuordnung zu einer Einkunftsart für die Steuerbelastung gleichgültig, solange das Einkommen gleich hoch ist?", correctAnswer: false, reasons: ["Ja, denn alle Einkünfte werden in der Summe der Einkünfte zusammengefasst und einheitlich besteuert.", "Nein, denn je Einkunftsart gelten z. B. andere Methoden, Freibeträge und Sondersteuern.", "Ja, denn die Einkunftsart bestimmt nur, welches Formular man ausfüllen muss.", "Nein, denn jede Einkunftsart hat einen eigenen, gesetzlich festen Steuersatz."], correctReasonIndex: 1, explanation: "Die Einkunftsart entscheidet u. a. über Ermittlungsmethode, Pauschalen, Verlustverrechnung, Quellenabzug und Sondersteuern wie GewSt oder Abgeltungsteuer. Einen eigenen festen Steuersatz für jede Einkunftsart gibt es dagegen nicht." }
    ]
  },
  {
    id: "ubst-gewerbe-selbstaendig",
    chapter: 7,
    order: 2,
    title: "Gewerbebetrieb vs. selbständige Arbeit, Infektion und Prägung",
    icon: "🛠️",
    summary: "Merkmale eines Gewerbebetriebs nach § 15 Abs. 2 EStG, Abgrenzung zur selbständigen Arbeit (§ 18 EStG) und fiktive Gewerblichkeit nach § 15 Abs. 3 EStG.",
    explanation: [
      { type: "p", text: "Ausgangsfrage: Warum wollen viele lieber selbständig als gewerblich tätig sein? – Hauptgrund ist die Gewerbesteuer, die nur bei Einkünften aus Gewerbebetrieb anfällt. Hinzu kommen u. a. die Buchführungspflicht für größere Gewerbetreibende und die Pflichtmitgliedschaft in der IHK." },
      { type: "p", text: "Ein Gewerbebetrieb (§ 15 Abs. 2 EStG) ist eine Betätigung, die" },
      { type: "list", items: [
        "selbständig und nachhaltig ausgeübt wird,",
        "mit Gewinnerzielungsabsicht unternommen wird,",
        "sich als Beteiligung am allgemeinen wirtschaftlichen Verkehr darstellt und",
        "weder Land- und Forstwirtschaft noch freier Beruf noch andere selbständige Arbeit ist (negative Abgrenzung)."
      ]},
      { type: "p", text: "Selbständige Arbeit (§ 18 EStG) setzt grundsätzlich dieselben Merkmale voraus, beruht aber vor allem auf dem Einsatz des geistigen Vermögens und der persönlichen Arbeitskraft (z. B. Ärzte, Rechtsanwälte, Steuerberater, Ingenieure, Architekten, Journalisten, Künstler). Abgrenzungsprobleme zeigen Zweifelsfälle:" },
      { type: "list", items: [
        "Fotomodel (gewerblich) vs. Hebamme (selbständig)",
        "Hellseher (gewerblich) vs. Logopäde (selbständig)",
        "Masseur: gewerblich bei lediglich/überwiegend Schönheits- oder kosmetischen Massagen, sonst selbständig",
        "Kfz-Sachverständiger: selbständig nur, wenn mathematisch-technische Kenntnisse wie bei einem Ingenieur vorausgesetzt werden",
        "Krankenschwester/-pfleger: gewerblich, soweit auch eine hauswirtschaftliche Versorgung der Patienten erfolgt"
      ]},
      { type: "p", text: "Fiktive Gewerblichkeit (§ 15 Abs. 3 EStG) – die gesamte Tätigkeit einer Personengesellschaft gilt als Gewerbebetrieb bei:" },
      { type: "list", items: [
        "Gewerblicher Infektion (Nr. 1): Die PersG übt auch eine originär gewerbliche Tätigkeit aus oder bezieht Einkünfte aus einem anderen gewerblichen bzw. gewerblich geprägten Personenunternehmen. Ein kleiner gewerblicher Teil „infiziert“ die gesamte Tätigkeit. Vermeidung: keine gewerbliche Tätigkeit in der PersG, sondern z. B. Auslagerung in eine Schwestergesellschaft.",
        "Gewerblicher Prägung (Nr. 2): Die PersG ist nicht originär gewerblich tätig, aber ausschließlich Kapitalgesellschaften sind persönlich haftende Gesellschafter und nur diese (oder Nicht-Gesellschafter) sind zur Geschäftsführung befugt – typisch bei der GmbH & Co. KG. Vermeidung: Auch ein Kommanditist übernimmt die Geschäftsführung."
      ]},
      { type: "p", text: "Wirtschaftssubjekte können also originär, fiktiv (Infektion/Prägung) oder aufgrund ihrer Rechtsform (Kapitalgesellschaft) gewerblich tätig sein – mit Gewerbesteuer als Folge." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Prüfen Sie, ob Einkünfte aus Gewerbebetrieb oder aus selbständiger Arbeit vorliegen: (a) Zahnärztin mit eigener Praxis, (b) Influencerin, die Werbeverträge abschließt, (c) Steuerberater, (d) Physiotherapeut, der ausschließlich Wellness-Massagen anbietet, (e) selbständige Übersetzerin.",
        solution: [
          { type: "list", items: [
            "(a) Selbständige Arbeit – Katalogberuf nach § 18 Abs. 1 Nr. 1 EStG (Heilberuf).",
            "(b) Gewerbebetrieb – Werbeleistungen sind kein freier Beruf; es fehlt die persönliche, wissenschaftliche oder künstlerische Prägung im Sinne des § 18 EStG.",
            "(c) Selbständige Arbeit – Katalogberuf.",
            "(d) Gewerbebetrieb – bei lediglich/überwiegend Schönheits- oder Wellness-Massagen fehlt der Heilberufscharakter.",
            "(e) Selbständige Arbeit – Übersetzer sind Katalogberuf nach § 18 Abs. 1 Nr. 1 EStG."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Eine Gemeinschaftspraxis zweier Ärzte (GbR) verkauft nebenbei Pflegeprodukte im Wert von 5 % des Umsatzes. Erläutern Sie das Risiko der gewerblichen Infektion und eine Gestaltung zur Vermeidung.",
        solution: [
          { type: "p", text: "Der Produktverkauf ist eine originär gewerbliche Tätigkeit. Nach § 15 Abs. 3 Nr. 1 EStG könnte sie die gesamte Tätigkeit der GbR infizieren: Auch die ärztlichen Einkünfte würden dann gewerbesteuerpflichtig." },
          { type: "p", text: "Die Rechtsprechung lässt eine Bagatellgrenze zu (gewerbliche Nettoumsätze bis 3 % der Gesamtnettoumsätze und höchstens 24.500 € im Jahr). Mit 5 % wird diese hier überschritten." },
          { type: "p", text: "Gestaltung: Der Produktverkauf wird in eine personenidentische Schwestergesellschaft (z. B. eine zweite GbR) ausgelagert. Dann ist nur diese gewerblich, die Arztpraxis bleibt freiberuflich." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welches Merkmal gehört NICHT zum Gewerbebetrieb nach § 15 Abs. 2 EStG?", options: ["Selbständigkeit", "Nachhaltigkeit", "Gewinnerzielungsabsicht (Totalgewinnprognose)", "Eintragung ins Handelsregister"], correctIndex: 3, explanation: "Die Handelsregistereintragung ist kein steuerliches Merkmal. Erforderlich sind Selbständigkeit, Nachhaltigkeit, Gewinnerzielungsabsicht, Beteiligung am allgemeinen wirtschaftlichen Verkehr und die negative Abgrenzung." },
      { id: "q2", question: "Worauf beruht selbständige Arbeit im Sinne des § 18 EStG vor allem?", options: ["Auf hohem Kapitaleinsatz", "Auf dem Einsatz des geistigen Vermögens und der persönlichen Arbeitskraft", "Auf der Beschäftigung vieler Arbeitnehmer und einem großen Maschinenpark im Betrieb", "Auf dem Handel mit Waren"], correctIndex: 1, explanation: "Freie Berufe sind geprägt durch persönliche, eigenverantwortliche und fachlich unabhängige Arbeit, die auf besonderen Kenntnissen beruht." },
      { id: "q3", question: "Warum wollen viele lieber selbständig als gewerblich tätig sein?", options: ["Weil selbständige Arbeit keine Einkommensteuer auslöst", "Vor allem weil bei selbständiger Arbeit keine Gewerbesteuer anfällt", "Weil Gewerbetreibende grundsätzlich keine Betriebsausgaben abziehen dürfen", "Weil selbständige Arbeit mit 25 % pauschal besteuert wird"], correctIndex: 1, explanation: "Einkünfte aus selbständiger Arbeit unterliegen nicht der Gewerbesteuer. Außerdem besteht keine Buchführungspflicht nach HGB/AO und keine IHK-Mitgliedschaft." },
      { id: "q4", question: "Was bewirkt die gewerbliche Infektion nach § 15 Abs. 3 Nr. 1 EStG?", options: ["Nur der gewerbliche Teil der Tätigkeit wird anteilig gewerbesteuerpflichtig", "Die gesamte Tätigkeit der Personengesellschaft gilt als Gewerbebetrieb", "Die Gesellschaft wird zur Kapitalgesellschaft", "Die Gesellschafter verlieren ihre Steuerpflicht"], correctIndex: 1, explanation: "Übt eine PersG auch nur teilweise eine gewerbliche Tätigkeit aus, gilt ihre gesamte Tätigkeit als Gewerbebetrieb („Abfärbewirkung“). Eine geringfügige Bagatellgrenze erkennt die Rechtsprechung an." },
      { id: "q5", question: "Wann ist eine GmbH & Co. KG gewerblich geprägt?", options: ["Wenn sie originär gewerblich tätig ist", "Wenn nur die Komplementär-GmbH haftet und die Geschäfte führt", "Wenn mindestens ein Kommanditist zum Geschäftsführer bestellt ist", "Wenn sie mehr als 50 Mitarbeiter hat"], correctIndex: 1, explanation: "§ 15 Abs. 3 Nr. 2 EStG: Nur Kapitalgesellschaften sind persönlich haftende Gesellschafter und nur diese (oder Nicht-Gesellschafter) sind geschäftsführungsbefugt. Ist ein Kommanditist (auch) Geschäftsführer, entfällt die Prägung." },
      { id: "q6", question: "Welcher Fall führt zu Einkünften aus Gewerbebetrieb?", options: ["Hebamme mit eigener Praxis", "Logopäde", "Hellseher", "Rechtsanwältin"], correctIndex: 2, explanation: "Der Hellseher übt keinen freien Beruf aus und ist daher gewerblich tätig. Hebamme, Logopäde und Rechtsanwältin sind Katalogberufe bzw. ähnliche Berufe nach § 18 EStG." },
      { id: "yn1", type: "yesno", question: "Ist ein Masseur, der ausschließlich kosmetische Wellness-Massagen anbietet, freiberuflich tätig?", correctAnswer: false, reasons: ["Ja, denn alle staatlich geprüften Masseure sind Katalogberufe nach § 18 EStG.", "Ja, denn Massagen beruhen auf persönlicher Arbeitskraft und sind daher stets freiberuflich.", "Nein, denn bei überwiegend kosmetischen Massagen fehlt der heilberufliche Charakter.", "Nein, denn Masseure sind grundsätzlich Arbeitnehmer und keine Unternehmer."], correctReasonIndex: 2, explanation: "Freiberuflich ist der Masseur nur, soweit er heilkundliche Massagen erbringt. Bei lediglich oder überwiegend Schönheits- bzw. kosmetischen Massagen liegt ein Gewerbebetrieb vor." }
    ]
  },
  {
    id: "ubst-mitunternehmerschaft",
    chapter: 7,
    order: 3,
    title: "Mitunternehmerschaft und Gewinnfeststellung",
    icon: "👥",
    summary: "Woraus sich die gewerblichen Einkünfte von Mitunternehmern zusammensetzen und wie die gesonderte und einheitliche Gewinnfeststellung funktioniert.",
    explanation: [
      { type: "p", text: "Gesellschafter einer gewerblich tätigen Personengesellschaft (z. B. OHG, KG) sind Mitunternehmer. Ihre Einkünfte aus Gewerbebetrieb (§ 15 Abs. 1 S. 1 Nr. 2 EStG) setzen sich zusammen aus:" },
      { type: "list", items: [
        "dem Gewinnanteil aus der Steuerbilanz der Gesellschaft (Gesamthandsbilanz, ggf. mit Ergänzungsbilanz) und",
        "den Sondervergütungen: Vergütungen, die der Gesellschafter von der Gesellschaft für seine Tätigkeit im Dienst der Gesellschaft, für die Hingabe von Darlehen oder für die Überlassung von Wirtschaftsgütern bezogen hat (Gehalt, Zinsen, Miete) – samt Sonderbetriebseinnahmen und -ausgaben."
      ]},
      { type: "p", text: "Hintergrund: Bei Personenunternehmen werden Verträge zwischen Gesellschaft und Gesellschafter steuerlich nicht anerkannt. Das Gehalt mindert zwar den Gewinn der Gesellschaft (Aufwand in der Handelsbilanz), wird aber dem Gesellschafter als gewerbliche Einkünfte wieder hinzugerechnet. So wird der Mitunternehmer einem Einzelunternehmer gleichgestellt, der sich selbst auch kein steuerlich wirksames Gehalt zahlen kann." },
      { type: "p", text: "Das Finanzamt ermittelt den Gewinn der Gesellschaft und verteilt ihn in einer gesonderten und einheitlichen Gewinnfeststellung (§§ 179, 180 AO) auf die Gesellschafter. Die Feststellung bindet die Wohnsitzfinanzämter bei der Einkommensteuerveranlagung der Gesellschafter." },
      { type: "formula", tex: "\\text{Einkünfte aus GewB} = \\text{Gewinnanteil} + \\text{Sondervergütungen} \\pm \\text{Sonder-BE/BA}" }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Die AB-OHG, deren Gewinn laut Gesellschaftsvertrag je zur Hälfte auf A und B entfällt, erwirtschaftet einen handels- und steuerbilanziellen Gewinn von 100.000 €. A und B sind beide Geschäftsführer und erhalten je 50.000 € Gehalt. Für ein Grundstück zahlt die OHG dem B 25.000 € Miete p. a. (a) Woraus setzen sich die Einkünfte aus Gewerbebetrieb bei Mitunternehmern zusammen? (b) Ermitteln Sie die Einkünfte von A und B im Wege der gesonderten und einheitlichen Gewinnfeststellung.",
        solution: [
          { type: "p", text: "(a) Gewinnanteil aus der Steuerbilanz der OHG + Sondervergütungen (Gehalt, Miete, Zinsen) ± Sonderbetriebseinnahmen/-ausgaben (§ 15 Abs. 1 S. 1 Nr. 2 EStG)." },
          { type: "p", text: "(b) Der Bilanzgewinn von 100.000 € ist bereits um Gehälter (100.000 €) und Miete (25.000 €) gemindert. Die Vergütungen sind den Gesellschaftern als Sondervergütungen wieder zuzurechnen:" },
          { type: "list", items: [
            "A: Gewinnanteil 50.000 € + Gehalt 50.000 € = 100.000 €",
            "B: Gewinnanteil 50.000 € + Gehalt 50.000 € + Miete 25.000 € = 125.000 €",
            "Gesamter steuerlicher Gewinn der Mitunternehmerschaft: 225.000 €"
          ]},
          { type: "p", text: "Das Grundstück des B ist Sonderbetriebsvermögen; die Miete ist keine Einkunft aus Vermietung und Verpachtung, sondern gewerblich – und damit auch gewerbesteuerpflichtig." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie wird das Geschäftsführergehalt eines OHG-Gesellschafters steuerlich behandelt?", options: ["Als Einkünfte aus nichtselbständiger Arbeit mit Lohnsteuerabzug", "Als Sondervergütung, die zu seinen Einkünften aus Gewerbebetrieb gehört", "Als steuerfreie Entnahme", "Als Betriebsausgabe, die den steuerlichen Gesamtgewinn endgültig mindert"], correctIndex: 1, explanation: "Nach § 15 Abs. 1 S. 1 Nr. 2 EStG gehören Vergütungen für die Tätigkeit im Dienst der Gesellschaft zu den gewerblichen Einkünften des Mitunternehmers (Sondervergütungen)." },
      { id: "q2", question: "Welche Vorschriften regeln die gesonderte und einheitliche Gewinnfeststellung?", options: ["§§ 179, 180 AO", "§§ 4, 5, 15 EStG", "§ 8b KStG", "§ 35 EStG"], correctIndex: 0, explanation: "Die Abgabenordnung (§§ 179, 180 AO) sieht vor, dass der Gewinn einer Personengesellschaft gesondert festgestellt und einheitlich auf die Beteiligten verteilt wird." },
      { id: "q3", question: "OHG-Gewinn 100.000 € (nach Gehältern von je 50.000 € an A und B), Verteilung 50:50. Wie hoch sind die Einkünfte von A aus Gewerbebetrieb?", options: ["50.000 €", "75.000 €", "100.000 €", "150.000 €"], correctIndex: 2, explanation: "Gewinnanteil 50.000 € + Sondervergütung (Gehalt) 50.000 € = 100.000 €." },
      { id: "q4", question: "Warum werden Sondervergütungen den Mitunternehmern als gewerbliche Einkünfte zugerechnet?", options: ["Weil Verträge zwischen PersU und Gesellschaftern steuerlich nicht anerkannt werden", "Weil Gesellschafter keine Arbeitnehmer sein dürfen", "Weil das EU-Recht dies verlangt", "Weil sonst die Umsatzsteuer auf die Leistungen der Gesellschafter nicht erhoben werden könnte"], correctIndex: 0, explanation: "Mitunternehmer sollen Einzelunternehmern gleichgestellt werden. Deshalb mindern Gehalt, Miete oder Zinsen an Gesellschafter den steuerlichen Gesamtgewinn nicht." },
      { id: "q5", question: "Eine OHG zahlt ihrem Gesellschafter Miete für ein Grundstück. Welche Einkunftsart liegt beim Gesellschafter vor?", options: ["Vermietung und Verpachtung", "Sonstige Einkünfte", "Gewerbebetrieb", "Kapitalvermögen"], correctIndex: 2, explanation: "Die Miete ist eine Sondervergütung (§ 15 Abs. 1 S. 1 Nr. 2 EStG). Das Grundstück gehört zum Sonderbetriebsvermögen, die Einkünfte sind gewerblich." },
      { id: "yn1", type: "yesno", question: "Mindert das Gehalt, das eine OHG ihrem geschäftsführenden Gesellschafter zahlt, den steuerlichen Gesamtgewinn der Mitunternehmerschaft?", correctAnswer: false, reasons: ["Ja, denn Gehälter sind bei allen Rechtsformen voll abziehbare Betriebsausgaben.", "Nein, denn es wird dem Gesellschafter als Sondervergütung wieder hinzugerechnet.", "Ja, denn der Gesellschafter versteuert das Gehalt als Arbeitslohn mit Lohnsteuer.", "Nein, denn eine OHG darf ihren Gesellschaftern überhaupt kein Gehalt zahlen."], correctReasonIndex: 1, explanation: "In der Handelsbilanz ist das Gehalt Aufwand, steuerlich wird es aber als Sondervergütung den gewerblichen Einkünften des Gesellschafters zugerechnet. Der Gesamtgewinn ändert sich dadurch nicht – anders als bei einer GmbH." }
    ]
  },
  {
    id: "ubst-koerperschaftsteuer",
    chapter: 7,
    order: 4,
    title: "Körperschaftsteuer: Steuerpflicht, Einkommen und Tarif",
    icon: "🏦",
    summary: "Wer körperschaftsteuerpflichtig ist, wie das zu versteuernde Einkommen einer KapG ermittelt wird und wie sich KSt-Tarif und -System seit 1920 entwickelt haben.",
    explanation: [
      { type: "p", text: "Die Körperschaftsteuer ist seit 1920 in einem eigenen Gesetz geregelt. Sie ist die „Einkommensteuer“ juristischer Personen." },
      { type: "p", text: "Steuersubjekte (§ 1 KStG): Kapitalgesellschaften, Genossenschaften, Versicherungs- und Pensionsfondsvereine aG, sonstige juristische Personen des privaten Rechts, nichtrechtsfähige Vereine, Anstalten, Stiftungen sowie Betriebe gewerblicher Art von juristischen Personen des öffentlichen Rechts." },
      { type: "list", items: [
        "Unbeschränkte Steuerpflicht (§ 1 KStG): Geschäftsleitung (§ 10 AO) oder Sitz (§ 11 AO) im Inland → alle Einkünfte (Welteinkommensprinzip).",
        "Beschränkte Steuerpflicht (§ 2 Nr. 1 KStG): weder Geschäftsleitung noch Sitz im Inland → nur inländische Einkünfte i. S. d. § 49 EStG (Territorialprinzip).",
        "Beschränkte Steuerpflicht (§ 2 Nr. 2 KStG): sonstige inländische Körperschaften, die nicht in § 1 KStG aufgezählt sind (z. B. juristische Personen des öffentlichen Rechts) → nur mit steuerabzugspflichtigen Einkünften."
      ]},
      { type: "p", text: "Einkommensermittlung bei Kapitalgesellschaften (ausschließlich Einkünfte aus Gewerbebetrieb):" },
      { type: "list", items: [
        "Handelsbilanz-Ergebnis (§ 5 Abs. 1 S. 1 EStG)",
        "± innerbilanzielle Korrekturen aus steuerlichen Vorbehalten (z. B. Ansatzverbot für Drohverlustrückstellungen)",
        "= Steuerbilanz-Ergebnis",
        "+ nichtabziehbare Betriebsausgaben nach EStG (§§ 3c, 4 Abs. 5, 4h EStG) − steuerfreie Erträge (§ 3 EStG)",
        "± Vorgänge aus Beziehungen zwischen Gesellschaft und Gesellschafter: + verdeckte Gewinnausschüttungen (vGA), − verdeckte Einlagen (§ 8 Abs. 3 KStG)",
        "+ nichtabziehbare Aufwendungen nach KStG (§§ 8b, 9, 10 KStG: z. B. KSt/GewSt selbst, Geldstrafen, 5 % der Beteiligungserträge)",
        "− steuerfreie Erträge nach KStG (insb. § 8b KStG: bestimmte Dividenden und Veräußerungsgewinne aus Anteilen)",
        "= zu versteuerndes Einkommen vor Verlustabzug − Verlustabzug (§ 10d EStG) = zu versteuerndes Einkommen"
      ]},
      { type: "p", text: "Der KSt-Tarif ist proportional und beträgt seit 2008 15 % (zzgl. SolZ 5,5 % darauf = 15,825 %). Die KSt ist definitiv – sie wird nicht auf die Einkommensteuer der Anteilseigner angerechnet. Entwicklung von Tarif und System (Thesaurierung / Ausschüttung):" },
      { type: "list", items: [
        "1920–1953: klassisches System, z. B. 1920: 10 % / 20 %, 1936: 30 % / 30 %, 1953: 60 % / 30 %; Ausschüttungen zusätzlich mit progressiver ESt (Doppelbelastung)",
        "1958: 51 % / 15 % (gespaltener Satz)",
        "1977–2000: Vollanrechnungsverfahren – 1977: 56 % / 36 %, 1990: 50 % / 36 %, 1993: 45 % / 30 %, 1999: 40 % / 30 %; KSt als „Vorauszahlung“ auf die ESt (Einmalbelastung)",
        "2001: 25 % – Halbeinkünfteverfahren (Ausschüttung zu 50 % in der ESt)",
        "seit 2008: 15 % – Teileinkünfteverfahren (60 %) bzw. Abgeltungsteuer 25 % auf die gesamte Ausschüttung"
      ]},
      { type: "p", text: "Ausgangsfrage: Warum war für studentische Aktionäre ein KSt-Satz von 30 % (1999) besser als heute 15 %? – Im Vollanrechnungsverfahren wurde die KSt auf die ESt angerechnet und bei einem persönlichen Steuersatz von 0 % sogar erstattet. Studierende mit geringem Einkommen erhielten die Dividende also im Ergebnis unbelastet. Heute ist die KSt definitiv: Auch bei 0 % persönlichem Satz bleibt die Vorbelastung von 15 % (plus GewSt) bestehen." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Eine GmbH hat einen handelsbilanziellen Jahresüberschuss von 400.000 €. Darin enthalten sind: KSt- und GewSt-Aufwand von 120.000 €, nicht abziehbare Bewirtungskosten (30 %) von 3.000 €, eine Geldstrafe von 5.000 € sowie eine Dividende aus einer 20 %-Beteiligung an einer anderen GmbH von 50.000 €. Außerdem zahlt die GmbH ihrem Gesellschafter-Geschäftsführer ein unangemessen hohes Gehalt; 40.000 € davon gelten als verdeckte Gewinnausschüttung. Ermitteln Sie das zu versteuernde Einkommen und die KSt.",
        solution: [
          { type: "list", items: [
            "Jahresüberschuss: 400.000 €",
            "+ KSt- und GewSt-Aufwand (§ 10 Nr. 2 KStG, § 4 Abs. 5b EStG): 120.000 €",
            "+ nicht abziehbare Bewirtung (§ 4 Abs. 5 S. 1 Nr. 2 EStG): 3.000 €",
            "+ Geldstrafe (§ 10 Nr. 3 KStG): 5.000 €",
            "+ verdeckte Gewinnausschüttung (§ 8 Abs. 3 S. 2 KStG): 40.000 €",
            "− Dividende steuerfrei (§ 8b Abs. 1 KStG): −50.000 €",
            "+ 5 % der Dividende als nicht abziehbare Betriebsausgabe (§ 8b Abs. 5 KStG): 2.500 €"
          ]},
          { type: "formula", tex: "\\text{zvE} = 400.000 + 120.000 + 3.000 + 5.000 + 40.000 - 50.000 + 2.500 = 520.500 \\text{ €}" },
          { type: "formula", tex: "\\text{KSt} = 15\\,\\% \\cdot 520.500 = 78.075 \\text{ €}" }
        ]
      },
      {
        id: "ex2",
        prompt: "Die natürliche Person A gründet ein Unternehmen und erwartet einen Gewinn von 240 Tsd. €, der vollständig ausgeschüttet bzw. entnommen werden soll. Welche Rechtsform – Einzelunternehmen oder GmbH – ist günstiger, wenn A einem ESt-Satz von (i) 45 % bzw. (ii) 25 % unterliegt? (Aktuelle Systeme: KSt 15 %; Ausschüttung mit Abgeltungsteuer 25 % oder auf Antrag Teileinkünfteverfahren. GewSt und SolZ vernachlässigen.)",
        solution: [
          { type: "p", text: "Einzelunternehmen (Transparenzprinzip):" },
          { type: "list", items: [
            "(i) 240 · 45 % = 108 Tsd. €",
            "(ii) 240 · 25 % = 60 Tsd. €"
          ]},
          { type: "p", text: "GmbH: KSt 240 · 15 % = 36, Ausschüttung 204." },
          { type: "list", items: [
            "Abgeltungsteuer: 204 · 25 % = 51 → Gesamtbelastung 87 Tsd. € (unabhängig vom ESt-Satz)",
            "Teileinkünfteverfahren (i): 204 · 60 % · 45 % = 55,08 → Gesamtbelastung 91,08 Tsd. €",
            "Teileinkünfteverfahren (ii): 204 · 60 % · 25 % = 30,6 → Gesamtbelastung 66,6 Tsd. €"
          ]},
          { type: "p", text: "Ergebnis: (i) Bei 45 % ist die GmbH mit Abgeltungsteuer günstiger (87 statt 108). (ii) Bei 25 % ist das Einzelunternehmen günstiger (60 statt mindestens 66,6)." },
          { type: "p", text: "Beurteilung: Die Belastung hängt von der Rechtsform ab (Verstoß gegen die Rechtsformneutralität). Gutverdiener werden bei der GmbH mit Abgeltungsteuer unterhalb ihres persönlichen Satzes belastet, Geringverdiener oberhalb – ein Verstoß gegen das Leistungsfähigkeitsprinzip." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wann ist eine Kapitalgesellschaft in Deutschland unbeschränkt körperschaftsteuerpflichtig?", options: ["Wenn ihre Gesellschafter in Deutschland wohnen", "Wenn sie Geschäftsleitung oder Sitz im Inland hat", "Wenn sie mehr als 50 % ihres Umsatzes in Deutschland erzielt", "Nur wenn sie im Handelsregister eingetragen ist"], correctIndex: 1, explanation: "§ 1 KStG knüpft an die Geschäftsleitung (§ 10 AO) oder den Sitz (§ 11 AO) im Inland an. Der Wohnsitz der Gesellschafter spielt wegen des Trennprinzips keine Rolle." },
      { id: "q2", question: "Wie hoch ist der Körperschaftsteuersatz seit 2008?", options: ["25 %", "30 %", "15 %", "40 %"], correctIndex: 2, explanation: "Seit der Unternehmensteuerreform 2008 beträgt die KSt einheitlich 15 % (zzgl. 5,5 % SolZ darauf)." },
      { id: "q3", question: "Wie wird eine verdeckte Gewinnausschüttung bei der Einkommensermittlung der KapG behandelt?", options: ["Sie wird dem Einkommen außerbilanziell hinzugerechnet", "Sie ist steuerfreier Ertrag", "Sie mindert als abziehbare Betriebsausgabe das zu versteuernde Einkommen", "Sie wird nur in der Handelsbilanz erfasst"], correctIndex: 0, explanation: "Eine vGA (z. B. unangemessen hohes Gesellschaftergehalt) darf das Einkommen nicht mindern (§ 8 Abs. 3 S. 2 KStG) und wird außerbilanziell hinzugerechnet." },
      { id: "q4", question: "Welches System galt in Deutschland von 1977 bis 2000?", options: ["Klassisches System", "Halbeinkünfteverfahren (ab 2001)", "Vollanrechnungsverfahren", "Teileinkünfteverfahren"], correctIndex: 2, explanation: "Im Vollanrechnungsverfahren wurde die KSt auf die ESt der Anteilseigner angerechnet. Ausgeschüttete Gewinne wurden so im Ergebnis nur einmal mit dem persönlichen Steuersatz belastet." },
      { id: "q5", question: "Warum war das Vollanrechnungsverfahren für Studierende mit geringem Einkommen vorteilhaft?", options: ["Weil Studierende damals generell keine Dividenden aus Aktien erhalten durften", "Weil die KSt bei einem persönlichen Steuersatz von 0 % erstattet wurde", "Weil der KSt-Satz für Studierende halbiert war", "Weil Dividenden damals steuerfrei waren"], correctIndex: 1, explanation: "Die KSt wirkte wie eine Vorauszahlung auf die ESt. Bei 0 % persönlichem Satz wurde sie erstattet – die Dividende blieb im Ergebnis unbelastet. Heute ist die KSt dagegen definitiv." },
      { id: "q6", question: "Wie werden Dividenden einer Kapitalgesellschaft aus einer 20 %-Beteiligung an einer anderen KapG bei der Empfängerin behandelt?", options: ["Voll steuerpflichtig", "Zu 95 % effektiv steuerfrei", "Zu 60 % steuerpflichtig", "Mit 25 % Abgeltungsteuer und SolZ"], correctIndex: 1, explanation: "Nach § 8b Abs. 1 und 5 KStG sind Dividenden ab 10 % Beteiligung steuerfrei, 5 % gelten jedoch als nicht abziehbare Betriebsausgaben – effektiv sind 5 % steuerpflichtig." },
      { id: "q7", question: "Welcher Tarif gilt für die Körperschaftsteuer?", options: ["Proportionaltarif", "Direkt progressiver Formeltarif", "Stufentarif", "Indirekt progressiver Tarif mit Grundfreibetrag"], correctIndex: 0, explanation: "Die KSt wird definitiv mit einem einheitlichen Satz von 15 % erhoben – ohne Grundfreibetrag und ohne Progression." },
      { id: "yn1", type: "yesno", question: "Wird die heute gezahlte Körperschaftsteuer auf die Einkommensteuer des Anteilseigners angerechnet?", correctAnswer: false, reasons: ["Ja, denn seit 2008 gilt wieder das Vollanrechnungsverfahren mit 15 % Körperschaftsteuer.", "Nein, denn die KSt ist definitiv; die Doppelbelastung wird nur gemildert.", "Ja, denn die KSt ist nur eine Vorauszahlung auf die spätere Abgeltungsteuer.", "Nein, denn Anteilseigner zahlen auf Dividenden überhaupt keine Steuern."], correctReasonIndex: 1, explanation: "Seit 2001 ist die KSt definitiv. Die Doppelbelastung wird nicht durch Anrechnung, sondern durch Teileinkünfteverfahren oder Abgeltungsteuer gemildert." }
    ]
  }
];
