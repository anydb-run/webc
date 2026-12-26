# Balangkas ng Responsive na Dokumento at Pag-align ng Layout ng Page

Isang pure-style responsive grid system na muling gumagamit ng mga layout token ng `Lg` upang magbigay ng `.PageW` na max-width aligned outer frame, at mga layout specification para sa three-column na dokumento (`.DocGrid`) at two-column na demonstrasyon (`.Col2`).

## Mga Pangunahing Punto sa Pag-integrate

I-import ang style sa entry point ng pahina, at ilagay ang mga umiiral na node ayon sa pagkakasunod na kaliwang sidebar, pangunahing nilalaman, at talaan ng nilalaman. Kung walang talaan ng nilalaman, idagdag ang `NoToc` sa container; kung walang sidebar, idagdag ang `NoSide`. Ang pagpapalit ng breakpoint ay pinangangasiwaan ng CSS, kaya hindi kailangang magrehistro ang pahina ng window size listener.

## Mga Halimbawa ng Paggamit

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## Paliwanag ng mga Style Class

- `.PageW`：Muling gamitin ang `--w-max` (default na `1360px`) at `--pad-x`, at panatilihin ang pixel-level na pagkakahanay sa kaliwa't kanan kasama ang `.Nav` (hindi na kailangan ng negatibong margin compensation para sa sidebar at iba pang nilalaman)
- Pinapayagan ng `.DocGrid` ang pangunahing nilalaman na kunin ang natitirang lapad sa pagitan ng dalawang sidebar. Ang pinakamalapad na sukat ng sidebar ay `236px`, habang ang talaan ng nilalaman ay `216px`, at limitado ang mga ito sa loob ng `34%` at `24%` ng lapad ng container, ayon sa pagkakasunod-sunod. Kapag ang lapad ng viewport ay hindi lalampas sa `1100px`, itatago ang kanang `.Toc`; kapag hindi lalampas sa `760px`, isasara ito sa isang column.
- `.DocGrid.NoSide`: Two-column na layout kapag walang kaliwang navigation
- `.DocGrid.NoToc`: Kapag walang kanang TOC, pinalalaya ang kanang column upang magamit ng pangunahing nilalaman ang natitirang lapad (sinusuportahan ang kombinasyon sa `.WideSide` at `.NoSide`)
- Itinataas ng `.DocGrid.WideSide` ang maximum na lapad ng sidebar sa `252px`, na angkop para sa mga timeline card. Kapag ang lapad ng viewport ay hindi lalampas sa `1180px`, itatago ang talaan ng nilalaman; kapag hindi lalampas sa `860px`, isasara ito sa isang column.
- Ginagamit ng `.Col2` ang Flex para gawing magkapantay ang lapad ng dalawang `.Col` na subcolumn. Kapag ang lapad ng viewport ay hindi lalampas sa `900px`, magiging magkapatong ang dalawang column.
