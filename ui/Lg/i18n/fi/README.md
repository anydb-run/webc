# Nestemäisen lasin perusmateriaali ja suunnittelutunnukset

Tarjoaa koko sivuston yhtenäiset `:root` CSS:n visuaaliset ja layout-muuttujatunnelmat sekä `.Lg`-luokan puoliksi läpinäkyvälle nestemäiselle lasipinnalle, ja isäntä voi ylikirjoittaa muuttujat ja mukauttaa teeman sekä sivun leveyden yhdellä kertaa.

## Käyttöesimerkki

```js
const panel = $div('Lg')
```

## Sisäiset muuttujat ja tyylit

- Väritunnukset: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pintojen liukuvärit ja otsikoiden tuntuma: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Layout- ja rytmitunnukset: `--w-max` (yleinen suurin säiliön leveys, oletus `1360px`), `--inset-x` (kapselin/sivupalkin optisen sisätyhjän tilan kompensaatio `21px`), `--pad-x` (työpöydällä `24px` / mobiilissa `16px`), `--sp-sec` (osion otsikon yläpuolinen tyhjä tila `16px` / mobiilissa `14px`), `--nav-top` (yläreunaan kiinnittyvän sivupalkin yläsiirtymä `68px`, `:root.NavHide`-kutistustilassa vaihtuu automaattisesti arvoon `16px`)
- Tyyliluokka `.Lg`: läpikuultava sumunlasitausta, ohut reunus ja yläreunan sisäinen korostus
