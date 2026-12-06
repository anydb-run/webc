# Näidiste kirjutamise ja silumise juhend

Iga komponent sisaldab `ui/<Comp>/demo/` all iseseisvat eelvaadet, mis töötab ilma backendi- ega esilinkideta, võimaldades hõlpsalt iseseisvalt siluda ja brauseri automatiseeritud vastuvõttu teostada.

## 1. Näidiste kirjutamise eeskirjad (`ui/<Comp>/demo/`)

- Sisestamisfail `demo/_.js` eksportib puhta funktsiooni `(dom) => unmount`, mis puhastab komponenti ja sündmuste tellimusi desinstallimisel.
- Näidiste paigutuse stiilid kirjutatakse faili `demo/_.styl`; esitluseks kasutatavaid vahesid, taustasid või raame ei tohi tagasi komponenti enda `_.styl`-i kirjutada.
- Keelatud kirjutada `demo/_.styl`-is `@import '../_.styl'` või komponentidevahelisi `@import`i; demokomponent ja selle sõltuvad komponendid tuleb sisse viia JS `import`i kaudu.
- Näita mockandega tuuseisundeid ja tüüpilisi interaktsioone, väldi korduvaid ning üleliigseid elemente:
  - Ära korrata demofailis komponentide nimesid, pikki sissejuhatusi ega „kiine / inglise" keelevalikunuppe
  - Demosaite ülaservas on juba integreeritud [I18n](../../ui/I18n/); ühe komponendi silumisel käsklusega `bun dev <Comp>` paneb [dev.js](../../pkg/cli/src/cmd/dev.js) automaatselt ülaservas paremasse nurgasse globaalse keelevalikunupu
  - Modaalaknana komponentide (nt [Box](../../ui/Box/)) käivitamine toimub nupu vajutusega; ära lase neid kinnitamisel automaatselt avada, et nad ei katteks kogu lehte

## 2. Kohalikud debugimiskäsuroad

- Käivita kogu kataloogi esitlemissaidi eelvaade:

```sh
bun dev
```

- Käivita üksikkomponendi isoleeritud eelvaade (toetab HMR-i ja sõnastiku soojade uuenduste):

```sh
bun dev Copy
```

- Külasta brauseris ühtselt aadressi `http://127.0.0.1:3000` (kasuta `127.0.0.1`, mitte `localhost`).
- Pärast komponendi kausta lisamist või kustutamist kausta `ui/` all tuleb käivitada uuesti `bun dev`, et kausta indeksigausher uuesti skanniks kõik komponendid.

## 3. Brauseri vastuvõtmise kontrollnimekiri

- Kontrolli, et konsoolis ja võrgupäringutes ei esine 4xx/5xx viga ega skriptierandeid.
- Töölaual (`1280x800`) ja mobiilis (`390x844`) ei tohi ilmuda horisontaalset kerimisriba.
- Vahekaardid, ribamenud, hüpikaknade avamine ja Esc/ümbrise kaudne sulgemine, kopeerimise tagasiside, otsingufiltreerimine ning klaviatuurinavigatsioon peavad kõik toimima korralikult.
- Kaardirostist, sisendväljad, koodiväljad ja ikooninuppude servad on ühte johte; tekst ei ole kokku surutud ega ridadest murduda.
