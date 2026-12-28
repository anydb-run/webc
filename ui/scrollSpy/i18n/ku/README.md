# Şopandina ronîkirina ankora skrolê

Guhertoyeke sivik a tenê bi JS ya guhdarîkera skrolê; bi rastdemî indeksa sernavê ya niha tê xwendin di çarçova dîtinê an jî di konteynera skrolê de hesab dike û ronîkirina xweber a naveroka kêlekê dikişîne; herwiha amûra skanîna xweber a sernavan `spyScan` jî pêşkêş dike.

## Xalên girêdanê

Sernavên li gorî rêza xwendinê rêzkirî û `onActive(index, el)` vediguhezîne. Dema girêdanê, hêmana niha yekser hevaheng bike; paşê tenê dema hêmana têkildar biguhere, bixebata paşvevedanê bimeşîne. Piştî naveroka sereke ji nû ve were avakirin, pêşî guhdarîkerên kevn betal bike, paşê bi lîsteya nû ya sernavên ji nû ve girêdanê bike.

## Mînakên bikaranînê

```js
import scrollSpy, { spyScan } from './ui/scrollSpy/_.js'

const heading_li = spyScan(article_el),
  un = scrollSpy(
    heading_li.map(([, , , el]) => el),
    (idx) => setActive(idx)
  )
```

## Parametre û derxistin

- Derxistina bingehîn `scrollSpy(target_li, onActive, scroll_view = window, offset = 110)`：`target_li` wekî rêzeke elementan tête sazkirin, li bûyerên skrolkirina `scroll_view` ser dixe, dema ku nîşana elementa hate gihandin diguhere `onActive(idx, el)` wekî zêdeyî bide, û fonksiyona paqijkirinê `unmount()` vedigere
- Derxetina bi nav `spyScan(container, sel = 'h2[id], h3[id]')`: di nav konteynerê de hêmanên sernavê yên xwedî `id` skan dike û `[[id, text, level, el], ...]` vedigerîne
