# Sfond i pandërprerë prej mëndafshi me ndriçim të butë për kanavacë

Siguron një sfond të unifikuar në të gjithë faqen, mëndafshi me gri të zbehtë dhe ndriçim të butë, si dhe rivendosjen bazë të formatimit; mund të ripërdoret përmes `.Bg` për kontejnerë të pavarur kanavace.

## Pika kryesore të integrimit

Në pikën hyrëse të aplikacionit, importoni një herë `import './ui/Bg/_.js'` për të zbatuar sfondin e faqes së plotë dhe rregullat e shkronjave. Për kontejnerët lokalë, përdorni klasën `Bg`. Nuk ka thirrje kthimi për montim as grykë për çmontim.

## Shembull përdorimi

```js
const canvas = $div('Bg')
```

## Shpjegim i stilit

- Në `@layer base`, caktoni në mënyrë të unifikuar fontin global të ndryshueshëm pa serif `t`, rrëshqitjen e lëmuar dhe rregullimin e hollësishëm të fontit për `html, :host`, duke shmangur mbulimin e përparësisë vendore të komponentëve
- Caktoni automatikisht sfondin e fiksur të viewport-it `svg/bg.svg` dhe ngjyrën kryesore të zi `var(--c-ink, #111)` për `html, body`
- Për `code, kbd, samp, pre` dhe klasën ndihmëse `.Mono` (përfshirë `.Mono > input` / `.Mono > textarea`), konfiguroni në mënyrë të unifikuar fontin me gjerësi të barabartë `c` dhe aktivizoni `font-family: inherit` për kontrollat e formularit
- Klasa e stilit `.Bg` mund të përdoret drejtpërdrejt për mbushjen e sfondit të blloqeve lokale
