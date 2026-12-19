const UBST_CHAPTER8_TOPICS = [
  {
    id: "ubst-gewst-grundlagen",
    chapter: 8,
    order: 1,
    title: "Gewerbesteuer als Objektsteuer und Ermittlung des Gewerbeertrags",
    icon: "🏭",
    summary: "Real- vs. Personensteuer, Grundschema der Gewerbeertragsteuer mit Hinzurechnungen, Kürzungen, Freibetrag und Steuermesszahl.",
    explanation: [
      { type: "p", text: "Ertragsteuern lassen sich in Objekt- und Subjektsteuern einteilen:" },
      { type: "list", items: [
        "Real-/Objektsteuer („objektiv“): belastet ein Steuerobjekt, z. B. den „inländischen Gewerbebetrieb“, ohne die unternehmensspezifische oder persönliche Situation zu beachten. Bemessungsgrundlage ist der Gewerbeertrag als Maß der „Wertschöpfung“ in inländischen Gemeinden. Beispiel: Gewerbesteuer.",
        "Personal-/Subjektsteuer („subjektiv“): belastet ein bestimmtes Steuersubjekt und berücksichtigt unternehmensindividuelle Elemente (z. B. Finanzierungsstruktur, Sachmittelbeschaffung über Mieten) und persönliche Verhältnisse (Familienstand, Kinder, Alter, außergewöhnliche Belastungen). Beispiel: Einkommen- und Körperschaftsteuer."
      ]},
      { type: "p", text: "Grundschema der Gewerbeertragsteuer:" },
      { type: "list", items: [
        "Gewinn aus Gewerbebetrieb nach EStG/KStG (§ 7 S. 1 GewStG)",
        "+ Hinzurechnungen (§ 8 GewStG), insb. 25 % der Schuldentgelte (Zinsen) und Finanzierungsanteile von Mieten, Pachten und Lizenzen, soweit die Summe 200.000 € übersteigt (§ 8 Nr. 1 GewStG); Dividenden aus KapG-Anteilen unter 15 % (§ 8 Nr. 5 GewStG)",
        "− Kürzungen (§ 9 GewStG), insb. 1,2 % des Einheitswerts des betrieblichen Grundbesitzes (Grundsteuer-Abgleich, § 9 Nr. 1), Gewinnanteile aus gewerblichen Personenunternehmen (§ 9 Nr. 2), Gewinne aus KapG-Anteilen ab 15 % (§ 9 Nr. 2a, 7) und Gewerbeertrag ausländischer Betriebsstätten (§ 9 Nr. 3)",
        "= maßgeblicher Gewerbeertrag (§§ 6, 7, 10 GewStG)",
        "− Gewerbeverlustabzug (§ 10a GewStG)",
        "− Freibetrag von 24.500 € (nur natürliche Personen und Personengesellschaften, § 11 Abs. 1 S. 3 GewStG)",
        "= Gewerbeertrag nach Verlusten und Freibetrag (auf volle 100 € abgerundet)",
        "× Steuermesszahl 3,5 % (seit 2008 einheitlich, § 11 Abs. 2 GewStG)",
        "= Steuermessbetrag (ggf. Zerlegung auf mehrere Gemeinden)",
        "× Hebesatz der Gemeinde (§ 16 GewStG)",
        "= Gewerbesteuerschuld"
      ]},
      { type: "p", text: "Die Hinzurechnungen und Kürzungen haben drei Zwecke: Sie sollen subjektive Elemente wie die Finanzierungsstruktur und die Art der Güterbeschaffung neutralisieren (ein fremdfinanzierter Betrieb soll nicht weniger GewSt zahlen als ein eigenfinanzierter), Mehrfachbelastungen mit Realsteuern vermeiden (Grundsteuer, Gewinnanteile, die schon anderswo der GewSt unterlagen) und ausländische Einkommensteile entfernen." },
      { type: "p", text: "Die Gewerbesteuer ist die wichtigste Einnahmequelle der Gemeinden, die sie über den Hebesatz autonom steuern können (Art. 106 Abs. 6 GG). Die Finanzautonomie der Gemeinden gilt als einziger tragfähiger Grund für ein Festhalten an der GewSt." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Eine GmbH in einer Gemeinde mit Hebesatz 400 % hat einen Gewinn von 500.000 €. Darin sind Zinsaufwendungen von 300.000 € enthalten. Weitere Hinzurechnungen und Kürzungen gibt es nicht. Berechnen Sie die Gewerbesteuer.",
        solution: [
          { type: "p", text: "Hinzurechnung der Zinsen (§ 8 Nr. 1 GewStG):" },
          { type: "formula", tex: "25\\,\\% \\cdot (300.000 - 200.000) = 25.000 \\text{ €}" },
          { type: "formula", tex: "\\text{Gewerbeertrag} = 500.000 + 25.000 = 525.000 \\text{ €}" },
          { type: "p", text: "Kein Freibetrag für Kapitalgesellschaften." },
          { type: "formula", tex: "\\text{Messbetrag} = 525.000 \\cdot 3{,}5\\,\\% = 18.375 \\text{ €}" },
          { type: "formula", tex: "\\text{GewSt} = 18.375 \\cdot 400\\,\\% = 73.500 \\text{ €}" }
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Einzelunternehmer in Coburg (Hebesatz 310 %) erzielt einen Gewinn von 124.500 €. Hinzurechnungen und Kürzungen fallen nicht an. Berechnen Sie die Gewerbesteuer.",
        solution: [
          { type: "formula", tex: "124.500 - 24.500 \\text{ (Freibetrag)} = 100.000 \\text{ €}" },
          { type: "formula", tex: "\\text{Messbetrag} = 100.000 \\cdot 3{,}5\\,\\% = 3.500 \\text{ €}" },
          { type: "formula", tex: "\\text{GewSt} = 3.500 \\cdot 310\\,\\% = 10.850 \\text{ €}" }
        ]
      },
      {
        id: "ex3",
        prompt: "Erläutern Sie, warum die Zinsen eines fremdfinanzierten Gewerbebetriebs teilweise dem Gewerbeertrag hinzugerechnet werden.",
        solution: [
          { type: "p", text: "Die GewSt soll als Objektsteuer die Ertragskraft des Gewerbebetriebs belasten – unabhängig davon, ob er mit Eigen- oder Fremdkapital finanziert ist. Ohne Hinzurechnung würde ein fremdfinanzierter Betrieb wegen der abziehbaren Zinsen weniger GewSt zahlen als ein gleich ertragreicher, eigenfinanzierter Betrieb." },
          { type: "p", text: "Die Hinzurechnung von 25 % der Schuldentgelte über einem Freibetrag von 200.000 € neutralisiert diesen Finanzierungseffekt teilweise. Entsprechendes gilt für die Finanzierungsanteile in Mieten, Pachten und Leasingraten." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was ist das Steuerobjekt der Gewerbesteuer?", options: ["Der Unternehmer als Person", "Der inländische Gewerbebetrieb", "Der Umsatz eines Unternehmens", "Das Vermögen des Gewerbetreibenden"], correctIndex: 1, explanation: "Die GewSt ist eine Real- bzw. Objektsteuer: Sie belastet den inländischen Gewerbebetrieb als solchen, ohne die persönlichen Verhältnisse des Inhabers zu berücksichtigen." },
      { id: "q2", question: "Wie hoch ist die Steuermesszahl der Gewerbeertragsteuer seit 2008?", options: ["5 %", "3,5 %", "2,5 %", "4 %"], correctIndex: 1, explanation: "Seit 2008 gilt für Personenunternehmen und Kapitalgesellschaften einheitlich eine Steuermesszahl von 3,5 % (§ 11 Abs. 2 GewStG)." },
      { id: "q3", question: "Wer erhält den Freibetrag von 24.500 € bei der Gewerbesteuer?", options: ["Alle Gewerbebetriebe", "Nur Kapitalgesellschaften", "Natürliche Personen und Personengesellschaften", "Nur Betriebe in Gemeinden mit Mindesthebesatz von 200 %"], correctIndex: 2, explanation: "Der Freibetrag gilt nach § 11 Abs. 1 S. 3 GewStG nur für natürliche Personen und Personengesellschaften. Kapitalgesellschaften erhalten keinen Freibetrag." },
      { id: "q4", question: "In welcher Höhe werden Zinsaufwendungen dem Gewerbeertrag hinzugerechnet?", options: ["Zu 100 %", "Zu 25 % über einem Freibetrag von 200.000 €", "Zu 50 % ohne Freibetrag, ab dem ersten Euro Zinsaufwand", "Gar nicht"], correctIndex: 1, explanation: "Nach § 8 Nr. 1 GewStG werden 25 % der Summe aus Schuldentgelten und Finanzierungsanteilen von Mieten, Pachten und Lizenzen hinzugerechnet, soweit diese Summe 200.000 € übersteigt." },
      { id: "q5", question: "Wozu dienen die Hinzurechnungen und Kürzungen bei der Gewerbesteuer?", options: ["Sie erhöhen ausschließlich das Steueraufkommen der Gemeinden und dienen keinem weiteren steuersystematischen Zweck", "Sie neutralisieren subjektive Elemente, vermeiden Doppelbelastungen mit Realsteuern und entfernen Auslandsteile", "Sie berücksichtigen den Familienstand des Unternehmers", "Sie ersetzen die Steuermesszahl"], correctIndex: 1, explanation: "Ausgehend vom Gewinn nach EStG/KStG wird der objektive Gewerbeertrag abgeleitet: Finanzierungsstruktur neutralisieren, Mehrfachbelastung mit Realsteuern vermeiden, ausländische Einkommensteile entfernen." },
      { id: "q6", question: "Gewerbeertrag 100.000 € nach Freibetrag, Hebesatz 310 %. Wie hoch ist die Gewerbesteuer?", options: ["3.500 €", "10.850 €", "31.000 €", "14.000 €"], correctIndex: 1, explanation: "100.000 · 3,5 % = 3.500 € Messbetrag; 3.500 · 310 % = 10.850 €." },
      { id: "q7", question: "Welche Steuer ist eine Personal-/Subjektsteuer?", options: ["Gewerbesteuer (Objektsteuer)", "Grundsteuer", "Körperschaftsteuer", "Grunderwerbsteuer"], correctIndex: 2, explanation: "Die Körperschaftsteuer (wie die Einkommensteuer) belastet ein bestimmtes Steuersubjekt. Gewerbe- und Grundsteuer sind Realsteuern." },
      { id: "yn1", type: "yesno", question: "Zahlt ein fremdfinanzierter Gewerbebetrieb wegen seiner Zinsen grundsätzlich weniger Gewerbesteuer als ein gleich ertragreicher eigenfinanzierter Betrieb?", correctAnswer: true, reasons: ["Ja, denn die Zinsen werden nur zu 25 % und erst über einem Freibetrag hinzugerechnet.", "Ja, denn Zinsen sind bei der Gewerbesteuer immer voll steuerfrei.", "Nein, denn alle Zinsen werden dem Gewerbeertrag ohne Freibetrag zu 100 % wieder hinzugerechnet.", "Nein, denn die Gewerbesteuer knüpft gar nicht an den Gewinn an."], correctReasonIndex: 0, explanation: "Die Hinzurechnung neutralisiert die Finanzierung nur teilweise: 75 % der Zinsen und alle Zinsen bis zum Freibetrag von 200.000 € bleiben abziehbar. Der fremdfinanzierte Betrieb zahlt daher in der Regel etwas weniger GewSt." }
    ]
  },
  {
    id: "ubst-gewst-hebesatz-anrechnung",
    chapter: 8,
    order: 2,
    title: "Hebesatz, GewSt-Oasen und Anrechnung auf die Einkommensteuer",
    icon: "🏝️",
    summary: "Effektiver GewSt-Satz, Mindesthebesatz und „Briefkasten-Dörfer“, die Anrechnung nach § 35 EStG und der kritische Hebesatz.",
    explanation: [
      { type: "p", text: "Der effektive Gewerbesteuersatz ergibt sich aus Messzahl und Hebesatz:" },
      { type: "formula", tex: "\\text{GewSt} = \\text{Gewerbeertrag} \\times m \\times h, \\qquad s_{GewSt} = 3{,}5\\,\\% \\times h" },
      { type: "list", items: [
        "Mindesthebesatz 200 %: 0,035 · 2,0 = 7 %",
        "Coburg 310 %: 0,035 · 3,1 = 10,85 %",
        "München 490 %: 0,035 · 4,9 = 17,15 %"
      ]},
      { type: "p", text: "Der Mindesthebesatz beträgt bis 31.12.2026 200 % und ab 1.1.2027 280 %." },
      { type: "p", text: "Weil jede Gemeinde ihren Hebesatz selbst festlegt, gibt es einen nationalen Steuerwettbewerb. Bekanntestes Beispiel ist Norderfriedrichskoog in Schleswig-Holstein („Briefkasten-Dorf“): 42 Einwohner, aber zeitweise rund 460 Unternehmen – darunter Tochterunternehmen großer Konzerne wie Deutsche Bank, E.ON, Siemens oder Lufthansa –, weil die Gemeinde keine Gewerbesteuer erhob. Der Gesetzgeber reagierte mit einem Mindesthebesatz von 200 %." },
      { type: "p", text: "Anrechnung der GewSt auf die ESt (§ 35 EStG, nur Personenunternehmen): Weil bei Personenunternehmen Verträge mit den Eigentümern (Gehalt, Miete, Zinsen) steuerlich nicht anerkannt werden, fällt die GewSt auch auf diese „Unternehmerlöhne“ an. Zum Ausgleich wird die GewSt pauschal auf die Einkommensteuer angerechnet:" },
      { type: "formula", tex: "\\text{Anrechnung} = \\min(4{,}0 \\times \\text{Messbetrag};\\; \\text{tatsächlich gezahlte GewSt})" },
      { type: "p", text: "Beispiel (Gewinn = Gewerbeertrag = 100, ESt-Satz 40 %, ohne SolZ):" },
      { type: "list", items: [
        "Hebesatz 200 %: GewSt 7, Anrechnung min(14; 7) = 7 → ESt 33 → Nettoeinkünfte 60",
        "Hebesatz 310 %: GewSt 10,85, Anrechnung 10,85 → ESt 29,15 → Nettoeinkünfte 60",
        "Hebesatz 490 %: GewSt 17,15, Anrechnung 14 → ESt 26 → Nettoeinkünfte 56,85"
      ]},
      { type: "p", text: "Bis zu einem kritischen Hebesatz von 400 % (4,0 × 3,5 % = 14 %) wird die GewSt vollständig neutralisiert. Darüber entsteht eine Mehrbelastung. Für Kapitalgesellschaften gibt es keine Anrechnung – für sie ist die GewSt immer eine Zusatzbelastung." },
      { type: "p", text: "Kritik: Die GewSt verstößt gegen Besteuerungsprinzipien (Leistungsfähigkeit, Neutralität, Einfachheit). Folgen sind Ineffizienz, Gestaltungsanfälligkeit und Rechtsstreitigkeiten." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ein Einzelunternehmer erzielt einen Gewinn (= Gewerbeertrag, Freibetrag vernachlässigt) von 100.000 €. Sein ESt-Satz beträgt 40 %. Berechnen Sie die Nettoeinkünfte nach GewSt und ESt bei Hebesätzen von (a) 310 % und (b) 490 %. Vergleichen Sie mit dem Ergebnis ohne Gewerbesteuer.",
        solution: [
          { type: "p", text: "Ohne GewSt: ESt 40.000 € → netto 60.000 €." },
          { type: "p", text: "Messbetrag: 100.000 · 3,5 % = 3.500 €; Anrechnungshöchstbetrag: 4,0 · 3.500 = 14.000 €." },
          { type: "p", text: "(a) 310 %:" },
          { type: "formula", tex: "\\text{GewSt} = 3.500 \\cdot 3{,}1 = 10.850; \\; \\text{ESt} = 40.000 - 10.850 = 29.150" },
          { type: "formula", tex: "\\text{netto} = 100.000 - 10.850 - 29.150 = 60.000 \\text{ €}" },
          { type: "p", text: "(b) 490 %:" },
          { type: "formula", tex: "\\text{GewSt} = 3.500 \\cdot 4{,}9 = 17.150; \\; \\text{ESt} = 40.000 - 14.000 = 26.000" },
          { type: "formula", tex: "\\text{netto} = 100.000 - 17.150 - 26.000 = 56.850 \\text{ €}" },
          { type: "p", text: "In Coburg ist die GewSt vollständig kompensiert; in München entsteht eine Mehrbelastung von 3.150 €, weil der Hebesatz über dem kritischen Hebesatz von 400 % liegt." }
        ]
      },
      {
        id: "ex2",
        prompt: "Zeigen Sie, warum der kritische Hebesatz bei der GewSt-Anrechnung 400 % beträgt (ohne SolZ, ESt ausreichend hoch).",
        solution: [
          { type: "p", text: "Die GewSt ist vollständig neutralisiert, wenn die Anrechnung der gezahlten GewSt entspricht:" },
          { type: "formula", tex: "G \\cdot m \\cdot h = 4{,}0 \\cdot m \\cdot G \\;\\Rightarrow\\; h = 4{,}0 = 400\\,\\%" },
          { type: "p", text: "Bei niedrigeren Hebesätzen wird nur die tatsächlich gezahlte GewSt angerechnet (keine Überkompensation). Bei höheren Hebesätzen bleibt eine Mehrbelastung von G · m · (h − 4,0)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der effektive Gewerbesteuersatz bei einem Hebesatz von 490 % (München)?", options: ["4,9 %", "14 %", "17,15 %", "10,85 %"], correctIndex: 2, explanation: "3,5 % × 4,9 = 17,15 %. Bei 310 % (Coburg) wären es 10,85 %, bei 200 % (Mindesthebesatz) 7 %." },
      { id: "q2", question: "Wie hoch ist der Mindesthebesatz bis Ende 2026?", options: ["0 %", "200 %", "280 %", "400 %"], correctIndex: 1, explanation: "Der Mindesthebesatz beträgt bis 31.12.2026 200 % und steigt ab 1.1.2027 auf 280 %." },
      { id: "q3", question: "Warum ließen sich viele Unternehmen in Norderfriedrichskoog nieder?", options: ["Wegen der guten Verkehrsanbindung", "Weil die Gemeinde keine Gewerbesteuer erhob", "Wegen niedriger Grundstückspreise", "Wegen staatlicher Subventionen für Küstenregionen"], correctIndex: 1, explanation: "Die Gemeinde erhob keine Gewerbesteuer (Hebesatz 0 %). Unternehmen gründeten dort Tochtergesellschaften mit Briefkastenadresse – eine inländische „GewSt-Oase“. Der Gesetzgeber führte daraufhin den Mindesthebesatz ein." },
      { id: "q4", question: "Wie viel GewSt kann ein Personenunternehmer höchstens auf seine ESt anrechnen?", options: ["Die gesamte tatsächlich gezahlte Gewerbesteuer ohne jede Begrenzung auf einen Höchstbetrag", "Das 4,0-Fache des GewSt-Messbetrags, höchstens die tatsächlich gezahlte GewSt", "Das 3,8-Fache der Gewerbesteuer", "50 % der Gewerbesteuer"], correctIndex: 1, explanation: "Nach § 35 EStG ist das 4,0-Fache des Messbetrags anrechenbar, begrenzt auf die tatsächlich zu zahlende GewSt (und die anteilige ESt auf gewerbliche Einkünfte)." },
      { id: "q5", question: "Wie hoch ist der kritische Hebesatz, bis zu dem die GewSt bei PersU vollständig neutralisiert wird (ohne SolZ)?", options: ["200 %", "310 %", "400 %", "490 %"], correctIndex: 2, explanation: "Die Anrechnung von 4,0 × Messbetrag gleicht die GewSt genau aus, wenn der Hebesatz 400 % beträgt. Darüber entsteht eine Mehrbelastung." },
      { id: "q6", question: "Warum gibt es die GewSt-Anrechnung nur für Personenunternehmen?", options: ["Weil Kapitalgesellschaften keine Gewerbesteuer zahlen", "Weil bei PersU Verträge mit den Eigentümern steuerlich nicht anerkannt werden und die GewSt auch auf „Unternehmerlöhne“ anfällt", "Weil Kapitalgesellschaften bei der Gewerbesteuer einen deutlich höheren Freibetrag als Personenunternehmen erhalten und weniger zahlen", "Weil Personenunternehmen keine Einkommensteuer zahlen"], correctIndex: 1, explanation: "Gehälter, Mieten und Zinsen an Gesellschafter mindern bei PersU nicht den Gewerbeertrag. Bei der KapG mindern sie ihn (abgesehen von Hinzurechnungen). Die Anrechnung gleicht diesen Nachteil für PersU aus." },
      { id: "yn1", type: "yesno", question: "Ist die Gewerbesteuer für eine GmbH bei einem Hebesatz von 310 % wirtschaftlich neutral, weil sie unter dem kritischen Hebesatz liegt?", correctAnswer: false, reasons: ["Ja, denn bis 400 % wird die GewSt bei allen Rechtsformen vollständig angerechnet.", "Ja, denn Kapitalgesellschaften können die GewSt als Betriebsausgabe abziehen.", "Nein, denn die Anrechnung nach § 35 EStG gilt nur für Personenunternehmen.", "Nein, denn Kapitalgesellschaften zahlen die doppelte Steuermesszahl von 7 %."], correctReasonIndex: 2, explanation: "Kapitalgesellschaften zahlen Körperschaftsteuer, keine Einkommensteuer – eine Anrechnung nach § 35 EStG gibt es für sie nicht. Für die GmbH ist die GewSt daher immer eine Zusatzbelastung. Sie ist auch nicht als Betriebsausgabe abziehbar (§ 4 Abs. 5b EStG)." }
    ]
  }
];
