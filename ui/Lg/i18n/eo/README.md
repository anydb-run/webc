# Bazaj materialoj kaj dezajnaj ŝlosiloj por likva vitro

Providu tutrete unuformajn `:root` CSS-vidajn kaj aranĝajn variablajn ŝlosilojn, kiel ankaŭ la duontravideblan likvoglasan surfacan klason `.Lg`, permesante al la gastiganto superverki variablojn por unuklaka adaptado de la temo kaj paĝa larĝo.

## Ĉefaj punktoj de enmeto

En la enirejo de la komponanto, kiu uzas v itran materialon, importu `./ui/Lg/_.js`. Aldonu rekte la klason `Lg` al la ujo, aŭ citu la jenajn variablojn en la stiloj de la komponanto. Temaj superregoj metu sur la koncernan ujon; ne neceszas registri JavaScript-retvokojn.

## Ekzemploj de uzo

```js
const panel = $div('Lg')
```

## Ĝeneralaj ikonoj

Uzu `mask-image` por citi `--ico-chevron` (fleĉo kun fendo), `--ico-check` (marko) aŭ `--ico-clear` (cirkla forigo), kaj uzu `currentColor` por ke la ikono sekvu la koloron de la teksto. La fleĉo kun fendo defakte dekstren montriĝas. Metu `scale var(--ico-forward-x) 1` por indiki antaŭeniron, aŭ `scale var(--ico-back-x) 1` por indiki revenon. La direkto sekvas la plej proksiman ujon kun `dir="rtl"` aŭ `dir="ltr"`.

## Enkonstruitaj variabloj kaj stiloj

- Koloraj ŝlosiloj: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Surfacaĵaj gradientoj kaj titolo-teksturo: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, kaj la unue difinitaj reuzeblaj gradientoj `--bg-ctl` (butona/elektanta vitra surfaco), `--bg-err` (averta ruĝo), `--bg-hint` (malforta nuanco de la temo), `--bg-lift`/`--bg-lift-hot` (helaj leviĝantaj surfacoj kaj iliaj hover-statoj), `--bg-code` (koda fono); la komponantoj rekte citas per `var(--bg-*)`, sen plu skribi proprajn rezervajn gradientojn
- Signoj por aranĝo kaj ritmo: `--w-max` (globale maksimuma larĝo de la ujo, defaŭlte `1360px`), `--pad-x` (`24px` por labortabloj / `16px` por poŝtelefonoj), `--sp-sec` (supra marĝeno ĉe sekcio-titoloj: `16px` / `14px` por poŝtelefonoj), `--nav-top` (supra transloko de la fiksa flanka menuo: `68px`, kiu aŭtomate ŝanĝiĝas al `16px` en la plegita stato de `:root.NavHide`)
- `.Lg` provizas duontravideblan frostitvitran fonon, maldikan randon kaj supran elstaraĵon.
- `.LgPanel` provizas la randon, ombron kaj vidkampaj grandecolimoj por la malsuprenfalanta ŝvelaĵo. `.LgOption` uzas Flex por aligi la nomon de opcio kaj la helpan tekston en apartaj kolumnoj.
- `.LgEllipsis` montras tekston en unu linio, kiu superas la disponeblan larĝon, kiel tri poentojn. Kiam ĝi troviĝas en nestita Flex-ujo, metu `min-width: 0` al la gepatra ujo, kiu devas kuntiriĝi.
