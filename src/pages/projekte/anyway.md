---
layout: ../../layouts/Page.astro
page: anyway
title: Anyway
description: Anyway programmiert das AnyTone AT-D890UV direkt im Browser und erstellt Dateien für Icom ID-52 PLUS, ID-50 und analoge Geräte (CHIRP-CSV).
---

<span class="label">Projekt · Alpha</span>

# Anyway

Programmiersoftware für das **AnyTone AT-D890UV**, die im Browser läuft – unter Linux, macOS und Windows, ohne
Installation und ohne Treiber. Die App gibt es auf Deutsch und Englisch. Ein Assistent führt in wenigen Schritten zu einer fertigen Konfiguration für den
Amateurfunk und schreibt sie ins Funkgerät.

**Neu:** Für **Icom ID-52 PLUS** und **ID-50** sowie für analoge Geräte im **CHIRP-Format** erstellt Anyway Dateien, die
du selbst importierst.

<a class="button primary" href="https://anyway.oe2pdr.org">Anyway öffnen</a>
<a class="button secondary" href="https://github.com/bergerpe/anyway">Quellcode auf GitHub</a>

<p class="note"><strong>D890-Tests pausiert.</strong> Mein AT-D890UV ist derzeit in Reparatur. Bis es zurück ist, teste ich
keine Änderungen am Gerät. Anyway bleibt online und nutzbar; Fehlerberichte nehme ich weiter gerne entgegen.</p>

<p class="note"><strong>Alpha-Version.</strong> Lesen und Schreiben funktionieren und sind am Gerät geprüft. Vor jedem
Schreiben sichert Anyway den bisherigen Stand als Rückgängig-Datei. Die Benutzung erfolgt auf eigene Verantwortung;
über Rückmeldungen und Fehlerberichte freue ich mich. Die Dateien für Icom und CHIRP sind neu und noch nicht an jedem
Gerät getestet: Bitte sichere dein Gerät vor dem Import.</p>

## Was Anyway kann

Die Liste gilt für das AT-D890UV. Für die anderen Geräte gibt es weiter unten einen eigenen Abschnitt.

- **Kanäle und Zonen per Assistent:** Repeater in der Nähe oder je Region (Bundesland), Simplex, PMR446 zum Mithören.
- **Feste Kanalplätze:** Jeder Kanal hat dauerhaft dieselbe Nummer und ist über den Ziffernblock direkt wählbar.
- **DMR:** Sprechgruppen passend zum Land (BrandMeister und DMR+), je Repeater ein Kanal für TS1 und TS2,
  Empfangsliste, eigene DMR-ID, Roaming.
- **Eigener Hotspot:** Simplex oder Duplex, Frequenzen nach Bandplan.
- **APRS:** Bake aus GPS oder festen Positionen, Pfad WIDE1-1.
- **GPS-Roaming:** Das Gerät wechselt unterwegs selbst zur Zone der Region.
- **Einstellungen:** Anzeige, Töne, Tasten, GPS, Bluetooth – nur, was im Amateurfunk zählt.
- **Kontakte, Satelliten, Startbild** und eine **komplette Sicherung** des Gerätespeichers.
- **Offline:** Nach dem ersten Besuch läuft Anyway auch ohne Internet.

## Anleitung für das AT-D890UV

### 1. Was du brauchst

- Einen Browser mit **Web Serial**: Firefox, Chrome, Edge oder Chromium. Getestet mit Firefox und Chromium unter
  Linux. Safari unterstützt Web Serial derzeit nicht.
- Das USB-Programmierkabel des AT-D890UV.
- **Linux:** Das Gerät erscheint als `/dev/ttyACM0`. Dein Benutzer braucht die Gruppe `dialout`
  (Debian, Ubuntu) bzw. `uucp` (Arch).

### 2. Verbinden

1. Funkgerät mit dem Kabel anstecken und einschalten.
2. In Anyway oben rechts **„Mit Kabel verbinden“** klicken.
3. Im Dialog **STM32 Virtual ComPort** wählen.

### 3. Zuerst sichern

Unter **Gerät → Sicherung** liest Anyway den ganzen Speicher aus und speichert ihn als Datei. Bewahre diese Datei gut auf;
sie ist die Grundlage, um zum bisherigen Stand zurückzukehren.

### 4. Konfigurieren mit dem Assistenten

Unter **Kanäle & Zonen** führt der Assistent durch fünf Schritte:

1. **Gerät** – Funkgerät und Betriebsarten (FM, DMR) wählen.
2. **Über dich** – Rufzeichen, DMR-ID, Land, Standort und eigener Hotspot.
3. **Zonen** – Repeater nach Umkreis oder Regionen, dazu Simplex, APRS, PMR446 und die Sprechgruppen.
4. **Kanäle** – ansehen, was Anyway daraus zusammenstellt, Zonen abwählen und umordnen.
5. **Ergebnis** – prüfen und **ins Funkgerät schreiben**. Anyway fragt vorher nach und legt eine Rückgängig-Datei an.

Nach dem Schreiben startet das Funkgerät neu. Danach erneut verbinden – Anyway prüft dann, ob alles angekommen ist.

### 5. Hotspot einrichten

Wählst du einen **Duplex-Hotspot**, legt Anyway zwei Kanäle an: **0002 „Hotspot TS1“** (Landesgruppe, Europa,
Weltweit) und **0003 „Hotspot TS2“** (lokale Gruppe deines Bundeslands). Am Hotspot (Pi-Star bzw. MMDVM) passt dazu:

```ini
[General]
Duplex=1

[Modem]
RXFrequency=434012500   ; Hotspot empfängt = Funkgerät sendet
TXFrequency=433950000   ; Hotspot sendet  = Funkgerät empfängt

[DMR]
ColorCode=1

[DMR Network]
Slot1=1
Slot2=1
```

Die Frequenzen sind das erste der vier Paare aus den IARU-Gateway-Frequenzen; Anyway bietet alle vier zur Auswahl.
Bei BrandMeister die statischen Sprechgruppen auf den passenden Zeitschlitz legen.

### 6. Wenn etwas schiefgeht

Bewahre die Sicherung und die Rückgängig-Dateien auf. Zurückschreiben lassen sie sich derzeit mit dem
Kommandozeilenwerkzeug `tools/anytone_write.py` aus dem Quellcode; in der App selbst ist das geplant. Fehlerberichte
sind willkommen – am besten mit einer kurzen Beschreibung, dem Gerätemodell und der Firmware-Version.

## Icom und CHIRP

- **Icom ID-52 PLUS und ID-50:** zwei Dateien für die microSD-Karte. Die Speicherkanäle (FM und D-STAR) kommen in Gruppen,
  die Repeaterliste enthält Standorte für „Near Repeater“. Der Import ersetzt die ganze Repeaterliste im Gerät.
- **Analoge Geräte (CHIRP-CSV):** eine Datei mit allen Kanälen und je Gruppe eine eigene. Das Format lesen
  [CHIRP](https://chirpmyradio.com) und die Programme der alternativen Firmwares für das Radtel RT-950 PRO, etwa
  [Ferrite](https://ferritefw.dev) und SPARK.

Wie die Dateien ins Gerät kommen, steht Schritt für Schritt auf der Ergebnisseite des Assistenten.

## Kanalplätze (AT-D890UV)

| Nummer | Inhalt |
| --- | --- |
| 0001 | APRS |
| 0002–0003 | eigener DMR-Hotspot (TS1, bei Duplex zusätzlich TS2) |
| 0017–0047 | 2 m Simplex, Nummer = V-Kanal (0040 = V40/S20, 145,500 MHz) |
| 0050–0079 | 70 cm Simplex, 50 + SU-Kanal (0070 = SU20, 433,500 MHz) |
| 0081–0096 | PMR446 Kanal 1–16 |
| 0100–3999 | Repeater: je Region ein Block zu 100 Plätzen (OE1 Wien = 0100 … OE9 Vorarlberg = 0900) |

## Daten und Lizenzen

- Repeaterlisten: ÖVSV, DARC, USKA und weitere, aufbereitet mit dem
  [Memory Channels Processor](https://gitlab.com/oe3lrt/memory-channels-processor) von OE3LRT.
- Sprechgruppen: [BrandMeister](https://brandmeister.network) und [DMR+ IPSC2 des ÖVSV](https://ipsc2.oevsv.at).
- Regionsgrenzen: © EuroGeographics (Eurostat GISCO, NUTS 2024).
- Ortssuche: © [OpenStreetMap](https://www.openstreetmap.org/copyright)-Mitwirkende (Nominatim, nur auf Knopfdruck).
- Bahndaten: [CelesTrak](https://celestrak.org).
- Kontakte: Callsign data from [RadioID.net](https://radioid.net) – die Datei lädst du selbst; Anyway liefert sie nicht mit.

Anyway steht unter der [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/):
frei für jede nicht-kommerzielle Nutzung – privat, in Amateurfunkclubs, Schulen und gemeinnützigen Organisationen.

- **Forks und eigene Varianten** sind für nicht-kommerzielle Zwecke willkommen. Wer die Software oder Teile davon
  weitergibt, muss die Lizenz und die Hinweise auf das Originalprojekt und seine Quelle mitgeben.
- **Kommerzielle Nutzung**, etwa durch Hersteller oder Händler, braucht eine eigene Lizenz. Anfragen bitte an
  [peter@oe2pdr.org](mailto:peter@oe2pdr.org).

AnyTone ist eine Marke ihres Inhabers; Anyway ist ein privates Projekt ohne Verbindung zum Hersteller.
