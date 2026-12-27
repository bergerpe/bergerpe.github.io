---
layout: ../../layouts/Page.astro
page: aprs
title: APRS
description: APRS can do much more than positions on a map – messages, weather, SOTA spots, objects. Plus path and interval, and a look at the real traffic in Austria.
---

<span class="label">Project · Online</span>

# APRS

Many of us know APRS as colourful dots on a map. There is so much more to it! APRS stands for **Automatic Packet
Reporting System**, not "Position Reporting System". It is an information system that we radio amateurs run together,
without any central office. If you have something to tell, you send a short data packet on its way: "I'm on the
summit", "It's raining here", "There's a repeater over here" or simply "Hi, are you QRV?". Its inventor Bob Bruninga,
WB4APR, put it this way: "APRS is info, not just tracking."

We all share **one single channel** for this. With a little consideration there is room for everyone. You can see what
our channel looks like [on the map below](#what-its-like-over-here).

<div class="wrap-first">

## All the things APRS can do

| Content | For example |
|---|---|
| **Messages** | Short text of up to 67 characters to a call sign, with acknowledgement |
| **Bulletins** | News for everyone, say about a field day or an exercise |
| **Objects** | Repeater with frequency and tone, meeting point, event or incident site on the map |
| **Weather** | Temperature, wind, air pressure and rain from weather stations |
| **Telemetry** | Voltage, water level or temperature of a remote site |
| **Status** | "QRV 145.500" or "on the summit until 3 pm" |
| **Position** | Where you are right now – the best-known use, but only one of many |

### How your packet gets there

- **Directly:** whoever hears you has your packet. Nothing else is needed.
- **Via digipeaters:** they repeat your packet on the same frequency and carry it over the next mountain. Messages
  travel this way too, without the internet and without a server.
- **Via I-gates:** they pass your packet on to the internet, to the worldwide APRS-IS. That is where maps such as
  [aprs.fi](https://aprs.fi) and the services in the next section get their data.

And if the internet goes down? Then we simply keep transmitting. That is what makes APRS so interesting for emergency
communication and exercises.

## Go on, send a message!

The nicest part of APRS is the one used least: messages. You send them to a call sign **with SSID**, for example to
`OE2ABC-7`. The other station's radio acknowledges by itself. If no acknowledgement arrives, your radio tries a few
more times.

**A tip that saves a lot of frustration:** send a beacon first, and only then the message. An answer from the internet
only reaches you through an I-gate that also transmits and has heard you recently. Many I-gates only receive. Then
your request gets through, but the answer cannot find its way back to you.

### Services to try out

There does not have to be a human at the other end. These services answer automatically, just send the text to their
name:

| Service | Your message | What happens |
|---|---|---|
| **MPAD** | `tomorrow` | Tomorrow's weather at your position, worldwide |
| **MPAD** | `Salzburg;at` | The weather at a place |
| **MPAD** | `repeater 70cm` | The nearest repeater, also with `dmr`, `dstar` or `fm` |
| **MPAD** | `satpass iss` | The next pass of the ISS |
| **DAGA** | `J` | You keep getting SOTA spots on your radio; `U` makes it quiet again |
| **DAGA** | `P145500F` | Spots you on 145.500 MHz in FM. Set your call sign and summit once before: `M OE2ABC/P` and `R OE/SB-001` |
| **WXBOT** | `LOWS` | Airport weather (METAR) for Salzburg. WXBOT only makes forecasts for the USA; over here MPAD is the better choice |
| **EMAIL-2** | `name@example.org Arrived safely` | Sends an e-mail |
| **ANSRVR** | `CQ SOTA Hello from OE2` | Goes to everyone in the group, and from then on you are part of it |
| **QRX** | see the registry below | Mailbox: keeps the messages you missed |

Behind these services are radio amateurs who do this in their spare time, so now and then something is down. The
[APRS Service Registry](https://services.aprslive.com/) shows what is running. Sadly there is no SMS gateway for
Austria at the moment.

Keep in mind: with APRS the whole world reads along, and messages are stored on the internet. Private matters do not
belong there, and amateur radio rules apply to e-mails too.

## Frequencies

| Frequency | Use |
|---|---|
| **144.800 MHz** | This is where APRS happens in Europe, at 1200 baud |
| **433.775 MHz** | LoRa APRS: a different technique with its own devices, long range with little power |

For the curious: at times there is APRS via the space station ISS too, on 145.825 MHz.

## Path and interval

The path says how often your packet may be repeated. There is a catch: it is not one digipeater that repeats it, but
**every** one that hears you. One little beacon quickly turns into several transmissions. With these values you get
through well and leave the others some air:

| Station | Path | Interval |
|---|---|---|
| **On the move**, by car or on foot | **WIDE1-1,WIDE2-1** | **fixed 5 min** |
| On the move, when a digipeater with I-gate is easy to reach | WIDE1-1 | fixed 5 min |
| **Fixed stations and objects** | WIDE2-1 | **20 min** |
| Weather station | WIDE2-1 | 15 min |
| You reach an I-gate directly | no path | as above |

- **Why 20 minutes?** Switch on your radio, and after 20 minutes you have the complete picture: every fixed station and
  object in the area has been heard once. More is not needed, the house is not going to run away.
- **Two hops at most.** The nearest I-gate usually has your packet after the first. With WIDE3-3 you keep digipeaters
  busy that are far away, and gain next to nothing yourself.
- **Fixed 5 minutes instead of SmartBeaconing.** SmartBeaconing sounds clever, but on a winding road it often transmits
  every minute or even more. With 5 minutes, beacons are about 8 km apart at 100 km/h, which is almost always enough.
  And if you want to be seen right now, just press "send" yourself.
- **Parked?** Then switch the beacon off or set it to 20 minutes.
- **WIDE1-1 belongs in first place.** RELAY, TRACE and WIDE without a number are history.

Curious where you are being heard? On aprs.fi, "Raw packets" shows which way your packets went.

## What it's like over here

APRS is becoming popular again, and that is great! But how busy is the channel really? We wanted to know and recorded
the traffic in Austria. Here are ten minutes of it, at four times the speed:

<figure class="karte" id="aprs-karte">
<canvas role="img" aria-label="Animated map of Austria: stations send APRS packets, digipeaters repeat them"></canvas>
<div class="bedienung"><button type="button" disabled>Play</button><output></output><span class="key" style="--dot:#fff">Station transmits</span><span class="key" style="--dot:#35d6c6">Digipeater repeats</span><span class="key" style="--dot:#ff4d74">Reception disturbed</span></div>
<p class="foot">Traffic of 22 December 2026 from 13:00 on 144.800 MHz. Who hears and repeats what is calculated. No call signs are included, and all locations are deliberately inaccurate. Terrain © BEV (CC BY 4.0), abroad Copernicus DEM GLO-30 © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the EU and ESA. Propagation model ITM by NTIA.</p>
</figure>
<script type="module" src="/aprs/karte.js"></script>

What we noticed in three days before Christmas:

- 258 stations were on the air, plus 33 digipeaters and 91 I-gates. Together they make about 10 packets per minute.
- **59 %** of the packets come from stations that do not move at all. Only **29 %** come from cars and handhelds.
- More than half of the stations we could evaluate send their position more often than every 5 minutes.

### Together we make room

What if we all transmitted a little less often? We worked it out with the real sites and the terrain:

<figure class="bars" role="group" aria-label="Load on the channel, today = 100">
<figcaption>Load on the channel (today = 100)</figcaption>
<div class="bar"><span class="name">Today</span><span class="track"><span class="fill" style="width:55.9%"></span><span class="val">100</span></span></div>
<div class="bar hi"><span class="name">Today, used sparingly</span><span class="track"><span class="fill" style="width:29.1%"></span><span class="val">52</span></span></div>
<div class="bar"><span class="name">Twice as many stations</span><span class="track"><span class="fill" style="width:100%"></span><span class="val">179</span></span></div>
<div class="bar hi"><span class="name">Twice as many, used sparingly</span><span class="track"><span class="fill" style="width:55.3%"></span><span class="val">99</span></span></div>
<p class="foot">"Sparingly" means: position every 5 minutes at most, two hops at most, fixed stations and objects every 20 minutes. All values are rounded and accurate to about 5 points.</p>
</figure>

**Used sparingly, the load drops by almost half. Then there would be room for twice as many of us.** The longer
interval helps most, above all at the fixed stations. The shorter path helps as well, but matters much less.

To be honest: your own reception will hardly improve today, because there is still enough air on the channel. This is
about room for everyone who is yet to join.

<details>
<summary>For the curious: how we calculated</summary>

- **Recording:** 19 to 21 December 2026 (72 hours) via APRS-IS, only 144.800 MHz in Austria. The calculation used the
  traffic of 26 hours on 21 and 22 December 2026.
- **Radio links:** Longley-Rice model (ITM) on a terrain model from laser scan data.
- **24 runs:** we do not know exactly which digipeaters are active. So we calculated 24 times with differently drawn
  networks and took the median. The middle 80 % of the runs are at −42 to −51 % for "sparingly", at +76 to +85 % for
  twice as many stations, and at −8 to +11 % when those transmit sparingly.
- **One by one:** the 5-minute interval alone gives about −29 %, the shorter path alone about −4 %.
- **Measured:** at the I-gate OE2PDR-2 the channel was occupied 10.3 % of the time. The model was also tuned to this
  one measurement.
- **What is missing:** packets that no I-gate heard. And shortly before Christmas in winter there may be less going on
  than on a summer weekend.

</details>

## Call sign and SSID

The SSID after the call sign tells what kind of station is transmitting. These have become customary:

| SSID | Station |
|---|---|
| none | Fixed station at home |
| -5 | Other networks, e.g. D-STAR (D-PRS) or smartphone |
| **-7** | **Handheld**, portable |
| -8 | Boat, caravan, second vehicle |
| **-9** | **Vehicle** (main radio) |
| -10 | Internet, I-gate |
| -13 | Weather station |

Give every radio its own SSID. Otherwise you jump back and forth on the map, and messages end up at the wrong radio.

## Beacon and comment

- **Comment:** short and useful, for example "QRV 145.500". Then everyone knows where to call you.
- **Symbol:** pick one that suits you: person, car or house. It is the first thing others see of you.
- **At home:** not everyone needs to know exactly where you live. With reduced accuracy (position ambiguity, e.g.
  ≈ 2 km) you are still on the map.

## Common stumbling blocks

| Stumbling block | What happens | Better |
|---|---|---|
| WIDE3-3 or longer | Your packet keeps digipeaters busy far beyond your region | two hops at most |
| SmartBeaconing or beacons every minute | The channel fills up, messages get lost | fixed 5 minutes |
| Fixed station beacons every few minutes | The house is still in the same place | 20 minutes |
| Only beacons, never a message | The best part of APRS goes to waste | send `tomorrow` to MPAD right away |
| Old path (RELAY, WIDE, TRACE) | Your packet is not passed on | WIDEn-N as above |
| Same SSID on two radios | You jump on the map, messages go astray | one SSID per radio |
| Exact home address visible by accident | Everyone can see where you live | reduced accuracy |

## In the radios

| Radio | APRS | Settings |
|---|---|---|
| AnyTone AT-D890UV | APRS on 144.800 MHz with GPS; messages via a smartphone app (KISS TNC) | [Anyway](/en/projects/anyway/) sets call sign, SSID, path, interval, comment and fixed positions; side B stays on the channel "APRS" |
| Icom ID-52E PLUS, ID-50E | D-PRS via D-STAR only | On the radio |
| Radtel RT-950 PRO (SPARK) | APRS on 144.800 MHz with GPS, messages, KISS over cable or Bluetooth | On the radio |

And now: switch on your radio, send a beacon, write a message. Have fun and 73!

</div>

## Sources

- IARU Region 1, [VHF Managers Handbook 10.03](https://www.iaru-r1.org/wp-content/uploads/2026/02/VHF_Handbook_V10_03_final.pdf)
  (2026): band plan 144 MHz, "Guidelines for APRS" – as few hops as needed.
- Marco Bersani, IK2PIH: [APRS Performance and Limits](https://web.tapr.org/meetings/DCC_2020/IK2PIH/IK2PIH_APRS-Performance_and_limits-rev_1_02.pdf),
  TAPR DCC 2020 – the effect of repeated digipeating.
- Services (as of December 2026): [MPAD](https://github.com/joergschultzelutter/mpad) by DF1JSL,
  [DAGA](https://daga.ea2rcf.org/en/) by Radio Club Foronda ([commands](https://daga.ea2rcf.org/en/reference.php)),
  [WXBOT](https://sites.google.com/site/ki6wjp/wxbot) by KI6WJP, [EMAIL-2](https://www.aprs-is.net/Email.aspx),
  [overview by WB2OSZ](https://how.aprs.works/aprs-information-services/),
  [SMS gateway by NA7Q](https://aprs.wiki/) (supported countries).
- APRS-IS: [I-gate rules](https://www.aprs-is.net/IGateDetails.aspx) for messages.
- Traffic and simulation: own recording via APRS-IS and own calculation, December 2026.
