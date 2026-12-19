const UBST_CHAPTER6_TOPICS = [
  {
    id: "ubst-rechtsformen-grundtypen",
    chapter: 6,
    order: 1,
    title: "Rechtsformgrundtypen und reale Rechtsformen",
    icon: "🏢",
    summary: "Einzelunternehmen, Personengesellschaft und Kapitalgesellschaft: Grundidee, Haftung, Vertretung, Rechtspersönlichkeit und Systematik der Rechtsformen.",
    explanation: [
      { type: "p", text: "Die Erwerbssphäre einer natürlichen Person kann unterschiedlich stark verselbständigt sein. Ohne abgegrenzte Erwerbssphäre erzielt sie Einkommen direkt (z. B. als Angestellter, Fremdkapitalgeber, Vermieter oder Rentner). Mit einer Unternehmensrechtsform entsteht eine eigene Unternehmens- bzw. Erwerbsebene zwischen Markt und Eigner." },
      { type: "p", text: "Man unterscheidet drei Rechtsformgrundtypen:" },
      { type: "list", items: [
        "Einzelunternehmen (EU): ein „Unternehmer“, der mitarbeitet; Einzelvertretung und Selbstorganschaft; Haftung mit Unternehmens- und Privatvermögen.",
        "Personengesellschaft (PersG): wenige Unternehmer-Gesellschafter, die mitarbeiten; Einzelvertretung und Selbstorganschaft (die Gesellschafter führen selbst); Haftung mit Gesellschaftsvermögen und persönlich (bei der KG für Kommanditisten beschränkt).",
        "Kapitalgesellschaft (KapG): viele Kapitalanlage-Gesellschafter, die „nur“ eine Kapitaleinlage leisten; Gesamtvertretung und Fremdorganschaft (Geschäftsführer bzw. Vorstand können Nicht-Gesellschafter sein); Haftung nur mit dem Gesellschaftsvermögen."
      ]},
      { type: "p", text: "Weitere Merkmale im Vergleich:" },
      { type: "list", items: [
        "Zahl der Beteiligten: EU 1, PersG 2 und mehr, KapG 1 und mehr.",
        "Eigene Vermögenszuständigkeit: PersG – Gesellschaftsvermögen; KapG – Kapitalgesellschaftsvermögen; EU – keine.",
        "Zugriff auf den Jahresüberschuss: EU frei; PersG in der Regel freie Entnahmemöglichkeit (seit 2024 nach § 122 HGB, soweit nicht zum offenbaren Schaden der Gesellschaft); KapG nur per Gewinnausschüttungsbeschluss.",
        "Rechtspersönlichkeit: EU keine; PersG Teilrechtsfähigkeit („2/3“); KapG volle juristische Person („3/3“).",
        "Verträge zwischen Unternehmen und Eigentümer (z. B. Gehalt, Miete, Darlehen): zivilrechtlich bei PersG und KapG möglich; steuerlich aber nur bei der KapG anerkannt (soweit angemessen). Bei PersU werden solche Vergütungen dem Gewinn zugerechnet."
      ]},
      { type: "p", text: "Systematik der realen Rechtsformen des privaten Rechts:" },
      { type: "list", items: [
        "Personenunternehmen: Einzelunternehmen; Personengesellschaften wie GbR, OHG, KG, stille Gesellschaft, Partnerschaftsgesellschaft, EWIV",
        "Körperschaftlich organisierte Unternehmen: Kapitalgesellschaften wie UG (haftungsbeschränkt), GmbH, AG, KGaA, SE; sonstige Körperschaften wie wirtschaftlicher Verein, Genossenschaft, SCE, VVaG/PVaG",
        "Zusammenfassung von Vermögenswerten: Stiftung",
        "Mischformen: z. B. GmbH & Co. KG, AG & Still, Doppelgesellschaft"
      ]},
      { type: "p", text: "Daneben gibt es Rechtsformen des öffentlichen Rechts – mit eigener Rechtspersönlichkeit (Körperschaften, Anstalten, Stiftungen) und ohne (Regiebetrieb, Sondervermögen). Zahlenmäßig dominieren bis 1 Mio. € Umsatz die Einzelunternehmen, darüber die GmbHs." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Vergleichen Sie Einzelunternehmen, OHG und GmbH hinsichtlich (a) Haftung, (b) Leitungsbefugnis und (c) Zugriff auf den Jahresüberschuss.",
        solution: [
          { type: "list", items: [
            "(a) Haftung: Einzelunternehmer haftet unbeschränkt mit Unternehmens- und Privatvermögen; OHG-Gesellschafter haften neben dem Gesellschaftsvermögen persönlich und unbeschränkt; bei der GmbH haftet nur das Gesellschaftsvermögen.",
            "(b) Leitung: EU und OHG – Selbstorganschaft (die Inhaber bzw. Gesellschafter führen selbst); GmbH – Fremdorganschaft (Geschäftsführer, der auch Nicht-Gesellschafter sein kann).",
            "(c) Jahresüberschuss: EU – freie Entnahme; OHG – in der Regel freie Entnahme (§ 122 HGB); GmbH – nur nach Gewinnausschüttungsbeschluss der Gesellschafter."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Ordnen Sie zu – Personenunternehmen, Kapitalgesellschaft, sonstige Körperschaft oder Mischform: (a) KG, (b) UG (haftungsbeschränkt), (c) eingetragene Genossenschaft, (d) GmbH & Co. KG, (e) Partnerschaftsgesellschaft, (f) SE.",
        solution: [
          { type: "list", items: [
            "(a) KG: Personengesellschaft (Personenunternehmen)",
            "(b) UG (haftungsbeschränkt): Kapitalgesellschaft (Sonderform der GmbH)",
            "(c) Genossenschaft: sonstige Körperschaft",
            "(d) GmbH & Co. KG: Mischform – zivilrechtlich eine KG, deren Komplementär eine GmbH ist",
            "(e) Partnerschaftsgesellschaft: Personengesellschaft für Freiberufler",
            "(f) SE (Europäische Aktiengesellschaft): Kapitalgesellschaft"
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was kennzeichnet die Fremdorganschaft bei Kapitalgesellschaften?", options: ["Die Gesellschaft wird von einem ausländischen Organ beaufsichtigt", "Die Geschäftsführung kann auch durch Nicht-Gesellschafter erfolgen", "Die Gesellschafter müssen alle persönlich im Unternehmen mitarbeiten und haften", "Die Gesellschaft gehört einem fremden Konzern"], correctIndex: 1, explanation: "Bei Kapitalgesellschaften leiten Organe (GmbH-Geschäftsführer, AG-Vorstand), die nicht Gesellschafter sein müssen. Bei Personenunternehmen gilt die Selbstorganschaft: Die Gesellschafter führen selbst." },
      { id: "q2", question: "Mit welchem Vermögen haftet eine GmbH?", options: ["Mit dem Privatvermögen aller Gesellschafter", "Nur mit dem Gesellschaftsvermögen", "Mit dem Privatvermögen des Geschäftsführers", "Mit Gesellschafts- und Privatvermögen der Mehrheitsgesellschafter"], correctIndex: 1, explanation: "Die GmbH ist eine juristische Person mit eigenem Vermögen; Gläubiger können grundsätzlich nur auf das Gesellschaftsvermögen zugreifen." },
      { id: "q3", question: "Welche Rechtspersönlichkeit besitzt eine Personengesellschaft?", options: ["Keine", "Teilrechtsfähigkeit", "Volle juristische Persönlichkeit", "Nur im Insolvenzfall eigene Rechtspersönlichkeit"], correctIndex: 1, explanation: "Personengesellschaften sind teilrechtsfähig (sie können z. B. klagen und Eigentum erwerben), aber keine juristischen Personen. Volle Rechtspersönlichkeit haben Kapitalgesellschaften." },
      { id: "q4", question: "Bei welcher Rechtsform werden Verträge zwischen Gesellschaft und Gesellschafter (z. B. Geschäftsführergehalt) steuerlich anerkannt?", options: ["Beim Einzelunternehmen", "Bei der OHG", "Bei der KG", "Bei der GmbH"], correctIndex: 3, explanation: "Nur bei Kapitalgesellschaften werden angemessene Verträge mit Gesellschaftern steuerlich anerkannt – das Gehalt ist Betriebsausgabe der GmbH. Bei Personengesellschaften sind solche Vergütungen Teil der Einkünfte aus Gewerbebetrieb (Sondervergütungen)." },
      { id: "q5", question: "Wie viele Gesellschafter braucht eine Kapitalgesellschaft mindestens?", options: ["Einen", "Zwei", "Drei", "Sieben"], correctIndex: 0, explanation: "Eine GmbH oder AG kann von einer einzigen Person gegründet werden (Ein-Personen-GmbH). Personengesellschaften brauchen dagegen mindestens zwei Gesellschafter." },
      { id: "q6", question: "Welche Rechtsform ist in den Umsatzgrößenklassen bis 1 Mio. € am häufigsten?", options: ["GmbH", "Aktiengesellschaft", "Einzelunternehmen", "Genossenschaft"], correctIndex: 2, explanation: "Bei kleinen Unternehmen bis 1 Mio. € Umsatz überwiegen Einzelunternehmen. In den höheren Umsatzklassen ist die GmbH die bedeutendste Rechtsform." },
      { id: "q7", question: "Was ist eine GmbH & Co. KG?", options: ["Eine GmbH mit mehreren Geschäftsführern", "Eine KG, deren persönlich haftender Gesellschafter eine GmbH ist", "Eine Aktiengesellschaft mit KG-Anteilen", "Eine Genossenschaft mit beschränkter Haftung und GmbH-Geschäftsführer"], correctIndex: 1, explanation: "Die GmbH & Co. KG ist zivilrechtlich eine KG. Komplementär ist eine GmbH, sodass im Ergebnis keine natürliche Person unbeschränkt haftet – eine Mischform aus Personen- und Kapitalgesellschaft." },
      { id: "yn1", type: "yesno", question: "Kann ein Gesellschafter einer GmbH den Jahresüberschuss jederzeit frei entnehmen?", correctAnswer: false, reasons: ["Ja, denn bei allen Rechtsformen besteht seit 2024 ein freies Entnahmerecht nach § 122 HGB.", "Nein, denn eine Gewinnverteilung erfordert bei der GmbH einen Ausschüttungsbeschluss.", "Ja, denn der Gewinn steht dem Gesellschafter unmittelbar zu, wie beim Einzelunternehmen.", "Nein, denn Gewinne einer GmbH dürfen niemals an die Gesellschafter fließen."], correctReasonIndex: 1, explanation: "Bei der GmbH entscheidet die Gesellschafterversammlung über die Gewinnverwendung. Ein freies Entnahmerecht gibt es beim Einzelunternehmen und bei Personenhandelsgesellschaften (§ 122 HGB), nicht bei Kapitalgesellschaften." }
    ]
  },
  {
    id: "ubst-transparenz-trennprinzip",
    chapter: 6,
    order: 2,
    title: "Transparenz- und Trennprinzip",
    icon: "🔍",
    summary: "Wie Personenunternehmen transparent und Kapitalgesellschaften nach dem Trennprinzip (Zwei-Ebenen-Besteuerung) besteuert werden; die KSt-Option.",
    explanation: [
      { type: "p", text: "Die Rechtsformgrundtypen werden nach unterschiedlichen Grundprinzipien besteuert:" },
      { type: "list", items: [
        "Ohne verselbständigte Erwerbssphäre: Das Einkommen fällt unmittelbar bei der natürlichen Person an.",
        "Personenunternehmen – Transparenzprinzip: Gewinn bzw. Verlust wird dem Unternehmer bzw. den Gesellschaftern unmittelbar zugerechnet und dort der Einkommensteuer unterworfen – egal, ob entnommen wird. Bei Personengesellschaften wird der Gewinn durch eine gesonderte und einheitliche Gewinnfeststellung auf die Gesellschafter verteilt.",
        "Kapitalgesellschaften – Trennprinzip: Die Gesellschaft ist selbst steuerpflichtig (Körperschaftsteuer). Bei Ausschüttung wird die Dividende beim Anteilseigner nochmals besteuert (Zwei-Ebenen-Besteuerung). Um eine Doppelbelastung zu vermeiden oder zu mildern, ist ein Integrationsverfahren erforderlich."
      ]},
      { type: "p", text: "Ein Wahlrecht besteht seit VZ 2022: Personenhandels- und Partnerschaftsgesellschaften können auf Antrag wie Kapitalgesellschaften besteuert werden, ihre Gesellschafter wie Aktionäre („KSt-Option“, § 1a KStG)." },
      { type: "p", text: "Folge der Zwei-Ebenen-Besteuerung: Gewinne einer KapG werden bei Thesaurierung nur mit KSt (und GewSt) belastet. Erst die Ausschüttung löst die zweite Besteuerung beim Anteilseigner aus. Dadurch können sich Steuerbelastung und -zeitpunkt deutlich vom Transparenzprinzip unterscheiden." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Sie besitzen ein Grundstück, das Sie vermieten. Der Mietertrag beträgt 100 GE. Ihr Einkommensteuersatz beträgt 35 %, der Körperschaftsteuersatz 15 %. Ermitteln Sie die Steuerlast, wenn Sie das Grundstück (a) im Privatvermögen, (b) über Ihr Personenunternehmen, (c) über Ihre GmbH halten. (GewSt und SolZ vernachlässigen; Dividenden unterliegen der Abgeltungsteuer von 25 %.)",
        solution: [
          { type: "p", text: "(a) Privatvermögen – keine rechtsförmliche Organisation, Einkünfte aus Vermietung und Verpachtung:" },
          { type: "formula", tex: "100 \\cdot 35\\,\\% = 35 \\text{ GE}" },
          { type: "p", text: "(b) Personenunternehmen – Transparenzprinzip, der Gewinn wird Ihnen zugerechnet:" },
          { type: "formula", tex: "100 \\cdot 35\\,\\% = 35 \\text{ GE}" },
          { type: "p", text: "(c) GmbH – Trennprinzip. Ebene der GmbH:" },
          { type: "formula", tex: "\\text{KSt} = 100 \\cdot 15\\,\\% = 15 \\text{ GE}" },
          { type: "list", items: [
            "Thesaurierung: Gesamtbelastung nur 15 GE – deutlich weniger als in (a) und (b).",
            "Vollausschüttung von 85 GE: Abgeltungsteuer 85 · 25 % = 21,25 GE → Gesamtbelastung 15 + 21,25 = 36,25 GE."
          ]},
          { type: "p", text: "Fazit: Bei Thesaurierung ist die GmbH günstiger, bei Ausschüttung etwas teurer als (a) und (b). Die Rechtsform beeinflusst also die Steuerbelastung – die Besteuerung ist nicht rechtsformneutral." }
        ]
      },
      {
        id: "ex2",
        prompt: "Eine OHG erzielt einen Verlust von 60.000 €, an dem die Gesellschafter X und Y je zur Hälfte beteiligt sind. X hat daneben Einkünfte aus nichtselbständiger Arbeit von 80.000 €. Wie wirkt sich der Verlust bei X aus? Was wäre, wenn das Unternehmen eine GmbH wäre?",
        solution: [
          { type: "p", text: "OHG (Transparenzprinzip): X wird ein Verlustanteil von −30.000 € zugerechnet. Im Rahmen des Verlustausgleichs mindert er seine Summe der Einkünfte: 80.000 − 30.000 = 50.000 €." },
          { type: "p", text: "GmbH (Trennprinzip): Der Verlust bleibt auf Ebene der GmbH und wird dort nur mit künftigen Gewinnen der GmbH verrechnet (Verlustvortrag). Er kann nicht mit dem Gehalt von X verrechnet werden – X versteuert weiterhin 80.000 €." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was besagt das Transparenzprinzip?", options: ["Personenunternehmen müssen ihre Bilanzen und Steuererklärungen stets im Bundesanzeiger veröffentlichen", "Der Gewinn des Personenunternehmens wird direkt den Inhabern zugerechnet und dort besteuert", "Die Gesellschaft zahlt eigene Körperschaftsteuer", "Alle Steuerdaten sind öffentlich einsehbar"], correctIndex: 1, explanation: "Beim Transparenzprinzip ist das Personenunternehmen selbst kein Einkommensteuersubjekt. Gewinne und Verluste werden den Unternehmern bzw. Gesellschaftern unmittelbar zugerechnet – unabhängig von Entnahmen." },
      { id: "q2", question: "Was versteht man unter Zwei-Ebenen-Besteuerung?", options: ["Besteuerung durch Bund und Länder", "Besteuerung auf Ebene der Kapitalgesellschaft und erneut beim Anteilseigner bei Ausschüttung", "Gleichzeitige Erhebung von Einkommen- und Umsatzsteuer auf denselben Umsatz des Unternehmens im Inland", "Besteuerung im Inland und im Ausland"], correctIndex: 1, explanation: "Beim Trennprinzip wird der Gewinn zunächst bei der KapG (KSt, GewSt) und bei Ausschüttung nochmals beim Anteilseigner (Abgeltungsteuer oder Teileinkünfteverfahren) besteuert." },
      { id: "q3", question: "Wie wird der Gewinn einer Personengesellschaft auf die Gesellschafter verteilt?", options: ["Durch eine gesonderte und einheitliche Gewinnfeststellung", "Durch Beschluss des Finanzamts nach Kopfteilen der Gesellschafter", "Gar nicht, die Gesellschaft zahlt selbst Steuern", "Nur nach den tatsächlichen Entnahmen"], correctIndex: 0, explanation: "Das Betriebsfinanzamt stellt den Gewinn der Personengesellschaft gesondert und einheitlich fest (§§ 179, 180 AO) und verteilt ihn nach dem Gewinnverteilungsschlüssel auf die Gesellschafter." },
      { id: "q4", question: "Was ermöglicht die „KSt-Option“ seit VZ 2022?", options: ["Kapitalgesellschaften können wie Personengesellschaften besteuert werden, wenn alle Gesellschafter zustimmen", "Personenhandels- und Partnerschaftsgesellschaften können wie Kapitalgesellschaften besteuert werden", "Einzelunternehmer können den Körperschaftsteuersatz wählen", "Gesellschafter können auf die Einkommensteuer verzichten"], correctIndex: 1, explanation: "Nach § 1a KStG können Personenhandels- und Partnerschaftsgesellschaften auf Antrag zur Körperschaftsbesteuerung optieren; ihre Gesellschafter werden dann wie Anteilseigner einer KapG behandelt." },
      { id: "q5", question: "Mietertrag 100 GE, KSt 15 %, Thesaurierung in der GmbH. Wie hoch ist die Steuerbelastung (ohne GewSt)?", options: ["35 GE", "36,25 GE", "15 GE", "21,25 GE"], correctIndex: 2, explanation: "Bei Thesaurierung fällt nur die Körperschaftsteuer von 15 % an. Erst bei Ausschüttung käme die zweite Ebene (z. B. 25 % Abgeltungsteuer auf 85 = 21,25) hinzu." },
      { id: "q6", question: "Was ist bei der Zwei-Ebenen-Besteuerung erforderlich, um eine Doppelbelastung zu vermeiden oder zu mildern?", options: ["Ein Doppelbesteuerungsabkommen", "Ein Integrationsverfahren", "Eine Gewinnfeststellung", "Ein Verlustrücktrag"], correctIndex: 1, explanation: "Integrationsverfahren (z. B. Vollanrechnung, Teileinkünfteverfahren, Abgeltungsteuer mit niedrigem Satz) verbinden die Steuerebenen von Gesellschaft und Anteilseigner." },
      { id: "yn1", type: "yesno", question: "Kann ein Gesellschafter einer GmbH Verluste der GmbH mit seinem eigenen Gehalt aus einer anderen Tätigkeit verrechnen?", correctAnswer: false, reasons: ["Ja, denn nach dem Transparenzprinzip werden die Verluste dem Gesellschafter zugerechnet.", "Nein, denn wegen des Trennprinzips bleiben die Verluste auf Ebene der GmbH.", "Ja, denn Verluste aus Beteiligungen sind immer voll mit allen anderen Einkünften verrechenbar.", "Nein, denn eine GmbH darf steuerlich überhaupt keine Verluste ausweisen."], correctReasonIndex: 1, explanation: "Die GmbH ist ein eigenes Steuersubjekt. Ihre Verluste werden nur auf Gesellschaftsebene vor- bzw. zurückgetragen. Bei einer Personengesellschaft würde der Verlust dagegen anteilig den Gesellschaftern zugerechnet." }
    ]
  },
  {
    id: "ubst-integrationsverfahren",
    chapter: 6,
    order: 3,
    title: "Integration der Besteuerungsebenen",
    icon: "🔗",
    summary: "Von der transparenten bis zur institutionellen Besteuerung: Teilhabersteuer, Anrechnungsverfahren, gemilderte und klassische Doppelbesteuerung.",
    explanation: [
      { type: "p", text: "Sieht man Kapitalgesellschaft und Anteilseigner als ökonomische Einheit, führt die Besteuerung auf beiden Ebenen zu einer Doppelbelastung. Je nachdem, auf welcher Ebene Thesaurierung (T) und Ausschüttung (A) besteuert werden, unterscheidet man (vereinfacht von „transparent“ bis „institutionell“):" },
      { type: "list", items: [
        "Transparente Besteuerung / Teilhabersteuer: Nur der Eigner wird besteuert – für T und A (Einmalbesteuerung).",
        "Ausschüttungsteuer mit Thesaurierungsfreistellung bzw. Dividendenabzugsverfahren: Die Gesellschaft versteuert nur, was sie einbehält; Ausschüttungen werden beim Eigner besteuert.",
        "Vollanrechnungsverfahren: Die Gesellschaft zahlt zunächst KSt; bei Ausschüttung wird diese voll auf die Einkommensteuer des Eigners angerechnet (Einmalbesteuerung mit dem persönlichen Satz). In Deutschland 1977–2000.",
        "Teilanrechnungsverfahren: Die KSt wird nur teilweise angerechnet.",
        "System gemilderter Doppelbesteuerung (Shareholder-Relief): Die Gesellschaft zahlt KSt; die Ausschüttung wird beim Eigner nur teilweise (A) oder mit ermäßigtem Satz erfasst. Heute in Deutschland: Teileinkünfteverfahren (60 %) bzw. Abgeltungsteuer (25 %).",
        "System einheitlicher Doppelbesteuerung („klassisches System“): volle Besteuerung bei der Gesellschaft und volle Besteuerung der Ausschüttung beim Eigner.",
        "Betriebsteuersystem / institutionelle Besteuerung: Nur die Gesellschaft wird besteuert; Ausschüttungen sind beim Eigner steuerfrei."
      ]},
      { type: "p", text: "Ausgangsfrage der Vorlesung: „Ist es ungerecht, Dividenden steuerlich zu begünstigen?“ – Betrachtet man nur die Eignerebene, wirkt der niedrigere Satz auf Dividenden wie eine Begünstigung. Berücksichtigt man aber die Vorbelastung mit KSt und GewSt auf Gesellschaftsebene, dient er gerade dazu, die Gesamtbelastung an die einer Einmalbesteuerung anzunähern." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Eine KapG erzielt einen Gewinn von 100 und schüttet ihn vollständig aus. Der KSt-Satz beträgt 30 %, der persönliche ESt-Satz des Eigners 40 %. Berechnen Sie die Gesamtbelastung beim (a) klassischen System (volle Besteuerung der Dividende), (b) Vollanrechnungsverfahren, (c) Betriebsteuersystem (Dividende steuerfrei).",
        solution: [
          { type: "p", text: "(a) Klassisches System: KSt 30, Dividende 70, ESt 70 · 40 % = 28." },
          { type: "formula", tex: "30 + 28 = 58 \\;(58\\,\\%)" },
          { type: "p", text: "(b) Vollanrechnung: Der Eigner versteuert die Bruttodividende 100 mit 40 % = 40 und rechnet die KSt von 30 an; er zahlt 10 nach." },
          { type: "formula", tex: "30 + 10 = 40 \\;(40\\,\\% = \\text{persönlicher Satz})" },
          { type: "p", text: "(c) Betriebsteuersystem: Nur KSt von 30; die Dividende ist steuerfrei → Belastung 30 %, unabhängig vom persönlichen Satz." },
          { type: "p", text: "Nur die Vollanrechnung führt zu einer Einmalbelastung mit dem individuellen Steuersatz und berücksichtigt damit die Leistungsfähigkeit des Eigners." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welches Verfahren führt zu einer Einmalbelastung mit dem persönlichen Steuersatz des Anteilseigners?", options: ["Klassisches Doppelbelastungssystem", "Vollanrechnungsverfahren", "Betriebsteuersystem", "Abgeltungsteuer"], correctIndex: 1, explanation: "Beim Vollanrechnungsverfahren ist die KSt nur eine Vorauszahlung auf die ESt des Anteilseigners. Im Ergebnis wird der Gewinn einmal mit dessen persönlichem Steuersatz belastet." },
      { id: "q2", question: "Was kennzeichnet das klassische System der Körperschaftsbesteuerung?", options: ["Ausschüttungen sind beim Eigner steuerfrei", "Volle Besteuerung bei der Gesellschaft und volle Besteuerung der Ausschüttung beim Eigner", "Die KSt wird beim Eigner vollständig auf die ESt angerechnet, sodass keine Doppelbelastung entsteht", "Nur thesaurierte Gewinne werden besteuert"], correctIndex: 1, explanation: "Im klassischen System wird der Gewinn auf beiden Ebenen voll belastet – es kommt zur vollen wirtschaftlichen Doppelbelastung." },
      { id: "q3", question: "Zu welcher Gruppe gehören Teileinkünfteverfahren und Abgeltungsteuer?", options: ["Vollanrechnungsverfahren", "Systeme gemilderter Doppelbesteuerung (Shareholder-Relief)", "Transparente Besteuerung der Kapitalgesellschaft wie bei Personengesellschaften", "Betriebsteuersystem"], correctIndex: 1, explanation: "Die Gesellschaft zahlt KSt, die Ausschüttung wird beim Eigner nur teilweise (60 %) oder mit einem niedrigeren Satz (25 %) erfasst. Die Doppelbelastung wird gemildert, aber nicht beseitigt." },
      { id: "q4", question: "Bei welchem System sind Ausschüttungen beim Eigner steuerfrei?", options: ["Klassisches System", "Teileinkünfteverfahren", "Betriebsteuersystem (institutionelle Besteuerung)", "Teilhabersteuer (vollständige Durchrechnung auf die Eigner)"], correctIndex: 2, explanation: "Bei der institutionellen Besteuerung wird nur die Gesellschaft belastet. Die Ausschüttung bleibt beim Eigner steuerfrei – sein persönlicher Steuersatz spielt keine Rolle." },
      { id: "q5", question: "Warum ist eine Integration der Besteuerungsebenen bei Kapitalgesellschaften überhaupt nötig?", options: ["Weil Kapitalgesellschaften sonst keine Steuern zahlen würden", "Weil Gesellschaft und Eigner ökonomisch eine Einheit bilden und sonst eine Doppelbelastung entsteht", "Weil das EU-Recht eine einheitliche Körperschaftsteuer vorschreibt und nationale Sonderwege bei Dividenden verbietet", "Weil Dividenden sonst nicht ausgezahlt werden dürfen"], correctIndex: 1, explanation: "Wirtschaftlich ist der Gewinn der KapG Einkommen der Eigner. Ohne Integration würde derselbe Gewinn zweimal voll besteuert." },
      { id: "yn1", type: "yesno", question: "Ist ein ermäßigter Steuersatz auf Dividenden zwingend eine ungerechtfertigte Begünstigung der Aktionäre?", correctAnswer: false, reasons: ["Ja, denn Dividenden sind Einkommen wie jedes andere und dürfen nicht niedriger belastet werden.", "Ja, denn Kapitalgesellschaften zahlen auf ihre Gewinne grundsätzlich keine Steuern.", "Nein, denn der Gewinn wurde bereits auf Gesellschaftsebene mit KSt und GewSt vorbelastet.", "Nein, denn Dividenden sind in Deutschland seit 2009 vollständig steuerfrei."], correctReasonIndex: 2, explanation: "Die Dividende stammt aus einem bereits versteuerten Gewinn (rund 30 % KSt und GewSt). Der niedrigere Satz beim Eigner soll die Gesamtbelastung an eine Einmalbesteuerung annähern – er ist ein Integrationsinstrument, keine reine Begünstigung." }
    ]
  }
];
