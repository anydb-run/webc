# Materialet bazë dhe tokenët e dizajnit për xhamin e lëngshëm

Ofërton tokenë të unifikuar globalisht të variabave vizuale dhe të layout-it në `:root` CSS, si dhe klasën `.Lg` për sipërfaqe gjysmëtransparentshe me efekt xhami të lëngshëm, duke lejuar mbizotërimin e variabave nga host-i për personalizimin me një klikim të temës dhe të gjerësisë së faqes。

## Shembull përdorimi

```js
const panel = $div('Lg')
```

## Variabla dhe stile të integruara

- Tokenët e ngjyrave: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradientet e sipërfaqes dhe tekstura e titujve: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Tokenët e layout-it dhe të ritmit: `--w-max` (gjerësia maksimale globale e kontejnerit, me vlerë parazgjedhëse `1360px`), `--inset-x` (kompensimi optik i padding-ut të kapsulave/shtyllës anësore, `21px`), `--pad-x` (`24px` në desktop / `16px` në pajisjet mobile), `--sp-sec` (hapesira e sipërme mbi titujt e kapitujve, `16px` / `14px` në pajisjet mobile), `--nav-top` (zhvendosja e sipërme e shtyllës anësore të ngjitur, `68px`; në gjendjen e fshehjes me `:root.NavHide` kalon automatikisht në `16px`)
- Klasa e stilit `.Lg`: sfond gjysmëtransparent i xhamit të zbehtë, kornizë e hollë dhe dritë e lartme brenda në pjesën e sipërme
