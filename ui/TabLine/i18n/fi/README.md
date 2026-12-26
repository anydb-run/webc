# Välilehtipalkki lyhyillä alleviivauksilla

Suorita `webc add TabLine`. Soveltuu useiden näkymien vaihtamiseen samalla alueella, esimerkiksi ”Viimeksi luettu” ja ”Suosikkini”. Nykyinen välilehti on merkitty tummalla tekstillä ja lyhyellä alleviivauksella. Jos sisältöpaneeli on mukana tai valinta tallennetaan, käytä [Tabia](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lukuhistoria', ['Viimeksi luettu', 'Suosikkini'])
```

- `TabLine(dom, value_li, active_val, onChange)` asentaa välilehdet järjestyksessä. Arvot voivat olla numeroita tai merkkijonoja. Sivusto renderöi alkuperäisen sisällön itse.
- `init(title, label_li)` määrittää kerralla välilehtipalkin saavutettavuusnimen ja kunkin kohdan tekstin. Kun kieli vaihdetaan, kutsu toiminto uudelleen; valittu kohta ja kohdistus säilyvät.
- Vaihda välilehteä napsauttamalla tai vasemman ja oikean nuolinäppäimillä. `Home` ja `End` siirtävät valinnan alkuun tai loppuun. Kun valittu arvo muuttuu, kutsutaan `onChange(value, keyboard)`; palautusarvoa ei tarvita. `keyboard` osoittaa, että vaihto tapahtui nuolinäppäimellä tai alku-/loppunäppäimellä, mikä sopii kohdistuksen palauttamiseen lomakkeen uudelleen luomisen jälkeen.
- `setVal('saved')` vaihtaa aktiivisesti valintaa, ja `setVal('saved', false)` synkronoi vain valintatilan. Kun sivulta poistutaan, kutsutaan `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) yhdistää tämän komponentin ja [DropChoicen](https://webc.site/zh/ui/DropChoice). Puhelimen salasana- ja tekstiviestikirjautuminen jakavat saman välilehden, ja pudotusvalikko merkitsee nykyistä kirjautumistapaa.
