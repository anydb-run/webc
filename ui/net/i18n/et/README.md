# Saidi päringute seadistamine

Käivitage `webc add net` komponenti installimiseks ja konfigureerige saidi päringu aadress `init(url)` abil.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` võtab vastu täieliku HTTP- või HTTPS-URL-i stringi. Päringutee algab ühe `/` märgiga, näiteks `apiUrl('/user')`. Kui URL-i pole konfigureeritud, tekitab heli vea.
- `setFetch(fn)` süstib edastusfunktsiooni `(url, init) => Promise<Response>`. `langFetch` lisab keelepäise enne saatmist.
- `setOnError(fn)` tagasisidefunktsioon võtab vastu päringu aadressi ning olekukoodi või veaobjekti. Aktiivne katkestamine ei käivita veatagasisidefunktsiooni.
- Saidilt lahkudes kutsuge `offError()` tagasisidefunktsiooni tühistamiseks ja `unset()` URL-i sidumise lõpetamiseks.

## HTTP-liidese tagastusväärtused

`apiUrl(path)` tagastab kokku liidetud täieliku aadressi stringina. Kõik järgmised päringufunktsioonid võtavad argumendid `(path, init?)` ning kaasavad vaikimisi autentimisandmed ja keelepealise. Tulemuse lugemiseks kasutage `await`.

- `fReq` tagastab algse `Response`, millest saab lugeda vastuse pealisi või voogu.
- `fTxt` tagastab põhiteksti stringina; tühja põhiteksti korral tagastatakse tühi string.
- `fJson` tagastab dekodeeritud JSON-väärtuse; tühja põhiteksti korral tagastatakse `undefined` ja valesti vormindatud andmete korral esineb dekodeerimisviga.
- `fBin` tagastab `Uint8Array`-i, mis sobib kontrollkoodi ja muu binaarandme lugemiseks.
- `fRaw` tagastab `[status, bytes]`, vastavalt numbrilise olekukoodi ja `Uint8Array`-i. See jätab ühtse HTTP-oleku kontrolli vea tagasiside vahele ning esitab võrguviga korral vea otse.

Esimesed neli funktsiooni kasutavad ühist `fReq`-i veatöötlust. Võrgupäringu ebaõnnestumise korral esitatakse algne viga. Kui HTTP-olek on 2xx, 0, 301 või 304, tagastatakse vastus; muude olekute korral käivitatakse vea tagasiside ja esitatakse algne `Response`.
