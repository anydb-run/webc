---
publish: false
---

# Binara interfaco de la flugila kontrolkodo

Rulu `bun run captcha` en la radkatalogo de WebC por startigi la lokan Bun-servilon. La demonstraĵo kaj la servero dividas unu Wasm-dosieron.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- Por akiri demandon, sendu POST-alpeton al `/captcha`. La respondo enhavas sekvence 16 bajtojn da demandonumero, 2 bajtojn da SVG-longo, SVG kaj 4333 bajtojn da ludodatumoj. La ludodatumoj konsistas el 8 bajtoj da movsemo, 5 bajtoj da komena oriento kaj 4320 bajtoj da intermetitaj partikeldatumoj. Ĉiu fluga disko havas 288 partikelojn; ĉiu partikelo uzas tri bajtojn por tridimensia pozicio kaj brileco. La servilo, laŭ la en la bileto konservita semo, re-ludas ŝvebon, daŭrajn trafojn kaj saltojn; la kliento ne bezas sendi poziciojn aŭ salto-eventojn.
- Por verifiko, sendu al `/captcha/verify` la demandonumero, 2 bajtojn da operac-datumoj, 4 bajtojn da trajektorio-priskribilo, ĉiframe operacojn kaj trajektorion. Fiksaj 20 paŝojn por sekundo; maksimume 500 paŝojn kaj 63 trajektoripunktojn. 22-bajta kapo kun operacoj kaj trajektorio; la tuta paketo maksimume 837 bajtoj. La kliento sendas nekompresitan binaran petkorpon, kun deviga `Content-Length`. La plej alta biko de ĉiu operaco indikas pafon; la restantaj 7 bikoj indikas glitrel-pozicion.
- Plurbajtaj entjeroj estas malgranda-milordaj. La mesaĝotipo estas `application/octet-stream`. Kiam gzip estas subtenata, la respondoj estas kompresitaj. Pasa verifiko donas 204; malsukceso donas 422. Ambaŭ sen respondkoro. Post kliko por riprovo, la kliento denove prenas demandon. Ĉiu bileto estas verifata nur foje.
- La Bun-servilo alĝustigas `maxRequestBodySize` je 837. La verifika trako rifuzas petojn sen longo (411), tro longajn petojn (413) kaj petojn kun enhav-ŝifrado (415). Wasm kontrolas paŝojn, daŭron kaj tutan longon antaŭ re-ludo.
- La servero povas legi `{ id, commands, trace, passed }` per la opcia retrovoko `onTrace`. La demonstraĵo konservas la bileton en la procezo kaj ne ligas ĝin al komerca sidsessiono.
