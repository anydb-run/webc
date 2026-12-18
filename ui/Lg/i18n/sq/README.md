# Materialet bazë dhe tokenët e dizajnit për xhamin e lëngshëm

Ofërton tokenë të unifikuar globalisht të variabave vizuale dhe të layout-it në `:root` CSS, si dhe klasën `.Lg` për sipërfaqe gjysmëtransparentshe me efekt xhami të lëngshëm, duke lejuar mbizotërimin e variabave nga host-i për personalizimin me një klikim të temës dhe të gjerësisë së faqes。

## Shembull përdorimi

```js
const panel = $div('Lg')
```

## Variabla dhe stile të integruara

- Tokenët e ngjyrave: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradacionet sipërfaqësore dhe tekstura e titujve: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, si dhe gradacionet e ripërdorshme të përcaktuara në mënyrë të unifikuar `--bg-ctl` (sipërfaqe qelqi për butonat/përzgjedhësit), `--bg-err` (e kuqe paralajmëruese), `--bg-hint` (nuancë e zbehtë e ngjyrës tematike), `--bg-lift`/`--bg-lift-hot` (sipërfaqe e ngritur me ngjyrë të lehtë dhe gjendje hover), `--bg-code` (sfond i kodit); komponentët i referohen drejtpërdrejt me `var(--bg-*)`, pa shkruar më gradacione rezervë veçmas për secilin
- Tokerët e renditjes dhe ritmit: `--w-max` (gjerësia maksimale globale e enës, me vlerë parazgjedhëse `1360px`), `--pad-x` (`24px` për desktop / `16px` për celular), `--sp-sec` (hapesira e sipërme për titujt e kapitujve: `16px` / `14px` për celular), `--nav-top` (zhvendosja e sipërme e shiritit anësor të ngjitur: `68px`, e cila kalon automatikisht në `16px` në gjendjen e fshehur me `:root.NavHide`)
- Klasa e stilit `.Lg`: sfond gjysmëtransparent i xhamit të zbehtë, kornizë e hollë dhe dritë e lartme brenda në pjesën e sipërme
