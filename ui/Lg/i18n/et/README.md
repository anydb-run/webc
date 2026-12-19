# Vedel klaasi põhimaterjal ja disainitokenid

Pakub kogu saidile ühtseid `:root` CSS-i visuaal- ja paigutusmuutuja tokenid ning `.Lg` poolläbipaistva vedelklaasipinna klassi; peremeersüsteem saab muutujaid ümber määrata, et ühe seadmega kohandada teemat ja lehe laiust.

## Ühenduspunktid

Komponendi sisselange, millel on klaasmaterjal, impordi fail `./ui/Lg/_.js`. Lisa konteinerile otse klass `Lg` või viida komponentide stiilides järgnevatele muutujatele. Teema ümberkirjutamine tuleb paigutada vastavale konteinerile; JavaScripti tagasisidefunktsioone pole vaja registreerida.

## Kasutusnäide

```js
const panel = $div('Lg')
```

## Üldised ikoonid

Kasuta `mask-image` abil ikooni `--ico-chevron` (sirutatud nool), `--ico-check` (linnuke) või `--ico-clear` (ringikujuline kustutusmärk) ning järgi teksti värvi `currentColor` abil. Sirutatud nool on vaikimisi suunatud paremale. Seadista `scale var(--ico-forward-x) 1` edasiliikumise ja `scale var(--ico-back-x) 1` tagasiminekuga suuna jaoks. Suund järgib lähimat konteinerit, millel on `dir="rtl"` või `dir="ltr"`.

## Sisemised muutujad ja stiilid

- Värvitokenid: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pinnagraadientid ja pealkirjade tekstuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ning ühtlaselt defineeritud taaskasutatavad graadientid `--bg-ctl` (nuppude/valikuelementide klaaspind), `--bg-err` (hoiatav punane), `--bg-hint` (teemavärvi õrn toon), `--bg-lift`/`--bg-lift-hot` (hele tõstetud pind ja hõljumine), `--bg-code` (koodi taust); komponendid viitavad otse `var(--bg-*)` kaudu, ilma et igaüks peaks eraldi varugraadientideks
- Paigutuse ja rütmi märgisandmed: `--w-max` (globaalse maksimaalse konteineri laius, vaikimisi `1360px`), `--pad-x` (laual `24px` / mobiilis `16px`), `--sp-sec` (peatüki pealkirja ülemine vahe `16px` / mobiilis `14px`), `--nav-top` (kinnituvast külgsamba ülemine nihke `68px`, mis `:root.NavHide` kokkuvolditud olekus muutub automaatselt väärtuseks `16px`)
- `.Lg` pakub poolläbipaistvat hägustatud klaasitausta, õhukest äärjoont ja ülemist helendust.
- `.LgPanel` pakub allavetava hõljuva kihi äärjoont, varju ja vaateakna suuruse piiranguid. `.LgOption` joondab valiku nime ja abiteksti Flexi abil eri veergudesse.
- `.LgEllipsis` kuvab üle kasutatava laiuse jääva üherealise teksti kolme punktina. Kui see asub põimitud Flex-konteineris, tuleb ahenevale vanemkonteinerile määrata `min-width: 0`.
