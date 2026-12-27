---
layout: ../layouts/Page.astro
page: aprs
title: APRS
description: APRS kann viel mehr als Positionen auf einer Karte – Nachrichten, Wetter, SOTA-Spots, Objekte. Dazu Pfad und Intervall und ein Blick auf den echten Verkehr in Österreich.
---

<span class="label">Projekt · Online</span>

# APRS

Viele von uns kennen APRS als bunte Punkte auf einer Landkarte. Dabei steckt viel mehr drin! APRS heißt nämlich
**Automatic Packet Reporting System**, nicht „Position Reporting System“. Es ist ein Informationssystem, das wir
Funkamateure gemeinsam betreiben, ganz ohne Zentrale. Wer etwas zu erzählen hat, schickt ein kurzes Datenpaket auf die
Reise: „Ich bin am Gipfel“, „Bei mir regnet es“, „Hier steht ein Relais“ oder einfach „Servus, bist du QRV?“. Der
Erfinder Bob Bruninga, WB4APR, hat es so gesagt: „APRS is info, not just tracking.“

Dafür teilen wir uns alle **einen einzigen Kanal**. Mit ein bisschen Rücksicht hat dort jeder Platz. Wie es auf dem
Kanal bei uns zugeht, siehst du [weiter unten auf der Karte](#so-geht-es-bei-uns-zu).

<div class="wrap-first">

## Was APRS alles kann

| Inhalt | Zum Beispiel |
|---|---|
| **Nachrichten** | Kurztext bis 67 Zeichen an ein Rufzeichen, mit Empfangsbestätigung |
| **Bulletins** | Info an alle, etwa zum Fieldday oder zu einer Übung |
| **Objekte** | Relais mit Frequenz und Ton, Treffpunkt, Veranstaltung oder Einsatzstelle auf der Karte |
| **Wetter** | Temperatur, Wind, Luftdruck und Regen von Wetterstationen |
| **Telemetrie** | Spannung, Wasserstand oder Temperatur einer entfernten Anlage |
| **Status** | „QRV 145,500“ oder „am Gipfel bis 15 Uhr“ |
| **Position** | Wo du gerade bist – die bekannteste Anwendung, aber eben nur eine von vielen |

### So kommt dein Paket ans Ziel

- **Direkt:** Wer dich hört, hat dein Paket. Dafür braucht es sonst gar nichts.
- **Über Digipeater:** Sie wiederholen dein Paket auf derselben Frequenz und tragen es über den nächsten Berg. Auch
  Nachrichten laufen so weiter, ohne Internet und ohne Server.
- **Über I-Gates:** Sie reichen dein Paket ins Internet weiter, ins weltweite APRS-IS. Von dort holen sich Karten wie
  [aprs.fi](https://aprs.fi) und die Dienste im nächsten Abschnitt ihre Daten.

Und wenn das Internet einmal ausfällt? Dann funken wir einfach weiter. Genau das macht APRS auch für Notfunk und
Übungen so interessant.

## Schreib doch einmal eine Nachricht!

Das Schönste an APRS wird am seltensten benutzt: die Nachrichten. Du schickst sie an ein Rufzeichen **mit SSID**, zum
Beispiel an `OE2ABC-7`. Das Gerät der Gegenstation bestätigt den Empfang von selbst. Kommt keine Bestätigung, probiert
es dein Gerät noch ein paar Mal.

**Ein Tipp, der viel Frust erspart:** Sende zuerst eine Bake und erst dann die Nachricht. Eine Antwort aus dem
Internet kommt nämlich nur über ein I-Gate zu dir, das auch sendet und dich kürzlich gehört hat. Viele I-Gates
empfangen nur. Dann kommt deine Anfrage zwar an, aber die Antwort findet nicht zu dir zurück.

### Dienste zum Ausprobieren

Am anderen Ende muss nicht immer ein Mensch sitzen. Diese Dienste antworten automatisch, schick den Text einfach an
ihren Namen:

| Dienst | Deine Nachricht | Was passiert |
|---|---|---|
| **MPAD** | `tomorrow` | Das Wetter von morgen an deiner Position, weltweit |
| **MPAD** | `Salzburg;at` | Das Wetter an einem Ort |
| **MPAD** | `repeater 70cm` | Das nächste Relais, auch mit `dmr`, `dstar` oder `fm` |
| **MPAD** | `satpass iss` | Der nächste Überflug der ISS |
| **DAGA** | `J` | Du bekommst laufend SOTA-Spots aufs Funkgerät, mit `U` ist wieder Ruhe |
| **DAGA** | `P145500F` | Spottet dich auf 145,500 MHz in FM. Vorher einmal Rufzeichen und Gipfel setzen: `M OE2ABC/P` und `R OE/SB-001` |
| **WXBOT** | `LOWS` | Flugplatzwetter (METAR) für Salzburg. Vorhersagen macht WXBOT nur für die USA, bei uns ist MPAD die bessere Wahl |
| **EMAIL-2** | `name@example.org Bin gut angekommen` | Schickt eine E-Mail |
| **ANSRVR** | `CQ SOTA Hallo aus OE2` | Geht an alle in der Gruppe, und du bist ab dann auch dabei |
| **QRX** | siehe Registry unten | Postfach: hebt Nachrichten auf, die du verpasst hast |

Hinter diesen Diensten stehen Funkamateure, die das in ihrer Freizeit machen. Da fällt schon einmal etwas aus. Was
gerade läuft, zeigt die [APRS Service Registry](https://services.aprslive.com/). Ein SMS-Gateway für Österreich gibt es
derzeit leider nicht.

Denk daran: Bei APRS liest die ganze Welt mit, und Nachrichten werden im Internet gespeichert. Privates gehört da nicht
hinein, und auch für E-Mails gelten die Regeln des Amateurfunks.

## Frequenzen

| Frequenz | Verwendung |
|---|---|
| **144,800 MHz** | Hier spielt sich APRS in Europa ab, mit 1200 Baud |
| **433,775 MHz** | LoRa-APRS: eigene Technik und eigene Geräte, große Reichweite mit wenig Leistung |

Für Neugierige: Auch über die Raumstation ISS läuft zeitweise APRS, auf 145,825 MHz.

## Pfad und Intervall

Der Pfad sagt, wie oft dein Paket wiederholt werden darf. Dabei gibt es einen Haken: Es wiederholt nicht ein Digipeater,
sondern **jeder**, der dich hört. Aus einer kleinen Bake werden so schnell mehrere Aussendungen. Mit diesen Werten
kommst du gut an und lässt den anderen Luft:

| Station | Pfad | Intervall |
|---|---|---|
| **Unterwegs**, im Auto oder zu Fuß | **WIDE1-1,WIDE2-1** | **fix 5 min** |
| Unterwegs, wenn ein Digipeater mit I-Gate gut erreichbar ist | WIDE1-1 | fix 5 min |
| **Feststationen und Objekte** | WIDE2-1 | **20 min** |
| Wetterstation | WIDE2-1 | 15 min |
| Du erreichst ein I-Gate direkt | kein Pfad | wie oben |

- **Warum 20 Minuten?** Wer das Gerät einschaltet, hat nach 20 Minuten ein komplettes Lagebild: alle Feststationen und
  Objekte der Umgebung waren einmal zu hören. Öfter muss es nicht sein, das Haus läuft ja nicht davon.
- **Höchstens zwei Sprünge.** Das nächste I-Gate hat dein Paket meist schon beim ersten. Mit WIDE3-3 beschäftigst du
  Digipeater, die weit weg sind, und hast selbst fast nichts davon.
- **Fix 5 Minuten statt SmartBeaconing.** SmartBeaconing klingt schlau, sendet auf einer kurvigen Straße aber oft jede
  Minute oder noch öfter. Mit 5 Minuten liegen bei 100 km/h rund 8 km zwischen zwei Baken, das reicht fast immer. Und
  wenn du genau jetzt gesehen werden willst, drückst du einfach selbst auf „Senden“.
- **Geparkt?** Dann Bake ausschalten oder auf 20 Minuten stellen.
- **WIDE1-1 gehört an die erste Stelle.** RELAY, TRACE und WIDE ohne Zahl sind Geschichte.

Neugierig, wo du überall gehört wirst? Auf aprs.fi zeigt dir „Raw packets“, welchen Weg deine Pakete genommen haben.

## So geht es bei uns zu

APRS wird wieder beliebter, und das ist schön! Aber wie viel ist auf dem Kanal eigentlich los? Wir wollten es genau
wissen und haben den Verkehr in Österreich mitgeschrieben. Zehn Minuten davon siehst du hier, in vierfachem Tempo:

<figure class="karte" id="aprs-karte">
<canvas role="img" aria-label="Animierte Karte von Österreich: Stationen senden APRS-Pakete, Digipeater wiederholen sie"></canvas>
<div class="bedienung"><button type="button" disabled>Abspielen</button><output></output><span class="key" style="--dot:#fff">Station sendet</span><span class="key" style="--dot:#35d6c6">Digipeater wiederholt</span><span class="key" style="--dot:#ff4d74">Empfang gestört</span></div>
<p class="foot">Verkehr vom 22.12.2026 ab 13:00 Uhr auf 144,800 MHz. Wer was hört und wiederholt, ist berechnet. Rufzeichen sind nicht enthalten, alle Standorte sind absichtlich ungenau. Gelände © BEV (CC BY 4.0), im Ausland Copernicus DEM GLO-30 © DLR e.V. 2010–2014 und © Airbus Defence and Space GmbH 2014–2018, bereitgestellt durch COPERNICUS, EU und ESA. Ausbreitungsmodell ITM der NTIA.</p>
</figure>
<script type="module" src="/aprs/karte.js"></script>

Was uns in drei Tagen vor Weihnachten aufgefallen ist:

- 258 Stationen waren zu hören, dazu 33 Digipeater und 91 I-Gates. Zusammen kommen sie auf rund 10 Pakete pro Minute.
- **59 %** der Pakete stammen von Stationen, die sich gar nicht bewegen. Von Autos und Handfunkgeräten kommen nur
  **29 %**.
- Mehr als die Hälfte der Stationen, die wir auswerten konnten, sendet ihre Position öfter als alle 5 Minuten.

### Gemeinsam schaffen wir Platz

Was wäre, wenn wir alle etwas sparsamer senden? Das haben wir mit den echten Standorten und dem Gelände durchgerechnet:

<figure class="bars" role="group" aria-label="Last auf dem Kanal, heute = 100">
<figcaption>Last auf dem Kanal (heute = 100)</figcaption>
<div class="bar"><span class="name">Heute</span><span class="track"><span class="fill" style="width:55.9%"></span><span class="val">100</span></span></div>
<div class="bar hi"><span class="name">Heute, sparsam gesendet</span><span class="track"><span class="fill" style="width:29.1%"></span><span class="val">52</span></span></div>
<div class="bar"><span class="name">Doppelt so viele Stationen</span><span class="track"><span class="fill" style="width:100%"></span><span class="val">179</span></span></div>
<div class="bar hi"><span class="name">Doppelt so viele, sparsam gesendet</span><span class="track"><span class="fill" style="width:55.3%"></span><span class="val">99</span></span></div>
<p class="foot">„Sparsam“ heißt: Position höchstens alle 5 Minuten, höchstens zwei Sprünge, Feststationen und Objekte alle 20 Minuten. Alle Werte sind gerundet, auf etwa 5 Punkte genau.</p>
</figure>

**Sparsam gesendet halbiert sich die Last fast. Dann hätten doppelt so viele von uns Platz.** Am meisten bringt das
längere Zeitintervall, vor allem bei den Feststationen. Der kürzere Pfad hilft zusätzlich, macht aber viel weniger aus.

Ganz ehrlich: Dein Empfang wird davon heute kaum besser, denn noch ist genug Luft auf dem Kanal. Es geht um den Platz
für alle, die noch dazukommen.

<details>
<summary>Für Genaue: So haben wir gerechnet</summary>

- **Aufzeichnung:** 19. bis 21.12.2026 (72 Stunden) über APRS-IS, nur 144,800 MHz in Österreich. Gerechnet wurde mit dem
  Verkehr von 26 Stunden am 21. und 22.12.2026.
- **Funkwege:** Longley-Rice-Modell (ITM) auf einem Geländemodell aus Laserscan-Daten.
- **24 Läufe:** Welche Digipeater gerade aktiv sind, wissen wir nicht genau. Deshalb haben wir 24-mal mit verschieden
  ausgelosten Netzen gerechnet und den Median genommen. Die mittleren 80 % der Läufe liegen bei −42 bis −51 % für
  „sparsam“, bei +76 bis +85 % für doppelt so viele Stationen und bei −8 bis +11 %, wenn diese sparsam senden.
- **Einzeln betrachtet:** Nur das 5-Minuten-Intervall bringt rund −29 %, nur der kürzere Pfad rund −4 %.
- **Gemessen:** Am I-Gate OE2PDR-2 war der Kanal zu 10,3 % belegt. An dieser einen Messung ist das Modell auch
  abgestimmt.
- **Was fehlt:** Pakete, die kein I-Gate gehört hat. Und kurz vor Weihnachten im Winter ist vielleicht weniger los als
  an einem Sommerwochenende.

</details>

## Rufzeichen und SSID

Die SSID hinter dem Rufzeichen verrät, was für eine Station da sendet. Eingebürgert hat sich:

| SSID | Station |
|---|---|
| ohne | Feststation daheim |
| -5 | Andere Netze, z. B. D-STAR (D-PRS) oder Smartphone |
| **-7** | **Handfunkgerät**, portabel |
| -8 | Boot, Wohnwagen, zweites Fahrzeug |
| **-9** | **Fahrzeug** (Hauptgerät) |
| -10 | Internet, I-Gate |
| -13 | Wetterstation |

Gib jedem Gerät seine eigene SSID. Sonst springst du auf der Karte hin und her, und Nachrichten landen beim falschen
Gerät.

## Bake und Kommentar

- **Kommentar:** kurz und nützlich, zum Beispiel „QRV 145,500“. So weiß jeder, wo er dich rufen kann.
- **Symbol:** Nimm eines, das zu dir passt: Person, Auto oder Haus. Es ist das Erste, was die anderen von dir sehen.
- **Zu Hause:** Nicht jeder muss wissen, wo genau du wohnst. Mit verringerter Genauigkeit (Position Ambiguity, z. B.
  ≈ 2 km) bist du trotzdem auf der Karte.

## Typische Stolpersteine

| Stolperstein | Was passiert | Besser |
|---|---|---|
| WIDE3-3 oder länger | Dein Paket beschäftigt Digipeater weit über deine Region hinaus | höchstens zwei Sprünge |
| SmartBeaconing oder Baken im Minutentakt | Der Kanal füllt sich, Nachrichten gehen unter | fix 5 Minuten |
| Feststation sendet alle paar Minuten | Das Haus steht noch immer am selben Fleck | 20 Minuten |
| Nur Baken, nie eine Nachricht | Das Beste an APRS bleibt liegen | gleich `tomorrow` an MPAD schicken |
| Alter Pfad (RELAY, WIDE, TRACE) | Dein Paket wird nicht weitergereicht | WIDEn-N wie oben |
| Gleiche SSID auf zwei Geräten | Du springst auf der Karte, Nachrichten gehen fehl | eigene SSID je Gerät |
| Genaue Heimadresse ungewollt sichtbar | Jeder sieht, wo du wohnst | verringerte Genauigkeit |

## In den Geräten

| Gerät | APRS | Einstellungen |
|---|---|---|
| AnyTone AT-D890UV | APRS auf 144,800 MHz mit GPS; Nachrichten über eine Smartphone-App (KISS-TNC) | [Anyway](/projekte/anyway/) setzt Rufzeichen, SSID, Pfad, Intervall, Kommentar und feste Positionen; Seite B bleibt auf dem Kanal „APRS“ |
| Icom ID-52E PLUS, ID-50E | nur D-PRS über D-STAR | Am Gerät |
| Radtel RT-950 PRO (SPARK) | APRS auf 144,800 MHz mit GPS, Nachrichten, KISS über Kabel oder Bluetooth | Am Gerät |

Und jetzt: Gerät einschalten, Bake senden, Nachricht schreiben. Viel Spaß und 73!

</div>

## Quellen

- IARU Region 1, [VHF Managers Handbook 10.03](https://www.iaru-r1.org/wp-content/uploads/2026/02/VHF_Handbook_V10_03_final.pdf)
  (2026): Bandplan 144 MHz, „Guidelines for APRS“ – so wenige Sprünge wie nötig.
- Marco Bersani, IK2PIH: [APRS Performance and Limits](https://web.tapr.org/meetings/DCC_2020/IK2PIH/IK2PIH_APRS-Performance_and_limits-rev_1_02.pdf),
  TAPR DCC 2020 – Wirkung mehrfacher Wiederholung.
- Dienste (Stand Dezember 2026): [MPAD](https://github.com/joergschultzelutter/mpad) von DF1JSL,
  [DAGA](https://daga.ea2rcf.org/de/index.php) vom Radio Club Foronda ([Befehle](https://daga.ea2rcf.org/en/reference.php), englisch),
  [WXBOT](https://sites.google.com/site/ki6wjp/wxbot) von KI6WJP, [EMAIL-2](https://www.aprs-is.net/Email.aspx),
  [Übersicht von WB2OSZ](https://how.aprs.works/aprs-information-services/),
  [SMS-Gateway von NA7Q](https://aprs.wiki/) (unterstützte Länder).
- APRS-IS: [I-Gate-Regeln](https://www.aprs-is.net/IGateDetails.aspx) für Nachrichten.
- Verkehr und Simulation: eigene Aufzeichnung über APRS-IS und eigene Berechnung, Dezember 2026.
