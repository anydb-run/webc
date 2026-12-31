# Avaa ponnahduskerros käynnistyspainikkeen lähelle ja hallitse sen sulkemisen ajoitusta

Voidaan käyttää uudelleen komponenteissa Select, SelectSearch, DropMenu ja InputDate. Yhdessä Lg:n LgPanel-tyylin kanssa reunukset, kulmapyöristykset, tausta ja varjostus yhdenmukaistuvat. Ponnahduskerros sijoitetaan selaimen ylimmälle tasolle, jotta vierintäkonteinereita ei katkaista. Kutsuja vastaa sisällöstä, roolista, käynnistystapahtumasta ja fokusoinnista avaamisen jälkeen.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` sisältää käynnistyspainikkeen `trigger` ja ponnahduskerroksen `menu`. Neljännellä parametrilla voidaan määrittää sijoitteluun käytettävä elementti; oletuksena käytetään painiketta.
- Viides parametri `fit(menu, width, height)` voi säätää ruudukon koon ulomman rivin leveyden ja käytettävissä olevan korkeuden mukaan, ja se pyrkii näyttämään kerroksen ensin yläpuolella.
- `isOpen()` palauttaa tilan. Käynnistyselementin `aria-expanded` ilmaisee laajennetun tilan, ja ponnahduskerroksen tyyliin voi viitata selektorilla `:popover-open`. `position()` sijoittaa sisällön uudelleen sen muututtua.
- `close()` sulkee kerroksen, ja `dismiss()` palauttaa samalla fokusoinnin painikkeelle. Esc-näppäimen painaminen vastaa toimintoa `dismiss()`. Kerros sulkeutuu, kun käyttäjä napsauttaa ulkopuolella, fokus siirtyy pois, ulompaa aluetta vieritetään tai ikkunan kokoa muutetaan.
- `unmount()` sulkee kerroksen ja poistaa kuuntelijat; solmun poistaa kutsuja.
