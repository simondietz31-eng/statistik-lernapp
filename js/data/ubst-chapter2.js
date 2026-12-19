const UBST_CHAPTER2_TOPICS = [
  {
    id: "ubst-bauelemente",
    chapter: 2,
    order: 1,
    title: "Bauelemente der Einkommensbesteuerung",
    icon: "🧱",
    summary: "Warum Steuersätze allein nichts über die Steuerbelastung aussagen: Steuerpflicht, Steuerarten, Bemessungsgrundlage, Tarif und Unternehmenssteuersystem.",
    explanation: [
      { type: "p", text: "In der öffentlichen Diskussion wird die Steuerbelastung meist an Steuersätzen festgemacht. Ein internationaler Vergleich der tariflichen Gewinnbesteuerung von Kapitalgesellschaften zeigt Deutschland mit rund 30 % (Körperschaftsteuer + Solidaritätszuschlag + Gewerbesteuer) im oberen Bereich. Der Steuersatz allein sagt aber noch wenig über die tatsächliche Belastung aus." },
      { type: "p", text: "Die Ertragsteuerbelastung setzt sich aus mehreren „Bauelementen“ zusammen:" },
      { type: "list", items: [
        "Steuerpflicht: unbeschränkt oder beschränkt – wer wird mit welchen Einkünften erfasst?",
        "Ertragsteuerarten: Einkommensteuer bzw. Körperschaftsteuer, jeweils mit Solidaritätszuschlag, sowie die Gewerbesteuer",
        "Technisches System der Unternehmensbesteuerung: Transparenzprinzip (Personenunternehmen: Gewinne werden direkt den Gesellschaftern zugerechnet) oder Trennprinzip (Kapitalgesellschaften: die Gesellschaft ist selbst steuerpflichtig)",
        "Bemessungsgrundlage: Wie breit ist sie? Wie werden Veräußerungsgewinne (Betriebs- vs. Privatvermögen) und Verluste (innerperiodisch und interperiodisch) behandelt?",
        "Tarif: Regeltarife und Sondertarife",
        "Absetzbeträge: Beträge, die direkt von der Steuerschuld abgezogen werden (z. B. Steuerermäßigungen)"
      ]},
      { type: "p", text: "Vereinfacht ergibt sich die Steuerlast als:" },
      { type: "formula", tex: "\\text{Steuer} = \\text{Bemessungsgrundlage} \\times \\text{Tarif} - \\text{Absetzbetrag}" },
      { type: "p", text: "Ein niedriger Steuersatz bei breiter Bemessungsgrundlage kann zu einer höheren Belastung führen als ein hoher Steuersatz bei schmaler Bemessungsgrundlage (z. B. durch großzügige Abschreibungen oder Verlustverrechnung)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Land A besteuert Unternehmensgewinne mit 20 %, lässt aber kaum Abzüge zu: Die Bemessungsgrundlage entspricht 100 % des wirtschaftlichen Gewinns. Land B hat einen Steuersatz von 30 %, erlaubt aber großzügige Sofortabschreibungen, sodass nur 60 % des wirtschaftlichen Gewinns besteuert werden. Wie hoch ist die effektive Belastung eines wirtschaftlichen Gewinns von 1.000 € in beiden Ländern?",
        solution: [
          { type: "p", text: "Land A:" },
          { type: "formula", tex: "1.000 \\cdot 100\\,\\% \\cdot 20\\,\\% = 200 \\text{ €} \\Rightarrow 20\\,\\%" },
          { type: "p", text: "Land B:" },
          { type: "formula", tex: "1.000 \\cdot 60\\,\\% \\cdot 30\\,\\% = 180 \\text{ €} \\Rightarrow 18\\,\\%" },
          { type: "p", text: "Trotz des höheren Steuersatzes ist die effektive Belastung in Land B niedriger. Der Steuersatz allein reicht für eine Aussage zur Steuerbelastung nicht aus – die Breite der Bemessungsgrundlage ist ein wichtiges Bauelement." }
        ]
      },
      {
        id: "ex2",
        prompt: "Erläutern Sie den Unterschied zwischen Transparenzprinzip und Trennprinzip. Welche Rechtsformen fallen jeweils darunter?",
        solution: [
          { type: "p", text: "Transparenzprinzip: Das Unternehmen selbst ist nicht einkommensteuerpflichtig. Der Gewinn wird den Gesellschaftern unmittelbar zugerechnet und dort mit der Einkommensteuer erfasst – unabhängig davon, ob er entnommen wird. Gilt für Einzelunternehmen und Personengesellschaften (z. B. OHG, KG)." },
          { type: "p", text: "Trennprinzip: Die Gesellschaft ist ein eigenes Steuersubjekt und zahlt Körperschaftsteuer auf ihren Gewinn. Die Gesellschafter werden erst bei Ausschüttung besteuert (z. B. Abgeltungsteuer auf Dividenden). Gilt für Kapitalgesellschaften (GmbH, AG)." },
          { type: "p", text: "Die Gewerbesteuer fällt bei gewerblichen Unternehmen in beiden Fällen auf Ebene des Betriebs an." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Warum reicht der Steuersatz allein nicht für eine Aussage zur Steuerbelastung?", options: ["Weil Steuersätze jedes Jahr geändert werden", "Weil auch Bemessungsgrundlage und weitere Bauelemente die Belastung bestimmen", "Weil Steuersätze nur für Kapitalgesellschaften gelten", "Weil die Steuer immer nach dem Umsatz berechnet wird"], correctIndex: 1, explanation: "Die tatsächliche Belastung ergibt sich aus dem Zusammenspiel von Steuerpflicht, Steuerarten, Bemessungsgrundlage, Tarif, Unternehmenssteuersystem und Absetzbeträgen. Eine breite Bemessungsgrundlage kann einen niedrigen Satz wieder ausgleichen." },
      { id: "q2", question: "Was besagt das Trennprinzip?", options: ["Die Kapitalgesellschaft ist selbst steuerpflichtig, getrennt von ihren Gesellschaftern", "Betriebs- und Privatvermögen werden getrennt bilanziert", "Ehegatten werden getrennt veranlagt", "Inländische und ausländische Einkünfte werden in getrennten Veranlagungen besteuert"], correctIndex: 0, explanation: "Beim Trennprinzip ist die Kapitalgesellschaft ein eigenes Steuersubjekt (Körperschaftsteuer). Die Gesellschafter werden erst bei Ausschüttung besteuert." },
      { id: "q3", question: "Für welche Unternehmen gilt das Transparenzprinzip?", options: ["Aktiengesellschaften und Kommanditgesellschaften auf Aktien", "GmbHs", "Personengesellschaften und Einzelunternehmen", "Genossenschaften"], correctIndex: 2, explanation: "Bei Personenunternehmen wird der Gewinn direkt den Inhabern bzw. Gesellschaftern zugerechnet und bei ihnen der Einkommensteuer unterworfen – das Unternehmen ist für die Einkommensteuer „transparent“." },
      { id: "q4", question: "Was ist ein Absetzbetrag?", options: ["Ein Betrag, der von der Bemessungsgrundlage abgezogen wird", "Ein Betrag, der direkt von der Steuerschuld abgezogen wird", "Die Abschreibung auf abnutzbare Wirtschaftsgüter", "Ein Zuschlag auf die Einkommensteuer"], correctIndex: 1, explanation: "Absetzbeträge mindern unmittelbar die Steuerlast (z. B. Steuerermäßigungen). Abzüge von der Bemessungsgrundlage (z. B. Werbungskosten) wirken dagegen nur in Höhe des Steuersatzes." },
      { id: "q5", question: "Welche Ertragsteuern belasten den Gewinn einer gewerblich tätigen GmbH?", options: ["Einkommensteuer der Gesellschafter und Solidaritätszuschlag", "Umsatzsteuer und Gewerbesteuer", "Körperschaftsteuer, Solidaritätszuschlag und Gewerbesteuer", "Nur die Körperschaftsteuer"], correctIndex: 2, explanation: "Kapitalgesellschaften zahlen Körperschaftsteuer (15 %) zuzüglich Solidaritätszuschlag (5,5 % darauf) sowie Gewerbesteuer. Die Umsatzsteuer ist keine Ertragsteuer." },
      { id: "q6", question: "Welches Bauelement betrifft die Frage, ob Verluste mit Gewinnen anderer Jahre verrechnet werden können?", options: ["Steuerpflicht", "Tarif", "Verlustbehandlung (Bemessungsgrundlage)", "Absetzbetrag"], correctIndex: 2, explanation: "Die Verlustbehandlung gehört zur Bemessungsgrundlage. Man unterscheidet die innerperiodische (im selben Jahr) und die interperiodische Verlustverrechnung (Verlustvor- und -rücktrag)." },
      { id: "yn1", type: "yesno", question: "Ist ein Land mit höherem nominalen Steuersatz für Unternehmen zwingend das Land mit der höheren Steuerbelastung?", correctAnswer: false, reasons: ["Ja, denn der Steuersatz ist das einzige Element, das die Steuerlast bestimmt.", "Nein, denn eine schmalere Bemessungsgrundlage kann den höheren Satz ausgleichen.", "Ja, denn die Bemessungsgrundlage ist in allen Ländern durch das EU-Recht vollständig identisch.", "Nein, denn Unternehmen zahlen grundsätzlich keine Steuern auf ihren Gewinn."], correctReasonIndex: 1, explanation: "Die Steuerbelastung hängt von Satz und Bemessungsgrundlage ab. Ein hoher Satz auf eine schmale Bemessungsgrundlage (z. B. durch Sofortabschreibung oder großzügige Verlustverrechnung) kann günstiger sein als ein niedriger Satz auf eine breite Bemessungsgrundlage." }
    ]
  },
  {
    id: "ubst-steuerpflicht",
    chapter: 2,
    order: 2,
    title: "Unbeschränkte und beschränkte Steuerpflicht",
    icon: "🌍",
    summary: "Wohnsitz und gewöhnlicher Aufenthalt, Welteinkommens- vs. Territorialprinzip, erweiterte unbeschränkte und erweiterte beschränkte Steuerpflicht.",
    explanation: [
      { type: "p", text: "Die Einkommensteuerpflicht natürlicher Personen knüpft an den Wohnsitz oder gewöhnlichen Aufenthalt an:" },
      { type: "list", items: [
        "Wohnsitz (§ 8 AO): Jemand hat eine Wohnung unter Umständen inne, die darauf schließen lassen, dass er sie beibehalten und benutzen wird.",
        "Gewöhnlicher Aufenthalt (§ 9 AO): Jemand hält sich nicht nur vorübergehend im Inland auf; ein zeitlich zusammenhängender Aufenthalt von mehr als 6 Monaten gilt stets als gewöhnlicher Aufenthalt."
      ]},
      { type: "p", text: "Unbeschränkte Steuerpflicht (§ 1 Abs. 1 EStG): Wer im Inland einen Wohnsitz oder gewöhnlichen Aufenthalt hat, ist mit allen Einkünften steuerpflichtig – egal, wo auf der Welt sie erzielt werden (Welteinkommensprinzip)." },
      { type: "p", text: "Beschränkte Steuerpflicht (§ 1 Abs. 4 EStG): Wer weder Wohnsitz noch gewöhnlichen Aufenthalt im Inland hat, ist nur mit bestimmten inländischen Einkünften im Sinne des § 49 EStG steuerpflichtig (Territorialeinkommensprinzip), z. B. mit Mieteinnahmen aus einer deutschen Immobilie." },
      { type: "p", text: "Sonderformen:" },
      { type: "list", items: [
        "Erweiterte unbeschränkte Steuerpflicht (§ 1 Abs. 2 EStG): deutsche öffentliche Bedienstete im Ausland, die aus einer inländischen öffentlichen Kasse bezahlt werden („Kassenstaatsprinzip“), ggf. mit Angehörigen (Splitting möglich, § 1a EStG).",
        "Fiktive unbeschränkte Steuerpflicht auf Antrag (§ 1 Abs. 3 EStG): v. a. EU-Grenzpendler, deren Einkünfte ganz überwiegend aus Deutschland stammen, ggf. mit Splitting für Angehörige (§ 1a EStG).",
        "Erweiterte beschränkte Steuerpflicht (§ 2 AStG): Deutsche, die in ein Niedrigsteuerland wegziehen, bleiben unter bestimmten Voraussetzungen für 10 Jahre nach Ende der unbeschränkten Steuerpflicht mit allen Einkünften steuerpflichtig, die keine ausländischen Einkünfte i. S. d. § 34c EStG sind – falls diese 16.500 € je Veranlagungszeitraum übersteigen."
      ]}
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Prüfen Sie die Steuerpflicht in Deutschland: (a) Anna wohnt in München und erzielt Zinsen von einer Bank in Luxemburg. (b) Pierre wohnt in Paris und vermietet eine Wohnung in Berlin. (c) Pierre erzielt zusätzlich Gehalt von einem französischen Arbeitgeber in Paris.",
        solution: [
          { type: "list", items: [
            "(a) Anna hat einen inländischen Wohnsitz → unbeschränkt steuerpflichtig (§ 1 Abs. 1 EStG). Nach dem Welteinkommensprinzip sind auch die luxemburgischen Zinsen in Deutschland steuerpflichtig.",
            "(b) Pierre hat weder Wohnsitz noch gewöhnlichen Aufenthalt in Deutschland → beschränkt steuerpflichtig (§ 1 Abs. 4 EStG). Die Mieteinnahmen aus Berlin sind inländische Einkünfte nach § 49 Abs. 1 Nr. 6 EStG und in Deutschland steuerpflichtig.",
            "(c) Das französische Gehalt ist keine inländische Einkunft i. S. d. § 49 EStG → in Deutschland nicht steuerpflichtig (Territorialprinzip)."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Austauschstudent aus Kanada lebt vom 1. Februar bis 31. August in einer WG in Coburg. Ist er in Deutschland unbeschränkt steuerpflichtig?",
        solution: [
          { type: "p", text: "Ein Wohnsitz (§ 8 AO) liegt nahe, weil er eine Wohnung innehat, die er nutzt. Unabhängig davon besteht ein gewöhnlicher Aufenthalt (§ 9 AO): Der zusammenhängende Aufenthalt dauert 7 Monate und damit länger als 6 Monate." },
          { type: "p", text: "Er ist daher unbeschränkt steuerpflichtig – grundsätzlich mit seinem Welteinkommen. Ob Deutschland tatsächlich besteuern darf, regelt ggf. ein Doppelbesteuerungsabkommen (für Studierende gibt es dort oft Sonderregeln)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Woran knüpft die unbeschränkte Einkommensteuerpflicht an?", options: ["An die Staatsangehörigkeit", "An Wohnsitz oder gewöhnlichen Aufenthalt im Inland", "An die Höhe des Einkommens", "An den Sitz des Arbeitgebers oder der auszahlenden Bank im Inland"], correctIndex: 1, explanation: "Nach § 1 Abs. 1 EStG sind natürliche Personen mit Wohnsitz (§ 8 AO) oder gewöhnlichem Aufenthalt (§ 9 AO) im Inland unbeschränkt steuerpflichtig. Die Staatsangehörigkeit ist – abgesehen von Sonderfällen – nicht maßgeblich." },
      { id: "q2", question: "Welches Prinzip gilt bei unbeschränkter Steuerpflicht?", options: ["Territorialeinkommensprinzip", "Welteinkommensprinzip", "Quellenprinzip ohne Ausnahmen", "Kassenstaatsprinzip"], correctIndex: 1, explanation: "Unbeschränkt Steuerpflichtige werden mit allen in- und ausländischen Einkünften besteuert (Welteinkommensprinzip). Beschränkt Steuerpflichtige werden nur mit inländischen Einkünften erfasst (Territorialprinzip)." },
      { id: "q3", question: "Ab welcher Dauer eines zusammenhängenden Aufenthalts liegt stets ein gewöhnlicher Aufenthalt im Inland vor?", options: ["Mehr als 3 Monate", "Mehr als 6 Monate", "Mehr als 12 Monate", "Mehr als 183 Tage im Kalenderjahr"], correctIndex: 1, explanation: "Nach § 9 S. 2 AO gilt ein zeitlich zusammenhängender Aufenthalt von mehr als sechs Monaten stets als gewöhnlicher Aufenthalt. Kurzfristige Unterbrechungen bleiben unberücksichtigt. Die 183-Tage-Regel stammt dagegen aus Doppelbesteuerungsabkommen." },
      { id: "q4", question: "Mit welchen Einkünften ist ein beschränkt Steuerpflichtiger in Deutschland steuerpflichtig?", options: ["Mit seinem gesamten Welteinkommen, sofern es 16.500 € übersteigt", "Mit bestimmten inländischen Einkünften nach § 49 EStG", "Nur mit Kapitalerträgen", "Mit gar keinen Einkünften"], correctIndex: 1, explanation: "Beschränkt Steuerpflichtige (§ 1 Abs. 4 EStG) werden nur mit den in § 49 EStG abschließend aufgezählten inländischen Einkünften erfasst, z. B. Mieten aus deutschen Immobilien." },
      { id: "q5", question: "Wer fällt typischerweise unter die erweiterte unbeschränkte Steuerpflicht nach § 1 Abs. 2 EStG?", options: ["EU-Grenzpendler auf Antrag", "Deutsche Diplomaten, die aus einer inländischen öffentlichen Kasse bezahlt werden", "Deutsche Staatsangehörige, die dauerhaft in ein Niedrigsteuerland im Ausland ziehen", "Ausländische Studierende in Deutschland"], correctIndex: 1, explanation: "§ 1 Abs. 2 EStG erfasst deutsche öffentliche Bedienstete im Ausland, die von einer inländischen öffentlichen Kasse bezahlt werden (Kassenstaatsprinzip). Grenzpendler fallen unter § 1 Abs. 3 EStG, Wegzügler in Niedrigsteuerländer unter § 2 AStG." },
      { id: "q6", question: "Wie lange kann die erweiterte beschränkte Steuerpflicht nach § 2 AStG andauern?", options: ["1 Jahr", "5 Jahre", "10 Jahre", "Unbegrenzt"], correctIndex: 2, explanation: "Die erweiterte beschränkte Steuerpflicht gilt für die Dauer von 10 Jahren ab Beendigung der unbeschränkten Steuerpflicht, sofern die Voraussetzungen des § 2 AStG (u. a. Wegzug in ein Niedrigsteuerland) erfüllt sind." },
      { id: "q7", question: "Wer kann die fiktive unbeschränkte Steuerpflicht nach § 1 Abs. 3 EStG beantragen?", options: ["Vor allem EU-Grenzpendler mit überwiegend inländischen Einkünften", "Alle Personen mit deutscher Staatsangehörigkeit", "Nur Kapitalgesellschaften mit Sitz im Ausland", "Rentner, die ins Ausland gezogen sind, ohne Einkünfte aus Deutschland"], correctIndex: 0, explanation: "§ 1 Abs. 3 EStG ermöglicht es Personen ohne Wohnsitz in Deutschland, deren Einkünfte ganz überwiegend der deutschen Besteuerung unterliegen (typisch: Grenzpendler), auf Antrag wie unbeschränkt Steuerpflichtige behandelt zu werden – ggf. mit Splittingtarif (§ 1a EStG)." },
      { id: "yn1", type: "yesno", question: "Ist eine in Hamburg wohnende Person mit Mieteinnahmen aus einer Ferienwohnung in Spanien in Deutschland mit diesen Mieteinnahmen grundsätzlich steuerpflichtig?", correctAnswer: true, reasons: ["Ja, weil sie unbeschränkt steuerpflichtig ist und das Welteinkommensprinzip gilt.", "Nein, weil ausländische Mieteinnahmen nach deutschem Recht immer steuerfrei sind.", "Ja, weil Spanien keine Einkommensteuer auf Mieten von Ausländern erhebt.", "Nein, weil Mieteinnahmen nur im Belegenheitsstaat besteuert werden dürfen."], correctReasonIndex: 0, explanation: "Mit Wohnsitz in Hamburg ist sie unbeschränkt steuerpflichtig und wird nach dem Welteinkommensprinzip auch mit ausländischen Einkünften erfasst. Ob eine Doppelbesteuerung durch ein DBA vermieden wird, ist eine nachgelagerte Frage." }
    ]
  },
  {
    id: "ubst-doppelbesteuerung",
    chapter: 2,
    order: 3,
    title: "Internationale Doppelbesteuerung",
    icon: "🔁",
    summary: "Wie Welt- und Territorialprinzip zur Doppelbesteuerung führen und wie Abzugs-, Anrechnungs- und Freistellungsmethode sie verhindern.",
    explanation: [
      { type: "p", text: "Internationale Doppelbesteuerung entsteht, wenn zwei Staaten dasselbe Einkommen besteuern. Typischer Fall: Eine Person mit Wohnsitz in Deutschland vermietet eine Wohnung im Ausland. Deutschland besteuert nach dem Welteinkommensprinzip (Wohnsitzstaat), der Belegenheitsstaat nach dem Territorialprinzip (Quellenstaat)." },
      { type: "p", text: "Maßnahmen zur Vermeidung oder Milderung:" },
      { type: "list", items: [
        "Einseitige (unilaterale) Maßnahmen, die der Wohnsitzstaat allein ergreift: Anrechnung der ausländischen Steuer auf die inländische Steuerschuld (§ 34c Abs. 1 EStG) oder Abzug der ausländischen Steuer von der inländischen Bemessungsgrundlage (§ 34c Abs. 2 EStG).",
        "Zweiseitige (bilaterale) Maßnahmen in Doppelbesteuerungsabkommen (DBA): Besteuerung im Inland mit Anrechnung der ausländischen Steuer oder Freistellung der ausländischen Einkünfte im Inland."
      ]},
      { type: "p", text: "Wirkung der Methoden bei einem ausländischen Einkommen E, einem ausländischen Steuersatz s_A und einem inländischen Steuersatz s_I:" },
      { type: "list", items: [
        "Keine Maßnahme: Steuer = E · s_A + E · s_I",
        "Abzugsmethode: Steuer = E · s_A + (E − E · s_A) · s_I",
        "Anrechnungsmethode: Steuer = max(s_A; s_I) · E – Belastung auf dem höheren Niveau (in der Praxis ist die Anrechnung auf die inländische Steuer begrenzt, Anrechnungshöchstbetrag)",
        "Freistellungsmethode: Steuer = E · s_A – nur ausländisches Steuerniveau"
      ]},
      { type: "p", text: "Bei der Freistellung gilt in Deutschland häufig der Progressionsvorbehalt (§ 32b EStG): Die freigestellten Einkünfte bleiben zwar steuerfrei, werden aber bei der Ermittlung des Steuersatzes für das übrige Einkommen berücksichtigt. So wird verhindert, dass der Steuerpflichtige durch die Aufteilung seines Einkommens einen Progressionsvorteil erhält." },
      { type: "p", text: "Die Methoden folgen unterschiedlichen Neutralitätsidealen:" },
      { type: "list", items: [
        "Kapitalexportneutralität (Anrechnung): Ein Investor wird unabhängig vom Investitionsort gleich (auf dem Niveau seines Wohnsitzstaates) belastet – die Besteuerung beeinflusst nicht, wo er investiert.",
        "Kapitalimportneutralität (Freistellung): Alle Investoren in einem Land werden unabhängig von ihrer Herkunft gleich (auf dem Niveau des Quellenstaates) belastet – gleiche Wettbewerbsbedingungen am Investitionsort."
      ]}
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Sie erzielen im Ausland ein Einkommen von 100.000 € (ausländischer Steuersatz s_A = 30 %). Das inländische Steuerniveau beträgt s_I = 50 %. Berechnen Sie Nachsteuereinkommen und Gesamtsteuerbelastung (a) ohne Maßnahme, (b) bei der Abzugsmethode, (c) bei der Anrechnungsmethode, (d) bei der Freistellungsmethode.",
        solution: [
          { type: "p", text: "(a) Keine Maßnahme:" },
          { type: "formula", tex: "30.000 + 50.000 = 80.000 \\text{ € Steuer} \\Rightarrow \\text{netto } 20.000 \\text{ € (Belastung } 80\\,\\%)" },
          { type: "p", text: "(b) Abzugsmethode – die ausländische Steuer mindert die inländische Bemessungsgrundlage:" },
          { type: "formula", tex: "30.000 + (100.000 - 30.000) \\cdot 50\\,\\% = 30.000 + 35.000 = 65.000 \\text{ €} \\Rightarrow \\text{netto } 35.000 \\text{ € (65 \\%)}" },
          { type: "p", text: "(c) Anrechnungsmethode – die ausländische Steuer wird auf die inländische Steuer angerechnet:" },
          { type: "formula", tex: "30.000 + (50.000 - 30.000) = 50.000 \\text{ €} \\Rightarrow \\text{netto } 50.000 \\text{ € (50 \\%)}" },
          { type: "p", text: "(d) Freistellungsmethode – nur das Ausland besteuert:" },
          { type: "formula", tex: "30.000 \\text{ €} \\Rightarrow \\text{netto } 70.000 \\text{ € (30 \\%)}" },
          { type: "p", text: "Die Freistellung ist hier für den Steuerpflichtigen am günstigsten. Bei der Anrechnung wird auf das höhere inländische Niveau „hochgeschleust“." }
        ]
      },
      {
        id: "ex2",
        prompt: "Welches Problem ergibt sich bei der Anrechnungsmethode für den deutschen Fiskus, wenn der ausländische Steuersatz höher ist als der inländische (z. B. s_A = 60 %, s_I = 50 % bei 100.000 € Einkommen)?",
        solution: [
          { type: "p", text: "Ausländische Steuer: 60.000 €, inländische Steuer vor Anrechnung: 50.000 €. Bei unbegrenzter Anrechnung müsste der deutsche Fiskus 10.000 € erstatten." },
          { type: "p", text: "Deutschland würde damit die ausländische Steuer subventionieren bzw. Steuern auf andere inländische Einkünfte verlieren. Deshalb ist die Anrechnung auf die deutsche Steuer begrenzt, die auf die ausländischen Einkünfte entfällt (Anrechnungshöchstbetrag, § 34c Abs. 1 EStG). Der Anrechnungsüberhang von 10.000 € bleibt beim Steuerpflichtigen hängen – die Belastung liegt dann auf dem ausländischen Niveau von 60 %." }
        ]
      },
      {
        id: "ex3",
        prompt: "Ein Steuerpflichtiger hat inländische Einkünfte von 50.000 € und nach DBA freigestellte ausländische Einkünfte von 50.000 €. Erläutern Sie die Wirkung des Progressionsvorbehalts (§ 32b EStG). Nutzen Sie den Tarif 2026: ESt(50.000 €) = 10.548 €, ESt(100.000 €) = 30.864 €.",
        solution: [
          { type: "p", text: "Ohne Progressionsvorbehalt wird nur das inländische Einkommen nach dem Tarif besteuert: ESt = 10.548 € (Durchschnittssteuersatz ca. 21,1 %)." },
          { type: "p", text: "Mit Progressionsvorbehalt wird der Steuersatz auf Basis des Gesamteinkommens von 100.000 € ermittelt:" },
          { type: "formula", tex: "\\bar{s} = \\frac{30.864}{100.000} \\approx 30{,}86\\,\\%" },
          { type: "p", text: "Dieser besondere Steuersatz wird auf das inländische Einkommen angewendet:" },
          { type: "formula", tex: "50.000 \\cdot 30{,}86\\,\\% \\approx 15.432 \\text{ €}" },
          { type: "p", text: "Ziel: Der Steuerpflichtige soll nicht dadurch begünstigt werden, dass ein Teil seines Einkommens freigestellt wird und der Rest deshalb in eine niedrigere Progressionsstufe fällt. Die Besteuerung nach der Leistungsfähigkeit bleibt gewahrt." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wodurch entsteht typischerweise internationale Doppelbesteuerung?", options: ["Durch Welteinkommensprinzip im Wohnsitz- und Territorialprinzip im Quellenstaat", "Durch doppelte Buchführung im Unternehmen", "Durch die gleichzeitige Erhebung von Umsatz- und Einkommensteuer auf denselben Umsatz", "Durch Zusammenveranlagung von Ehegatten"], correctIndex: 0, explanation: "Der Wohnsitzstaat besteuert das Welteinkommen, der Quellenstaat die auf seinem Gebiet erzielten Einkünfte. Dasselbe Einkommen wird so zweimal erfasst." },
      { id: "q2", question: "Welche Methode führt zur Belastung auf dem Niveau des ausländischen Steuersatzes?", options: ["Anrechnungsmethode", "Abzugsmethode nach § 34c Abs. 2 EStG", "Freistellungsmethode", "Keine Maßnahme"], correctIndex: 2, explanation: "Bei der Freistellung verzichtet der Wohnsitzstaat auf die Besteuerung; es bleibt nur die ausländische Steuer (ggf. mit Progressionsvorbehalt)." },
      { id: "q3", question: "Ausländisches Einkommen 100.000 €, s_A = 30 %, s_I = 50 %. Wie hoch ist die Gesamtsteuer bei der Abzugsmethode?", options: ["50.000 €", "65.000 €", "80.000 €", "30.000 €"], correctIndex: 1, explanation: "Ausländische Steuer 30.000 €; inländische Bemessungsgrundlage 100.000 − 30.000 = 70.000 €, darauf 50 % = 35.000 €. Gesamt: 65.000 €." },
      { id: "q4", question: "Welches Ziel verfolgt der Progressionsvorbehalt nach § 32b EStG?", options: ["Er besteuert die freigestellten ausländischen Einkünfte zusätzlich im Inland mit dem Spitzensteuersatz", "Er senkt den Steuersatz für Auslandseinkünfte", "Er erhöht den Steuersatz auf das inländische Einkommen entsprechend dem Gesamteinkommen", "Er verbietet die Freistellung ausländischer Einkünfte"], correctIndex: 2, explanation: "Die freigestellten Einkünfte bleiben steuerfrei, werden aber bei der Bestimmung des Steuersatzes für die übrigen Einkünfte berücksichtigt. So wird ein Progressionsvorteil durch die Aufteilung des Einkommens verhindert." },
      { id: "q5", question: "Welche Neutralität wird durch die Anrechnungsmethode verwirklicht?", options: ["Kapitalimportneutralität", "Kapitalexportneutralität", "Rechtsformneutralität", "Finanzierungsneutralität"], correctIndex: 1, explanation: "Bei der Anrechnung wird der Investor stets auf dem (höheren) Niveau seines Wohnsitzstaates belastet – egal, wo er investiert. Die Standortwahl wird nicht verzerrt (Kapitalexportneutralität)." },
      { id: "q6", question: "Was bedeutet Kapitalimportneutralität?", options: ["Alle Investoren in einem Land werden unabhängig von ihrer Herkunft gleich belastet", "Ein Investor wird unabhängig vom Investitionsort auf dem Niveau seines Wohnsitzstaates gleich belastet", "Kapitalimporte sind steuerfrei", "Importzölle und Kapitalertragsteuer sind gleich hoch"], correctIndex: 0, explanation: "Kapitalimportneutralität stellt gleiche Wettbewerbsbedingungen am Investitionsort her: In- und ausländische Investoren zahlen dort dieselbe Steuer. Sie wird durch die Freistellungsmethode erreicht." },
      { id: "q7", question: "Welche der folgenden Maßnahmen ist eine einseitige (unilaterale) Maßnahme?", options: ["Freistellung der Einkünfte nach einem Doppelbesteuerungsabkommen", "Anrechnung nach einem Doppelbesteuerungsabkommen", "Abzug der ausländischen Steuer nach § 34c Abs. 2 EStG", "EU-Richtlinie zur Zinsbesteuerung"], correctIndex: 2, explanation: "Einseitige Maßnahmen ergreift der Wohnsitzstaat allein aufgrund seines nationalen Rechts: Anrechnung (§ 34c Abs. 1 EStG) oder Abzug (§ 34c Abs. 2 EStG). Freistellung und Anrechnung in einem DBA sind zweiseitige Maßnahmen." },
      { id: "yn1", type: "yesno", question: "Ist die Abzugsmethode für den Steuerpflichtigen in der Regel günstiger als die Anrechnungsmethode?", correctAnswer: false, reasons: ["Ja, weil beim Abzug die ausländische Steuer vollständig erstattet wird.", "Nein, weil der Abzug die inländische Steuer nur um s_I mal die Auslandsteuer mindert.", "Ja, weil beim Abzug das ausländische Einkommen im Inland gar nicht mehr besteuert wird.", "Nein, weil die Abzugsmethode in Deutschland gesetzlich nicht vorgesehen ist."], correctReasonIndex: 1, explanation: "Beim Abzug sinkt nur die Bemessungsgrundlage. Die Entlastung beträgt daher nur s_I × ausländische Steuer (im Beispiel 50 % × 30.000 = 15.000 €). Bei der Anrechnung wird die ausländische Steuer voll von der inländischen Steuer abgezogen (30.000 €). Der Abzug ist in § 34c Abs. 2 EStG geregelt." }
    ]
  }
];
