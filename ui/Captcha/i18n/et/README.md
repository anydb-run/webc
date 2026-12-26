# Nebula lennu kontrollkood

Vaadake valge taustaga kaardil olevat oranži dünaamilist legendi, lohistage all asuvat lennukit, et suunata see lendurile, millel on sama muster, ja hoidke vajutust tulistamiseks. Kui sama lendurit tabatakse pidevalt 300 millisekundi vältel, kaotab see ühe elulahtri. Vastamisi, eemaldamisel või sihi vahetamisel põrkab mahaarvamata osa elutulbast tagasi. Teisel elutule mahaarvamisel valib lendur juhuslikult ühe neljast teisest lendurist, mille kohaga ta vahetub. Järgides heledat äärjoont sihitakse algset mustrit uuesti; neli täielikult mahaarvatud lahtrit piisab lenduri purjumiseks. Iga mäng kestab 25 sekundit. Tagasiloendusriba muutub roheliselt kollaseks, viimastel 5 sekundil punaseks ning pilsab kergelt. Vale sihtmärgi purjumisel, kontrolli ebaõnnestumisel või aja möödumisel kuvab valge kaart “Kontroll ei õnnestunud”. Uus ülesanne küsitakse alles pärast nupu “Klõpsa siin, et mängida uuesti” vajutamist.

- Puuteekraanil saab kahe sõrmega üheaegselt sihida ja tulistada. Töölauaversioonis lohistage lennukit hiirega; tulistamiseks hoidke vajutamist F-klahvil või tulistusnupul.
- Kui ülesande hankimine, legendi dešifreerimine või saatmise ootus ületab 8 sekundit, katkestatakse käiv toiming; uuesti proovimisel küsitakse uus ülesanne. Saadetud toiminguid ei edastata automaatselt uuesti.
- Fookuse kaotamisel peatub proovivõtmine ja joonistamine. Kui oodatakse akna aktiveerimist, kuvatakse käivitusnupp; fookuse taastumisel jätkatakse automaatselt. Tagasiloendus jätkub; kui aeg on mööda saanud, jääb leht naastes ikka katselehele.
- Oranž nool viitab kahemõõtmelisele SVG legendile. Lenduri sees asuv ruumiline osakestemuster alustab pöörlemist juhuslikust algnurgast, pöörleb ühe täispöörduse vertikaaltelje ümber ja kuvatakse tsükliliselt. Mängu renderdab [Captcha3d](../Captcha3d); keele vahetamisel säilitatakse käiv ülesanne, sihi asukoht ja progress.

## Ühendamine

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` tagastab `[id, hint, field]`. Ülesande ID on 16 baiti, pilt on SVG Blob ja mänguandmed on Uint8Array.
- `submit(id, commands, trace, signal)` tagastab `[PASS]` või `[RETRY]`. Ebaõnnestunud vastus ei sisalda uut ülesannet. Võrguerialud visatakse otse edasi.
- `commands` sisaldab ühte bati iga 50 ms järel. Trajektoor on `[sisestustüüp, kestus ms, näidispunktid]`; iga punkt sisaldab esitamisest möödunud millisekundeid, suhtelisi koordinaate lõuendi suhtes ja katkemismärki. Kogu lehe kursorit salvestatakse ainult selle ülesande aktiivse perioodi jooksul, säilitades maksimaalselt 63 punkti. Liikumissündmuste puudumisel on punktide loend tühi.
- Kutsu `unmount()`, et puhastada kuulajad, animatsioonid, pildi aadressid ja pooleliolevad päringud. Akna sulgemisel tagastatakse false, edukal lõpetamisel true.

Kohalikus demonstratsioonis kutsutakse Wasm-i Worker'is, mis sobib juhtimise proovimiseks. Serveripoolseks kontrollimiseks tuleb kasutada [Captcha.api](../Captcha.api).
