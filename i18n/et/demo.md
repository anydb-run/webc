# Näidiste kirjutamise ja silumise juhend

Iga komponent on `ui/<Comp>/demo/` all täielikult isoleeritud ja omab eraldi eelvaadet, mis ei vaja backendi ega eelnevaid sidestusi ning toetab mitut keelt, võimaldades iseseisvat silumist ja brauseriautomaatilist vastuvõtmist.

## 1. Näidiste kirjutamise reeglid (`ui/<Comp>/demo/`)

- Sisenemispunkt `demo/_.js` eksportib puhta funktsiooni `(dom) => unmount`. Desinstallimisel kasutage `$un([...], () => $rm(dom, wrap))`, et puhastada komponent, `i18n`-tellimused ja DOM-i sõlmed.
- Näidistekiri kirjutatakse faili `demo/i18n/zh/_.nt` ja värskendatakse kohapealselt `$i18n` kaudu (looduskeelsete keelte stringide hardkoodimine on keelatud; samuti ei tohi komponenti, millel puudub `demo/i18n/`, üle piiride kasutada, tuginedes komponendi enda `_.nt`-failile).
- Üldiste konteinerite paigutuses tuleb eelistada [ui/_demo](../../ui/_demo/_.js) taaskasutamist (nt `DemoRow`, `DemoCol`, `DemoMsg`). Komponenti näidistele mõeldud stiilid kirjutatakse faili `demo/_.styl`; esitluseks mõeldud vahesid, taustasid või raame ei tohi tagasi kirjutada komponendi enda `_.styl`-faili.
- Failis `demo/_.styl` on keelatud kasutada `@import '../_.styl'` ega komponentidevahelist `@import`-i; näidistatav komponent ja selle sõltuvused tuuakse sisse JS-i `import`-i kaudu.
- Kasutage tuumaoleku ja tüüpiliste interaktsioonide kuvamiseks simuleeritud andmeid, vältides korduvaid ja liigseid elemente:
  - Näidises ei tohi korrata komponendi nime, pikki tutvustusi ega keelelülitusnuppu „Hiina / Inglise".
  - Lehe ülaosas on juba integreeritud [I18n](../../ui/I18n/); üksiku komponendi silumisel käiguga `bun dev <Comp>` lisab [dev.js](../../pkg/cli/src/cmd/dev.js) automaatselt üleval paremas nurgas ülemaailmse keelelüliti.
  - Modaalakende tüüpi komponendid (nt [Box](../../ui/Box/)) käivitatakse nupuvajutusega; need ei tohi automaatselt lehele paigaldudes avaneva aknaga kogu lehte varjata.

## 2. Kohaliku silumise käsud

- Käivitage kogu teegi näidiste veebisait (uute või muudetud `ui/` komponentide ja kirje korral uuendatakse indeksit automaatselt ning toimub kuumvärskendus):

```sh
bun dev
```

- Käivitage üksiku komponendi isoleeritud eelvaade (toetab HMR-i ja kirjete kuumvärskendust):

```sh
bun dev Copy
```

- Juurdepääs brauseris toimub alati aadressilt `http://127.0.0.1:3000` (kasutage `127.0.0.1`, mitte `localhost`).

## 3. Brauseri vastuvõtmise kontrollnimekiri

- Kontrollige, et konsoolis ja võrgupäringutes ei esineks 4xx/5xx vigu ega skriptierandeid.
- Nii lauaarvutis (`1280x800`) kui ka mobiilseadmes (`390x844`) ei tohi esineda horisontaalset kerimisriba ega üleujutust.
- Eri keelte (nt hiina, inglise, jaapani ja araabia RTL) vahetamisel peavad näidistepealkiri, nupud ja olekutekstid kohapealselt sünkroonselt värskenduma.
- Vahekaardid, rippmenüü valikud, akende avamine ja sulgemine Esc/taustamaskiga, kopeerimistagasiside, otsingufiltreerimine ning klaviatuuriga navigeerimine peavad kõik korralikult toimima.
- Kaardiloendid, sisestusväljad, koodiboksid ja ikoonnupud peavad servadega joonduma ning tekst ei tohi kokku suruda ega rehvile minna.
