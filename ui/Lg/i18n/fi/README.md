# Nestemäisen lasin perusmateriaali ja suunnittelutunnukset

Tarjoaa koko sivuston yhtenäiset `:root` CSS:n visuaaliset ja layout-muuttujatunnelmat sekä `.Lg`-luokan puoliksi läpinäkyvälle nestemäiselle lasipinnalle, ja isäntä voi ylikirjoittaa muuttujat ja mukauttaa teeman sekä sivun leveyden yhdellä kertaa.

## Käyttöesimerkki

```js
const panel = $div('Lg')
```

## Sisäiset muuttujat ja tyylit

- Väritunnukset: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pinta-asteikot ja otsikoiden ilme: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` sekä yhtenäisesti määritellyt uudelleenkäytettävät asteikot `--bg-ctl` (painikkeiden ja valitsimien lasimainen pinta), `--bg-err` (varoituspunainen), `--bg-hint` (teemasävyn vaalea varjostus), `--bg-lift`/`--bg-lift-hot` (vaalea nostettu pinta ja sen kohdatila) sekä `--bg-code` (kooditausta); komponentit käyttävät niitä suoraan muodossa `var(--bg-*)`, eikä jokaiselle tarvitse enää määritellä omaa varasteikkoa
- Asettelun ja rytmin tunnukset: `--w-max` (globaali suurin säiliön leveys, oletusarvo `1360px`), `--pad-x` (pöytäkoneella `24px` / mobiililla `16px`), `--sp-sec` (osion otsikon yläpuolinen tyhjätila `16px` / mobiililla `14px`), `--nav-top` (kiinnittyvän sivupalkin yläreunan siirtymä `68px`; kun `:root.NavHide` on koottu, arvo vaihtuu automaattisesti `16px:ksi`)
- Tyyliluokka `.Lg`: läpikuultava sumunlasitausta, ohut reunus ja yläreunan sisäinen korostus
