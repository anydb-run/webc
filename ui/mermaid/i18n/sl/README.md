# Pretvorba mermaid diagramov potekov v SVG

V predstavitvenem območju preklopite med predpomnilniškimi vejami, ponovnimi poskusi ob neuspehu in razvrstitev storitev v skupine — urejanje izvorne kode takoj prikaže predogled. Spremembe se za vsak primer hranijo ločeno; klik na »Ponovno vzpostavi primer« ponastavi le trenutni primer.

Diagrame potekov je mogoče generirati tako v brskalniku kot na strežniški strani, brez dostopa do elementov strani. Markdown komponenta `Md` naloži predstavitveni del šele, ko najde koder blok `mermaid`.

```js
const svg = mermaid(`flowchart TD
  subgraph api["Dostopni sloj"]
    direction LR
    A["Gateway<br>9000"] --> B["Storitev"]
  end
  B ==>|Pisanje| C[("Shranjevanje")]`)
```

- `mermaid(src)` sinhrono vrne SVG niz. Če tip diagrama ni podprt ali ni opredeljenih vozlišč, vrne prazni niz, komponenta `Md` pa ohrani izvirni koder blok.
- `isFlowchart(src)` preveri le deklaracijo `flowchart` ali `graph`; ob samostojnem uvozu ne naloži kode za postavljanje in risanje.
- Če želite prebrati koordinate vozlišč, zaporedno pokličite `parseFlow(src)`, `layoutGraph(parsed)` in `renderSvg(layout)`. Ob neuspešni razčlanitvi `parseFlow` vrne `null`.

## Postavljanje

- Podprte so smeri `TD`, `TB`, `BT`, `LR` in `RL`. Za gnezdene skupine lahko s `direction` ločeno določite smer.
- Naslovi skupin so nad robom, levi kratek črt pa je poravnan z robom. Povezave med sloji potekajo okoli zunanjega roba vmesnega sloja. Na ozkih zaslonih je v diagramu komponente `Md` na voljo vodoravno drsenje.
- Presledki na obeh straneh povezave so izpustljivi, npr. `A-->B`. Z `A & B --> C` združite veje, s `A -.->|Poskusi znova| A` pa narišite samocikel.
- Vsebino vozlišča lahko razdelite na vrstice z `<br>`, `\n` ali znaki za prekinitev vrstice znotraj narekovajev. Prva vrstica se prikaže kot ime, nadaljnje vrstice pa kot opis v manjši pisavi.
- Podprti so pravokotniki, pravokotniki z zaokroženimi koti, kapsule, valji, rombovi, krogi in vozlišča podprocesov ter polne, prerisane in debele črte ter dvostranske puščice.

Vozlišče lahko zapišete tudi kot `A@{ shape: cyl, label: "数据库" }`. Nepodprte oblike se prikažejo kot pravokotnik z napisom. Povezave imajo lahko številčne oznake; animacije in poljubne krivulje za zdaj niso podprte.

## Razširitve in preverjanje

- Ob dodajanju nove sintakse za vozlišča v tabelo oblik v `node.js` vnesite začetne in končne znake ter imena oblik. Daljše začetne znake postavite pred krajše; npr. se najprej ujame `[[`, nato pa `[`.
- `scan.js` določa meje stavkov, lastnosti in oznak. Komaji, podpičja in prelomi znotraj narekovajev se ohranijo, oklepaji v vrednostih lastnosti pa so lahko gnezdeni. Slog še vedno preverja ločeno `style.js`.
- `rank.js` obhaja vozlišča z eksplicitno skladnjo in odstrani povratne ter podvojene povezave le pri izračunu ravni. `route.js` dodeli vrta na podlagi prvotnih povezav; krivulje se vzorčijo le, če imajo povezave v grafu oznake.
- Po spremembi sintakse ali postavitve zaženite `bun test test/mermaid.test.js test/dist.test.js` za preverjanje strukture grafa, koordinat in velikosti modulov, vključenih po potrebi. V predstavitveni strani ponovno preverite veje, samocikle in skupine.

## Barve

Najzunanje skupine in oznake povezav so prosojni, gnezdene skupine svetlo sive, vozlišča pa imajo belo podlago. Povezave se prekinijo na robu oznake, da ne prečkajo besedila. Privzeto ni uporabljenih sence.

- `--mmd-border` hkrati ureja rob skupin in vozlišč.
- `--mmd-accent` ureja kratek črt v naslovu, debele črte in njihove oznake, privzeto pa sledi glavni barvi spletnega mesta `--c-main`. `--mmd-line` ureja navadne povezave.
- `--mmd-fg` in `--mmd-sub` sta za glavno besedilo oziroma opis. Oznake povezav so polkrepke, rob pa je v barvi besedila, debelina črte pa je prilagojena debelini pisave. Oznake debelih črt uporabljajo glavno barvo, navadne oznake pa barvo opisa.
- `--mmd-group` ureja podlago gnestenih skupin, `--mmd-card` podlago vozlišč. `--mmd-node` lahko prepiše podlago vozlišč.
- Barve vozlišč, določene s `style` ali `classDef` v diagramu, imajo prednost pred privzetimi slogi.
