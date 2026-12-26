# Kahdensuuntainen sitominen paikallisen tallennustilan ja sivun tilan välille

Selaimessa merkkijonot sitoutetaan avaimen nimen perusteella. Toteutuksessa hyödynnetään [store](https://webc.site/zh/ui/store) -komponenttia localStoragein lukuun ja kirjoittamiseen, [rx](https://webc.site/zh/ui/rx) -komponenttia saman sivun instanssien synkronointiin sekä [dom](https://webc.site/zh/ui/dom) -komponenttia tallennustilan kuuntelun jakamiseen välilehtien välillä.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` ottaa vastaan ei-tyhjän avaimen nimen ja päivitysfunktion. Ensimmäisen sitomisen yhteydessä kutsutaan välittömästi `apply(value)`. Jos tietuetta ei ole tai tallennustila ei ole käytettävissä, välitetään tyhjä merkkijono.
- `save(value)` kirjoittaa merkkijonon ja ilmoittaa muille samannimisille sitoumille, mutta ei kirjoita takaisin lähettäjälle. Samaa arvoa ei ilmoiteta uudelleen. Kun tietuetta muutetaan tai poistetaan toisessa välilehdessä, kyseinen avain luetaan uudelleen.
- Eri kentille käytetään eri avaimen nimiä. Vaikka tallennustila ei olisi käytettävissä, nykyisellä sivulla jo liitetyt instanssit voidaan silti synkronoida.
- `unbind()` purkaa sitomisen ja poistaa käytöstä sen palauttaman kirjoitustoiminnon. Funktiota voidaan kutsua useita kertoja.
