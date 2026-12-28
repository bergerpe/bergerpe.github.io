---
layout: ../../layouts/Page.astro
page: atlas
title: UKW Atlas OE
description: Welche Relais gehen an deinem Standort, und wie weit kommst du direkt auf 2 m und 70 cm? Karte für Österreich, gerechnet mit dem Longley-Rice-Modell und verglichen mit echten APRS-Paketen.
---

<span class="label">Projekt · Online</span>

# UKW Atlas OE

Du stehst am Gipfel, das Handfunkgerät in der Hand. Welches Relais geht hier? Und kommst du direkt bis ins Tal zu
deiner Funkfreundin? Der **UKW Atlas OE** gibt darauf eine Antwort, für jeden Punkt in Österreich und bis 50 km hinter
der Grenze.

Er läuft im Browser, am besten am Handy, ohne Anmeldung und ohne Werbung. Wenn du die Karten vorher lädst, geht er auch
dort, wo es kein Netz gibt.

<a class="button primary" href="https://ukw.oe2pdr.org">UKW Atlas OE öffnen</a>
<a class="button secondary" href="https://github.com/bergerpe/ukw-atlas">Quellcode auf GitHub</a>

<figure class="bilder">
<div>
<img src="/bilder/ukw-atlas/relais.webp" width="780" height="1720" alt="Karte von Innsbruck mit Linien zu sechs erreichbaren Relaisstandorten, darunter die Liste mit Frequenzen" loading="lazy">
<img src="/bilder/ukw-atlas/ausbreitung.webp" width="780" height="1720" alt="Karte rund um den Schafberg, eingefärbt nach der Reichweite vom Gipfel" loading="lazy">
<img src="/bilder/ukw-atlas/link-profil.webp" width="780" height="1720" alt="Geländeschnitt vom Schafberg 24 km nach Westen mit Sichtlinie und Fresnelzone" loading="lazy">
</div>
<figcaption>Relais in Innsbruck, Ausbreitung vom Schafberg, Geländeschnitt vom Schafberg nach Westen. Karte: © OpenStreetMap-Mitwirkende, Gelände © BEV (CC BY 4.0), ESA WorldCover, Copernicus. Relais: ÖVSV (CC BY 4.0).</figcaption>
</figure>

## Was du damit machen kannst

- **Relais finden:** Tippe auf die Karte oder nimm deinen Standort. Du siehst, welche Relais dort gehen, mit
  Frequenz, Ablage, Ton und Betriebsart. Enthalten sind die aktiven österreichischen Sprachrelais auf 2 m und 70 cm an 128 Standorten.
- **Die eigene Ausbreitung sehen:** Wähle dein QTH oder einen SOTA-Gipfel, und die Karte färbt sich dort ein, wo man dich
  hören sollte. Das rechnet dein Gerät selbst, bis 100 km weit.
- **Eine Strecke genau anschauen:** Das Link-Profil zeigt das Gelände zwischen zwei Punkten, die Sichtlinie und die
  Fresnelzone.
- **Ohne Netz arbeiten:** Einmal 272 MB laden, am besten im WLAN, dann ist ganz Österreich am Gerät.

Du sagst nur noch, womit du funkst: Handfunkgerät, Handfunkgerät mit besserer Antenne, Auto oder Dachantenne.

## Wie die Idee entstanden ist

Angefangen hat alles mit [APRS](/aprs/). Ich wollte wissen, wie voll der Kanal 144,800 MHz bei uns wirklich ist. Dafür musste
ich nachrechnen, wer in unseren Bergen wen überhaupt hören kann. So entstand ein Geländemodell für ganz Österreich, und das
passt genauso gut auf Relais und Direktverbindungen: 144,8 MHz und die 2-m-Relais verhalten sich gleich.

Der schönste Nebeneffekt: APRS liefert die Prüfung gleich mit. Jedes direkt gehörte Paket ist eine echte Funkstrecke, bei
der wir beide Enden kennen. [Mehr dazu weiter unten.](#stimmt-das-auch)

## So wird die Ausbreitung berechnet

### 1. Das Gelände

In den Alpen entscheidet der Berg, nicht der Kilometer. Darum steht am Anfang ein möglichst genaues Gelände: in Österreich der
Laserscan des Bundesamts für Eich- und Vermessungswesen, dahinter das europäische Höhenmodell Copernicus GLO-30. Gerechnet
wird mit einem Höhenwert alle 24 m. Schmale Grate müssen im Modell bleiben, sonst funkt man rechnerisch
durch den Berg.

### 2. Der Schnitt durch die Landschaft

Für jeden Punkt der Karte schneidet das Programm das Gelände zwischen Sender und Empfänger auf, wie mit einem Messer durch
eine Torte. Das macht es für jedes Relais bis 160 km im Umkreis, mit einem Punkt alle 50 Meter. Zwei Dinge zählen dabei
besonders:

- **Die Sichtlinie.** Sie hängt durch, weil die Erde gekrümmt ist. Die Luft biegt Funkwellen ein wenig mit, deshalb rechnet man
  mit einer etwas größeren Erde (Faktor 4/3).
- **Die Fresnelzone.** Eine Funkwelle braucht Platz rund um die Sichtlinie. Auf 2 m sind das in der Mitte einer 25 km langen
  Strecke gut 110 m nach jeder Seite. Ragt ein Hügel hinein, wird das Signal schwächer, auch wenn du die Gegenstation noch
  siehst.

### 3. Das Modell: ITM, auch Longley-Rice genannt

Aus dem Schnitt berechnet das **Irregular Terrain Model** (ITM), wie viel vom Signal unterwegs verloren geht. Anita Longley und
Phil Rice haben es in den 1960er-Jahren in Boulder, Colorado, entwickelt. Es ist alt, aber bewährt, frei verfügbar und bis
heute weit verbreitet. Gedacht ist es für 20 MHz bis 20 GHz.

Das Ergebnis ist die **Streckendämpfung** in Dezibel. Sie besteht aus zwei Teilen:

- **Freiraumdämpfung:** Das Signal verteilt sich mit der Entfernung auf eine immer größere Fläche. Doppelte Entfernung kostet
  6 dB. Auf 2 m sind es bei 25 km rund 104 dB.
- **Zuschlag für das Gelände:** Was dazukommt, hängt davon ab, wie die beiden Enden zueinander liegen.

| Lage | Was das Modell rechnet |
|---|---|
| **Freie Sicht** | Direktes Signal und Reflexion am Boden, die sich verstärken oder schwächen |
| **Hinter dem Hindernis** | Beugung: Die Welle knickt an der Kante ab und kommt geschwächt dahinter an |
| **Sehr weit weg** | Streuung in der Lufthülle, für unsere Leistungen meist zu schwach |

Die Beugung erklärt, was viele überrascht: **Auch ohne Sicht geht oft etwas.** Im dritten Bild oben verdeckt ein Hügel
kurz vor dem Ziel die Sicht vom Schafberg. Das Gelände kostet auf diesen 24 km rund 30 dB zusätzlich, und trotzdem bleibt ein
schwaches Signal übrig. Auf 2 m klappt das besser als auf 70 cm, weil sich längere Wellen stärker beugen.

### 4. Von Dezibel zu „stark, mittel, schwach“

Mit der Dämpfung allein kann im Feld niemand etwas anfangen. Der Atlas übersetzt sie deshalb in drei Stufen. Für
eine Station am Auto oder am Dach gilt:

| Stufe | Dämpfung bis | Etwa am S-Meter |
|---|---|---|
| **stark** | 115 dB | ab S9+10 |
| **mittel** | 130 dB | S8 bis S9 |
| **schwach** | 145 dB | S5 bis S7, oft nur an der richtigen Stelle |

Ein Handfunkgerät mit Aufsteckantenne muss mit 10 dB weniger auskommen. Dieser Abzug und die S-Werte sind geschätzt, nicht gemessen.

<details>
<summary>Für Genaue: Annahmen und Technik</summary>

- **ITM:** Punkt-zu-Punkt-Modus, Median für Zeit, Ort und Situation (je 50 %), vertikale Polarisation, gemäßigtes
  Kontinentalklima, durchschnittlicher Boden (Dielektrizitätszahl 15, Leitfähigkeit 0,005 S/m).
- **Rechenkern:** Das Modell der NTIA ist nach Rust übertragen. Bei 60.000 zufälligen Geländeschnitten stimmt es mit dem Original
  bis auf 2·10⁻¹² dB überein. Derselbe Kern läuft als WebAssembly in deinem Browser.
- **Antennenhöhen:** Handfunkgerät und Auto 1,5 m, bessere Portabelantenne 3 m, Dach 10 m. Bei den meisten Relais fehlt die
  Höhe in der Datenbank, dort sind 10 m angenommen.
- **Leistung:** Für alle Relais dieselbe, weil die echte nicht veröffentlicht ist.
- **Eigene Ausbreitung:** Am Gerät wird mit einem Höhenwert alle 51 m gerechnet. Verglichen mit dem feinen Gelände kommt
  an 94 % der geprüften Punkte dieselbe Stufe heraus.
- Alles Weitere steht in der [technischen Beschreibung](https://github.com/bergerpe/ukw-atlas/blob/main/docs/technik.md).

</details>

## Stimmt das auch?

Eine bunte Karte ist schnell gemalt. Die spannende Frage ist, ob sie mit der Wirklichkeit zusammenpasst. Dafür nutzen wir
APRS: Stationen senden ihre Position, und wer sie hört, hat damit den Beweis, dass die Strecke geht.

### Was wir schon wissen

Mein I-Gate OE2PDR-2 schreibt alles mit, was es hört. Das haben wir mit dem verglichen, was im Umkreis von
200 km gesendet wurde: 13.088 Pakete in gut 17 Stunden, 1.042 davon direkt gehört. So oft kamen sie an, je nach berechneter
Dämpfung:

<figure class="bars" role="group" aria-label="Anteil der gehörten Pakete je nach berechneter Dämpfung">
<figcaption>Direkt gehörte Pakete in Prozent</figcaption>
<div class="bar"><span class="name">bis 110 dB <small>9 Sendeorte</small></span><span class="track"><span class="fill" style="width:100%"></span><span class="val">100 %</span></span></div>
<div class="bar"><span class="name">110–120 dB <small>25 Sendeorte</small></span><span class="track"><span class="fill" style="width:77%"></span><span class="val">77 %</span></span></div>
<div class="bar"><span class="name">120–130 dB <small>21 Sendeorte</small></span><span class="track"><span class="fill" style="width:60%"></span><span class="val">60 %</span></span></div>
<div class="bar"><span class="name">130–140 dB <small>15 Sendeorte</small></span><span class="track"><span class="fill" style="width:36%"></span><span class="val">36 %</span></span></div>
<div class="bar"><span class="name">140–150 dB <small>28 Sendeorte</small></span><span class="track"><span class="fill" style="width:0%"></span><span class="val">0 %</span></span></div>
<div class="bar"><span class="name">150–170 dB <small>65 Sendeorte</small></span><span class="track"><span class="fill" style="width:3%"></span><span class="val">3 %</span></span></div>
<div class="bar"><span class="name">über 170 dB <small>946 Sendeorte</small></span><span class="track"><span class="fill" style="width:0%"></span><span class="val">0 %</span></span></div>
<p class="foot">Gemessen im Dezember 2026 an einer einzigen Station mit Dachantenne. Die Pakete unter 140 dB stammen von wenigen Sendern.</p>
</figure>

Das Modell trennt also gut zwischen „geht“ und „geht nicht“. Die Stufen im Atlas gehen auf diesen Vergleich zurück, die Grenzen sind
etwas großzügiger gewählt.

Eine Überraschung gab es auch: Im Winter machte es für Stationen unterwegs keinen messbaren Unterschied, ob sie im Wald, im Ort oder
im Freien waren. Darum rechnet der Atlas ohne Zuschlag für Bäume und Häuser.

### Was wir noch vorhaben

Ein Empfänger und ein paar Wintertage sind ein Anfang, mehr nicht. Die Aufzeichnung läuft weiter, und das steht auf der
Liste:

- **Mehr Daten:** Der Vergleich an OE2PDR-2 wird mit ein bis zwei Wochen wiederholt. Dann zeigt sich, ob die Stufen
  halten.
- **Der Sommer:** Ab Mai tragen die Bäume Laub. Dann vergleichen wir neu, Laubwald und Nadelwald getrennt.
- **Handfunkgeräte:** Der Abzug von 10 dB ist bisher geschätzt. Messreihen vom Berg und aus dem Auto könnten ihn durch einen echten Wert
  ersetzen.
- **70 cm:** Dieses Band ist bisher nur gerechnet. Vielleicht hilft LoRa-APRS auf 433,775 MHz bei der Prüfung.
- **Direktverbindungen:** Auch sie wollen wir mit echten Funkverbindungen vergleichen, vor allem solche ohne Sicht.

Dabei ist Vorsicht nötig: **Ein fehlendes Paket heißt nicht, dass die Strecke nicht geht.** Vielleicht hat gerade jemand
anderer gesendet. Außerdem behält das APRS-Netz im Internet von jedem Paket nur eine Kopie. Deshalb zählen für diesen Vergleich nur
Empfänger, die alles mitschreiben, und nie ein einzelnes Paket, sondern immer die Quote.

Veröffentlicht werden nur zusammengefasste Zahlen, keine fremden Rufzeichen oder Standorte.

## Was der Atlas nicht kann

- **Reflexionen:** An einer Felswand kommt manchmal ein Signal ums Eck, das der Atlas nicht kennt.
- **Wald und Gebäude:** Mitten im Wald, im Haus oder im belaubten Sommer kann es deutlich schlechter gehen.
- **Überreichweiten und Störungen:** Gerechnet ist der Normalfall. Wetter und Störnebel ändern ihn.
- **Ausfälle:** Ob ein Relais gerade läuft, weiß der Atlas nicht.

<p class="note"><strong>Wichtig:</strong> Alle Angaben sind gerechnet und keine Zusage. Verlass dich im Notfall nicht darauf, dass ein
Relais erreichbar ist.</p>

Geht bei dir etwas, das laut Karte nicht gehen dürfte, oder umgekehrt? Das interessiert mich sehr!
[Schreib mir](/kontakt/), am besten mit Ort, Gerät und Relais. Viel Spaß beim Ausprobieren und 73!

## Quellen und Lizenz

- Relais: [ÖVSV](https://repeater.oevsv.at), CC BY 4.0, einzelne Standorte korrigiert.
- Gelände: BEV, Airborne Laserscanning, CC BY 4.0. Außerhalb Österreichs Copernicus DEM GLO-30, © DLR e.V. 2010–2014 und © Airbus
  Defence and Space GmbH 2014–2018, bereitgestellt durch COPERNICUS, EU und ESA.
- Karte: © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende, ODbL. Bodenbedeckung: © ESA WorldCover 2021, CC BY 4.0.
- SOTA-Gipfel: Summit database © [Summits on the Air](https://www.sota.org.uk). Der Atlas ist kein Angebot des SOTA-Programms.
- Ausbreitungsmodell: [ITM der NTIA/ITS](https://github.com/NTIA/itm), nach A. G. Longley und P. L. Rice, „Prediction of
  Tropospheric Radio Transmission Loss Over Irregular Terrain“, 1968.
- APRS-Vergleich: eigene Aufzeichnung und Berechnung, Dezember 2026.

Der Programmcode steht unter der [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/).
