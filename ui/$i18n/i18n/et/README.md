# Laadige sõnastikku vajadusel ja uuendage komponente keele vahetamisel kohapeal

Komponent tellib teksti `$i18n` kaudu. Mitu komponenti jagavad praegust keelt ning sama päritoluga vahelehed sünkroonivad andmeid `BroadcastChannel` kaudu. Kui keelevaliku nupp on vajalik, kasutage koos [I18n](../../../I18n/i18n/zh/README.md).

## Keele vahetamine

WebC-i saidid ja iseseisvad eelvaated alustavad automaatselt. Rakendust käsitsi koostades määrake keelte loend ja lähtekeel enne komponentide kinnitamist. Kui kolmas parameeter jäetakse välja, tuvastab `init` algkeele automaatselt.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Rakenduse sulgemisel kutsuge esmalt `un()`, et tühistada oma tellimus, seejärel `unLang()`, et sulgeda vahelehtedevaheline kanal, puhastada vahemälu ja lõpetada sõnastiku sidumine. Korduv alustamise järel ei sule vana puhastusfunktsioon uut instantsi.
- `init(lang_li, source, initial?)`: määrab kasutatavate keelte loendi ja lähtekeele; kui `initial` jäetakse välja, tuvastatakse see automaatselt ning tagastatakse puhastusfunktsioon. Parameetriteta kutse peatab jälgimise, sulgeb kanali ja tühjendab vahemälu.
- `LANG` ja `LANG_LI` tähistavad vastavalt praegust keelt ja kasutatavate keelte loendit.
- `langDetect(lang_li, source, candidate?)` proovib järjest määratud keelt, kohalikku salvestust ja brauseri eelistusi ning langeb lõpuks tagasi lähtekeelele või loendi esimesele elemendile.
- `onLang(fn)` kutsub funktsiooni kohe, kui keel on juba olemas. Eemaldamisel kutsuge tagastatud `un()`.
- `setLang(code)` uuendab praegust keelt ja teavitab tellijaid. Sama keele korduv määramine ei põhjusta värskendust.

## Komponentide tekst

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` vajab WebC-i kompilaatori töötlemist. Tagastuskutse parameeter vastab komponendi lähtekeele `_.nt` võtmetele. Eemaldamisel kutsuge `un()`. Jooksutamise ajal ignoreeritakse vanu päringuid, mis tagastatakse enne keele vahetamist või pärast eemaldamist. Kui praegune päring ebaõnnestub, jäetakse juba kuvatud tekst alles, viga väljastatakse konsoolile ja ebaõnnestunud vahemälu tühjendatakse. Järgmisel korral selle keele laadimisel saab päringu uuesti esitada. Otse installitud või CDN-ist imporditud komponendid on juba kompileeritud.

## Laadimisviisid

- Tervel saidil kasutage `setPacks(prefix, hash_li)`, kus `hash_li` järjestus vastab keelte loendile. `setProdLoad(load)` registreerib kohandatud laadija; `load(code)` tagastab Promise, mis lahendatakse kaheulatuslikuks massiiviks, kus komponendid on järjestatud numbri järgi ja iga komponendi kirjed on paigutatud kompileerimise järjestuses. Uuesti registreerimine tühjendab kogu saidi keelepakettide vahemälu.
- `langWait(code)` eellaadib kogu saidi keelepaketi. See loeb keele vastavuse tulemuse põhjal vahemälu ja viskab laadimise ebaõnnestumisel vea. Arendusrežiimis impordige `$i18n/dev.js` failist `devWait(comp_key, code)`, et eellaadida ühe komponendi sõnastik.
- `i18nReg(comp_id, apply)` tellib kogu saidi sõnastiku; `i18nComp(meta_url, source, lang_li, base_rel, apply)` tellib iseseisva komponendi sõnastiku; `i18nDemo(source, lang_li, prefix, hash_li, apply)` tellib veebidesmo sõnastiku. Kõik kolm tagastavad puhastusfunktsiooni ning `apply` võtab vastu komponendile vastava kirjetemassiivi või objekti.
- `@webc.site/ui/$i18n/dev.js` eksportib ka `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` ja `devWatch(path, refresh = i18nDevDrop)`. `devWatch` tagastab peatamisfunktsiooni, mis sulgeb sündmuste voogu lehe peitumisel. Komponentide lähtekood kasutab ühtselt `$i18n`-i; arenduskompileerija valib automaatselt arendusversiooni, allalaaditav ja CDN-versioon ei sisalda soojauuenduslogikat.
