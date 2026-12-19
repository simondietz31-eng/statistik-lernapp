const UBST_CHAPTER11_TOPICS = [
  {
    id: "ubst-sonstige-einkuenfte",
    chapter: 11,
    order: 1,
    title: "Sonstige Einkünfte nach § 22 EStG: Steckbrief",
    icon: "📜",
    summary: "Welche Einkünfte zu den „Sonstigen Einkünften“ gehören, wie sie ermittelt werden und welche Freigrenzen, Pauschbeträge und Verlustbeschränkungen gelten.",
    explanation: [
      { type: "p", text: "Die „Sonstigen Einkünfte“ (§ 22 EStG) sind kein Auffangtatbestand für alles, was sonst nicht passt. Sie umfassen sechs abschließend aufgezählte Gruppen; Einkünfte, die dort nicht genannt sind, bleiben nicht steuerbar. Ermittelt wird als Überschuss der Einnahmen über die Werbungskosten." },
      { type: "list", items: [
        "Nr. 1: Wiederkehrende Bezüge, z. B. die gesetzliche Rente",
        "Nr. 1a: Unterhaltsleistungen, soweit der Zahler sie als Sonderausgaben nach § 10 Abs. 1 Nr. 1 EStG abzieht (sog. Realsplitting)",
        "Nr. 2: Einkünfte aus privaten Veräußerungsgeschäften (§ 23 EStG)",
        "Nr. 3: Einkünfte aus gelegentlichen Leistungen, z. B. gelegentliches Bitcoin-„Mining“",
        "Nr. 4: Einkünfte aufgrund von Abgeordnetengesetzen",
        "Nr. 5: Leistungen aus Altersvorsorgeverträgen, Pensionsfonds, Pensionskassen und Direktversicherungen"
      ]},
      { type: "p", text: "Wichtige Sonderregelungen:" },
      { type: "list", items: [
        "Gesetzliche Renten: bis 2058 steigender Besteuerungsanteil (2026: 84 %, 2058: 100 %).",
        "Leibrenten aus bereits versteuerten Beiträgen: nur Ertragsanteilsbesteuerung (§ 22 Nr. 1 S. 3 lit. a bb EStG).",
        "Freigrenzen: Einkünfte aus gelegentlichen Leistungen bleiben steuerfrei, wenn sie unter 256 € liegen; Gewinne aus privaten Veräußerungsgeschäften, wenn sie unter 1.000 € liegen. Bei Überschreiten ist der gesamte Betrag steuerpflichtig.",
        "Werbungskosten-Pauschbetrag von 102 € für wiederkehrende Bezüge, Unterhaltsleistungen und Leistungen aus bAV-Verträgen (§ 9a S. 1 Nr. 3 EStG).",
        "Altersentlastungsbetrag (§ 24a EStG) in der Regel für bAV-Renten.",
        "Verlustverrechnungsbeschränkungen bei gelegentlichen Leistungen und privaten Veräußerungsgeschäften: Verluste dürfen nur mit Gewinnen derselben Art verrechnet werden."
      ]},
      { type: "p", text: "Freigrenze vs. Freibetrag: Ein Freibetrag wird immer abgezogen; eine Freigrenze stellt nur Beträge unterhalb der Grenze steuerfrei. Wird sie überschritten, ist der volle Betrag steuerpflichtig (Fallbeil-Effekt)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Prüfen Sie, ob und in welcher Höhe sonstige Einkünfte vorliegen: (a) Gelegentliche Vermittlungsprovision von 240 €, (b) gelegentliche Vermittlungsprovision von 300 €, (c) Gewinn von 900 € aus dem Verkauf eines Gemäldes, das vor 8 Monaten gekauft wurde, (d) Gewinn von 1.200 € aus einem solchen Verkauf.",
        solution: [
          { type: "list", items: [
            "(a) 240 € < 256 € → Freigrenze greift, steuerfrei.",
            "(b) 300 € ≥ 256 € → Freigrenze überschritten, die vollen 300 € sind steuerpflichtig (§ 22 Nr. 3 EStG).",
            "(c) Privates Veräußerungsgeschäft innerhalb eines Jahres (§ 23 EStG), Gewinn 900 € < 1.000 € → steuerfrei.",
            "(d) 1.200 € ≥ 1.000 € → der gesamte Gewinn von 1.200 € ist steuerpflichtig."
          ]},
          { type: "p", text: "Bei Freigrenzen gibt es einen Fallbeil-Effekt: 1 € mehr kann den ganzen Betrag steuerpflichtig machen." }
        ]
      },
      {
        id: "ex2",
        prompt: "Rentnerin R (Rentenbeginn 2026) erhält eine gesetzliche Rente von 20.000 € im Jahr. Wie hoch sind ihre sonstigen Einkünfte aus der Rente, wenn sie keine weiteren Werbungskosten hat?",
        solution: [
          { type: "p", text: "Besteuerungsanteil bei Rentenbeginn 2026: 84 %. Steuerpflichtiger Teil: 20.000 € × 84 % = 16.800 €." },
          { type: "p", text: "Abzüglich Werbungskosten-Pauschbetrag (§ 9a S. 1 Nr. 3 EStG): 102 €." },
          { type: "formula", tex: "20.000 \\cdot 0{,}84 - 102 = 16.698 \\text{ €}" },
          { type: "p", text: "Die sonstigen Einkünfte betragen 16.698 €. Der steuerfreie Teil der Rente (hier 3.200 €) wird als fester Euro-Betrag festgeschrieben." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie ist die Einkunftsart „Sonstige Einkünfte“ aufgebaut?", options: ["Als Auffangtatbestand für alle übrigen Einnahmen", "Als abschließende Aufzählung von sechs Gruppen", "Als Sammelposten für alle steuerfreien Einnahmen", "Als Unterart der Einkünfte aus Kapitalvermögen"], correctIndex: 1, explanation: "§ 22 EStG zählt die erfassten Einkünfte abschließend auf. Was dort nicht genannt ist, ist nicht steuerbar." },
      { id: "q2", question: "Welche Einnahme gehört zu den sonstigen Einkünften?", options: ["Gesetzliche Altersrente", "Dividende einer AG", "Gehalt eines Angestellten", "Miete aus einer Wohnung"], correctIndex: 0, explanation: "Die gesetzliche Rente ist ein wiederkehrender Bezug nach § 22 Nr. 1 EStG." },
      { id: "q3", question: "Ein Student erzielt gelegentlich eine Provision von 260 €. Was gilt?", options: ["Steuerfrei, da unter 1.000 €", "Nur 4 € sind steuerpflichtig", "Die vollen 260 € sind steuerpflichtig", "Steuerfrei als Einkunft aus Kapitalvermögen"], correctIndex: 2, explanation: "Die Freigrenze von 256 € ist überschritten; bei einer Freigrenze wird dann der gesamte Betrag steuerpflichtig." },
      { id: "q4", question: "Wie hoch ist der Besteuerungsanteil gesetzlicher Renten bei Rentenbeginn 2026?", options: ["50 %", "84 %", "100 %", "72 %"], correctIndex: 1, explanation: "Der Besteuerungsanteil steigt seit 2005 schrittweise; 2026 beträgt er 84 %, ab 2058 100 %." },
      { id: "q5", question: "Welcher Werbungskosten-Pauschbetrag gilt für wiederkehrende Bezüge wie Renten?", options: ["1.230 €", "1.000 €", "102 €", "256 €"], correctIndex: 2, explanation: "§ 9a S. 1 Nr. 3 EStG: 102 € für wiederkehrende Bezüge, Unterhaltsleistungen und bAV-Leistungen." },
      { id: "q6", question: "Was unterscheidet eine Freigrenze von einem Freibetrag?", options: ["Eine Freigrenze wird stets in voller Höhe vom Einkommen abgezogen", "Bei Überschreiten der Freigrenze ist der volle Betrag steuerpflichtig", "Ein Freibetrag gilt nur für Kapitaleinkünfte, eine Freigrenze für alle", "Es gibt keinen Unterschied in der Wirkung"], correctIndex: 1, explanation: "Ein Freibetrag wird immer abgezogen. Die Freigrenze stellt nur Beträge darunter frei; darüber ist alles steuerpflichtig." },
      { id: "yn1", type: "yesno", question: "Ist ein Gewinn von 1.050 € aus dem Verkauf eines privat gehaltenen Gemäldes innerhalb eines Jahres nach dem Kauf vollständig steuerpflichtig?", correctAnswer: true, reasons: ["Ja, weil die Freigrenze von 1.000 € überschritten ist.", "Ja, weil Veräußerungsgewinne stets mit 25 % Abgeltungsteuer belastet werden.", "Nein, weil nur der Teil über 1.000 € (also 50 €) steuerpflichtig ist.", "Nein, weil private Gegenstände generell nicht unter § 22 EStG fallen."], correctReasonIndex: 0, explanation: "Es liegt ein privates Veräußerungsgeschäft vor (§ 22 Nr. 2, § 23 EStG). Die 1.000 €-Grenze ist eine Freigrenze: Wird sie erreicht oder überschritten, ist der gesamte Gewinn steuerpflichtig." }
    ]
  },
  {
    id: "ubst-gesetzliche-rente",
    chapter: 11,
    order: 2,
    title: "Gesetzliche Rente und Altersvorsorgeformen",
    icon: "👵",
    summary: "Wie Beiträge in der Anwartschaftsphase und Renten in der Leistungsphase besteuert werden, der Übergang 2005–2058 und die Besteuerung von Sparvertrag, Pension, bAV und Riester.",
    explanation: [
      { type: "p", text: "Bei der Altersvorsorge unterscheidet man die Anspar- bzw. Anwartschaftsphase (Beiträge werden eingezahlt) und die Entspar- bzw. Leistungsphase (Renten werden ausgezahlt). Entscheidend ist, in welcher Phase der Staat zugreift." },
      { type: "p", text: "Gesetzliche Rentenversicherung (Umlageverfahren, daher nur fiktives Versorgungskapital):" },
      { type: "list", items: [
        "Arbeitnehmerbeitrag: Teil des steuerpflichtigen Arbeitslohns (§ 19 Abs. 1 S. 1 Nr. 1 EStG), aber seit 2005 wachsender Sonderausgabenabzug; seit 2023 zu 100 % abziehbar (§ 10 Abs. 1 Nr. 2 lit. a i. V. m. Abs. 3 S. 6 EStG). Das Vorziehen von 2025 auf 2023 erfolgte durch das JStG 2022.",
        "Arbeitgeberbeitrag: steuerfreie Einnahme des Arbeitnehmers (§ 3 Nr. 62 EStG).",
        "Leistungsphase: Die gesamte Rente (aus AG- und AN-Beiträgen) ist mit dem Besteuerungsanteil steuerpflichtig – 2026: 84 %, bis 2058 steigend auf 100 % (§ 22 Nr. 1 S. 3 lit. a aa EStG). Dazu kommt der WK-Pauschbetrag von 102 €."
      ]},
      { type: "p", text: "Warum dauert die Umstellung von 2005 bis 2058? Früher wurden Rentenbeiträge überwiegend aus versteuertem Einkommen gezahlt und Renten nur mit dem Ertragsanteil besteuert. Würde man sofort voll nachgelagert besteuern, würden Rentner, die ihre Beiträge noch versteuert haben, doppelt belastet. Der lange Übergang soll diese Doppelbesteuerung vermeiden." },
      { type: "p", text: "Andere Formen der Altersvorsorge:" },
      { type: "list", items: [
        "Banksparvertrag: Beiträge aus versteuertem Einkommen (keine Förderung); Zinsen werden in beiden Phasen laufend als Kapitaleinkünfte (§ 20 EStG) besteuert, Sparer-Pauschbetrag 1.000 €/2.000 €; die Kapitalrückzahlung ist steuerfrei.",
        "Beamtenpension und bAV über Direktzusage (DZ) oder Unterstützungskasse (UK): in der Anwartschaftsphase keine Besteuerung, da kein Zufluss (§ 11 EStG); Leistungen voll steuerpflichtig als Einkünfte aus nichtselbständiger Arbeit (§ 19 Abs. 1 S. 1 Nr. 2 EStG), WK-Pauschbetrag 102 € und bis 2058 abschmelzender Versorgungsfreibetrag nebst Zuschlag.",
        "bAV über Pensionskasse (PK), Pensionsfonds (PF) oder Direktversicherung (DV): Beiträge innerhalb von Grenzen steuerfrei (z. B. § 3 Nr. 63, 66 EStG, § 100 Abs. 6 EStG), Renditen in der Anwartschaft unbesteuert; Leistungen voll steuerpflichtig als sonstige Einkünfte (§ 22 Nr. 5 EStG).",
        "Riester-Vorsorge: Sonderausgabenabzug bzw. Zulagen (§ 10a, Abschn. XI EStG), keine Besteuerung der Renditen; Leistungen voll steuerpflichtig (§ 22 Nr. 5 EStG) mit WK-Pauschbetrag 102 € und abschmelzendem Altersentlastungsbetrag (§ 24a EStG)."
      ]}
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Arbeitnehmerin A verdient 50.000 € brutto. Der Rentenversicherungsbeitrag beträgt 18,6 %, je zur Hälfte von Arbeitnehmerin und Arbeitgeber getragen. Wie werden die Beiträge 2026 steuerlich behandelt?",
        solution: [
          { type: "p", text: "Gesamtbeitrag: 50.000 € × 18,6 % = 9.300 €; je 4.650 € AN- und AG-Anteil." },
          { type: "list", items: [
            "AG-Anteil 4.650 €: steuerfreie Einnahme (§ 3 Nr. 62 EStG).",
            "AN-Anteil 4.650 €: zunächst im steuerpflichtigen Bruttolohn enthalten, aber seit 2023 zu 100 % als Sonderausgabe abziehbar.",
            "Ergebnis: Die Beiträge mindern das zu versteuernde Einkommen vollständig – die Anwartschaftsphase ist für die gesetzliche Rente inzwischen steuerfrei gestellt (nachgelagerte Besteuerung)."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Vergleichen Sie, wann der Fiskus bei (a) einem Banksparvertrag und (b) einer Direktversicherung (bAV) zugreift.",
        solution: [
          { type: "list", items: [
            "(a) Banksparvertrag: Beiträge aus versteuertem Einkommen; Zinsen werden laufend besteuert (Anwartschafts- und Leistungsphase); die Rückzahlung des Kapitals ist steuerfrei → vorgelagerte Besteuerung.",
            "(b) Direktversicherung: Beiträge innerhalb der Grenzen steuerfrei; Renditen unbesteuert; erst die Leistungen sind voll steuerpflichtig (§ 22 Nr. 5 EStG) → nachgelagerte Besteuerung."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie wird der Arbeitgeberanteil zur gesetzlichen Rentenversicherung beim Arbeitnehmer behandelt?", options: ["Als steuerpflichtiger Arbeitslohn", "Als steuerfreie Einnahme nach § 3 Nr. 62 EStG", "Als Sonderausgabe des Arbeitnehmers nach § 10 EStG", "Als Einkunft aus Kapitalvermögen"], correctIndex: 1, explanation: "Der Arbeitgeberanteil ist nach § 3 Nr. 62 EStG steuerfrei." },
      { id: "q2", question: "In welchem Umfang sind Arbeitnehmerbeiträge zur Rentenversicherung seit 2023 als Sonderausgaben abziehbar?", options: ["Zu 100 %", "Zu 84 %", "Zu 50 %", "Gar nicht"], correctIndex: 0, explanation: "Durch das JStG 2022 wurde der volle Abzug von 2025 auf 2023 vorgezogen." },
      { id: "q3", question: "Warum wird die Rentenbesteuerung so langsam (2005–2058) umgestellt?", options: ["Um die Rentenkasse kurzfristig zu entlasten", "Um eine Doppelbesteuerung bereits versteuerter Beiträge zu vermeiden", "Weil die EU dies so vorgeschrieben hat", "Weil Renten bis zum Jahr 2058 grundsätzlich noch vollständig steuerfrei sind"], correctIndex: 1, explanation: "Ältere Jahrgänge haben ihre Beiträge zum großen Teil aus versteuertem Einkommen gezahlt. Eine sofortige volle Rentenbesteuerung würde sie doppelt belasten." },
      { id: "q4", question: "Wie werden Leistungen aus einer Direktzusage (bAV) oder Beamtenpension besteuert?", options: ["Als sonstige Einkünfte nach § 22 Nr. 5 EStG", "Als Einkünfte aus nichtselbständiger Arbeit", "Mit der Abgeltungsteuer von 25 %", "Nur mit dem Ertragsanteil"], correctIndex: 1, explanation: "Pensionen und Leistungen aus Direktzusagen/Unterstützungskassen sind Versorgungsbezüge nach § 19 Abs. 1 S. 1 Nr. 2 EStG." },
      { id: "q5", question: "Warum werden bei einer Direktzusage in der Anwartschaftsphase keine Steuern fällig?", options: ["Weil dem Arbeitnehmer noch nichts zufließt (§ 11 EStG)", "Weil Direktzusagen nach § 3 Nr. 62 EStG steuerfrei sind", "Weil der Arbeitgeber die Steuer pauschal übernimmt", "Weil Beamte keine Einkommensteuer zahlen"], correctIndex: 0, explanation: "Bei Direktzusage und Unterstützungskasse fließt dem Arbeitnehmer in der Anwartschaftsphase kein Lohn zu; besteuert wird erst die Auszahlung." },
      { id: "q6", question: "Wie wird ein klassischer Banksparvertrag besteuert?", options: ["Vollständig nachgelagert", "Beiträge aus versteuertem Einkommen, Zinsen laufend besteuert", "Beiträge steuerfrei eingezahlt, Auszahlung samt Zinsen voll steuerpflichtig", "Völlig steuerfrei bis 1.000 € Einzahlung"], correctIndex: 1, explanation: "Der Banksparvertrag ist nicht gefördert: Beiträge sind versteuert, Zinsen werden laufend nach § 20 EStG besteuert, die Kapitalrückzahlung ist steuerfrei." },
      { id: "q7", question: "Unter welche Vorschrift fallen Leistungen aus Pensionskasse, Pensionsfonds, Direktversicherung und Riester-Vertrag?", options: ["§ 19 Abs. 1 EStG", "§ 20 Abs. 1 EStG", "§ 22 Nr. 5 EStG", "§ 23 Abs. 1 EStG"], correctIndex: 2, explanation: "Leistungen aus diesen extern finanzierten Verträgen sind sonstige Einkünfte nach § 22 Nr. 5 EStG." },
      { id: "yn1", type: "yesno", question: "Wird eine gesetzliche Rente mit Rentenbeginn 2026 vollständig besteuert?", correctAnswer: false, reasons: ["Ja, weil Renten seit 2005 voll nachgelagert besteuert werden.", "Nein, weil der Besteuerungsanteil 2026 erst 84 % beträgt.", "Ja, weil der Arbeitgeberanteil steuerfrei eingezahlt wurde.", "Nein, weil gesetzliche Renten generell nur mit dem Ertragsanteil besteuert werden."], correctReasonIndex: 1, explanation: "Bei Rentenbeginn 2026 sind 84 % der Rente steuerpflichtig; 16 % bleiben als fester Euro-Betrag steuerfrei. Erst ab 2058 werden neue Renten zu 100 % besteuert." }
    ]
  },
  {
    id: "ubst-vor-nachgelagert",
    chapter: 11,
    order: 3,
    title: "Vorgelagerte vs. nachgelagerte Besteuerung",
    icon: "⏳",
    summary: "Welche Endvermögen Festgeld, Zero-Bond, Kapitallebensversicherung und Pensionsplan liefern und warum die nachgelagerte Besteuerung Vermögensvorteile bringt.",
    explanation: [
      { type: "p", text: "Ausgangsfrage: Ist es besser, Kapitalanlagen vorgelagert oder nachgelagert zu besteuern? Die Antwort hängt davon ab, wann der Fiskus auf Anlagebetrag und Zinsen zugreift." },
      { type: "list", items: [
        "Vorgelagerte Besteuerung: Eingezahlt wird aus versteuertem Einkommen (netto); je nach Anlage werden die Zinsen laufend, später oder gar nicht besteuert.",
        "Vollständig nachgelagerte Besteuerung: Sparbeiträge werden unversteuert (brutto) eingezahlt und erst bei Auszahlung gemeinsam mit den erwirtschafteten Renditen besteuert."
      ]},
      { type: "p", text: "Übungsbeispiel aus der Vorlesung: Bruttoeinkommen 2.000 € in t0, Anlage bis t2, Zins r = 10 %, Steuersatz s = 50 %. Die vier Angebote unterscheiden sich nur im Zeitpunkt des Steuerzugriffs:" },
      { type: "list", items: [
        "a) Festgeld (§ 20 Abs. 1 Nr. 7 EStG): vorgelagerte Besteuerung von Anlagebetrag und laufenden Zinsen → Nettozins 5 %.",
        "b) Zero-Bond (§ 20 Abs. 2 S. 1 Nr. 7 EStG): Anlagebetrag versteuert, Zinsen erst bei Fälligkeit besteuert → Steuerstundung auf Zinsen.",
        "c) Kapitallebensversicherung mit Zinsprivileg (§ 20 Abs. 1 Nr. 6 EStG): Anlagebetrag versteuert, Zinsen steuerfrei.",
        "d) Pensionsplan (bAV, § 22 Nr. 5 EStG): Anlagebetrag und Zinsen nachgelagert besteuert."
      ]},
      { type: "formula", tex: "a)\\; 1.000 \\cdot 1{,}05^2 = 1.102{,}50 \\qquad b)\\; 1.000 + 210 \\cdot (1-0{,}5) = 1.105" },
      { type: "formula", tex: "c)\\; 1.000 \\cdot 1{,}1^2 = 1.210 \\qquad d)\\; 2.000 \\cdot 1{,}1^2 \\cdot (1-0{,}5) = 1.210" },
      { type: "p", text: "Erkenntnisse: Bei konstantem Steuersatz ist die vollständig nachgelagerte Besteuerung (d) genauso günstig wie die Steuerfreiheit der Zinsen (c) – in beiden Fällen wird die Rendite effektiv nicht besteuert. Laufend besteuerte Zinsen (a) sind am ungünstigsten; die Stundung beim Zero-Bond (b) hilft etwas. Über lange Laufzeiten wachsen diese Unterschiede durch den Zinseszinseffekt erheblich. Ist der Steuersatz im Alter niedriger als in der Erwerbsphase, ist die nachgelagerte Besteuerung sogar besser als (c)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Rechnen Sie das Übungsbeispiel (2.000 € brutto, r = 10 %, s = 50 %, zwei Jahre) für alle vier Alternativen Schritt für Schritt durch.",
        solution: [
          { type: "list", items: [
            "a) Festgeld: Nach Steuer bleiben 1.000 € zur Anlage. Nettozins 10 % × (1 − 0,5) = 5 %. Endvermögen 1.000 × 1,05² = 1.102,50 €.",
            "b) Zero-Bond: 1.000 € wachsen unbesteuert auf 1.000 × 1,1² = 1.210 €. Zinsen 210 € werden in t2 mit 50 % besteuert (105 €). Endvermögen 1.105 €.",
            "c) Kapitallebensversicherung: 1.000 € wachsen steuerfrei auf 1.210 €. Endvermögen 1.210 €.",
            "d) Pensionsplan: 2.000 € wachsen auf 2.420 €. Die gesamte Auszahlung wird mit 50 % besteuert. Endvermögen 1.210 €."
          ]},
          { type: "p", text: "Rangfolge: c = d (1.210 €) > b (1.105 €) > a (1.102,50 €)." }
        ]
      },
      {
        id: "ex2",
        prompt: "Wie verändert sich das Ergebnis der Alternative d), wenn der Steuersatz in der Leistungsphase nur 30 % beträgt (in t0 weiterhin 50 %)?",
        solution: [
          { type: "formula", tex: "2.000 \\cdot 1{,}1^2 \\cdot (1-0{,}3) = 2.420 \\cdot 0{,}7 = 1.694 \\text{ €}" },
          { type: "p", text: "Der Pensionsplan liefert jetzt 1.694 € und ist allen vorgelagerten Varianten deutlich überlegen. Der Grund: Das Einkommen wird erst in einer Phase mit niedrigerem Steuersatz besteuert – ein typischer Effekt, weil Renten meist niedriger sind als das frühere Erwerbseinkommen." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was kennzeichnet die vollständig nachgelagerte Besteuerung?", options: ["Beiträge versteuert, Zinsen steuerfrei", "Beiträge brutto eingezahlt, Auszahlung samt Rendite besteuert", "Beiträge und Zinsen werden laufend besteuert", "Weder Beiträge noch Auszahlungen werden jemals mit Einkommensteuer belastet"], correctIndex: 1, explanation: "Bei nachgelagerter Besteuerung werden Beiträge unversteuert angelegt; Kapital und Renditen werden erst bei Auszahlung besteuert." },
      { id: "q2", question: "Welches Endvermögen ergibt das Festgeld im Beispiel (2.000 €, r = 10 %, s = 50 %, 2 Jahre)?", options: ["1.210,00 €", "1.105,00 €", "1.102,50 €", "1.000,00 €"], correctIndex: 2, explanation: "1.000 € werden zu 5 % nach Steuern angelegt: 1.000 × 1,05² = 1.102,50 €." },
      { id: "q3", question: "Welches Endvermögen ergibt der Pensionsplan im Beispiel bei konstantem Steuersatz?", options: ["1.102,50 €", "1.210,00 €", "2.420,00 €", "1.105,00 €"], correctIndex: 1, explanation: "2.000 × 1,1² = 2.420 €, davon 50 % Steuer: 1.210 €." },
      { id: "q4", question: "Warum ist der Zero-Bond leicht besser als das Festgeld?", options: ["Weil die Zinsen erst bei Fälligkeit besteuert werden (Steuerstundung)", "Weil Zero-Bonds bei Privatanlegern generell steuerfrei sind (§ 20 EStG)", "Weil der Anlagebetrag nicht besteuert wird", "Weil der Zinssatz höher ist"], correctIndex: 0, explanation: "Beim Zero-Bond fallen keine laufenden Zinszahlungen an; die Steuer auf die Zinsen wird bis t2 gestundet, sodass Zinseszinsen unversteuert entstehen." },
      { id: "q5", question: "Unter welcher Bedingung sind Kapitallebensversicherung mit Zinsprivileg und Pensionsplan gleichwertig?", options: ["Bei gleichem Steuersatz in Anspar- und Auszahlungsphase", "Nur bei einem Zins von 0 %", "Nur bei Laufzeiten über 12 Jahren", "Nie, der Pensionsplan liefert wegen des doppelten Anlagebetrags stets mehr"], correctIndex: 0, explanation: "Bei konstantem Steuersatz führen beide Varianten dazu, dass die Rendite effektiv unbesteuert bleibt; sie liefern dasselbe Endvermögen." },
      { id: "q6", question: "Was passiert mit dem Vorteil der nachgelagerten Besteuerung bei langen Laufzeiten?", options: ["Er wird durch den Zinseszinseffekt deutlich größer", "Er verschwindet nach etwa zehn Jahren Laufzeit vollständig", "Er bleibt unabhängig von der Laufzeit konstant", "Er kehrt sich in einen Nachteil um"], correctIndex: 0, explanation: "Je länger die Laufzeit, desto stärker wirkt die unbesteuerte Verzinsung – die Unterschiede zur vorgelagerten Besteuerung werden erheblich." },
      { id: "yn1", type: "yesno", question: "Ist ein Pensionsplan mit nachgelagerter Besteuerung bei gleichem Steuersatz besser als eine Anlage mit steuerfreien Zinsen aus versteuertem Geld?", correctAnswer: false, reasons: ["Ja, weil der doppelte Anlagebetrag auch doppelt so viel Endvermögen bringt.", "Nein, beide lassen die Rendite effektiv unbesteuert.", "Ja, weil bei nachgelagerter Besteuerung gar keine Steuern anfallen.", "Nein, weil steuerfreie Zinsen immer doppelt so viel Endvermögen liefern."], correctReasonIndex: 1, explanation: "Im Beispiel liefern Kapitallebensversicherung und Pensionsplan je 1.210 €. Ein Vorteil der nachgelagerten Besteuerung entsteht erst, wenn der Steuersatz im Alter niedriger ist." }
    ]
  }
];
