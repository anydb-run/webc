# Bazaj materialoj kaj dezajnaj ŝlosiloj por likva vitro

Providu tutrete unuformajn `:root` CSS-vidajn kaj aranĝajn variablajn ŝlosilojn, kiel ankaŭ la duontravideblan likvoglasan surfacan klason `.Lg`, permesante al la gastiganto superverki variablojn por unuklaka adaptado de la temo kaj paĝa larĝo.

## Ekzemploj de uzo

```js
const panel = $div('Lg')
```

## Enkonstruitaj variabloj kaj stiloj

- Koloraj ŝlosiloj: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Surfacaĵaj gradientoj kaj titolo-teksturo: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, kaj la unue difinitaj reuzeblaj gradientoj `--bg-ctl` (butona/elektanta vitra surfaco), `--bg-err` (averta ruĝo), `--bg-hint` (malforta nuanco de la temo), `--bg-lift`/`--bg-lift-hot` (helaj leviĝantaj surfacoj kaj iliaj hover-statoj), `--bg-code` (koda fono); la komponantoj rekte citas per `var(--bg-*)`, sen plu skribi proprajn rezervajn gradientojn
- Signoj por aranĝo kaj ritmo: `--w-max` (globale maksimuma larĝo de la ujo, defaŭlte `1360px`), `--pad-x` (`24px` por labortabloj / `16px` por poŝtelefonoj), `--sp-sec` (supra marĝeno ĉe sekcio-titoloj: `16px` / `14px` por poŝtelefonoj), `--nav-top` (supra transloko de la fiksa flanka menuo: `68px`, kiu aŭtomate ŝanĝiĝas al `16px` en la plegita stato de `:root.NavHide`)
- Stila klaso `.Lg`: duontravidebla matvitra fono, maldika rando kaj supra interna brilo
