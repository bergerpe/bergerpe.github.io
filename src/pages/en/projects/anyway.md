---
layout: ../../../layouts/Page.astro
page: anyway
title: Anyway
description: Anyway programs the AnyTone AT-D890UV directly in the browser and creates files for Icom ID-52 PLUS, ID-50 and analogue radios (CHIRP CSV).
---

<span class="label">Project · Alpha</span>

# Anyway

Programming software for the **AnyTone AT-D890UV** that runs in the browser – on Linux, macOS and Windows, with no
installation and no drivers. The app is available in English and German. A wizard guides you in a few steps to a complete amateur radio configuration and
writes it to the radio.

**New:** for the **Icom ID-52 PLUS** and **ID-50** and for analogue radios in **CHIRP format**, Anyway creates files
that you import yourself.

<a class="button primary" href="https://anyway.oe2pdr.org">Open Anyway</a>
<a class="button secondary" href="https://github.com/bergerpe/anyway">Source code on GitHub</a>

<p class="note"><strong>D890 tests paused.</strong> My AT-D890UV is currently being repaired. Until it is back, I cannot
test changes on the radio. Anyway stays online and usable; I am still happy to receive bug reports.</p>

<p class="note"><strong>Alpha version.</strong> Reading and writing work and have been tested on the radio. Before
every write, Anyway saves the previous state as an undo file. Use at your own risk; feedback and bug reports are
very welcome. The files for Icom and CHIRP are new and not yet tested on every radio: please back up your radio before
importing.</p>

## What Anyway does

This list is for the AT-D890UV. The other radios have their own section further down.

- **Channels and zones via wizard:** repeaters nearby or per region (state or province), simplex, PMR446 for
  listening.
- **Fixed channel numbers:** every channel keeps the same number and can be selected directly on the keypad.
- **DMR:** talk groups suited to your country (BrandMeister and DMR+), one channel each for TS1 and TS2 per repeater,
  receive group list, your own DMR ID, roaming.
- **Your own hotspot:** simplex or duplex, frequencies according to the band plan.
- **APRS:** beacon from GPS or fixed positions, path WIDE1-1.
- **GPS roaming:** on the move, the radio switches to the zone of the current region by itself.
- **Settings:** display, tones, keys, GPS, Bluetooth – only what matters in amateur radio.
- **Contacts, satellites, boot image** and a **full backup** of the radio memory.
- **Offline:** after the first visit, Anyway also works without an internet connection.

## Guide for the AT-D890UV

### 1. What you need

- A browser with **Web Serial**: Firefox, Chrome, Edge or Chromium. Tested with Firefox and Chromium on Linux.
  Safari does not currently support Web Serial.
- The USB programming cable of the AT-D890UV.
- **Linux:** the radio appears as `/dev/ttyACM0`. Your user needs to be in the group `dialout`
  (Debian, Ubuntu) or `uucp` (Arch).

### 2. Connect

1. Connect the radio with the cable and switch it on.
2. In Anyway, click **Connect with cable** at the top right.
3. Select **STM32 Virtual ComPort** in the dialog.

### 3. Back up first

Under **Radio → Backup**, Anyway reads the entire memory and saves it as a file. Keep this file
in a safe place; it lets you return to the previous state.

### 4. Configure with the wizard

Under **Channels & zones**, the wizard takes you through five steps:

1. **Radio** – choose the radio and the modes (FM, DMR).
2. **About you** – call sign, DMR ID, country, location and your own hotspot.
3. **Zones** – repeaters by radius or region, plus simplex, APRS, PMR446 and the talk groups.
4. **Channels** – look at what Anyway puts together, remove and reorder zones.
5. **Result** – review and **write to the radio**. Anyway asks for confirmation first and creates an undo file.

After writing, the radio restarts. Connect again afterwards – Anyway then checks that everything arrived.

### 5. Set up a hotspot

If you choose a **duplex hotspot**, Anyway creates two channels: **0002 "Hotspot TS1"** (national group, Europe,
worldwide) and **0003 "Hotspot TS2"** (local group of your state). On the hotspot (Pi-Star or MMDVM), use:

```ini
[General]
Duplex=1

[Modem]
RXFrequency=434012500   ; hotspot receives = radio transmits
TXFrequency=433950000   ; hotspot transmits = radio receives

[DMR]
ColorCode=1

[DMR Network]
Slot1=1
Slot2=1
```

These frequencies are the first of four pairs formed from the IARU gateway frequencies; Anyway offers all four.
On BrandMeister, assign your static talk groups to the matching time slot.

### 6. If something goes wrong

Keep the backup and the undo files. For now, they can be written back with the command line tool
`tools/anytone_write.py` from the source code; restoring from within the app is planned. Bug reports are welcome –
ideally with a short description, the radio model and the firmware version.

## Icom and CHIRP

- **Icom ID-52 PLUS and ID-50:** two files for the microSD card. The memory channels (FM and D-STAR) are sorted into groups,
  the repeater list contains positions for "Near Repeater". The import replaces the whole repeater list in the radio.
- **Analogue radios (CHIRP CSV):** one file with all channels and one for each group. The format is read by
  [CHIRP](https://chirpmyradio.com) and the tools of the alternative firmwares for the Radtel RT-950 PRO, such as
  [Ferrite](https://ferritefw.dev) and SPARK.

The result page of the wizard explains step by step how to get the files into the radio.

## Channel numbers (AT-D890UV)

| Number | Content |
| --- | --- |
| 0001 | APRS |
| 0002–0003 | your own DMR hotspot (TS1, with duplex also TS2) |
| 0017–0047 | 2 m simplex, number = V channel (0040 = V40/S20, 145.500 MHz) |
| 0050–0079 | 70 cm simplex, 50 + SU channel (0070 = SU20, 433.500 MHz) |
| 0081–0096 | PMR446 channels 1–16 |
| 0100–3999 | repeaters: one block of 100 numbers per region (OE1 Vienna = 0100 … OE9 Vorarlberg = 0900) |

## Data and licenses

- Repeater lists: ÖVSV, DARC, USKA and others, prepared with the
  [Memory Channels Processor](https://gitlab.com/oe3lrt/memory-channels-processor) by OE3LRT.
- Talk groups: [BrandMeister](https://brandmeister.network) and [DMR+ IPSC2 of the ÖVSV](https://ipsc2.oevsv.at).
- Region boundaries: © EuroGeographics (Eurostat GISCO, NUTS 2024).
- Place search: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors (Nominatim, only on request).
- Orbital data: [CelesTrak](https://celestrak.org).
- Contacts: Callsign data from [RadioID.net](https://radioid.net) – you download the file yourself; Anyway does not
  include it.

Anyway is licensed under the [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/):
free for any noncommercial use – personal use, amateur radio clubs, schools and non-profit organisations.

- **Forks and modified versions** are welcome for noncommercial purposes. Whoever passes on the software or parts of
  it must include the licence and the notices naming the original project and its source.
- **Commercial use**, e.g. by manufacturers or dealers, needs a separate licence. Please send enquiries to
  [peter@oe2pdr.org](mailto:peter@oe2pdr.org).

AnyTone is a trademark of its owner; Anyway is a private project with no affiliation to the manufacturer.
