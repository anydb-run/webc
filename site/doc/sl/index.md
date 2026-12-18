# WebC

Minimalistične funkcijske spletne komponente, večjezičnost brez stroškov v času izvajanja, ki se prevede že v fazi kompilacije, ter motor za statični HTML + dinamične otoške skupine spletnih mest.

## Ključna zasnova

- Brez vezanosti na okvir v času izvajanja: komponente izvažajo zgolj čiste funkcije `(dom, ...args) => unmount`, ki prek finogranularnih izvornikov `$` neposredno poganjajo izvorni DOM
- Makro `$i18n` v času kompilacije: v fazi gradnje se večjezično besedilo neposredno prevede v številčne utorje in po potrebi razdeljene jezikovne pakete z minimalnim razpršenim stroškom zaprtih sklopov
- Veriga distribucije brez odvisnosti: `webc dl` in `webc pub` generirata izvorno kodo komponent, ki ne zahteva namestitve prek npm-ja in jo je mogoče neposredno uvoziti prek ESM-URL-ja v brskalniku ali uporabiti s lokalnim kopiranjem
- Prednost statičnosti, dinamični otoki (SSG + Islands): jedrna dokumentacija, navigacija, katalog komponent in formule v MathML se v fazi gradnje neposredno izpišejo kot popoln semantični HTML, medtem ko iskanje, menjavanje jezika, kopiranje kode in peskovniki komponent postopno izboljšajo lahki otoki

> [!TIP]
> V terminalu zaženite `bun dev`, da boste na `http://127.0.0.1:3000` v realnem času predogledovali to spletno mesto; podprte so vroče posodobitve datotek `.md`, `.pug` in `.nt`.

## Hitri začetek

```sh
bun dev
bun site --ext .html --preview
```
