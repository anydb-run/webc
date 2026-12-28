# Teklatu-sarreraren egoeraren hautematea eta irisgarritasun-aktibazioa

Sarrera-elementu editagarrien hautematea eta Enter / Space teklatu-aktibazioaren lotura eskaintzen ditu, norberaren botoietan eta makro-tekla globalean erabiltzeko.

## Konexio-puntuak

Kontrol pertsonalizatuetan teklatu-aktibazioa konexionatzean, `onKeyTap(el, fn)` erabiliz Enter eta zuriuneko tekla lotu, eta deskargatzean itzultzen duen deslotze-funtzioa exekutatu. Jatorrizko botoiek dute jada teklatu-aktibazioaren portaera. Orriko laster-teklak konfiguratzeko, `isEditable(event.target)` erabil daiteke lehen testu-sarrerak baztertzeko.

## Erabilera-adibideak

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## Esportatutako interfazeak

- `isEditable(el)`：nodoa `INPUT`, `TEXTAREA`, `SELECT` edo eremu editagarri bat den egiaztatzen du
- `onKeyTap(el, fn)`：jatorrizkoak ez diren botoi-nodoei `Enter` eta `Space` teklen bidezko aktibazioa lotzen die, eta deslotze-funtzioa itzultzen du

## Zerrendak, sareak eta fitxak

- `verticalStep(event)` `-1` itzultzen du gora tekla sakatzean, eta `1` behera tekla sakatzean.
- `horizontalStep(event, root?)` irakurketa-norabidearen arabera ezkerreko eta eskuineko tekla prozesatzen ditu. Lehenetsita dokumentuaren norabidea erabiltzen du; kontainer bat pasatzean, kontainer horren benetako antolamendu-norabidearen arabera erabakitzen du.
- Bi funtzioek dagokion norabide-tekla bakoitzaren portaera lehenetsia soilik blokeatzen dute. Beste tekla batzuen, idazketa-metodoaren bidez karaktereak konposatzen ari den bitarteko tekla batzuen eta dagoeneko prozesatutako gertaeren kasuan, `0` itzultzen dute.
- `cycleIndex(index, delta, size)` zerrendaren bi muturretan ziklatzen da `1` edo `-1` urratsarekin. Elementurik hautatu ez dagoenean, lehen edo azken elementutik hasten da; zerrenda hutsa bada, `-1` itzultzen du.
