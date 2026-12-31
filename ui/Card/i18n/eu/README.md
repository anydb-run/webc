# Beira matxurako karta eta zerrenda leunak

Beira itxurako karta gardenak/eragiketak eta sare moldagarriko zerrenda; gainean pasatzean, eskuinean gezi fin bat agertzen da, eta aktibazio-egoeraren nabarmentzea onartzen du.

## Sarbidearen puntu nagusiak

Deitu `Card(dom)` muntatzeko; ondoren, `init(item_li, index?)` bidez esteka arruntak erakustean, nabigatzaileak bideratzea kudeatzen du. `onPick(item, index)` pasatuz gero, klikak lehenik aukeratutako elementua aldatzen du, eta gero jatorrizko elementua eta indizea callback-ari ematen dizkio, aplikazioak nabigazioa kudea dezan. `setActive(-1)` erabiliz argitzea garbitzen da, eta orria uztean `unmount()` deitu behar da.

## Erabilera-adibidea

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Bat-klik kopia osagaia', '/Copy']], 0)
```

## Parametroak eta esportazioak

- `Card(dom, onPick?)` funtzioak `[init, setActive, unmount]` itzultzen du. Elementu bakoitza `[name, brief, href?]` da. `init`-ek indizea baztertzen badu, oraindik baliozkoa den aukeratutako posizioa mantentzen du.
- Esportazio izendatua: `cardOne(dom, name, brief, href, onTap)`: karta bakarra atxikitzen du, eta `unmount()` itzultzen du
- `.Card > .Name`-ek flex diseinu horizontala erabiltzen du eta lerro-jauzia baimendu, egoera-etiketak izenburuaren ondoan elkarren ondoan erakusteko.
- `.Card.Draft`: zirriborro-egoerako aldaera, ertz fin marradun anbar-kolorearekin eta beira-itxurako hondo bero argiarekin, garapen-moduan argitaratu gabeko elementuak bereizteko erabiltzen dena.
