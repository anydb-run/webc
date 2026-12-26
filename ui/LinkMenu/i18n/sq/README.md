# Meniu i lidhjeve të jashtme në shiritin e sipërm

Vendos platformën e strehimit të kodit, llogaritë sociale ose lidhje të tjera të jashtme brenda të njëjtit buton. Çdo lidhje hapet në një tab të ri; adresën mund ta kopjosh edhe përmes menysë së butonit të djathtë të shfletuesit.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` i shfaq lidhjet sipas rendit të dhënë. Çdo element është `[emri_i_çelësit, adresa]`; ju lutemi, përdorni adresa të besueshme HTTP ose HTTPS.
- Lista bosh nuk shfaq buton. Kur ka vetëm një lidhje, klikimi mbi ikonën e hap direkt lidhjen. Kur ka disa, klikoni butonin ose përdorni shigjetat lart-poshtë për ta zgjeruar menunë, zgjidhni me shigjetat dhe hapeni me Enter. Përdorni Esc për ta mbyllur menunë dhe për ta rikthyer fokusin te butoni.
- `github` dhe `atomgit` kanë ikona dhe emra platformash të tyre. Çelësat e tjerë shfaqin si parazgjedhje ikonën e zinxhirit dhe emrin e çelësit. Emri i çelësit është edhe emër klase CSS për lidhjen; mund të përdorni `:is(.LinkMenu.bsky, .LinkMenu .bsky)` për të vendosur `--link-icon: url('./svg/bsky.svg')`.
- Në funksionin e kthimit `$i18n` mund të thirrni `init(emri_i_menusë, lista_e_emrave_të_lidhjeve)` për të përditësuar emrat sipas rendit fillestar dhe për të ruajtur fokusin. Nëse lista e emrave hiqet, përdoren emrat parazgjedhës. Kur ka vetëm një lidhje, elementi i parë i listës përdoret si emri i butonit.
- `unmount()` e mbyll menunë, heq elementet dhe dëgjuesit; mund të thirret disa herë.
