# Nuolalla avautuva yksittäinen valinta

Suorita `webc add DropChoice`. Soveltuu yhden tilan vaihtamiseen kiinteän otsikon yhteydessä. Nykyinen valinta näkyy sinisellä tekstillä ja vasemmalla olevalla SVG-nuolella. Kun valikko avataan uudelleen, kohdistus siirtyy nykyiseen kohteeseen.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Puhelinkirjautuminen', ['Kirjautuminen salasanalla', 'Kirjautuminen tekstiviestillä'], 0)
```

- `DropChoice(dom, pick_li, cls?)` vastaanottaa vaihtoehtojen palautuskutsut järjestyksessä. Käynnistyspainikkeen oletustyyli on `BtnIco`.
- `init(title, label_li, index?)` määrittää näkövammaisille luettavan nimen, vaihtoehtojen tekstit ja nollasta alkavan valitun kohdan indeksin. Ensimmäisellä kertaa ensimmäinen vaihtoehto valitaan oletuksena. Kielen vaihdossa indeksin jättäminen pois säilyttää valinnan.
- Valinnan jälkeen valikko sulkeutuu ja vastaava palautuskutsu suoritetaan. Ylös- ja alas-nuolinäppäimet siirtävät kohdistusta, Esc peruu. `unmount()` poistaa painikkeen, paneelin ja kuuntelijat.
- Kertakäyttöiseen toimintaan käytä [DropMenu](https://webc.site/zh/ui/DropMenu) -komponenttia ja kuvakeverkkoon [DropGrid](https://webc.site/zh/ui/DropGrid) -komponenttia.
