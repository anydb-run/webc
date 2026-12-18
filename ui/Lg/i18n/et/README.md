# Vedel klaasi põhimaterjal ja disainitokenid

Pakub kogu saidile ühtseid `:root` CSS-i visuaal- ja paigutusmuutuja tokenid ning `.Lg` poolläbipaistva vedelklaasipinna klassi; peremeersüsteem saab muutujaid ümber määrata, et ühe seadmega kohandada teemat ja lehe laiust.

## Kasutusnäide

```js
const panel = $div('Lg')
```

## Sisemised muutujad ja stiilid

- Värvitokenid: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pinnagraadientid ja pealkirjade tekstuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head` ning ühtlaselt defineeritud taaskasutatavad graadientid `--bg-ctl` (nuppude/valikuelementide klaaspind), `--bg-err` (hoiatav punane), `--bg-hint` (teemavärvi õrn toon), `--bg-lift`/`--bg-lift-hot` (hele tõstetud pind ja hõljumine), `--bg-code` (koodi taust); komponendid viitavad otse `var(--bg-*)` kaudu, ilma et igaüks peaks eraldi varugraadientideks
- Paigutuse ja rütmi märgisandmed: `--w-max` (globaalse maksimaalse konteineri laius, vaikimisi `1360px`), `--pad-x` (laual `24px` / mobiilis `16px`), `--sp-sec` (peatüki pealkirja ülemine vahe `16px` / mobiilis `14px`), `--nav-top` (kinnituvast külgsamba ülemine nihke `68px`, mis `:root.NavHide` kokkuvolditud olekus muutub automaatselt väärtuseks `16px`)
- Stiiliklass `.Lg`: poolläbipaistev hägustatud klaasitaust, õhuke raam ja ülemine sisemine esiletõst
