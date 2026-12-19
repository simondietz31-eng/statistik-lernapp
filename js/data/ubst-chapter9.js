const UBST_CHAPTER9_TOPICS = [
  {
    id: "ubst-belastungsvergleich-rechtsform",
    chapter: 9,
    order: 1,
    title: "Belastungsvergleich: Personenunternehmen vs. Kapitalgesellschaft",
    icon: "⚔️",
    summary: "Einzelunternehmen oder GmbH? Gesamtsteuerbelastung mit Gewerbesteuer, GewSt-Anrechnung, Abgeltungsteuer und Teileinkünfteverfahren.",
    explanation: [
      { type: "p", text: "Ausgangsfrage: Welche Rechtsform wählst du für dein Start-up unter Berücksichtigung der Gewerbesteuer? Für einen Belastungsvergleich bei Vollausschüttung (ohne SolZ und Freibeträge) gilt mit Gewinn G, ESt-Satz s und GewSt-Satz s_G = 3,5 % · h:" },
      { type: "p", text: "Einzelunternehmen (Transparenzprinzip, GewSt-Anrechnung nach § 35 EStG):" },
      { type: "formula", tex: "S_{EU} = G \\cdot s_G + G \\cdot s - \\min(4{,}0 \\cdot 3{,}5\\,\\% \\cdot G;\\; G \\cdot s_G)" },
      { type: "p", text: "GmbH (Trennprinzip, KSt 15 % und GewSt auf Gesellschaftsebene, danach Ausschüttung):" },
      { type: "formula", tex: "D = G \\cdot (1 - 15\\,\\% - s_G)" },
      { type: "list", items: [
        "Abgeltungsteuer: S_GmbH = G · (15 % + s_G) + D · 25 %",
        "Teileinkünfteverfahren (auf Antrag bei Beteiligung ≥ 25 % oder ≥ 1 % mit beruflicher Tätigkeit für die KapG, § 32d Abs. 2 Nr. 3 EStG): S_GmbH = G · (15 % + s_G) + D · 60 % · s"
      ]},
      { type: "p", text: "Ohne Gewerbesteuer (Hebesatz 0) und mit G = 240 ergibt sich: EU bei 45 %: 108, bei 25 %: 60; GmbH mit Abgeltungsteuer: 36 + 51 = 87. Die GmbH lohnt sich also für Gutverdiener, das Einzelunternehmen für Geringverdiener." },
      { type: "p", text: "Mit Gewerbesteuer verschiebt sich das Bild zugunsten der Personenunternehmen: Bei ihnen wird die GewSt (bis zum kritischen Hebesatz von 400 %) weitgehend auf die ESt angerechnet; bei der GmbH ist sie immer eine Zusatzbelastung." },
      { type: "p", text: "Die Kapitalgesellschaft hat dafür eine andere Möglichkeit: Sie kann ihre Steuerbelastung über Vertragsausschüttungen senken – Geschäftsführergehalt, Miete oder Zinsen an Gesellschafter sind bei ihr Betriebsausgaben und mindern KSt und (weitgehend) GewSt. Das bildet die Brücke zum Finanzierungsvergleich im nächsten Thema." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Die natürliche Person A gründet ein Unternehmen und erwartet einen Gewinn von 240 GE, der vollständig ausgeschüttet wird. Welche Rechtsform – Einzelunternehmen oder GmbH – sollte A mit Blick auf die Gesamtsteuerbelastung wählen, wenn sie einem ESt-Satz von (i) 45 % oder (ii) 25 % unterliegt? Hebesatz: 500 %. SolZ und Freibeträge vernachlässigen.",
        solution: [
          { type: "p", text: "GewSt (beide Rechtsformen): 240 · 3,5 % · 5,0 = 42. Anrechnung bei EU: min(4,0 · 8,4; 42) = 33,6." },
          { type: "p", text: "Einzelunternehmen:" },
          { type: "list", items: [
            "(i) ESt 240 · 45 % − 33,6 = 74,4 → Gesamtbelastung 42 + 74,4 = 116,4 (48,5 %)",
            "(ii) ESt 240 · 25 % − 33,6 = 26,4 → Gesamtbelastung 42 + 26,4 = 68,4 (28,5 %)"
          ]},
          { type: "p", text: "GmbH: KSt 240 · 15 % = 36, GewSt 42 → Ausschüttung D = 240 − 36 − 42 = 162." },
          { type: "list", items: [
            "Abgeltungsteuer: 162 · 25 % = 40,5 → Gesamtbelastung 118,5 (49,4 %), unabhängig vom ESt-Satz",
            "Teileinkünfteverfahren (i): 162 · 60 % · 45 % = 43,74 → 121,74",
            "Teileinkünfteverfahren (ii): 162 · 60 % · 25 % = 24,3 → 102,3"
          ]},
          { type: "p", text: "Ergebnis: (i) EU 116,4 < GmbH 118,5 → knapp Einzelunternehmen. (ii) EU 68,4 < GmbH 102,3 → deutlich Einzelunternehmen." },
          { type: "p", text: "Vergleich ohne GewSt: Dort war bei 45 % noch die GmbH günstiger (87 statt 108). Die GewSt-Anrechnung kehrt das Ergebnis um. Die Rechtsformwahl hängt also vom persönlichen Steuersatz und vom Hebesatz ab – ein Verstoß gegen die Rechtsformneutralität." }
        ]
      },
      {
        id: "ex2",
        prompt: "Beurteilen Sie die Ergebnisse des Belastungsvergleichs anhand der Grundsätze der Neutralität und der Leistungsfähigkeit.",
        solution: [
          { type: "list", items: [
            "Rechtsformneutralität: Derselbe Gewinn wird je nach Rechtsform unterschiedlich belastet. Steuerpflichtige haben einen Anreiz, die Rechtsform aus steuerlichen statt aus betriebswirtschaftlichen Gründen zu wählen.",
            "Leistungsfähigkeit: Bei der GmbH mit Abgeltungsteuer ist die Belastung unabhängig vom persönlichen Steuersatz (49,4 %). Geringverdiener (25 %) werden dadurch stark überbelastet, Gutverdiener (45 %) annähernd korrekt – die individuelle Leistungsfähigkeit wird nicht abgebildet.",
            "Folge: Gestaltungsanreize (Rechtsformwechsel, Vertragsausschüttungen) und gesetzgeberische Symptombekämpfung (z. B. Zinsschranke, Ausnahmen von der Abgeltungsteuer)."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Warum verschiebt die Gewerbesteuer den Rechtsformvergleich zugunsten der Personenunternehmen?", options: ["Weil Personenunternehmen keine Gewerbesteuer zahlen", "Weil die GewSt bei PersU weitgehend auf die ESt angerechnet wird, bei KapG aber nicht", "Weil Kapitalgesellschaften von der Gemeinde einen gesetzlich höheren Hebesatz als Personenunternehmen zahlen", "Weil die GewSt bei KapG doppelt erhoben wird"], correctIndex: 1, explanation: "§ 35 EStG ermöglicht Personenunternehmern die Anrechnung (bis 4,0 × Messbetrag). Für Kapitalgesellschaften gibt es keine Anrechnung – die GewSt ist eine Zusatzbelastung." },
      { id: "q2", question: "Gewinn 240, Hebesatz 500 %. Wie hoch ist die Gewerbesteuer?", options: ["33,6", "42", "36", "24"], correctIndex: 1, explanation: "240 × 3,5 % × 5,0 = 42. Die Anrechnung beim Einzelunternehmen beträgt 4,0 × 8,4 = 33,6." },
      { id: "q3", question: "Wie hoch ist die Gesamtbelastung der GmbH (Gewinn 240, Hebesatz 500 %, Abgeltungsteuer 25 %, Vollausschüttung)?", options: ["87", "102,3", "116,4", "118,5"], correctIndex: 3, explanation: "KSt 36 + GewSt 42 = 78; Ausschüttung 162 × 25 % = 40,5; Summe 118,5." },
      { id: "q4", question: "Ohne Gewerbesteuer und bei einem ESt-Satz von 45 %: Welche Rechtsform ist bei Gewinn 240 und Vollausschüttung günstiger?", options: ["Das Einzelunternehmen (108 vs. 87)", "Die GmbH mit Abgeltungsteuer (87 vs. 108)", "Beide sind gleich belastet", "Das Einzelunternehmen, weil keine Körperschaftsteuer anfällt"], correctIndex: 1, explanation: "EU: 240 × 45 % = 108. GmbH: KSt 36 + 25 % von 204 = 51 → 87. Ohne GewSt ist die GmbH für Gutverdiener günstiger." },
      { id: "q5", question: "Mit welchem Instrument kann eine Kapitalgesellschaft ihre Steuerbelastung statt über GewSt-Anrechnung senken?", options: ["Mit Vertragsausschüttungen wie Gehalt, Miete oder Zinsen an Gesellschafter", "Mit einer Anrechnung der KSt auf die GewSt", "Mit dem Freibetrag von 24.500 €", "Mit einer Verlegung des Sitzes in eine Gemeinde ohne Hebesatz, wo gar keine Gewerbesteuer erhoben wird"], correctIndex: 0, explanation: "Bei KapG werden angemessene Verträge mit Gesellschaftern steuerlich anerkannt. Die Vergütungen mindern KSt und (bis auf Hinzurechnungen) GewSt." },
      { id: "q6", question: "Welcher Grundsatz wird verletzt, wenn derselbe Gewinn je nach Rechtsform unterschiedlich besteuert wird?", options: ["Rückwirkungsverbot (Art. 20 GG)", "Rechtsformneutralität", "Analogieverbot", "Steuergeheimnis"], correctIndex: 1, explanation: "Eine rechtsformneutrale Besteuerung würde dieselbe Belastung unabhängig von der Rechtsform erzeugen. Das deutsche System erfüllt dies nicht." },
      { id: "yn1", type: "yesno", question: "Berücksichtigt die Besteuerung einer voll ausschüttenden GmbH mit Abgeltungsteuer den persönlichen Steuersatz des Gesellschafters?", correctAnswer: false, reasons: ["Ja, denn die Abgeltungsteuer wird nach dem progressiven Tarif des § 32a EStG berechnet.", "Ja, denn die KSt wird anschließend auf die persönliche Einkommensteuer angerechnet.", "Nein, denn KSt, GewSt und Abgeltungsteuer sind proportionale Sätze ohne Bezug zum Einkommen.", "Nein, denn Gesellschafter einer GmbH zahlen auf Ausschüttungen grundsätzlich gar keine Steuer."], correctReasonIndex: 2, explanation: "Die Gesamtbelastung (im Beispiel 49,4 %) ergibt sich aus festen Sätzen und ist für alle Gesellschafter gleich – unabhängig von ihrer Leistungsfähigkeit. Das widerspricht dem Leistungsfähigkeitsprinzip." }
    ]
  },
  {
    id: "ubst-belastungsvergleich-finanzierung",
    chapter: 9,
    order: 2,
    title: "Belastungsvergleich: Eigen- vs. Fremdfinanzierung",
    icon: "💶",
    summary: "Wie eine Gesellschafter-Fremdfinanzierung die Steuerbelastung der GmbH verändert und welche Anreize dadurch entstehen.",
    explanation: [
      { type: "p", text: "Finanziert ein Gesellschafter seine GmbH (teilweise) mit einem Darlehen statt mit Eigenkapital, ändert sich die Belastung:" },
      { type: "list", items: [
        "Ebene der GmbH: Die Zinsen sind Betriebsausgaben und mindern KSt und GewSt. Für die GewSt werden 25 % der Zinsen hinzugerechnet, soweit der Freibetrag von 200.000 € überschritten ist (§ 8 Nr. 1 GewStG). Bei sehr hohen Zinsen begrenzt die Zinsschranke (§ 4h EStG) den Abzug.",
        "Ebene des Gesellschafters: Die Zinsen sind Einkünfte aus Kapitalvermögen. Grundsätzlich gilt die Abgeltungsteuer von 25 %. Bei einer Beteiligung von mindestens 10 % ist sie aber ausgeschlossen (§ 32d Abs. 2 Nr. 1 Buchst. b EStG) – dann gilt der persönliche Steuersatz."
      ]},
      { type: "p", text: "Eigenkapital (Dividende) wird zweifach belastet (KSt + GewSt, danach Abgeltungsteuer bzw. TEV), Fremdkapital (Zins) im Wesentlichen nur einmal beim Gläubiger. Wird auf die Zinsen zusätzlich der niedrige Abgeltungsteuersatz angewendet, entsteht ein deutlicher Vorteil der Fremdfinanzierung." },
      { type: "p", text: "Gesamtergebnis: Die Unternehmensbesteuerung in Deutschland ist weder rechtsform- noch finanzierungsneutral und steht nicht im Einklang mit dem Leistungsfähigkeitsprinzip. Folge sind Gestaltungsanreize und Gegenmaßnahmen des Gesetzgebers (Zinsschranke, Ausschluss der Abgeltungsteuer bei Gesellschafterdarlehen, Hinzurechnungen)." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Wie im Rechtsformvergleich: Gewinn (EBIT) 240 GE, Hebesatz 500 %, Vollausschüttung. Die GmbH ist nun teilweise durch ein Darlehen der Gesellschafterin A finanziert und zahlt ihr 60 GE Zinsen (Zinsschranke greift nicht; die Zinsen liegen im GewSt-Freibetrag von 200.000 €, keine Hinzurechnung). Berechnen Sie die Gesamtbelastung, wenn Dividenden und Zinsen (a) mit dem persönlichen ESt-Satz (45 % bzw. 25 %; Dividenden im Teileinkünfteverfahren) oder (b) mit der Abgeltungsteuer von 25 % besteuert werden. Vergleichen Sie mit der reinen Eigenfinanzierung (TEV: 121,74 bzw. 102,3; Abgeltungsteuer: 118,5).",
        solution: [
          { type: "p", text: "Ebene der GmbH: Gewinn nach Zinsen 240 − 60 = 180." },
          { type: "formula", tex: "\\text{GewSt} = 180 \\cdot 17{,}5\\,\\% = 31{,}5; \\quad \\text{KSt} = 180 \\cdot 15\\,\\% = 27; \\quad D = 180 - 31{,}5 - 27 = 121{,}5" },
          { type: "p", text: "(a) Persönlicher Satz:" },
          { type: "list", items: [
            "45 %: Dividende 121,5 · 60 % · 45 % = 32,805; Zinsen 60 · 45 % = 27 → Summe 31,5 + 27 + 32,805 + 27 = 118,305 (vs. 121,74 bei Eigenfinanzierung)",
            "25 %: Dividende 121,5 · 60 % · 25 % = 18,225; Zinsen 60 · 25 % = 15 → Summe 31,5 + 27 + 18,225 + 15 = 91,725 (vs. 102,3)"
          ]},
          { type: "p", text: "(b) Abgeltungsteuer:" },
          { type: "formula", tex: "31{,}5 + 27 + 121{,}5 \\cdot 25\\,\\% + 60 \\cdot 25\\,\\% = 31{,}5 + 27 + 30{,}375 + 15 = 103{,}875" },
          { type: "p", text: "Im Vergleich zu 118,5 bei Eigenfinanzierung spart die Fremdfinanzierung rund 14,6 GE." },
          { type: "p", text: "Fazit: Die Fremdfinanzierung senkt die Belastung, weil die Zinsen nicht mit KSt und (hier) nicht mit GewSt belastet werden. Besonders groß ist der Vorteil, wenn auf die Zinsen die Abgeltungsteuer anwendbar ist. Deshalb schließt das Gesetz die Abgeltungsteuer bei Beteiligungen ab 10 % aus – A müsste die Zinsen tatsächlich mit ihrem persönlichen Satz versteuern (Fall a)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Warum ist Fremdfinanzierung einer GmbH durch den Gesellschafter steuerlich oft günstiger als Eigenfinanzierung?", options: ["Weil Zinsen beim Gesellschafter steuerfrei sind", "Weil Zinsen bei der GmbH abziehbar sind und so KSt und GewSt mindern", "Weil Dividenden beim Gesellschafter grundsätzlich höher besteuert werden als Umsätze", "Weil Darlehen keine Rückzahlung erfordern"], correctIndex: 1, explanation: "Zinsen sind Betriebsausgaben der GmbH; der Gewinn wird insoweit nicht mit KSt (und weitgehend nicht mit GewSt) belastet. Beim Gesellschafter werden die Zinsen nur einmal besteuert." },
      { id: "q2", question: "Ab welcher Beteiligungshöhe ist die Abgeltungsteuer auf Zinsen aus einem Gesellschafterdarlehen ausgeschlossen?", options: ["Ab 1 %", "Ab 5 %", "Ab 10 %", "Ab 25 %"], correctIndex: 2, explanation: "Nach § 32d Abs. 2 Nr. 1 Buchst. b EStG gilt der persönliche Steuersatz, wenn der Gläubiger zu mindestens 10 % an der Gesellschaft beteiligt ist." },
      { id: "q3", question: "Gewinn nach Zinsen 180, Hebesatz 500 %. Wie hoch sind GewSt und KSt der GmbH zusammen?", options: ["58,5", "78,0", "45,0", "67,5"], correctIndex: 0, explanation: "GewSt: 180 × 17,5 % = 31,5; KSt: 180 × 15 % = 27; Summe 58,5." },
      { id: "q4", question: "Was begrenzt den Zinsabzug bei sehr hohen Zinsaufwendungen?", options: ["Die Zinsschranke nach § 4h EStG", "Die GewSt-Anrechnung nach § 35 EStG", "Der Sparer-Pauschbetrag", "Das Teileinkünfteverfahren"], correctIndex: 0, explanation: "Die Zinsschranke begrenzt den Abzug des Nettozinsaufwands grundsätzlich auf 30 % des steuerlichen EBITDA (mit Freigrenze und Ausnahmen)." },
      { id: "q5", question: "Welche Gesamtbelastung ergibt sich bei Fremdfinanzierung (60 Zinsen) und Abgeltungsteuer auf Dividende und Zinsen im Beispiel?", options: ["118,500", "103,875", "91,725", "121,740"], correctIndex: 1, explanation: "GewSt 31,5 + KSt 27 + 25 % von 121,5 (30,375) + 25 % von 60 (15) = 103,875." },
      { id: "yn1", type: "yesno", question: "Ist das deutsche Unternehmenssteuerrecht finanzierungsneutral?", correctAnswer: false, reasons: ["Ja, denn Eigen- und Fremdkapitalvergütungen werden auf allen Ebenen gleich behandelt.", "Ja, denn die Hinzurechnung der Zinsen bei der GewSt gleicht alle Unterschiede aus.", "Nein, denn Zinsen mindern die Belastung auf Gesellschaftsebene, Dividenden nicht.", "Nein, denn Fremdfinanzierung ist für Kapitalgesellschaften gesetzlich verboten."], correctReasonIndex: 2, explanation: "Zinsen sind abziehbar und werden nur beim Gläubiger besteuert; Dividenden werden aus versteuertem Gewinn gezahlt und nochmals besteuert. Die GewSt-Hinzurechnung gleicht das nur teilweise aus – es bestehen Anreize zur Fremdfinanzierung." }
    ]
  }
];
