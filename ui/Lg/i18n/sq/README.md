# Materialet bazë dhe tokenët e dizajnit për xhamin e lëngshëm

Ofërton tokenë të unifikuar globalisht të variabave vizuale dhe të layout-it në `:root` CSS, si dhe klasën `.Lg` për sipërfaqe gjysmëtransparentshe me efekt xhami të lëngshëm, duke lejuar mbizotërimin e variabave nga host-i për personalizimin me një klikim të temës dhe të gjerësisë së faqes。

## Pikat kyçe të integrimit

Në hyrjen e komponentit me materialin e xhamit, importoni `./ui/Lg/_.js`. Shtini klasën `Lg` drejtpërdrejt te konteni, ose referoni ndryshoret më poshtë në stilet e komponentit. Mbivendosjet e temës duhen vendosur në kontentin përkatës, pa nevojë për të regjistruar callback JavaScript.

## Shembull përdorimi

```js
const panel = $div('Lg')
```

## Ikonat e përgjithshme

Përdorini `mask-image` për të referencuar `--ico-chevron` (shigjetë me formë V), `--ico-check` (shenjë konfirmimi) ose `--ico-clear` (pastrim me rreth), duke përdorur `currentColor` për të ndjekur ngjyrën e tekstit. Në mënyrë paracaktare, shigjeta me formë V drejtohet në të djathtë. Vendosja e `scale var(--ico-forward-x) 1` paraqet lëvizje përpara, ndërsa vendosja e `scale var(--ico-back-x) 1` paraqet kthim. Drejtimi ndjek kontejnerin më të afërt me `dir="rtl"` ose `dir="ltr"`.

## Variabla dhe stile të integruara

- Tokenët e ngjyrave: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradacionet sipërfaqësore dhe tekstura e titujve: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, si dhe gradacionet e ripërdorshme të përcaktuara në mënyrë të unifikuar `--bg-ctl` (sipërfaqe qelqi për butonat/përzgjedhësit), `--bg-err` (e kuqe paralajmëruese), `--bg-hint` (nuancë e zbehtë e ngjyrës tematike), `--bg-lift`/`--bg-lift-hot` (sipërfaqe e ngritur me ngjyrë të lehtë dhe gjendje hover), `--bg-code` (sfond i kodit); komponentët i referohen drejtpërdrejt me `var(--bg-*)`, pa shkruar më gradacione rezervë veçmas për secilin
- Tokerët e renditjes dhe ritmit: `--w-max` (gjerësia maksimale globale e enës, me vlerë parazgjedhëse `1360px`), `--pad-x` (`24px` për desktop / `16px` për celular), `--sp-sec` (hapesira e sipërme për titujt e kapitujve: `16px` / `14px` për celular), `--nav-top` (zhvendosja e sipërme e shiritit anësor të ngjitur: `68px`, e cila kalon automatikisht në `16px` në gjendjen e fshehur me `:root.NavHide`)
- `.Lg` ofron një sfond gjysmëtransparent me efekt qelqi të mat, një kufi të hollë dhe theft në anën e sipërme.
- `.LgPanel` ofron kufi, hije dhe kufizime madhësie të pamjes për shtresën zbritëse. `.LgOption` me Flex vendos emrat e opsioneve dhe tekstin ndihmues në kolona të ndara.
- `.LgEllipsis` tregon tekstin në një rresht që tejkalon gjerësinë e disponueshme me tre pika. Kur vendoset brenda një kontejneri tjetër Flex, vendosini `min-width: 0` për elementin prind që duhet të ngushtohet.
