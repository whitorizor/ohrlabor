# Ohrlabor

![Ein virtueller Kopf mit orangefarbenem Headset und dasselbe Ohr in zwei unterschiedlich hohen Polstern](ohrlabor.svg)

**I wollt ma eigentlich nur a kabelloses Headset kaufen.** Das alte Sennheiser PC 363D saß so gut, dass erst das Kabel beim Aufstehen daran erinnert hat, dass es noch auf dem Kopf war.

Dann kam die Frage, warum ein breiterer Polster trotzdem zwickt. Das Maßband lieferte einen Hinweis. Beim Sennheiser waren innen 70 mm Platz nach oben, beim MMX 130 Wireless nur 60 mm. Zehn Millimeter mehr Breite helfen da wenig, außer man montiert seine Ohren quer.

Aus „Mach ma bitte a Tabelle“ wurde mit ChatGPT und Codex eine virtuelle Anprobe. Jetzt hat der Kollege oben einen verstellbaren Schädel, eine Heatmap fürs Ohrlapperl und immer noch kein Gehalt.

## In einer Minute ausprobieren

1. **[ZIP herunterladen](https://github.com/whitorizor/ohrlabor/archive/refs/heads/main.zip)** und vollständig entpacken. Lass die Dateien im selben Ordner.
2. **`index.html`** im Browser öffnen. Alles läuft lokal, ohne Installation, Anmeldung oder Webcam.
3. Das **PC 363D** auswählen und auf **Muschel** wechseln. Ändere unter **Sitz** die Höhe von **70 auf 60 mm**. Lass die Breite gleich und beobachte den oberen Ohrrand und das Ohrläppchen.
4. Über **Tabelle → Mit Innenmaßen** die vier gemessenen Modelle auswählen. Mit **Auswahl in 3D** geht es zurück. Über **Direktvergleich** siehst du zwei Modelle nebeneinander.

## Was dir die Farben sagen

Die Heatmap zeigt für jeden Punkt am virtuellen Ohr den kleineren Abstand zur Polsterinnenwand oder zur Treiberabdeckung. Blau bedeutet Platz, Gelb wird knapp. Orange und Rot zeigen Kontakt oder eine rechnerische Überschneidung. **Die Farben zeigen Millimeter.** Wie sich weicher Schaumstoff, Brillenbügel oder acht Stunden Tragezeit auswirken, lässt sich daraus allein nicht ableiten.

| Handmessung an je einem Exemplar | Innenhöhe × Innenbreite |
| --- | ---: |
| Sennheiser PC 363D | 70 × 40 mm |
| beyerdynamic MMX 130 Wireless | 60 × 50 mm |
| beyerdynamic MMX 230 Wireless | 60 × 45 mm |
| Turtle Beach Atlas Air | 60 × 55 mm |

Die übrigen **15 Modelle** starten mit **62 × 42 mm** als Beispiel. Die Innentiefe startet bei allen mit **23 mm**. Ersetze die Beispiele durch deine Messungen, bevor du die Rangliste interpretierst. Wenn du die Bügelkraft kennst, kannst du sie in Newton eingeben. Die beiden Pfeile stellen dieselbe Messung dar. Der Druck an einer bestimmten Stelle ist daraus nicht bestimmbar.

## Unter der Haube

- [3D-Anprobe](index.html) mit Kunstkopf, Ohrfenster, Querschnitt und beweglichen Muscheln
- [Vergleich](Headset-Vergleich.html) mit 19 Modellen und 13 Merkmalen
- [Quellen und Messanleitung](hinweise.html) mit Produktlinks und Hinweisen zum Datenschutz
- [Eigene Vorschaugrafiken](vorschau.js) und [lokaler Funktionstest](test.cjs) mit `node test.cjs` ab Node.js 20

Die GitHub-Fassung zeigt selbst gezeichnete Illustrationen und vereinfachte 3D-Modelle. Sie unterscheidet sich bei Bildern und Messdaten vom Prototyp im Film. Die Ansichten sind keine maßhaltigen Kopien der Produkte. Das Ohrlabor ist ein unabhängiges Experiment. Die Modellnamen dienen der Zuordnung.

Deine Änderungen bleiben in der offenen Ansicht. Beim Neuladen gehen eigene Maße verloren. Die Modellauswahl kann im Link hinter dem Zeichen `#` stehen. Erst ein Klick auf eine externe Quelle öffnet eine andere Website.
