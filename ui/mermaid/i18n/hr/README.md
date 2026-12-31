# Pretvarite Mermaidov protokogram u SVG

I preglednik i poslužitelj mogu izravno generirati protokogram, bez pristupa elementima stranice. Markdownova komponenta `Md` učitava renderer tek kada naiđe na `mermaid` blok koda.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Sloj pristupa"]
    direction LR
    A["Upravljačka<br>9000"] --> B["Usluga"]
  end
  B ==>|upis| C[("Spremište")]`)
```

- `mermaid(src)` sinkrono vraća SVG niz znakova. Ako vrsta dijagrama nije podržana ili nema čvorova, vraća se prazan niz znakova, a `Md` zadržava izvorni blok koda.
- `isFlowchart(src)` provjerava samo deklaracije `flowchart` ili `graph`; kada se uvozi zasebno, ne učitava kod za raspored i crtanje.
- Ako želite pročitati koordinate čvorova, redom pozovite `parseFlow(src)`, `layoutGraph(parsed)` i `renderSvg(layout)`. Ako analiza ne uspije, `parseFlow` vraća `null`.

## Raspored

- Podržani su smjerovi `TD`, `TB`, `BT`, `LR` i `RL`. Za ugniježđene skupine smjer se može zasebno zadati pomoću `direction`.
- Naslov skupine nalazi se iznad okvira, a kratka crta s lijeve strane poravnata je s okvirom. Poveznice koje prelaze između slojeva zaobilaze vanjsku stranu srednjeg sloja. Na uskim zaslonima unutar dijagrama `Md` omogućeno je vodoravno pomicanje.
- U čvorovima se tekst može prebaciti u novi redak pomoću `<br>` ili `\n`. U prvom retku prikazuje se naziv, a u sljedećim manjim slovima objašnjenje.
- Podržani su pravokutni, zaobljeni pravokutni, kapsularni, cilindrični, rombični i kružni čvorovi, kao i pune, isprekidane i debele linije te dvostrane strelice.

## Paleta boja

Najvanjska skupina i oznake poveznica prozirni su, ugniježđene skupine svijetlosive, a čvorovi imaju bijelu pozadinu. Poveznice se prekidaju na rubu oznake kako ne bi prolazile preko teksta. Zadanom se ne primjenjuje sjena.

- `--mmd-border` jedinstveno upravlja okvirima skupina i čvorova.
- `--mmd-accent` upravlja kratkom crtom naslova, debelom linijom i njezinom oznakom; zadanom koristi glavnu boju stranice `--c-main`. `--mmd-line` upravlja običnim poveznicama.
- `--mmd-fg` i `--mmd-sub` zasebno upravljaju glavnim tekstom i tekstom objašnjenja. Oznake poveznica prikazuju se polumasnim slovima, okvir i tekst imaju istu boju, a debljina linije prilagođava se debljini poteza teksta. Oznake debelih linija koriste glavnu boju, a oznake običnih boju teksta objašnjenja.
- `--mmd-group` upravlja pozadinskom bojom ugniježđenih skupina, a `--mmd-card` pozadinskom bojom čvorova. `--mmd-node` može nadjačati pozadinsku boju čvorova.
- Boje čvorova zadane pomoću `style` ili `classDef` u dijagramu imaju prednost nad zadanim stilovima.
