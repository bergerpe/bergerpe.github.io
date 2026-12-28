---
layout: ../../../layouts/Page.astro
page: atlas
title: UKW Atlas OE
description: Which repeaters work at your location, and how far do you get direct on 2 m and 70 cm? A map of Austria, calculated with the Longley-Rice model and compared with real APRS packets.
---

<span class="label">Project · Online</span>

# UKW Atlas OE

You are on a summit with your handheld. Which repeater works here? And can you reach your friend down in the valley direct?
**UKW Atlas OE** gives you an answer for any point in Austria and up to 50 km beyond the border. (UKW is German for VHF
and above.)

It runs in the browser, best on a phone, with no sign-up and no advertising. If you download the maps first, it also works
where there is no network. The app is in German.

<a class="button primary" href="https://ukw.oe2pdr.org">Open UKW Atlas OE</a>
<a class="button secondary" href="https://github.com/bergerpe/ukw-atlas">Source code on GitHub</a>

<figure class="bilder">
<div>
<img src="/bilder/ukw-atlas/relais.webp" width="780" height="1720" alt="Map of Innsbruck with lines to six reachable repeater sites and a list of frequencies below" loading="lazy">
<img src="/bilder/ukw-atlas/ausbreitung.webp" width="780" height="1720" alt="Map around the Schafberg, coloured by range from the summit" loading="lazy">
<img src="/bilder/ukw-atlas/link-profil.webp" width="780" height="1720" alt="Terrain section from the Schafberg 24 km to the west with line of sight and Fresnel zone" loading="lazy">
</div>
<figcaption>Repeaters in Innsbruck, propagation from the Schafberg, terrain section from the Schafberg to the west. Map: © OpenStreetMap contributors, terrain © BEV (CC BY 4.0), ESA WorldCover, Copernicus. Repeaters: ÖVSV (CC BY 4.0).</figcaption>
</figure>

## What you can do with it

- **Find repeaters:** Tap the map or use your location. You see which repeaters work there, with frequency, offset, tone and
  mode. It contains the active Austrian voice repeaters on 2 m and 70 cm at 128 sites.
- **See your own propagation:** Choose your QTH or a SOTA summit, and the map is coloured where you should be heard.
  Your own device does the calculation, up to 100 km out.
- **Look closely at one path:** The link profile shows the terrain between two points, the line of sight and the Fresnel zone.
- **Work without a network:** Download 272 MB once, preferably on Wi-Fi, and all of Austria is on your device.

All you have to say is what you are using: a handheld, a handheld with a better antenna, a car or a roof antenna.

## How the idea came about

It all started with [APRS](/en/aprs/). I wanted to know how busy 144.800 MHz really is in Austria. For that I had to work out
who can hear whom in our mountains at all. The result was a terrain model for the whole country, and it suits repeaters
and direct contacts just as well: 144.8 MHz and the 2 m repeaters behave alike.

The best side effect: APRS brings the test along with it. Every packet heard direct is a real radio path with both ends
known. [More on that below.](#does-it-match-reality)

## How propagation is calculated

### 1. The terrain

In the Alps the mountain decides, not the distance. So it starts with terrain as accurate as possible: in Austria the laser scan of
the Federal Office of Metrology and Surveying (BEV), beyond it the European elevation model Copernicus GLO-30. The calculation uses one
height every 24 m. Narrow ridges have to survive in the model, otherwise you would transmit straight through the mountain on paper.

### 2. A slice through the landscape

For every point on the map, the program slices the terrain between transmitter and receiver, like a knife through a cake. It does
this for each repeater out to 160 km, with one point every 50 metres. Two things matter most:

- **The line of sight.** It sags because the earth is curved. The air bends radio waves a little, so one calculates with a slightly
  larger earth (factor 4/3).
- **The Fresnel zone.** A radio wave needs room around the line of sight. On 2 m, in the middle of a 25 km path, that is a good
  110 m to each side. If a hill reaches into it, the signal gets weaker even if you can still see the other station.

### 3. The model: ITM, also called Longley-Rice

From this slice, the **Irregular Terrain Model** (ITM) calculates how much of the signal is lost on the way. Anita Longley and
Phil Rice developed it in Boulder, Colorado, in the 1960s. It is old but proven, freely available and still widely used. It is meant for
20 MHz to 20 GHz.

The result is the **path loss** in decibels. It has two parts:

- **Free-space loss:** With distance, the signal spreads over an ever larger area. Twice the distance costs 6 dB. On 2 m
  it is about 104 dB at 25 km.
- **Extra loss from the terrain:** How much is added depends on how the two ends are placed.

| Situation | What the model calculates |
|---|---|
| **Clear view** | The direct signal and the ground reflection, which add up or cancel |
| **Behind an obstacle** | Diffraction: the wave bends at the edge and arrives behind it, weakened |
| **Very far away** | Scatter in the troposphere, usually too weak at our power levels |

Diffraction explains what surprises many people: **it often works without a clear view.** In the third picture above, a
hill just before the target blocks the view from the Schafberg. Over these 24 km the terrain costs about 30 dB extra, and still a
weak signal remains. This works better on 2 m than on 70 cm, because longer waves diffract more.

### 4. From decibels to "strong, medium, weak"

Path loss alone is of little use in the field. So the atlas turns it into three levels. For a station in a car or on a roof:

| Level | Path loss up to | Roughly on the S-meter |
|---|---|---|
| **strong** | 115 dB | from S9+10 |
| **medium** | 130 dB | S8 to S9 |
| **weak** | 145 dB | S5 to S7, often only at the right spot |

A handheld with its rubber duck has to make do with 10 dB less. This deduction and the S values are estimated, not measured.

<details>
<summary>For the precise: assumptions and technology</summary>

- **ITM:** point-to-point mode, median for time, location and situation (50 % each), vertical polarisation, continental
  temperate climate, average ground (relative permittivity 15, conductivity 0.005 S/m).
- **Core:** The NTIA model has been ported to Rust. On 60,000 random terrain profiles it matches the original to within
  2·10⁻¹² dB. The same core runs as WebAssembly in your browser.
- **Antenna heights:** handheld and car 1.5 m, better portable antenna 3 m, roof 10 m. For most repeaters the database
  gives no height; 10 m is assumed there.
- **Power:** the same for all repeaters, because the real figures are not published.
- **Your own propagation:** your device calculates with one height every 51 m. Compared with the fine terrain, 94 % of the points tested
  get the same level.
- Everything else is in the [technical description](https://github.com/bergerpe/ukw-atlas/blob/main/docs/technik.md) (German).

</details>

## Does it match reality?

A colourful map is quickly drawn. The interesting question is whether it matches reality. This is where APRS comes in: stations transmit
their position, and whoever hears them has proof that the path works.

### What we know so far

My I-Gate OE2PDR-2 records everything it hears. We compared that with what was transmitted within 200 km: 13,088 packets in a good 17 hours,
1,042 of them heard direct. This is how often they arrived, depending on the calculated path loss:

<figure class="bars" role="group" aria-label="Share of packets heard by calculated path loss">
<figcaption>Packets heard direct, in percent</figcaption>
<div class="bar"><span class="name">up to 110 dB <small>9 locations</small></span><span class="track"><span class="fill" style="width:100%"></span><span class="val">100 %</span></span></div>
<div class="bar"><span class="name">110–120 dB <small>25 locations</small></span><span class="track"><span class="fill" style="width:77%"></span><span class="val">77 %</span></span></div>
<div class="bar"><span class="name">120–130 dB <small>21 locations</small></span><span class="track"><span class="fill" style="width:60%"></span><span class="val">60 %</span></span></div>
<div class="bar"><span class="name">130–140 dB <small>15 locations</small></span><span class="track"><span class="fill" style="width:36%"></span><span class="val">36 %</span></span></div>
<div class="bar"><span class="name">140–150 dB <small>28 locations</small></span><span class="track"><span class="fill" style="width:0%"></span><span class="val">0 %</span></span></div>
<div class="bar"><span class="name">150–170 dB <small>65 locations</small></span><span class="track"><span class="fill" style="width:3%"></span><span class="val">3 %</span></span></div>
<div class="bar"><span class="name">over 170 dB <small>946 locations</small></span><span class="track"><span class="fill" style="width:0%"></span><span class="val">0 %</span></span></div>
<p class="foot">Measured in December 2026 at a single station with a roof antenna. The packets below 140 dB come from only a few transmitters.</p>
</figure>

So the model separates "works" from "does not work" well. The levels in the atlas are based on this comparison, with slightly more generous limits.

There was a surprise, too: in winter it made no measurable difference to stations on the move whether they were in a forest, in a town or
in the open. So the atlas adds no extra loss for trees and houses.

### What we plan next

One receiver and a few winter days are a start, no more. The recording continues, and this is on the list:

- **More data:** The comparison at OE2PDR-2 will be repeated with one to two weeks of data. Then we will see whether the
  levels hold.
- **Summer:** From May the trees are in leaf. We will compare again, with deciduous and coniferous forest kept apart.
- **Handhelds:** The 10 dB deduction is still an estimate. Measurements from summits and cars could replace it with a real value.
- **70 cm:** So far this band is only calculated. LoRa APRS on 433.775 MHz may help to check it.
- **Direct contacts:** We want to compare these with real contacts as well, above all those without a clear view.

Some care is needed here: **a missing packet does not mean that the path does not work.** Perhaps someone else was transmitting at that moment. The
APRS network on the internet also keeps only one copy of each packet. So this comparison only uses receivers that record everything, and never a
single packet but always the rate.

Only summarised figures are published, no one else's call signs or locations.

## What the atlas cannot do

- **Reflections:** A rock face sometimes sends a signal round the corner that the atlas does not know about.
- **Forest and buildings:** Deep in a forest, indoors or in leafy summer it can be much worse.
- **Tropo openings and interference:** The normal case is calculated. Weather and noise change it.
- **Outages:** The atlas does not know whether a repeater is currently on the air.

<p class="note"><strong>Important:</strong> All results are calculated and are no promise. In an emergency, do not rely on a repeater being
within reach.</p>

Does something work for you that should not according to the map, or the other way round? I would love to know!
[Write to me](/en/contact/), ideally with place, radio and repeater. Have fun trying it out, and 73!

## Sources and licence

- Repeaters: [ÖVSV](https://repeater.oevsv.at), CC BY 4.0, some locations corrected.
- Terrain: BEV, Airborne Laserscanning, CC BY 4.0. Outside Austria Copernicus DEM GLO-30, © DLR e.V. 2010–2014 and © Airbus
  Defence and Space GmbH 2014–2018, provided under COPERNICUS by the EU and ESA.
- Map: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL. Land cover: © ESA WorldCover 2021, CC BY 4.0.
- SOTA summits: Summit database © [Summits on the Air](https://www.sota.org.uk). The atlas is not a service of the SOTA programme.
- Propagation model: [ITM by NTIA/ITS](https://github.com/NTIA/itm), after A. G. Longley and P. L. Rice, "Prediction of Tropospheric
  Radio Transmission Loss Over Irregular Terrain", 1968.
- APRS comparison: own recording and calculation, December 2026.

The program code is licensed under the [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/).
