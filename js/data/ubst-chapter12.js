const UBST_CHAPTER12_TOPICS = [
  {
    id: "ubst-nichtselbstaendige-arbeit",
    chapter: 12,
    order: 1,
    title: "Einkünfte aus nichtselbständiger Arbeit, Nettolohn und Lohnsteuerklassen",
    icon: "💼",
    summary: "Was zum Arbeitslohn gehört, wie die Einkünfte ermittelt werden, wie man vom Brutto- zum Nettolohn kommt und welche Lohnsteuerklassen es gibt.",
    explanation: [
      { type: "p", text: "Ausgangsfrage: Was zählt alles ins Bruttogehalt und wie viel wird davon abgezogen? Zu den Einkünften aus nichtselbständiger Arbeit (§ 19 EStG) gehören alle Vergütungen aus Arbeitsverhältnissen – egal ob als Geld- oder Sachleistung:" },
      { type: "list", items: [
        "Löhne, Gehälter, Gratifikationen, Tantiemen und andere (Sach-)Bezüge und geldwerte Vorteile für eine Beschäftigung im öffentlichen oder privaten Dienst",
        "Zuwendungen des Arbeitgebers anlässlich von Betriebsveranstaltungen",
        "Wartegelder, Ruhegelder, Witwen- und Waisengelder und andere Bezüge aus früheren Dienstleistungen",
        "Grundsätzlich Beiträge des Arbeitgebers an Pensionsfonds, Pensionskassen und Direktversicherungen"
      ]},
      { type: "p", text: "Ermittlung: Überschuss der Einnahmen (§ 8 EStG) über die Werbungskosten (§ 9 EStG) nach dem Zufluss-/Abflussprinzip (§ 11 EStG). Abziehbar sind tatsächliche Werbungskosten mit vielen Sonderregeln (z. B. Entfernungspauschale, Familienheimfahrten, Übernachtungs- und Verpflegungspauschalen) oder mindestens der Arbeitnehmer-Pauschbetrag von 1.230 € (bei Versorgungsbezügen 102 €, § 9a EStG). Ggf. kommt der Versorgungsfreibetrag nebst Zuschlag (§ 19 Abs. 2 EStG) hinzu." },
      { type: "p", text: "Sonderthemen: Quellenabzug durch die Lohnsteuer (§§ 38 ff. EStG) mit zahlreichen Pauschalierungen (z. B. §§ 37a, 37b, 40, 40a, 40b EStG); Steuerbefreiungen etwa für Lohnersatzleistungen wie Kurzarbeiter- oder Arbeitslosengeld (§ 3 Nr. 2 EStG), Sonn-, Feiertags- und Nachtzuschläge (§ 3b EStG) und Trinkgelder (§ 3 Nr. 51 EStG); Abgrenzung zu Gewerbebetrieb und selbständiger Arbeit (Scheinselbständigkeit)." },
      { type: "p", text: "Schema der Nettolohnberechnung:" },
      { type: "list", items: [
        "Bruttolohn/-gehalt",
        "./. Lohnsteuer",
        "./. Kirchensteuer (8 % der Lohnsteuer in Bayern und Baden-Württemberg, sonst 9 %; nur bei Mitgliedschaft in einer steuererhebenden Religionsgemeinschaft)",
        "./. Solidaritätszuschlag (max. 5,5 % der Lohnsteuer, nur oberhalb der Freigrenze)",
        "./. Arbeitnehmerbeiträge zur Renten-, Kranken-, Arbeitslosen- und Pflegeversicherung",
        "./. Vermögenswirksame Leistungen",
        "= Nettolohn/-gehalt; abzüglich Abschlagszahlungen (Vorschüsse) = auszuzahlender Betrag"
      ]},
      { type: "p", text: "Die Lohnsteuer ist eine Vorauszahlung auf die Einkommensteuer. Sie wird pauschaliert nach Lohnsteuerklassen erhoben:" },
      { type: "list", items: [
        "I: ledig, getrennt lebend, geschieden, verwitwet (ab dem 2. Jahr nach dem Todesjahr)",
        "II: alleinerziehend",
        "III: verheiratet/eingetragene Lebenspartnerschaft, Partner mit dem höheren Einkommen; verwitwet (Todesjahr und Folgejahr)",
        "IV: verheiratet, beide Partner mit etwa gleich hohem Einkommen",
        "V: verheiratet, Partner mit dem niedrigeren Einkommen (Gegenstück zu III)",
        "VI: Zweitjob bzw. weiteres Dienstverhältnis"
      ]},
      { type: "p", text: "Kritik: Die Kombination III/V gilt als nicht mehr zeitgemäß, weil sie beim (oft weiblichen) Partner mit dem geringeren Einkommen zu einem sehr hohen Lohnsteuerabzug führt und so Erwerbsanreize senkt. Als Alternative gibt es das Faktorverfahren (Steuerklasse IV mit Faktor), das die Lohnsteuer im Verhältnis der Einkommen aufteilt." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie die Lohnsteuerklasse zu: (a) ledige Berufseinsteigerin ohne Kinder, (b) alleinerziehender Vater, (c) Ehepaar, sie verdient 70.000 €, er 25.000 € – welche Kombination ist naheliegend?, (d) Studentin mit Werkstudentenjob und zusätzlichem zweiten Arbeitsverhältnis – welche Klasse gilt für den zweiten Job?",
        solution: [
          { type: "list", items: [
            "(a) Steuerklasse I",
            "(b) Steuerklasse II (Entlastungsbetrag für Alleinerziehende)",
            "(c) III für sie (höheres Einkommen), V für ihn; alternativ IV/IV mit Faktor (Faktorverfahren)",
            "(d) Steuerklasse VI für das zweite Dienstverhältnis"
          ]},
          { type: "p", text: "Die Steuerklasse beeinflusst nur den laufenden Lohnsteuerabzug. Die endgültige Einkommensteuer ergibt sich erst bei der Veranlagung." }
        ]
      },
      {
        id: "ex2",
        prompt: "Eine Arbeitnehmerin hat Fahrtkosten (Entfernungspauschale) von 900 € und Fachliteratur für 150 €. Welche Werbungskosten werden bei den Einkünften aus nichtselbständiger Arbeit berücksichtigt?",
        solution: [
          { type: "p", text: "Tatsächliche Werbungskosten: 900 € + 150 € = 1.050 €. Der Arbeitnehmer-Pauschbetrag beträgt 1.230 € und ist höher." },
          { type: "p", text: "Berücksichtigt werden 1.230 € (Pauschbetrag). Erst wenn die tatsächlichen Werbungskosten 1.230 € übersteigen, lohnt sich der Einzelnachweis." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was gehört zu den Einkünften aus nichtselbständiger Arbeit?", options: ["Nur Barlohn, keine Sachbezüge", "Alle Vergütungen aus dem Arbeitsverhältnis, auch Sachbezüge", "Nur der Nettolohn nach Abzügen", "Nur Gehälter und Löhne von Beschäftigten im öffentlichen Dienst"], correctIndex: 1, explanation: "Erfasst werden Geld- und Sachleistungen, also auch geldwerte Vorteile." },
      { id: "q2", question: "Wie hoch ist der Arbeitnehmer-Pauschbetrag?", options: ["1.000 €", "1.230 €", "102 €", "1.200 €"], correctIndex: 1, explanation: "§ 9a S. 1 Nr. 1 lit. a EStG: 1.230 €; bei Versorgungsbezügen 102 €." },
      { id: "q3", question: "Welche Funktion hat die Lohnsteuer?", options: ["Sie ist eine eigene Steuerart neben der Einkommensteuer", "Sie ist eine Vorauszahlung auf die Einkommensteuer", "Sie ist eine Abgabe des Arbeitgebers", "Sie ersetzt die Sozialversicherungsbeiträge"], correctIndex: 1, explanation: "Die Lohnsteuer ist eine Erhebungsform der Einkommensteuer (Quellenabzug); sie wird bei der Veranlagung angerechnet." },
      { id: "q4", question: "Welche Lohnsteuerklasse gilt für Alleinerziehende?", options: ["I", "II", "III", "V"], correctIndex: 1, explanation: "Steuerklasse II gilt für Alleinerziehende." },
      { id: "q5", question: "Welche Steuerklasse wird für ein zweites Arbeitsverhältnis angewandt?", options: ["IV", "V", "VI", "II"], correctIndex: 2, explanation: "Für jedes weitere Dienstverhältnis gilt Steuerklasse VI." },
      { id: "q6", question: "Warum wird die Kombination III/V kritisiert?", options: ["Weil sie die Lohnsteuer für beide Partner gleichermaßen deutlich erhöht", "Weil der geringer verdienende Partner einen hohen Lohnsteuerabzug hat", "Weil sie nur für Beamte zulässig ist", "Weil sie das Ehegattensplitting abschafft"], correctIndex: 1, explanation: "In Klasse V ist der Abzug sehr hoch. Das mindert Erwerbsanreize des oft weiblichen Partners. Das Faktorverfahren soll dies abmildern." },
      { id: "q7", question: "Wie hoch ist der Solidaritätszuschlag auf die Lohnsteuer höchstens?", options: ["5,5 %", "8,0 %", "9,0 %", "25,0 %"], correctIndex: 0, explanation: "Der SolZ beträgt höchstens 5,5 % der Lohnsteuer und fällt erst oberhalb der Freigrenze an." },
      { id: "yn1", type: "yesno", question: "Zahlt ein Ehepartner in Steuerklasse V am Jahresende zwingend mehr Einkommensteuer als mit Steuerklasse IV?", correctAnswer: false, reasons: ["Ja, weil Steuerklasse V einen eigenen, deutlich höheren Einkommensteuertarif vorsieht.", "Nein, die Steuerklasse bestimmt nur den Lohnsteuerabzug, nicht die Steuer.", "Ja, weil in Steuerklasse V das Ehegattensplitting bei der Veranlagung nicht gilt.", "Nein, weil in Steuerklasse V gar keine Lohnsteuer vom Arbeitslohn einbehalten wird."], correctReasonIndex: 1, explanation: "Die Lohnsteuer ist nur eine Vorauszahlung. Bei der Zusammenveranlagung gilt für das Paar der Splittingtarif, unabhängig von der Steuerklassenwahl; Unterschiede werden durch Nachzahlung oder Erstattung ausgeglichen." }
    ]
  },
  {
    id: "ubst-sozialversicherung",
    chapter: 12,
    order: 2,
    title: "Sozialversicherungsbeiträge auf Arbeitseinkommen",
    icon: "🏥",
    summary: "Beitragssätze und Beitragsbemessungsgrenzen 2026 für Kranken-, Pflege-, Renten- und Arbeitslosenversicherung und die Aufteilung zwischen Arbeitgeber und Arbeitnehmer.",
    explanation: [
      { type: "p", text: "Einkünfte aus nichtselbständiger Arbeit sind sozialversicherungspflichtig. Bemessungsgrundlage ist das Bruttogehalt, allerdings nur bis zur Beitragsbemessungsgrenze (BBG). Die Beiträge werden – von Ausnahmen abgesehen – je zur Hälfte von Arbeitgeber und Arbeitnehmer getragen (paritätische Finanzierung)." },
      { type: "list", items: [
        "Krankenversicherung: 14,6 % zzgl. kassenindividuellem Zusatzbeitrag (2026 im Durchschnitt 2,9 %); BBG 2026: 5.812,50 € monatlich",
        "Pflegeversicherung: 3,6 % (2026 je 1,8 % AN/AG; in Sachsen AN 2,3 %, AG 1,3 % wegen des Buß- und Bettags); Zuschlag für Kinderlose, Entlastung ab dem 2. Kind; BBG wie KV: 5.812,50 €",
        "Rentenversicherung: 18,6 %; BBG 2026: 8.450 € monatlich",
        "Arbeitslosenversicherung: 2,6 %; BBG wie RV: 8.450 €"
      ]},
      { type: "p", text: "Die Sätze sind seit 2023 weitgehend stabil (Pflege 2023/2024: 3,4 %, ab 2025: 3,6 %), die BBG steigen jährlich (z. B. RV/ALV: 2023: 7.300 €, 2024: 7.550 €, 2025: 8.050 €, 2026: 8.450 €). Seit 2025 gelten in alten und neuen Bundesländern einheitliche BBG." },
      { type: "p", text: "Wirkung der BBG: Oberhalb der Grenze fallen keine zusätzlichen Beiträge an. Die Beitragslast ist daher regressiv – mit steigendem Einkommen sinkt die durchschnittliche Belastung durch Sozialabgaben." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Berechnen Sie die monatlichen Arbeitnehmerbeiträge 2026 für ein Bruttogehalt von 4.000 € (ein Kind, Zusatzbeitrag 2,9 %, nicht in Sachsen).",
        solution: [
          { type: "list", items: [
            "KV: (14,6 % + 2,9 %) / 2 = 8,75 % × 4.000 € = 350,00 €",
            "PV: 1,8 % × 4.000 € = 72,00 €",
            "RV: 9,3 % × 4.000 € = 372,00 €",
            "ALV: 1,3 % × 4.000 € = 52,00 €"
          ]},
          { type: "formula", tex: "350 + 72 + 372 + 52 = 846 \\text{ €}" },
          { type: "p", text: "Der Arbeitnehmer trägt 846 € (21,15 % des Bruttogehalts); der Arbeitgeber zahlt zusätzlich etwa den gleichen Betrag." }
        ]
      },
      {
        id: "ex2",
        prompt: "Wie hoch sind die monatlichen Arbeitnehmerbeiträge bei einem Bruttogehalt von 7.000 € (sonst wie oben)?",
        solution: [
          { type: "p", text: "Für KV und PV ist die BBG von 5.812,50 € maßgeblich, für RV und ALV liegt das Gehalt unter der BBG von 8.450 €." },
          { type: "list", items: [
            "KV: 8,75 % × 5.812,50 € = 508,59 €",
            "PV: 1,8 % × 5.812,50 € = 104,63 €",
            "RV: 9,3 % × 7.000 € = 651,00 €",
            "ALV: 1,3 % × 7.000 € = 91,00 €"
          ]},
          { type: "formula", tex: "508{,}59 + 104{,}63 + 651 + 91 = 1.355{,}22 \\text{ €}" },
          { type: "p", text: "Das sind nur noch 19,36 % des Bruttogehalts – Folge der Beitragsbemessungsgrenze." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wie hoch ist der allgemeine Beitragssatz zur gesetzlichen Rentenversicherung 2026?", options: ["14,6 %", "18,6 %", "2,6 %", "3,6 %"], correctIndex: 1, explanation: "Der RV-Beitrag beträgt 18,6 %, je 9,3 % für AN und AG." },
      { id: "q2", question: "Wie hoch ist die monatliche BBG der Kranken- und Pflegeversicherung 2026?", options: ["8.450,00 €", "5.812,50 €", "5.512,50 €", "7.300,00 €"], correctIndex: 1, explanation: "2026 gilt in KV und PV eine BBG von 5.812,50 € monatlich." },
      { id: "q3", question: "Was bedeutet „paritätische Finanzierung“?", options: ["Der Staat übernimmt die Hälfte der Beiträge", "Arbeitgeber und Arbeitnehmer tragen je die Hälfte", "Der Arbeitnehmer trägt die Beiträge allein", "Alle Versicherten zahlen denselben monatlichen Eurobetrag"], correctIndex: 1, explanation: "Die Beiträge werden grundsätzlich hälftig von AG und AN getragen." },
      { id: "q4", question: "Warum zahlen Arbeitnehmer in Sachsen einen höheren Pflegebeitrag?", options: ["Weil dort der Buß- und Bettag als Feiertag erhalten blieb", "Weil die Pflegekosten dort höher sind", "Weil dort keine BBG gilt", "Weil Sachsen als einziges Bundesland keinen Zusatzbeitrag erhebt"], correctIndex: 0, explanation: "Zur Finanzierung der Pflegeversicherung wurde ein Feiertag gestrichen; Sachsen behielt den Buß- und Bettag, daher tragen AN dort einen höheren Anteil." },
      { id: "q5", question: "Welche Wirkung hat die Beitragsbemessungsgrenze auf die durchschnittliche Abgabenbelastung?", options: ["Sie wirkt progressiv", "Sie wirkt regressiv", "Sie hat keine Wirkung", "Sie verdoppelt die Belastung"], correctIndex: 1, explanation: "Oberhalb der BBG steigen die Beiträge nicht mehr; der Durchschnittssatz sinkt mit steigendem Einkommen." },
      { id: "q6", question: "Wie hoch ist der durchschnittliche Zusatzbeitrag zur Krankenversicherung 2026?", options: ["1,7 %", "2,9 %", "3,6 %", "0,6 %"], correctIndex: 1, explanation: "Zum allgemeinen Satz von 14,6 % kommt 2026 ein durchschnittlicher Zusatzbeitrag von 2,9 % hinzu." },
      { id: "yn1", type: "yesno", question: "Zahlt ein Arbeitnehmer mit 10.000 € Monatsgehalt doppelt so hohe Rentenversicherungsbeiträge wie einer mit 5.000 €?", correctAnswer: false, reasons: ["Ja, weil der Beitragssatz stets auf das gesamte Bruttogehalt ohne Obergrenze angewandt wird.", "Nein, weil Beiträge nur bis zur Bemessungsgrenze von 8.450 € anfallen.", "Ja, weil Gutverdiener zusätzlich einen gesetzlichen Solidarbeitrag zur Rente zahlen.", "Nein, weil die Rentenversicherung einen festen Eurobetrag für alle Versicherten erhebt."], correctReasonIndex: 1, explanation: "Bei 10.000 € wird der RV-Beitrag nur auf 8.450 € erhoben: 9,3 % × 8.450 € = 785,85 € statt 2 × 9,3 % × 5.000 € = 930 €." }
    ]
  },
  {
    id: "ubst-minijobs",
    chapter: 12,
    order: 3,
    title: "Minijobs und kurzfristige Beschäftigung",
    icon: "🧹",
    summary: "Minijob mit Verdienstgrenze und kurzfristige Beschäftigung: Abgaben für Arbeitgeber und Arbeitnehmer, Wahlrechte und ihre Folgen.",
    explanation: [
      { type: "p", text: "Für Minijobs gelten steuer- und sozialversicherungsrechtliche Besonderheiten. Man unterscheidet zwei Arten:" },
      { type: "list", items: [
        "Minijob mit Verdienstgrenze: bis 603 € monatlich (2026), im gewerblichen Bereich oder im Privathaushalt",
        "Kurzfristige Beschäftigung („Saisonbeschäftigung“): höchstens 3 Monate am Stück oder höchstens 70 Arbeitstage im Jahr; nur wenn gelegentlich und nicht berufsmäßig (Landwirtschaft: weniger als 15 Wochen bzw. 90 Arbeitstage)"
      ]},
      { type: "p", text: "Minijob mit Verdienstgrenze – Abgaben des Arbeitgebers:" },
      { type: "list", items: [
        "Krankenversicherung (pauschal): gewerblich 13 %, Privathaushalt 5 %",
        "Rentenversicherung: gewerblich 15 %, Privathaushalt 5 %",
        "Gesetzliche Unfallversicherung: ja",
        "Keine Beiträge zur Pflege- und Arbeitslosenversicherung",
        "Steuer: 2 % Pauschalsteuer, alternativ Lohnsteuerabzug nach den individuellen Merkmalen. Der Arbeitgeber kann die Pauschalsteuer auf den Arbeitnehmer überwälzen (geringere Auszahlung)."
      ]},
      { type: "p", text: "Minijob mit Verdienstgrenze – Abgaben des Arbeitnehmers: Rentenversicherung als Differenz zum vollen Beitrag von 18,6 %, also 3,6 % (gewerblich) bzw. 13,6 % (Privathaushalt). Eine Befreiung von der RV-Pflicht ist auf Antrag möglich – der Arbeitnehmer verliert dann aber Rentenansprüche. Wird nicht pauschal versteuert, wird der Lohn individuell versteuert (Lohnsteuer bzw. Einkommensteuerveranlagung)." },
      { type: "p", text: "Kurzfristige Beschäftigung: keine Beiträge zur KV, PV, ALV und RV (weder AG noch AN), nur gesetzliche Unfallversicherung durch den Arbeitgeber. Steuerlich gilt der normale Lohnsteuerabzug mit Anrechnung im Rahmen der Einkommensteuerveranlagung." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Frau M hilft der Rentnerin R im Haushalt (Minijob mit Verdienstgrenze, 603 € im Monat). (a) M ist Studentin, dies ist ihre einzige Tätigkeit (sESt = 0 %). (b) Der Minijob ist Ms Zweitjob neben einer Vollzeitstelle (sESt = 30 %). Ermitteln Sie die monatliche Abgabenlast unter Berücksichtigung der Wahlrechte.",
        solution: [
          { type: "p", text: "Arbeitgeberin R (Privathaushalt) zahlt in beiden Fällen: KV 5 % = 30,15 € und RV 5 % = 30,15 €, zusammen 60,30 €, plus Unfallversicherung. Arbeitnehmerin M zahlt RV 13,6 % = 82,01 €, sofern sie sich nicht befreien lässt." },
          { type: "list", items: [
            "(a) sESt = 0 %: Statt 2 % Pauschalsteuer (12,06 €) ist die individuelle Besteuerung günstiger – sie führt zu 0 € Steuer. Lässt M sich von der RV befreien, spart sie 82,01 €, verzichtet aber auf Rentenanwartschaften. Abgaben: 60,30 € (AG) + 0 € bzw. 82,01 € (M).",
            "(b) sESt = 30 %: Individuelle Besteuerung würde 30 % × 603 € = 180,90 € kosten; die Pauschalsteuer von 12,06 € ist deutlich günstiger. Abgaben: 60,30 € + 12,06 € = 72,36 € (AG, sofern keine Überwälzung) + 0 € bzw. 82,01 € RV (M)."
          ]},
          { type: "p", text: "Weitere Folgen: Der pauschal versteuerte Lohn bleibt bei der Einkommensteuerveranlagung außen vor (kein Progressionseffekt). Bei Überwälzung der Pauschalsteuer erhält M entsprechend weniger ausgezahlt. Die RV-Befreiung senkt die Abgaben sofort, kostet aber spätere Rentenansprüche." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Student arbeitet in den Semesterferien acht Wochen am Stück in einer Brauerei (gewerblich). Er ist sonst nicht berufstätig. Welche Abgaben fallen an?",
        solution: [
          { type: "p", text: "Es liegt eine kurzfristige Beschäftigung vor (höchstens 3 Monate am Stück, gelegentlich, nicht berufsmäßig)." },
          { type: "list", items: [
            "Sozialversicherung: keine Beiträge zu KV, PV, ALV und RV – nur die gesetzliche Unfallversicherung durch den Arbeitgeber.",
            "Steuer: normaler Lohnsteuerabzug nach Steuerklasse; die Lohnsteuer wird bei der Einkommensteuerveranlagung angerechnet. Bei geringem Jahreseinkommen (unter dem Grundfreibetrag) erhält er sie vollständig zurück."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Bis zu welchem monatlichen Verdienst liegt 2026 ein Minijob mit Verdienstgrenze vor?", options: ["520 €", "603 €", "556 €", "1.000 €"], correctIndex: 1, explanation: "Die Verdienstgrenze beträgt 2026 603 € monatlich." },
      { id: "q2", question: "Welche Pauschalsteuer kann der Arbeitgeber bei einem Minijob mit Verdienstgrenze wählen?", options: ["2 %", "13 %", "15 %", "25 %"], correctIndex: 0, explanation: "Der Arbeitgeber kann eine Pauschalsteuer von 2 % zahlen oder individuell nach Lohnsteuermerkmalen besteuern." },
      { id: "q3", question: "Wie hoch ist der RV-Beitrag des Arbeitnehmers bei einem gewerblichen Minijob?", options: ["13,6 %", "3,6 %", "9,3 %", "15 %"], correctIndex: 1, explanation: "Der AG zahlt 15 %, der AN die Differenz zu 18,6 %, also 3,6 %." },
      { id: "q4", question: "Welche Folge hat die Befreiung von der Rentenversicherungspflicht im Minijob?", options: ["Der Arbeitgeber muss für den Minijob überhaupt keine Beiträge mehr zahlen", "Der Arbeitnehmer spart Beiträge, erwirbt aber keine Rentenansprüche", "Der Arbeitnehmer erhält eine höhere Rente", "Die Pauschalsteuer entfällt automatisch"], correctIndex: 1, explanation: "Der AN-Anteil entfällt; dadurch gehen Ansprüche verloren. Der Pauschalbeitrag des AG bleibt bestehen." },
      { id: "q5", question: "Welche Sozialversicherungsbeiträge fallen bei einer kurzfristigen Beschäftigung an?", options: ["Volle Beiträge zu allen Zweigen", "Nur die gesetzliche Unfallversicherung durch den Arbeitgeber", "Nur Renten- und Krankenversicherung, jeweils hälftig von AG und AN", "Nur die Pflegeversicherung"], correctIndex: 1, explanation: "Kurzfristige Beschäftigungen sind in KV, PV, ALV und RV beitragsfrei; nur die Unfallversicherung bleibt." },
      { id: "q6", question: "Wann ist für einen Minijobber die Pauschalsteuer von 2 % besonders vorteilhaft?", options: ["Wenn sein persönlicher Steuersatz hoch ist", "Wenn er keine weiteren Einkünfte hat", "Wenn er unter dem Grundfreibetrag bleibt", "Wenn der Minijob sein einziges Einkommen ist"], correctIndex: 0, explanation: "Bei einem hohen persönlichen Steuersatz (z. B. 30 % im Zweitjob) spart die Pauschalsteuer viel; bei sESt = 0 % ist die individuelle Besteuerung günstiger." },
      { id: "q7", question: "Wie lange darf eine kurzfristige Beschäftigung außerhalb der Landwirtschaft dauern?", options: ["Höchstens 3 Monate am Stück oder 70 Arbeitstage im Jahr", "Höchstens 6 Monate im Jahr", "Höchstens 30 Arbeitstage", "Unbegrenzt, solange die Verdienstgrenze eingehalten ist"], correctIndex: 0, explanation: "Alternative 1: höchstens 3 Monate am Stück, Alternative 2: höchstens 70 Arbeitstage im Kalenderjahr." },
      { id: "yn1", type: "yesno", question: "Lohnt sich für eine Studentin ohne weitere Einkünfte die 2 %-Pauschalsteuer im Minijob?", correctAnswer: false, reasons: ["Ja, weil die Pauschalsteuer für Minijobber in jedem Fall die günstigste Variante ist.", "Nein, weil individuell wegen des Grundfreibetrags keine Steuer anfällt.", "Ja, weil sie bei individueller Besteuerung zusätzlich volle Sozialbeiträge zahlen müsste.", "Nein, weil Minijobs von Studierenden nach dem Gesetz grundsätzlich voll steuerfrei sind."], correctReasonIndex: 1, explanation: "Bei sESt = 0 % führt die individuelle Besteuerung zu 0 € Steuer, die Pauschalsteuer kostet dagegen 2 % des Lohns (bei 603 € also 12,06 €)." }
    ]
  },
  {
    id: "ubst-benefits",
    chapter: 12,
    order: 4,
    title: "Besteuerung von Nebenleistungen („Benefits“)",
    icon: "🎁",
    summary: "Zeit- und Geld-Benefits: welche Nebenleistungen steuerfrei sind, wo Freibeträge und Freigrenzen gelten und was pauschal, individuell oder nachgelagert besteuert wird.",
    explanation: [
      { type: "p", text: "Neben dem regulären Arbeitslohn erhalten Arbeitnehmer häufig Benefits. Für sie gibt es nicht selten steuer- und sozialversicherungsrechtliche Begünstigungen. Die Vorlesung ordnet sie in neun Gruppen:" },
      { type: "list", items: [
        "1 Unentgeltliche (Zeit-)Benefits, vollständig steuerfrei: flexible Arbeitszeit, Home Office, Weiterbildung, Sonderurlaub, Sabbatical",
        "2 Entgeltliche Benefits, vollständig steuerfrei: Firmenwagen ohne Privatnutzung, Firmenhandy und technische Geräte, Kindergartenzuschuss, betrieblich notwendiger Gesundheitscheck, Arbeitskleidung, Jobticket, freiwillige Trinkgelder",
        "3 Freibetrag, darüber Pauschalbesteuerung: Kantine/Essensmarken, Aufmerksamkeiten, Verpflegungsmehraufwand, Betriebsveranstaltungen",
        "4 Freibetrag, darüber individuelle Besteuerung: betriebliche Gesundheitsförderung, Umzugskosten, Vermögensbeteiligungen",
        "5 Freigrenze, darüber Pauschalbesteuerung: betriebliche Krankenversicherung, Warengutscheine wie Tankgutscheine (ggf. pauschale LSt 30 %)",
        "6 Freigrenze, darüber individuelle Besteuerung: Zinsersparnis bei Arbeitgeberdarlehen",
        "7 Nachgelagerte Besteuerung: Unfallversicherung mit Anspruch gegen den AG, Aufstockungsbeträge bei Altersteilzeit, Aktienoptionen, Zeitwertkonto und bAV, Vermögensbeteiligungen an Start-ups",
        "8 Bei Gewährung pauschal besteuert: Fahrtkostenzuschüsse, Unfallversicherung, PC-Zubehör und Internet",
        "9 Bei Gewährung individuell besteuert: Firmenwagen zur Privatnutzung (pauschal ermittelter Nutzwert, individuell versteuert), Heirats- und Geburtsbeihilfen, Jubiläumszahlungen, vermögenswirksame Leistungen, Incentives/VIP-Logen"
      ]},
      { type: "p", text: "Freibetrag vs. Freigrenze: Beim Freibetrag ist nur der übersteigende Betrag steuerpflichtig, bei der Freigrenze der volle Betrag. Nachgelagert heißt: jetzt steuerfrei, aber steuerpflichtig, wenn die Leistung fällig wird. Für Arbeitgeber sind Benefits interessant, weil ein Euro Benefit beim Arbeitnehmer oft mehr ankommt als ein Euro Bruttolohn." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie die Benefits den Besteuerungsarten zu: (a) Jobticket, (b) Firmenwagen auch zur privaten Nutzung, (c) Beiträge zu einer bAV, (d) Tankgutschein, (e) Sabbatical.",
        solution: [
          { type: "list", items: [
            "(a) Jobticket: entgeltlicher Benefit, vollständig steuerfrei (Gruppe 2)",
            "(b) Firmenwagen privat: bei Gewährung individuell besteuert – der Nutzwert wird pauschal ermittelt und dann individuell versteuert (Gruppe 9)",
            "(c) bAV: nachgelagerte Besteuerung (Gruppe 7)",
            "(d) Tankgutschein: Sachbezug mit Freigrenze, darüber Pauschalbesteuerung möglich (Gruppe 5)",
            "(e) Sabbatical: unentgeltlicher Zeit-Benefit, vollständig steuerfrei (Gruppe 1)"
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Ein Arbeitgeber möchte einem Mitarbeiter (Grenzsteuersatz 42 %) 600 € zukommen lassen: als Bruttogehalt oder als steuerfreien Kindergartenzuschuss. Was kommt jeweils beim Mitarbeiter an (ohne Sozialversicherung)?",
        solution: [
          { type: "list", items: [
            "Bruttogehalt: 600 € × (1 − 0,42) = 348 € netto",
            "Steuerfreier Kindergartenzuschuss: volle 600 €"
          ]},
          { type: "p", text: "Der steuerfreie Benefit bringt dem Mitarbeiter 252 € mehr bei gleichen Kosten für den Arbeitgeber. Darum sind steuerfreie und begünstigte Benefits ein wichtiges Instrument der Vergütungsgestaltung." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welcher Benefit ist ein unentgeltlicher Zeit-Benefit?", options: ["Sabbatical", "Kindergartenzuschuss", "Jobticket", "Firmenwagen"], correctIndex: 0, explanation: "Sabbatical, flexible Arbeitszeit, Home Office und Sonderurlaub sind Zeit-Benefits." },
      { id: "q2", question: "Wie wird ein Firmenwagen behandelt, den der Mitarbeiter auch privat nutzen darf?", options: ["Vollständig steuerfrei", "Nutzwert pauschal ermittelt, dann individuell besteuert", "Nur mit 2 % Pauschalsteuer belastet", "Erst bei Rückgabe des Wagens an den Arbeitgeber nachgelagert besteuert"], correctIndex: 1, explanation: "Der geldwerte Vorteil wird pauschal ermittelt (z. B. 1 %-Regel) und dem individuellen Lohnsteuerabzug unterworfen." },
      { id: "q3", question: "Welche Besteuerungsart gilt für eine betriebliche Altersversorgung?", options: ["Sofortige Pauschalbesteuerung", "Nachgelagerte Besteuerung", "Vollständige Steuerfreiheit für immer", "Abgeltungsteuer"], correctIndex: 1, explanation: "bAV und Zeitwertkonto werden nachgelagert besteuert: jetzt steuerfrei, bei Auszahlung steuerpflichtig." },
      { id: "q4", question: "Was passiert, wenn ein Benefit eine Freigrenze überschreitet?", options: ["Nur der übersteigende Betrag ist steuerpflichtig", "Der gesamte Betrag ist steuerpflichtig", "Der Benefit bleibt dennoch steuerfrei", "Der Arbeitgeber muss den Benefit zurückfordern"], correctIndex: 1, explanation: "Bei einer Freigrenze wird bei Überschreiten der volle Betrag steuerpflichtig – anders als beim Freibetrag." },
      { id: "q5", question: "Welcher Benefit fällt unter die Gruppe „Freigrenze – individuelle Besteuerung“?", options: ["Zinsersparnis bei Arbeitgeberdarlehen", "Jobticket für den täglichen Weg zur Arbeit", "Sonderurlaub", "Aktienoptionen für Führungskräfte"], correctIndex: 0, explanation: "Die Zinsersparnis bei Arbeitgeberdarlehen ist bis zu einer Freigrenze steuerfrei, darüber individuell steuerpflichtig." },
      { id: "q6", question: "Warum sind steuerfreie Benefits für Arbeitgeber attraktiv?", options: ["Weil sie nicht als Betriebsausgabe gelten", "Weil beim Mitarbeiter mehr ankommt als bei gleich teurem Bruttolohn", "Weil der Arbeitgeber dafür vom Finanzamt die Umsatzsteuer erstattet bekommt", "Weil Benefits die Gewerbesteuer vollständig ersetzen"], correctIndex: 1, explanation: "Ein steuerfreier Euro kommt voll beim Mitarbeiter an, ein Euro Bruttolohn wird um Steuern und Abgaben gemindert." },
      { id: "yn1", type: "yesno", question: "Ist eine Aktienoption, die einem Mitarbeiter gewährt wird, schon bei der Gewährung voll lohnsteuerpflichtig?", correctAnswer: false, reasons: ["Ja, weil alle geldwerten Vorteile sofort bei Gewährung individuell besteuert werden.", "Nein, weil Aktienoptionen zu den nachgelagert besteuerten Benefits zählen.", "Ja, weil Aktienoptionen bereits bei Gewährung der Abgeltungsteuer von 25 % unterliegen.", "Nein, weil Aktienoptionen beim Mitarbeiter für immer und vollständig steuerfrei bleiben."], correctReasonIndex: 1, explanation: "Aktienoptionen gehören zu den nachgelagert besteuerten Benefits: Besteuert wird erst, wenn der Vorteil zufließt, typischerweise bei Ausübung." }
    ]
  }
];
