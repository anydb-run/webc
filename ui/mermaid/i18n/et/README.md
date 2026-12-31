# Mermaadi vooskeemide teisendamine SVG-ks

Demoosas saad lülitada vahemälu vhardeid, ebaõnnestumiste kordamist ja teenuste rühmitust ning muuta allikateksti ettevaate saamiseks. Iga näide hoiab oma muudatused eraldi; klõpsides „Näide taastamine" lähtestatakse ainult käesolev näide.

Nii brauser kui ka server saavad vooskeeme otse genereerida, ilma et lehe elementidele oleks vaja juurde pääseda. Markdowni komponent `Md` laadib renderdaja alles siis, kui kohtab `mermaid`-i koodiplokki.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Ligipääsetase"]
    direction LR
    A["Värav<br>9000"] --> B["Teenus"]
  end
  B ==>|Kirjutamine| C[("Salvestus")]`)
```

- `mermaid(src)` tagastab sünkroonselt SVG-ahela. Kui diagrammitüüp pole toetatud või sõlmi ei leidu, tagastatakse tühi ahel ning `Md` jätab koodiploki muutumatuna.
- `isFlowchart(src)` kontrollib ainult `flowchart`-i või `graph`-i deklaratsiooni; eraldi sisseviimisel ei laadita paigutuse ega joonistamise koodi.
- Sõlmede koordinaatide lugemiseks tuleb järjest kutsuda funktsioone `parseFlow(src)`, `layoutGraph(parsed)` ja `renderSvg(layout)`. Tõlgendamise ebaõnnestumisel tagastab `parseFlow` väärtuse `null`.

## Paigutus

- Toetatud on suunad `TD`, `TB`, `BT`, `LR` ja `RL`. Pesaastmete jaoks saab suunda määrata eraldi parameetriga `direction`.
- Astme pealkiri paikneb raami kohal ning vasakpoolne lühike joon on raamiga joondatud. Tasemete vahelised ühendusjooned kulgevad keskmise taseme välisküljest mööda. Kitsa ekraani korral saab `Md` diagrammi sees horisontaalselt kerida.
- Ühenduste mõlemal pool saad tühikud jätta maha, nt `A-->B`. Kasuta `A & B --> C` harude liitmiseks ja `A -.->|kordamine| A` enesetõmme joonistamiseks.
- Sõlmetes saab kasutada `<br>`-i, `\n`-i või jutumärkides olevat ridade lõpetajat. Esimene rida näitab nime, järgmised ridad näitavad selgitust väiksemas kirjas.
- Toetatud on ristkülikud, ümarate nurkadega ristkülikud, kapslid, silindrid, teemandikujulised, ümmargused ja alaprotsessi sõlmed, samuti täisjooned, katkendjooned, paksud jooned ja kahesuunalised nooled.

Sõlme saab kirjutada ka kujul `A@{ shape: cyl, label: "数据库" }`. Kui kujundit ei toetata, näitatakse silti ristküloos. Ühendustel võib olla numbrid; animatsiooni ja kohandatud kõveraid pole praegu käsits.

## Laiendus ja valideerimine

- Sõlme süntaksimuutuste lisamisel registreeri `node.js` kujundite tabelis alg- ja lõppmärgid ning kujundi nimi. Pikemad algmärgid asetatakse lühemate ees, nt sobitatakse esmalt `[[`, seejärel `[`.
- `scan.js` vastutab lauste, atribuutide ja siltide piiride määramise eest. Jutumärkides olevad koomad, semikolonid ja ridade lõpetajad säilivad; atribuutide väärtustes võivad sulgid olla lopsitud. Stiile kontrollib siiski eraldi `style.js`.
- `rank.js` kasutab sõlme läbimiseks ekspliitsset puksit ning eemaldab tagasiside- ja korduvaid sirgeid ainult tasemete arvutamisel. `route.js` aluseb portide algsete ühenduste järgi; kõvereid prooviti võetakse ainult siis, kui graafikus on ühenduste silte.
- Pärast süntaksimuutuste või paigutuse muutmist käita `bun test test/mermaid.test.js test/dist.test.js`, et kontrollida graafiku struktuuri, koordinaate ja vajadusel sisselugemise suurust. Lehe demoga vaata üle harud, enesetõmmed ja rühmitus.

## Värvilahendus

Kõige välisema astme taust ja ühendusjoonte sildid on läbipaistvad, pesaastmed on heledalt hallid ning sõlmed valge taustaga. Ühendusjooned katkevad sildi raami juures, et need ei läbiks teksti. Vaikevalikul varju ei kasutata.

- `--mmd-border` määrab ühtselt astmete ja sõlmede raamide värvi.
- `--mmd-accent` määrab pealkirja lühikese joone, paksu joone ja nende siltide värvi; vaikevalikul kasutatakse saidi põhivärvi `--c-main`. `--mmd-line` määrab tavaliste ühendusjoonte värvi.
- `--mmd-fg` ja `--mmd-sub` määravad vastavalt põhiteksti ja selgitusteksti värvi. Ühendusjoonte sildid kasutavad poolpaksu kirjasstiili ning nende raamid on sama värvi kui tekst; joonepaksus määratakse teksti joonestiku järgi. Paksude joonte sildid kasutavad põhivärvi, tavalised sildid aga selgitusteksti värvi.
- `--mmd-group` määrab pesaastmete taustavärvi ja `--mmd-card` sõlmede taustavärvi. `--mmd-node` võib sõlmede taustavärvi ümber kirjutada.
- Diagrammis parameetrite `style` või `classDef` abil määratud sõlmevärvil on eelis vaikestiili ees.
