const UBST_CHAPTER1_TOPICS = [
  {
    id: "ubst-haushalte-grundfragen",
    chapter: 1,
    order: 1,
    title: "Öffentliche Haushalte und Grundfragen der Besteuerung",
    icon: "🏛️",
    summary: "Einnahmen und Ausgaben des Staates, der „steuerliche Schatten“ jedes Handelns und die drei Grundfragen der Besteuerung.",
    explanation: [
      { type: "p", text: "Öffentliche Haushalte sind die Gebietskörperschaften (Bund, Länder, Gemeinden) sowie die Sozialversicherungsträger. Sie finanzieren Aufgaben wie Verteidigung, innere Sicherheit, soziale Sicherheit, Bildung, Wissenschaft und Forschung sowie Infrastruktur." },
      { type: "p", text: "Auf der Einnahmenseite unterscheidet man:" },
      { type: "list", items: [
        "Abgaben: Steuern, Beiträge und Gebühren",
        "Nettokreditaufnahme (Neuverschuldung)",
        "Weitere Einnahmen, z. B. aus wirtschaftlicher Betätigung, Münzeinnahmen und Sonstiges"
      ]},
      { type: "p", text: "Steuern sind die Haupteinnahmequelle der öffentlichen Haushalte. Anders als Gebühren und Beiträge stehen ihnen keine konkreten Gegenleistungen gegenüber (vgl. § 3 Abs. 1 AO: Geldleistungen ohne Gegenleistung für eine besondere Leistung)." },
      { type: "p", text: "Jedes Handeln hat einen „steuerlichen Schatten“: Im Erwerbsbereich wird Einkommen erzielt (z. B. Einkommensteuer), im Konsumbereich wird es verwendet (z. B. Umsatzsteuer, Verbrauchsteuern). Daraus entsteht ein Zielkonflikt:" },
      { type: "list", items: [
        "Fiskus: Steuern sind die Haupteinnahmequelle zur Finanzierung seiner Aufgaben – er möchte „möglichst viel“.",
        "Steuerpflichtiger: Steuern sind Zwangsauszahlungen, die seine Konsummöglichkeiten reduzieren – er möchte „möglichst wenig“ zahlen."
      ]},
      { type: "p", text: "Aus diesem Zielkonflikt ergeben sich die drei Grundfragen der Besteuerung:" },
      { type: "list", items: [
        "(1) Wie viel Steuern braucht der Staat zur Erfüllung der wahrgenommenen Aufgaben? (Steuerlastquote)",
        "(2) Wie – nach welchen Grundsätzen – ist das erforderliche Steueraufkommen von den Steuerpflichtigen zu erheben? (Steuerlastverteilung)",
        "(3) Wie soll das Steueraufkommen auf die Gebietskörperschaften verteilt werden? (Steueraufkommensaufteilung)"
      ]},
      { type: "p", text: "Mit diesen Fragen beschäftigen sich drei Steuerwissenschaften aus unterschiedlicher Perspektive:" },
      { type: "list", items: [
        "Steuerrecht: rechtliche Ordnung der Besteuerung",
        "Finanzwissenschaft: öffentliche (gesamtwirtschaftliche) Ordnung der Besteuerung",
        "Betriebswirtschaftliche Steuerlehre: einzelwirtschaftliche Steuerwirkungen und Steuergestaltung"
      ]}
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie die folgenden Einnahmen des Staates den Kategorien Steuern, Beiträge, Gebühren, Nettokreditaufnahme oder weitere Einnahmen zu: (a) Einkommensteuer, (b) Gebühr für einen neuen Reisepass, (c) Erschließungsbeitrag eines Grundstückseigentümers, (d) Ausgabe neuer Bundesanleihen zur Haushaltsfinanzierung, (e) Gewinnabführung eines staatlichen Unternehmens.",
        solution: [
          { type: "list", items: [
            "(a) Einkommensteuer: Steuer – keine individuelle Gegenleistung.",
            "(b) Passgebühr: Gebühr – Entgelt für eine tatsächlich in Anspruch genommene Verwaltungsleistung.",
            "(c) Erschließungsbeitrag: Beitrag – Entgelt für die Möglichkeit, eine öffentliche Einrichtung zu nutzen, unabhängig von der tatsächlichen Nutzung.",
            "(d) Bundesanleihen: Nettokreditaufnahme (keine Abgabe, sondern Verschuldung).",
            "(e) Gewinnabführung: weitere Einnahme aus wirtschaftlicher Betätigung."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Erläutern Sie den Satz „Jedes Handeln hat einen steuerlichen Schatten“ am Beispiel einer Studentin, die in einem Minijob arbeitet und sich vom Verdienst ein Fahrrad kauft.",
        solution: [
          { type: "p", text: "Im Erwerbsbereich erzielt die Studentin Einkommen aus ihrem Minijob. Dieses unterliegt grundsätzlich der Besteuerung (beim Minijob in der Regel über eine Pauschalabgabe des Arbeitgebers)." },
          { type: "p", text: "Im Konsumbereich verwendet sie das Einkommen für den Kauf des Fahrrads. Im Kaufpreis ist Umsatzsteuer enthalten, die wirtschaftlich die Konsumentin trägt." },
          { type: "p", text: "Sowohl die Einkommenserzielung als auch die Einkommensverwendung lösen also Steuern aus – das ist der „steuerliche Schatten“." }
        ]
      },
      {
        id: "ex3",
        prompt: "Ordnen Sie die folgenden Fragestellungen jeweils der Steuerrechtswissenschaft, der Finanzwissenschaft oder der Betriebswirtschaftlichen Steuerlehre zu: (a) Ist eine Neuregelung mit dem Grundgesetz vereinbar? (b) Wie wirkt eine Erhöhung der Mehrwertsteuer auf die gesamtwirtschaftliche Nachfrage? (c) Sollte ein Unternehmen eine Maschine kaufen oder leasen, wenn man die Steuerfolgen berücksichtigt?",
        solution: [
          { type: "list", items: [
            "(a) Steuerrecht – es geht um die rechtliche Ordnung der Besteuerung.",
            "(b) Finanzwissenschaft – gesamtwirtschaftliche Wirkungen der Besteuerung.",
            "(c) Betriebswirtschaftliche Steuerlehre – einzelwirtschaftliche Steuerwirkung und Steuergestaltung."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Was ist die Haupteinnahmequelle der öffentlichen Haushalte in Deutschland?", options: ["Nettokreditaufnahme", "Steuern", "Gebühren und Beiträge", "Einnahmen aus wirtschaftlicher Betätigung"], correctIndex: 1, explanation: "Steuern machen den weitaus größten Teil der Einnahmen aus. Kredite, Gebühren, Beiträge und Einnahmen aus wirtschaftlicher Betätigung spielen nur eine ergänzende Rolle." },
      { id: "q2", question: "Wodurch unterscheiden sich Steuern von Gebühren?", options: ["Steuern werden nur von Unternehmen erhoben", "Gebühren fließen ausschließlich dem Bund zu, Steuern den Gemeinden", "Steuern stehen keine konkreten Gegenleistungen gegenüber", "Gebühren sind immer höher als Steuern"], correctIndex: 2, explanation: "Steuern sind Geldleistungen ohne Anspruch auf eine besondere Gegenleistung (§ 3 Abs. 1 AO). Gebühren sind dagegen Entgelte für eine konkret in Anspruch genommene Leistung, z. B. die Ausstellung eines Passes." },
      { id: "q3", question: "Welche Grundfrage der Besteuerung betrifft die „Steuerlastverteilung“?", options: ["Wie viel Steuern braucht der Staat insgesamt?", "Nach welchen Grundsätzen wird das Aufkommen von den Steuerpflichtigen erhoben?", "Wie wird das Aufkommen auf Bund, Länder und Gemeinden aufgeteilt?", "Welche öffentlichen Ausgaben soll der Staat mit dem Steueraufkommen finanzieren?"], correctIndex: 1, explanation: "Die Steuerlastverteilung fragt, wer wie viel zum Steueraufkommen beiträgt (z. B. nach der Leistungsfähigkeit). Die Höhe des Gesamtbedarfs ist die erste Grundfrage, die Verteilung auf die Gebietskörperschaften die dritte." },
      { id: "q4", question: "Welche Wissenschaft befasst sich mit der einzelwirtschaftlichen Steuerwirkung und Steuergestaltung?", options: ["Finanzwissenschaft", "Steuerrecht", "Volkswirtschaftliche Geld- und Kredittheorie", "Betriebswirtschaftliche Steuerlehre"], correctIndex: 3, explanation: "Die Betriebswirtschaftliche Steuerlehre untersucht, wie Steuern Entscheidungen von Unternehmen und Haushalten beeinflussen und wie man sie gestalten kann. Das Steuerrecht betrachtet die rechtliche Ordnung, die Finanzwissenschaft die gesamtwirtschaftliche Ordnung." },
      { id: "q5", question: "Wie lässt sich der Zielkonflikt zwischen Fiskus und Steuerpflichtigem beschreiben?", options: ["Der Fiskus möchte möglichst viel, der Steuerpflichtige möglichst wenig Steuern", "Beide möchten möglichst hohe Steuern zur Finanzierung öffentlicher Güter haben", "Der Fiskus möchte möglichst wenig Steuern, um die Wirtschaft zu schonen", "Es gibt keinen Zielkonflikt, da Steuern freiwillig gezahlt werden"], correctIndex: 0, explanation: "Für den Fiskus sind Steuern die Haupteinnahmequelle („möglichst viel“), für den Steuerpflichtigen sind sie Zwangsauszahlungen, die den Konsum verringern („möglichst wenig“)." },
      { id: "q6", question: "Was ist mit dem „steuerlichen Schatten“ gemeint?", options: ["Nur Unternehmen sind von Steuern betroffen", "Steuern fallen ausschließlich beim Konsum an", "Steuerhinterziehung, die im Verborgenen und ohne Wissen des Fiskus stattfindet", "Handeln im Erwerbs- und Konsumbereich löst Steuern aus"], correctIndex: 3, explanation: "Sowohl die Einkommenserzielung (z. B. Einkommensteuer) als auch die Einkommensverwendung (z. B. Umsatzsteuer) sind mit Steuern verbunden. Steuern begleiten daher praktisch jede wirtschaftliche Handlung." },
      { id: "q7", question: "Welche der folgenden Institutionen zählt NICHT zu den Gebietskörperschaften?", options: ["Bund", "Länder", "Sozialversicherungsträger", "Kommunen und Gemeindeverbände"], correctIndex: 2, explanation: "Gebietskörperschaften sind Bund, Länder und Gemeinden. Die Sozialversicherungsträger gehören zwar zu den öffentlichen Haushalten, sind aber keine Gebietskörperschaften." },
      { id: "yn1", type: "yesno", question: "Ist die Nettokreditaufnahme des Staates eine Abgabe?", correctAnswer: false, reasons: ["Nein, denn sie ist eine Verschuldung, die später zurückgezahlt werden muss.", "Ja, denn Bürger werden gezwungen, Staatsanleihen zu kaufen, wie bei einer Steuer.", "Ja, denn alle Einnahmen des Staates gelten rechtlich als Abgaben im Sinne der AO.", "Nein, denn Abgaben dürfen ausschließlich von den Gemeinden erhoben werden."], correctReasonIndex: 0, explanation: "Abgaben sind Steuern, Beiträge und Gebühren. Die Nettokreditaufnahme ist eine eigene Einnahmekategorie: Der Staat leiht sich Geld am Kapitalmarkt und muss es zurückzahlen. Niemand ist gezwungen, Staatsanleihen zu kaufen." }
    ]
  },
  {
    id: "ubst-steuerarten",
    chapter: 1,
    order: 2,
    title: "Systematisierung der Steuerarten",
    icon: "🗂️",
    summary: "Steuerarten nach empfangender Gebietskörperschaft (Art. 106 ff. GG), nach Überwälzbarkeit (direkt/indirekt) und nach dem Steuergegenstand.",
    explanation: [
      { type: "p", text: "In Deutschland gibt es mehr als 40 Steuerarten. Sie lassen sich nach verschiedenen Kriterien ordnen." },
      { type: "p", text: "1. Nach der empfangenden Gebietskörperschaft (Ertragshoheit, Art. 106 ff. GG):" },
      { type: "list", items: [
        "Bundessteuern: z. B. Kfz-Steuer, Versicherungsteuer, Energiesteuer, Stromsteuer, Tabaksteuer, Kaffeesteuer, Solidaritätszuschlag",
        "Ländersteuern: z. B. Erbschaftsteuer, Grunderwerbsteuer, Biersteuer, Rennwett- und Lotteriesteuer, Feuerschutzsteuer, Spielbankabgabe, (Vermögensteuer)",
        "Gemeindesteuern: z. B. Gewerbesteuer, Grundsteuer, Hundesteuer, Vergnügungsteuer, Zweitwohnsitzsteuer, Getränkesteuer",
        "Gemeinschaftsteuern: Aufkommen wird zwischen Bund, Ländern und ggf. Gemeinden aufgeteilt – Einkommensteuer (Bund 42,5 %, Länder 42,5 %, Gemeinden 15 %), Körperschaftsteuer (je 50 % Bund und Länder), Kapitalertragsteuer (je 44 % Bund und Länder, 12 % Gemeinden), Umsatzsteuer (2025: Bund ca. 48,3 %, Länder ca. 48,8 %, Gemeinden ca. 2,8 %)",
        "EU-Eigenmittel: z. B. Mehrwertsteuer-Eigenmittel, BNE-Eigenmittel, Zölle"
      ]},
      { type: "p", text: "2. Nach der Überwälzbarkeit:" },
      { type: "list", items: [
        "Direkte Steuern („Erwerbsteuern“): Steuerschuldner und wirtschaftlicher Steuerträger sind identisch (z. B. Einkommensteuer).",
        "Indirekte Steuern („Konsumsteuern“): Der Steuerschuldner wälzt die Steuer über den Preis auf einen anderen (den Konsumenten) ab (z. B. Umsatzsteuer, Tabaksteuer)."
      ]},
      { type: "p", text: "3. Nach dem Steuergegenstand:" },
      { type: "list", items: [
        "Besitzsteuern (direkt) – Ertragsteuern („Ist-Ertragsteuern“): Personensteuern wie Einkommensteuer (inkl. Lohn- und Kapitalertragsteuer) und Körperschaftsteuer; Realsteuer: Gewerbe(ertrag)steuer.",
        "Besitzsteuern (direkt) – Substanzsteuern („Soll-Ertragsteuern“): Personensteuern wie Vermögensteuer (seit 1.1.1998 nicht mehr erhoben) sowie Erbschaft- und Schenkungsteuer; Realsteuer: Grundsteuer.",
        "Verkehrsteuern (indirekt): besteuern Rechtsvorgänge, z. B. Umsatzsteuer, Grunderwerbsteuer, Kfz-Steuer, Versicherungsteuer, Rennwett- und Lotteriesteuer.",
        "Verbrauchsteuern (indirekt): besteuern den Verbrauch bestimmter Güter, z. B. Energie- und Stromsteuer, Bier-, Branntwein-, Kaffee-, Schaumwein- und Tabaksteuer, kommunale Verbrauchsteuern."
      ]},
      { type: "p", text: "Personensteuern (Subjektsteuern) berücksichtigen die persönlichen Verhältnisse des Steuerpflichtigen (z. B. Familienstand bei der Einkommensteuer). Realsteuern (Objektsteuern) knüpfen dagegen an ein Objekt an (Gewerbebetrieb, Grundstück), ohne die persönlichen Verhältnisse des Eigentümers zu berücksichtigen." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie die folgenden Steuern der empfangenden Gebietskörperschaft zu: Gewerbesteuer, Tabaksteuer, Grunderwerbsteuer, Einkommensteuer, Hundesteuer, Solidaritätszuschlag, Erbschaftsteuer.",
        solution: [
          { type: "list", items: [
            "Gemeinden: Gewerbesteuer, Hundesteuer",
            "Bund: Tabaksteuer, Solidaritätszuschlag",
            "Länder: Grunderwerbsteuer, Erbschaftsteuer",
            "Gemeinschaftsteuer: Einkommensteuer (42,5 % Bund, 42,5 % Länder, 15 % Gemeinden)"
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Erläutern Sie den Unterschied zwischen direkten und indirekten Steuern am Beispiel von Einkommensteuer und Umsatzsteuer.",
        solution: [
          { type: "p", text: "Einkommensteuer (direkt): Der Steuerpflichtige schuldet sie und trägt sie auch wirtschaftlich selbst. Steuerschuldner und Steuerträger sind identisch." },
          { type: "p", text: "Umsatzsteuer (indirekt): Steuerschuldner ist der Unternehmer, der die Umsatzsteuer an das Finanzamt abführt. Er wälzt sie aber über den Preis auf den Endverbraucher ab. Steuerschuldner und wirtschaftlicher Steuerträger fallen auseinander." }
        ]
      },
      {
        id: "ex3",
        prompt: "Ordnen Sie Gewerbesteuer und Grundsteuer in das Schema „Ertrag-/Substanzsteuer“ und „Personen-/Realsteuer“ ein und begründen Sie kurz.",
        solution: [
          { type: "p", text: "Gewerbesteuer: Ertragsteuer (sie besteuert den Gewerbeertrag, also einen tatsächlich erzielten Ertrag) und Realsteuer (sie knüpft an den Gewerbebetrieb als Objekt an, nicht an die persönlichen Verhältnisse des Inhabers)." },
          { type: "p", text: "Grundsteuer: Substanzsteuer bzw. „Soll-Ertragsteuer“ (sie wird unabhängig davon erhoben, ob das Grundstück tatsächlich einen Ertrag abwirft) und Realsteuer (sie knüpft an das Grundstück an)." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welcher Gebietskörperschaft steht das Aufkommen der Gewerbesteuer zu?", options: ["Dem Bund", "Den Ländern", "Den Gemeinden", "Der Europäischen Union"], correctIndex: 2, explanation: "Die Gewerbesteuer ist die wichtigste Gemeindesteuer. Daneben stehen den Gemeinden u. a. Grundsteuer, Hundesteuer und Vergnügungsteuer zu." },
      { id: "q2", question: "Wie wird das Aufkommen der Körperschaftsteuer verteilt?", options: ["100 % Bund", "50 % Bund, 50 % Länder", "42,5 % Bund, 42,5 % Länder, 15 % Gemeinden", "44 % Bund, 44 % Länder, 12 % Gemeinden"], correctIndex: 1, explanation: "Die Körperschaftsteuer ist eine Gemeinschaftsteuer, die je zur Hälfte Bund und Ländern zusteht. Die Aufteilung 42,5/42,5/15 gilt für die Einkommensteuer, 44/44/12 für die Kapitalertragsteuer." },
      { id: "q3", question: "Was kennzeichnet eine indirekte Steuer?", options: ["Sie wird nur indirekt vom Finanzamt kontrolliert", "Steuerschuldner und wirtschaftlicher Steuerträger fallen auseinander", "Sie wird ausschließlich von Gemeinden erhoben", "Sie wird nur auf ausländische Einkünfte und Vermögenswerte erhoben"], correctIndex: 1, explanation: "Bei indirekten Steuern (z. B. Umsatzsteuer) wälzt der Steuerschuldner die Steuer über den Preis auf einen anderen ab. Der Unternehmer schuldet sie, der Konsument trägt sie wirtschaftlich." },
      { id: "q4", question: "Welche Steuer ist eine Verkehrsteuer?", options: ["Grunderwerbsteuer", "Einkommensteuer", "Tabaksteuer", "Gewerbeertragsteuer"], correctIndex: 0, explanation: "Verkehrsteuern knüpfen an Rechtsvorgänge an, z. B. an den Erwerb eines Grundstücks (Grunderwerbsteuer) oder einen Umsatz (Umsatzsteuer). Die Tabaksteuer ist eine Verbrauchsteuer, Einkommen- und Gewerbesteuer sind Ertragsteuern." },
      { id: "q5", question: "Warum wird die Grundsteuer als „Soll-Ertragsteuer“ bezeichnet?", options: ["Weil sie nur auf Grundstücke mit laufenden Mieteinnahmen erhoben wird", "Weil sie nur bei einem Verkauf des Grundstücks fällig wird", "Weil sie nur vom tatsächlich erzielten Mietertrag abhängt", "Weil sie unabhängig von einem tatsächlichen Ertrag erhoben wird"], correctIndex: 3, explanation: "Substanzsteuern wie die Grundsteuer werden auf die Substanz (den Grundbesitz) erhoben – unabhängig davon, ob tatsächlich ein Ertrag erzielt wird. Man unterstellt nur, dass die Substanz einen Ertrag erzielen „soll“." },
      { id: "q6", question: "Was unterscheidet Personensteuern von Realsteuern?", options: ["Personensteuern berücksichtigen die persönlichen Verhältnisse des Steuerpflichtigen", "Realsteuern werden ausschließlich von natürlichen Personen mit Wohnsitz im Inland gezahlt", "Personensteuern stehen immer den Gemeinden zu", "Realsteuern sind stets indirekte Verbrauchsteuern"], correctIndex: 0, explanation: "Personen- bzw. Subjektsteuern (z. B. Einkommensteuer) berücksichtigen persönliche Merkmale wie Familienstand oder Kinder. Realsteuern (Gewerbe-, Grundsteuer) knüpfen an ein Objekt an und stehen den Gemeinden zu." },
      { id: "q7", question: "Welche Steuer wird seit dem 1.1.1998 nicht mehr erhoben?", options: ["Erbschaftsteuer", "Grundsteuer", "Vermögensteuer", "Kaffeesteuer"], correctIndex: 2, explanation: "Die Vermögensteuer ist rechtlich nicht abgeschafft, wird aber seit dem 1.1.1998 nicht mehr erhoben, nachdem das Bundesverfassungsgericht die damalige Bewertung beanstandet hatte." },
      { id: "yn1", type: "yesno", question: "Ist die Einkommensteuer eine reine Bundessteuer?", correctAnswer: false, reasons: ["Nein, sie ist eine Ländersteuer, weil sie von den Finanzämtern der Länder verwaltet wird.", "Ja, weil der Bund das alleinige Gesetzgebungsrecht für die Einkommensteuer besitzt.", "Nein, sie ist eine Gemeinschaftsteuer, deren Aufkommen Bund, Länder und Gemeinden teilen.", "Ja, weil die Einkommensteuer im Bundeshaushalt vollständig vereinnahmt wird."], correctReasonIndex: 2, explanation: "Die Einkommensteuer ist eine Gemeinschaftsteuer: Bund und Länder erhalten je 42,5 %, die Gemeinden 15 % (Art. 106 GG). Dass die Länderfinanzämter sie verwalten, macht sie nicht zur Ländersteuer – Verwaltungs- und Ertragshoheit sind zu unterscheiden." }
    ]
  },
  {
    id: "ubst-funktionen-grundsaetze",
    chapter: 1,
    order: 3,
    title: "Funktionen und Grundsätze der Besteuerung",
    icon: "⚖️",
    summary: "Fiskal- und Ordnungsfunktion, Besteuerungsgrundsätze, Steuergerechtigkeit (Allgemeinheit, Gleichmäßigkeit, Leistungsfähigkeit), Einfachheit und Neutralität.",
    explanation: [
      { type: "p", text: "Die Besteuerung hat zwei Funktionen, die Orientierung für Besteuerungsgrundsätze und Rechtsetzung geben:" },
      { type: "list", items: [
        "Fiskalfunktion: Erzielung von Einnahmen in ausreichender Höhe – mit Folgen für Steuerlastquote, Steuerlastverteilung („Steuergerechtigkeit“) und Steueraufkommensaufteilung.",
        "Ordnungsfunktion: Setzung adäquater steuerlicher Rahmenbedingungen – einerseits Sicherstellung von (Entscheidungs-)Neutralität, andererseits gezielte Steuerinterventionen."
      ]},
      { type: "p", text: "Steuerinterventionen können als objektbezogene Lenkungsfunktion (Förderung erwünschter bzw. Erschwerung unerwünschter Aktivitäten, z. B. Tabaksteuer) oder als subjektbezogene (Um-)Verteilungsfunktion (Steuerminder- bzw. -mehrbelastungen, Transfers oder Zusatzabgaben) wirken." },
      { type: "p", text: "Besteuerungsgrundsätze sind Kriterien, mit denen bestehende und geplante Steuersysteme und -regeln beurteilt werden:" },
      { type: "list", items: [
        "Steuergerechtigkeit (Fiskalfunktion): Allgemeinheit, Gleichmäßigkeit, Leistungsfähigkeit, (Sozialstaatlichkeit)",
        "Verwaltungsökonomische Effizienz: Einfachheit und Praktikabilität, Durchsetzbarkeit (kein strukturelles Vollzugsdefizit), Billigkeit und Bequemlichkeit für Steuerpflichtige und Fiskus, Nachprüfbarkeit und Transparenz, Zeitnähe",
        "Rechtsstaatlichkeit: Gesetzmäßigkeit (Tatbestandsbestimmtheit, Legalität, keine Steuervereinbarungen), Rechtssicherheit (Rückwirkungsverbot, Analogieverbot), Übermaßverbot, Rechtsschutz (Recht auf Gehör, Steuergeheimnis)",
        "Ordnungsfunktion: Neutralität (Vermeidung steuerbedingter Verzerrungen), Lenkungseignung (z. B. Flexibilität, keine starre Nachfrage), Eignung für Umverteilung, internationale Wettbewerbsfähigkeit"
      ]},
      { type: "p", text: "Steuergerechtigkeit ist umso mehr verwirklicht, je mehr folgenden Kriterien Rechnung getragen wird:" },
      { type: "list", items: [
        "Allgemeinheit: Die Steuererhebung hängt nicht von außerökonomischen Merkmalen wie Herkunft, Religion oder Berufsstand ab (ethisch-sozialer Besteuerungsgrundsatz).",
        "Gleichmäßigkeit: Wirtschaftlich gleiche Sachverhalte sind gleich zu behandeln; willkürliche Ungleichbehandlung ist verboten.",
        "Leistungsfähigkeit: Offen ist, wessen Leistungsfähigkeit gemessen wird (Person, Ehepaar, Familie), womit (Einkommen, Vermögen, Konsum; objektive vs. subjektive Leistungsfähigkeit, z. B. Markteinkommen vs. disponibles Einkommen) und wie hoch besteuert wird (linearer oder progressiver Tarif)."
      ]},
      { type: "p", text: "Die Einkommensteuer verteilt stark um: Nach der Lohn- und Einkommensteuerstatistik 2022 erzielten die rund 1,1 % Steuerpflichtigen mit Einkünften ab 250.000 € etwa 13,2 % der Einkünfte, zahlten aber rund 25,1 % der Einkommensteuer. Die 21,9 % mit Einkünften unter 15.000 € zahlten nur 0,4 % der Steuer." },
      { type: "p", text: "Zwischen den Grundsätzen bestehen Zielkonflikte – vor allem zwischen Steuergerechtigkeit (möglichst genaue Erfassung des Einzelfalls) und Einfachheit bzw. Effizienz (Pauschalierungen, Typisierungen). Neutralität bedeutet, dass die Besteuerung wirtschaftliche Entscheidungen (z. B. Rechtsform, Finanzierung, Investition) nicht verzerren soll: Die Rangfolge der Alternativen vor Steuern soll auch nach Steuern gelten." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Ordnen Sie zu, ob jeweils die Fiskalfunktion, die Lenkungsfunktion oder die Umverteilungsfunktion im Vordergrund steht: (a) Erhöhung der Tabaksteuer, um das Rauchen einzudämmen, (b) progressiver Einkommensteuertarif, (c) Anhebung der Umsatzsteuer zur Haushaltssanierung.",
        solution: [
          { type: "list", items: [
            "(a) Lenkungsfunktion (objektbezogen): Ein unerwünschtes Verhalten soll erschwert werden.",
            "(b) (Um-)Verteilungsfunktion (subjektbezogen): Höhere Einkommen werden prozentual stärker belastet.",
            "(c) Fiskalfunktion: Es geht primär um zusätzliche Einnahmen."
          ]}
        ]
      },
      {
        id: "ex2",
        prompt: "Berechnen Sie anhand der Einkommensteuerstatistik 2022, wie viel Prozent der Einkünfte bzw. der Einkommensteuer auf die Steuerpflichtigen mit Einkünften ab 125.000 € entfielen (Gruppe 125–250 Tsd. €: 4,1 % der Pflichtigen, 14,1 % der Einkünfte, 20,1 % der Steuer; Gruppe ab 250 Tsd. €: 1,1 %, 13,2 %, 25,1 %). Was sagt das über die Umverteilung aus?",
        solution: [
          { type: "p", text: "Anteil an den Steuerpflichtigen: 4,1 % + 1,1 % = 5,2 %." },
          { type: "p", text: "Anteil an den Einkünften: 14,1 % + 13,2 % = 27,3 %." },
          { type: "p", text: "Anteil an der Einkommensteuer: 20,1 % + 25,1 % = 45,2 %." },
          { type: "p", text: "Rund 5 % der Steuerpflichtigen erzielen gut ein Viertel der Einkünfte, zahlen aber fast die Hälfte der Einkommensteuer. Der progressive Tarif verteilt also deutlich von hohen zu niedrigen Einkommen um." }
        ]
      },
      {
        id: "ex3",
        prompt: "Erläutern Sie den Zielkonflikt zwischen Steuergerechtigkeit und Einfachheit am Beispiel der Entfernungspauschale (pauschaler Betrag je Entfernungskilometer zwischen Wohnung und erster Tätigkeitsstätte).",
        solution: [
          { type: "p", text: "Einfachheit: Die Pauschale gilt unabhängig vom Verkehrsmittel und von den tatsächlichen Kosten. Es müssen keine Belege gesammelt und geprüft werden – das spart Aufwand bei Steuerpflichtigen und Finanzverwaltung." },
          { type: "p", text: "Gerechtigkeit: Die tatsächliche Belastung wird nur ungenau abgebildet. Wer mit einem teuren Auto fährt, hat höhere Kosten als die Pauschale; wer mit dem Fahrrad fährt, hat kaum Kosten, bekommt aber denselben Abzug. Wirtschaftlich ungleiche Sachverhalte werden also gleich behandelt." }
        ]
      },
      {
        id: "ex4",
        prompt: "Was bedeutet „Neutralität der Besteuerung“? Erläutern Sie an einem einfachen Beispiel mit zwei Investitionsalternativen, wann die Besteuerung nicht neutral ist.",
        solution: [
          { type: "p", text: "Neutral ist eine Besteuerung, wenn sie die Rangfolge von Handlungsalternativen nicht verändert – die beste Alternative vor Steuern ist auch nach Steuern die beste." },
          { type: "p", text: "Beispiel: Investition A bringt vor Steuern 10 % Rendite, Investition B 8 %. Wird A mit 50 % besteuert, B aber steuerfrei gestellt, bringt A nach Steuern nur 5 %, B weiterhin 8 %. Die Besteuerung kehrt die Rangfolge um und verzerrt die Entscheidung – sie ist nicht neutral." }
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Welche Funktion der Besteuerung zielt auf die Erzielung ausreichender Einnahmen?", options: ["Ordnungsfunktion", "Lenkungsfunktion", "Fiskalfunktion", "Umverteilungsfunktion"], correctIndex: 2, explanation: "Die Fiskalfunktion dient der Einnahmenerzielung. Lenkung und Umverteilung sind Formen der Steuerintervention im Rahmen der Ordnungsfunktion." },
      { id: "q2", question: "Was besagt der Grundsatz der Gleichmäßigkeit?", options: ["Alle zahlen den gleichen absoluten Steuerbetrag", "Wirtschaftlich gleiche Sachverhalte sind gleich zu besteuern", "Alle Steuerarten müssen den gleichen Steuersatz und Freibetrag haben", "Steuern sind gleichmäßig über das Jahr zu verteilen"], correctIndex: 1, explanation: "Gleichmäßigkeit verlangt die Gleichbehandlung wirtschaftlich gleicher Sachverhalte und verbietet willkürliche Ungleichbehandlung. Gleich hohe Beträge oder Steuersätze sind damit nicht gemeint." },
      { id: "q3", question: "Welches Kriterium gehört zum Grundsatz der Allgemeinheit?", options: ["Die Steuer hängt nicht von Herkunft, Religion oder Berufsstand ab", "Die Steuer muss für alle Bürger gleich hoch sein", "Steuergesetze müssen für die Allgemeinheit verständlich formuliert sein", "Steuern dürfen nur allgemeine Staatsausgaben finanzieren"], correctIndex: 0, explanation: "Allgemeinheit bedeutet, dass die Steuererhebung nicht an außerökonomische Merkmale wie Herkunft, Religion oder Berufsstand anknüpft. Es ist ein ethisch-sozialer Besteuerungsgrundsatz." },
      { id: "q4", question: "Welcher Besteuerungsgrundsatz gehört zur Rechtsstaatlichkeit?", options: ["Neutralität", "Lenkungseignung", "Leistungsfähigkeit", "Analogieverbot"], correctIndex: 3, explanation: "Das Analogieverbot gehört zur Rechtssicherheit und damit zur Rechtsstaatlichkeit: Steuerpflichten dürfen nicht im Wege der Analogie über den Gesetzeswortlaut hinaus begründet werden. Leistungsfähigkeit gehört zur Steuergerechtigkeit, Neutralität und Lenkungseignung zur Ordnungsfunktion." },
      { id: "q5", question: "Eine Besteuerung ist neutral, wenn …", options: ["… alle Steuerpflichtigen den gleichen Betrag zahlen", "… sie die Rangfolge von Handlungsalternativen nicht verändert", "… das gesamte Steueraufkommen von Jahr zu Jahr nominal konstant bleibt", "… sie weder Bund noch Länder bevorzugt"], correctIndex: 1, explanation: "Entscheidungsneutralität bedeutet, dass die Besteuerung wirtschaftliche Entscheidungen nicht verzerrt: Die vor Steuern vorteilhafteste Alternative bleibt auch nach Steuern die vorteilhafteste." },
      { id: "q6", question: "Was ist ein Beispiel für die objektbezogene Lenkungsfunktion?", options: ["Progressiver Einkommensteuertarif", "Grundfreibetrag zur Sicherung des Existenzminimums", "Hohe Tabaksteuer zur Eindämmung des Rauchens", "Aufteilung der Umsatzsteuer zwischen Bund und Ländern"], correctIndex: 2, explanation: "Lenkungssteuern sollen erwünschte Aktivitäten fördern bzw. unerwünschte erschweren. Die Tabaksteuer verteuert das Rauchen. Der progressive Tarif und der Grundfreibetrag sind dagegen subjektbezogen (Verteilung, Existenzminimum)." },
      { id: "q7", question: "Welcher Zielkonflikt besteht typischerweise zwischen den Besteuerungsgrundsätzen?", options: ["Zwischen Allgemeinheit und Analogieverbot", "Zwischen Steuergerechtigkeit und Einfachheit", "Zwischen Fiskalfunktion und Steuergeheimnis", "Zwischen Rückwirkungsverbot und Rechtsschutz"], correctIndex: 1, explanation: "Je genauer der Einzelfall erfasst wird (Gerechtigkeit), desto komplizierter wird das Recht. Pauschalierungen vereinfachen, behandeln aber ungleiche Fälle gleich." },
      { id: "q8", question: "Welche Aussage zur Umverteilung durch die Einkommensteuer (Statistik 2022) trifft zu?", options: ["Die Gruppe ab 250 Tsd. € trägt etwa so viel Steuer, wie es ihrem Einkünfteanteil entspricht", "Die Gruppe unter 15 Tsd. € zahlt rund ein Fünftel der Steuer", "Die Gruppe ab 250 Tsd. € zahlt rund ein Viertel der Einkommensteuer", "Alle Gruppen zahlen etwa denselben Durchschnittssteuersatz"], correctIndex: 2, explanation: "Die rund 1,1 % Steuerpflichtigen mit Einkünften ab 250.000 € erzielen 13,2 % der Einkünfte, zahlen aber 25,1 % der Einkommensteuer. Die Gruppe unter 15.000 € zahlt nur 0,4 %." },
      { id: "yn1", type: "yesno", question: "Ist eine Steuer, die ein unerwünschtes Verhalten erfolgreich vollständig verhindert, unter fiskalischen Gesichtspunkten ideal?", correctAnswer: false, reasons: ["Ja, denn Lenkungssteuern sollen immer zugleich ein hohes Aufkommen sichern.", "Ja, denn der Staat spart dadurch Folgekosten, die stets höher sind als jedes Steueraufkommen.", "Nein, denn Lenkungssteuern sind nach dem Grundgesetz grundsätzlich verboten.", "Nein, denn wenn das Verhalten ganz unterbleibt, erzielt die Steuer kein Aufkommen."], correctReasonIndex: 3, explanation: "Lenkungs- und Fiskalfunktion stehen im Konflikt: Je erfolgreicher die Lenkung, desto geringer die Bemessungsgrundlage und damit das Aufkommen. Eine Steuer, die ihr Objekt vollständig verdrängt, bringt keine Einnahmen. Lenkungssteuern sind zulässig." }
    ]
  },
  {
    id: "ubst-rueckwirkung",
    chapter: 1,
    order: 4,
    title: "Rückwirkung von Steuergesetzen",
    icon: "⏪",
    summary: "Echte und unechte Rückwirkung, Vertrauensschutz und das Beispiel der Verlängerung der Spekulationsfrist für Immobilien 1999.",
    explanation: [
      { type: "p", text: "Das Rückwirkungsverbot gehört zur Rechtssicherheit und damit zum Grundsatz der Rechtsstaatlichkeit. Bürger müssen sich darauf verlassen können, dass abgeschlossene Sachverhalte nicht nachträglich steuerlich schlechter behandelt werden." },
      { type: "p", text: "Bei der Änderung von Steuergesetzen unterscheidet man drei Arten von Sachverhalten:" },
      { type: "list", items: [
        "Beendete Altverträge (abgeschlossene Sachverhalte): Eine Wirkung „von Anfang an“ (ex tunc) wäre eine echte Rückwirkung – grundsätzlich unzulässig (Vertrauensschutz für den Bürger).",
        "Laufende Altverträge (noch nicht abgeschlossene Sachverhalte): Die Zuordnung ist strittig; meist spricht man von unechter Rückwirkung (tatbestandliche Rückanknüpfung) – grundsätzlich zulässig, aber Bestandsschutz und Verhältnismäßigkeit sind abzuwägen.",
        "Neuverträge (künftige Sachverhalte): Wirkung nur für die Zukunft (ex nunc) – keine Rückwirkung, volle Handlungsflexibilität für den Staat."
      ]},
      { type: "p", text: "Es besteht also ein Spannungsfeld: Vertrauens- bzw. Bestandsschutz für die Bürger einerseits und Handlungsflexibilität des Staates andererseits." },
      { type: "p", text: "Beispiel: Zum 1.1.1999 wurde die Veräußerungsfrist für privat gehaltene Immobilien (§ 23 Abs. 1 S. 1 Nr. 1 EStG) von 2 auf 10 Jahre verlängert – ohne Übergangsregelung. Damit wurden auch Grundstücke erfasst, die schon vor 1999 erworben worden waren. Bei Grundstücken, deren alte Zweijahresfrist bereits abgelaufen war, war ein Wertzuwachs eigentlich schon „steuerfrei erdient“." },
      { type: "p", text: "Das Bundesverfassungsgericht hat 2010 (2 BvL 14/02 u. a.) entschieden, dass die Neuregelung insoweit verfassungswidrig ist, als Wertsteigerungen besteuert werden, die bis zur Verkündung des Gesetzes entstanden sind und nach altem Recht bereits steuerfrei hätten realisiert werden können. Zulässig ist nur die Besteuerung der Wertsteigerung ab diesem Zeitpunkt." }
    ],
    exercises: [
      {
        id: "ex1",
        prompt: "Mitte 1996 erwirbt ein privater Investor ein unbebautes Grundstück für 100. Veräußerungsgewinne sind steuerfrei, wenn er das Grundstück länger als 2 Jahre hält. Zum 1.1.1999 wird die Frist ohne Übergangsregelung auf 10 Jahre verlängert. Mitte 1999 verkauft er das Grundstück für 135. Wertentwicklung: Ende 1996: 110, Ende 1997: 140, Mitte 1998: 145, Ende 1998: 150. Welche steuerlichen Folgen ergeben sich nach dem Gesetzeswortlaut, wie beurteilen Sie das und welche Lösung schlagen Sie vor?",
        solution: [
          { type: "p", text: "Nach dem Wortlaut des neuen Rechts: Der Verkauf Mitte 1999 liegt innerhalb der neuen 10-Jahres-Frist. Der gesamte Veräußerungsgewinn wäre steuerpflichtig:" },
          { type: "formula", tex: "135 - 100 = 35" },
          { type: "p", text: "Beurteilung: Die alte Zweijahresfrist lief bereits Mitte 1998 ab. Ab diesem Zeitpunkt hatte der Investor eine sichere Rechtsposition – er hätte das Grundstück steuerfrei verkaufen können. Die Besteuerung der bis dahin entstandenen Wertsteigerung greift in eine bereits gesicherte Position ein und verletzt den Vertrauensschutz (der Sache nach eine echte Rückwirkung)." },
          { type: "p", text: "Lösungsvorschlag: Nur die Wertsteigerung nach dem Inkrafttreten der Neuregelung wird besteuert. Als Ausgangswert dient der Wert zum Stichtag (Ende 1998: 150) statt der Anschaffungskosten:" },
          { type: "formula", tex: "135 - 150 = -15" },
          { type: "p", text: "Es entsteht kein steuerpflichtiger Gewinn. Diese Lösung entspricht dem Grundgedanken der BVerfG-Entscheidung von 2010: Bereits steuerfrei erdiente Wertzuwächse bleiben steuerfrei. Nur künftige Wertsteigerungen werden erfasst." }
        ]
      },
      {
        id: "ex2",
        prompt: "Ordnen Sie zu, ob echte, unechte oder keine Rückwirkung vorliegt: (a) Ein im März 2027 verkündetes Gesetz erhöht den Steuersatz für den gesamten Veranlagungszeitraum 2026. (b) Ein im März 2027 verkündetes Gesetz erhöht den Steuersatz für den gesamten Veranlagungszeitraum 2027. (c) Ein Gesetz erhöht den Steuersatz ab dem Veranlagungszeitraum 2028.",
        solution: [
          { type: "list", items: [
            "(a) Echte Rückwirkung: Der Veranlagungszeitraum 2026 ist abgeschlossen. Die Steuer ist mit Ablauf des 31.12.2026 entstanden. Das ist grundsätzlich unzulässig.",
            "(b) Unechte Rückwirkung: Der Veranlagungszeitraum 2027 läuft noch. Die Steuer entsteht erst am 31.12.2027. Grundsätzlich zulässig, aber Vertrauensschutz ist abzuwägen.",
            "(c) Keine Rückwirkung: Das Gesetz wirkt nur für künftige Sachverhalte (ex nunc)."
          ]}
        ]
      }
    ],
    quiz: [
      { id: "q1", question: "Wann liegt eine echte Rückwirkung vor?", options: ["Wenn ein Gesetz nur künftige Sachverhalte regelt", "Wenn ein Gesetz bereits abgeschlossene Sachverhalte nachträglich ändert", "Wenn ein Gesetz rückwirkend begünstigend wirkt", "Wenn ein Gesetz erst mehrere Jahre nach seiner Verkündung im Bundesgesetzblatt in Kraft tritt"], correctIndex: 1, explanation: "Eine echte Rückwirkung (Rückbewirkung von Rechtsfolgen) liegt vor, wenn ein Gesetz nachträglich in bereits abgeschlossene Sachverhalte eingreift (Wirkung ex tunc). Sie ist grundsätzlich unzulässig." },
      { id: "q2", question: "Wie ist eine unechte Rückwirkung grundsätzlich zu beurteilen?", options: ["Stets verfassungswidrig", "Nur mit Zustimmung des Bundesrates und des Bundesverfassungsgerichts zulässig", "Nur bei Steuersenkungen zulässig", "Grundsätzlich zulässig, aber Vertrauensschutz ist abzuwägen"], correctIndex: 3, explanation: "Bei der unechten Rückwirkung wirkt das Gesetz auf noch nicht abgeschlossene Sachverhalte ein. Sie ist grundsätzlich zulässig, muss aber verhältnismäßig sein und schutzwürdiges Vertrauen berücksichtigen." },
      { id: "q3", question: "Was bedeutet „ex nunc“?", options: ["Wirkung von Anfang an", "Wirkung nur für die Zukunft", "Wirkung nur für Altverträge", "Wirkung ohne gesetzliche Grundlage"], correctIndex: 1, explanation: "Ex nunc heißt „von jetzt an“ – die Änderung wirkt nur für die Zukunft. Ex tunc („von damals an“) bedeutet Wirkung von Anfang an." },
      { id: "q4", question: "Wessen Interesse wird durch das Rückwirkungsverbot vor allem geschützt?", options: ["Die Handlungsflexibilität des Staates", "Das Interesse der Gemeinden an hohen und planbaren Steuereinnahmen", "Das Vertrauen der Bürger in die bestehende Rechtslage", "Das Steuergeheimnis der Finanzverwaltung"], correctIndex: 2, explanation: "Das Rückwirkungsverbot schützt das Vertrauen der Bürger darauf, dass ihre Dispositionen nach der geltenden Rechtslage beurteilt werden. Dem steht die Handlungsflexibilität des Staates gegenüber." },
      { id: "q5", question: "Zum 1.1.1999 wurde die Veräußerungsfrist für private Immobilien verlängert. Von wie vielen auf wie viele Jahre?", options: ["Von 1 auf 5 Jahre", "Von 2 auf 10 Jahre", "Von 5 auf 10 Jahre", "Von 2 auf 5 Jahre"], correctIndex: 1, explanation: "Mit dem Steuerentlastungsgesetz 1999/2000/2002 wurde die Frist des § 23 Abs. 1 S. 1 Nr. 1 EStG von 2 auf 10 Jahre verlängert – ohne Übergangsregelung." },
      { id: "q6", question: "Zu welchem Besteuerungsgrundsatz gehört das Rückwirkungsverbot?", options: ["Neutralität", "Rechtssicherheit (Rechtsstaatlichkeit)", "Verwaltungsökonomische Effizienz (Praktikabilität)", "Leistungsfähigkeit"], correctIndex: 1, explanation: "Das Rückwirkungsverbot ist neben dem Analogieverbot Teil der Rechtssicherheit und gehört damit zum Grundsatz der Rechtsstaatlichkeit." },
      { id: "yn1", type: "yesno", question: "Durfte der Wertzuwachs eines 1996 erworbenen Grundstücks, dessen alte Zweijahresfrist 1998 abgelaufen war, nach der Fristverlängerung 1999 vollständig besteuert werden?", correctAnswer: false, reasons: ["Ja, denn der Verkauf fand nach dem Inkrafttreten statt; maßgeblich ist allein der Zeitpunkt der Veräußerung.", "Ja, denn private Veräußerungsgewinne sind stets voll steuerpflichtig, unabhängig von einer Frist.", "Nein, denn die bis dahin steuerfrei erdienten Wertzuwächse genießen Vertrauensschutz.", "Nein, denn Grundstücke im Privatvermögen dürfen überhaupt nicht besteuert werden."], correctReasonIndex: 2, explanation: "Das BVerfG hat 2010 entschieden, dass Wertsteigerungen, die nach altem Recht bereits steuerfrei realisiert werden konnten, nicht nachträglich besteuert werden dürfen. Nur der Wertzuwachs nach Verkündung des Gesetzes darf erfasst werden." }
    ]
  }
];
