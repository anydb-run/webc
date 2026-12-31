# Näidiste kirjutamise ja silumise juhend

Iga komponent omab `ui/<Comp>/demo/` all oma välist, eraldi eelvaadet, mis on backendi eelnevatest ketastest vaba ning mitmekeelselt kohandatud, hõlmates iseseisvat silumist ja brauseriautomaatilist vastuvõtmist.

## 1. Näidiste kirjutamise reeglid (`ui/<Comp>/demo/`)

- Sisenemisfail `demo/_.js` eksportib puhta funktsiooni `(dom) => unmount`; desinstallimisel kasutage `$unRoot(wrap, [...])`, et puhastada komponent, `i18n`-tellimus ja DOM-sõlm.
- Näidistetekst kirjutatakse faili `demo/i18n/zh/_.nt` ja värskendatakse kohapealselt `$i18n` kaudu (looduskeelsete stringide hardkoodimine on keelatud; samuti ei tohi `demo/i18n/` puudumisel komponentidevahelisel tasemel taaskasutada komponendi enda `_.nt`-faili).
- Üldiste konteinerite paigutuses eelistage [ui/_demo](../../../ui/_demo/_.js) taaskasutamist (nt `DemoRow`, `DemoCol`, `DemoMsg`); komponendi näidistele omased stiilid kirjutatakse faili `demo/_.styl`; esitluseks mõeldud vahesid, tausta või raami ei tohi tagasi kirjutada komponendi enda `_.styl`-faili.
- Failis `demo/_.styl` on keelatud kasutada `@import '../_.styl'` või komponentidevahelist `@import`-i; näidistatav komponent ja sõltuvkomponendid tuuakse sisse JS-i `import` kaudu.
- Kasutage simuleeritud andmeid põhiseisundite ja tüüpiliste interaktsioonide kuvamiseks, vältides korduvaid ja liigseid elemente:
  - Näidistes ei korrata komponendi nime, pikki tutvustusi ega 「中文 / English」 keelenuppe
  - Lehe ülaservas on juba integreeritud [I18n](../../../ui/I18n/); ühe komponendi silumisel käiguga `bun dev <Comp>` lisab [dev.js](../../../pkg/cli/src/cmd/dev.js) automaatselt üleval paremas nurgas ülemaailmse keelevaliku
  - Modaalakende tüüpi komponendid (nt [Box](../../../ui/Box/)) peavad avaneva nupuvajutuse tulemusena; need ei tohi automaatselt leheküljele kerkides kogu lehte varjata

## 2. Kohaliku silumise käsud

- Käivitage kogu teegi näidiste veebisait (uute või muudetud `ui/` komponentide ja sõnade korral uuendatakse indeksit automaatselt ning toimub soe värskendus):

```sh
bun dev
```

- Käivitage ühe komponendi isoleeritud eelvaade (toetab HMR-i ja sõnade sooje värskendusi):

```sh
bun dev Copy
```

- Kasutage brauseris ühtset aadressi `http://127.0.0.1:3000` (kasutage `127.0.0.1`-i, mitte `localhost`-i).

## 3. Brauseri vastuvõtmise kontrollnimekiri

- Kontrollige, et konsoolis ja võrgupäringutes ei esineks 4xx/5xx vigu ega skriptierandeid.
- Nii lauaarvutis (`1280x800`) kui ka mobiilseadmes (`390x844`) ei tohi esineda horisontaalse kerimisriba üleujutust.
- Keelte vahetamisel (nt hiina / inglise / jaapani / araabia RTL) peavad näidistete pealkirjad, nupud ja olekutekstid kohapealselt sünkroonselt värskenduma.
- Vahekaardid, rippmenüü valikud, akende avamine ja sulgemine Esc-klahvi või varjutusega, kopeerimise tagasiside, otsingufiltreerimine ning klaviatuurinavigatsioon peavad kõik toimima korralikult.
- Kaardiloendid, sisestusväljad, koodiboksid ja ikoonnupud peavad servadelt joonduma ning tekst ei tohi kokku survestuda ega rehvile minna.
