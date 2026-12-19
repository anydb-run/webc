# Nestemäisen lasin perusmateriaali ja suunnittelutunnukset

Tarjoaa koko sivuston yhtenäiset `:root` CSS:n visuaaliset ja layout-muuttujatunnelmat sekä `.Lg`-luokan puoliksi läpinäkyvälle nestemäiselle lasipinnalle, ja isäntä voi ylikirjoittaa muuttujat ja mukauttaa teeman sekä sivun leveyden yhdellä kertaa.

## Yhdistämisen tärkeimmät kohdat

Importoi `./ui/Lg/_.js` lasimateriaalin komponentin sisäänkäynnissä. Lisää `Lg`-luokka suoraan säiliöön tai ota seuraavat muuttujat käyttöön komponentin tyyleissä. Teeman ylikirjoitukset sijoitetaan vastaavaan säiliöön, eikä JavaScript-kutsuja tarvitse rekisteröidä.

## Käyttöesimerkki

```js
const panel = $div('Lg')
```

## Yleiset kuvakkeet

Käytä `mask-image`-ominaisuutta viittaamaan `--ico-chevron` (taitettu nuoli), `--ico-check` (valintamerkki) tai `--ico-clear` (ympyränmuotoinen poisto) -muuttujiin, ja käytä `currentColor`-arvoa tekstin värin mukana. Taitettu nuoli osoittaa oletusarvoisesti oikealle. Arvo `scale var(--ico-forward-x) 1` tarkoittaa etenemistä, ja `scale var(--ico-back-x) 1` paluuta. Suunta seuraa lähintä `dir="rtl"`- tai `dir="ltr"`-säiliötä.

## Sisäiset muuttujat ja tyylit

- Väritunnukset: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pinta-asteikot ja otsikoiden ilme: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` sekä yhtenäisesti määritellyt uudelleenkäytettävät asteikot `--bg-ctl` (painikkeiden ja valitsimien lasimainen pinta), `--bg-err` (varoituspunainen), `--bg-hint` (teemasävyn vaalea varjostus), `--bg-lift`/`--bg-lift-hot` (vaalea nostettu pinta ja sen kohdatila) sekä `--bg-code` (kooditausta); komponentit käyttävät niitä suoraan muodossa `var(--bg-*)`, eikä jokaiselle tarvitse enää määritellä omaa varasteikkoa
- Asettelun ja rytmin tunnukset: `--w-max` (globaali suurin säiliön leveys, oletusarvo `1360px`), `--pad-x` (pöytäkoneella `24px` / mobiililla `16px`), `--sp-sec` (osion otsikon yläpuolinen tyhjätila `16px` / mobiililla `14px`), `--nav-top` (kiinnittyvän sivupalkin yläreunan siirtymä `68px`; kun `:root.NavHide` on koottu, arvo vaihtuu automaattisesti `16px:ksi`)
- `.Lg` tarjoaa puoliläpinäkyvän summanlasitaustan, ohuen reunan ja yläreunan hehkun.
- `.LgPanel` tarjoaa pudotusvalikon reunan, varjon ja näkymän kokorajoitukset. `.LgOption` kohdistaa valinnan nimen ja lisätekstin eri sarakkeisiin Flexin avulla.
- `.LgEllipsis` näyttää käytettävissä olevan leveyden ylittävän yksirivisen tekstin kolmen pisteen lyhenteenä. Kun elementti sijoitetaan sisäkkäiseen Flex-säiliöön, aseta kutistettavalle vanhemmalle elementille `min-width: 0`.
