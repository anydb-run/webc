# Vaihda asennusta

Napsautta tekstiä, napsautta kytkintä tai paina välilyöntiä kohdistuksen jälkeen – kaikki nämä vaihtavat tilaa. Kytkin käyttää luovaa valintaruutua ja tukee lomakkeen lähettämistä, nollaamista sekä näppäimistöllä ohjaamista.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Olemassa oleva profiilikuva')
```

- `Switch(dom, checked, onChange)` on oletusarvoisesti pois päältä. Kun käyttäjä vaihtaa tilaa, kutsutaan valinnaista `onChange(checked)`-kutsua, jolle välitetään Boolean-arvo.
- `init(text)` asettaa näkyvän merkinnän ja näytölukijan nimen. Sen voi kutsua uudelleen kieltä vaihdettaessa, jolloin kytkimen tila säilyy ennallaan.
- Luken tai aseta tila käyttämällä `input.checked`. Koodissa tehty arvon asetus ei käynnistä takaisinkutsua. Aseta `input.disabled = true` poistaaksesi kytkimen väliaikaisesti käytöstä.
- Kutsu `unmount()` poistaaksesi solmun ja tapahtumakuuntelijat.
