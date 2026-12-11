# Vedel klaasi põhimaterjal ja disainitokenid

Pakub kogu saidile ühtseid `:root` CSS-i visuaal- ja paigutusmuutuja tokenid ning `.Lg` poolläbipaistva vedelklaasipinna klassi; peremeersüsteem saab muutujaid ümber määrata, et ühe seadmega kohandada teemat ja lehe laiust.

## Kasutusnäide

```js
const panel = $div('Lg')
```

## Sisemised muutujad ja stiilid

- Värvitokenid: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Pinnagraadientide ja pealkirjade tekstuur: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Paigutuse ja rütmi tokenid: `--w-max` (globaalne maksimaalne konteineri laius, vaikimisi `1360px`), `--inset-x` (kapsli/külgsaba optiline sisemargi kompensatsioon `21px`), `--pad-x` (lauaarvuti `24px` / mobiil `16px`), `--sp-sec` (peatüki pealkirja ülemine valge ala `16px` / mobiil `14px`), `--nav-top` (kinnitatud külgsaba ülemine nihe `68px`; `:root.NavHide` kokkupäritud olekus muutub automaatselt väärtuseks `16px`)
- Stiiliklass `.Lg`: poolläbipaistev hägustatud klaasitaust, õhuke raam ja ülemine sisemine esiletõst
