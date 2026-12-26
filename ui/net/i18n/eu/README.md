# Gunearen eskaerak konfiguratzea

HTTP eskaerak bakarrik bidaltzen direnean, `webc add net` exekutatu eta `init(url)` erabili gunea konfiguratzeko.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)`-k HTTP edo HTTPS helbide osoen kateak bakarrik onartzen ditu. Eskaera bakoitzak `/` batekin hasten den bide bakarra transmititzen du; adibidez, `apiUrl('/user')`. Helbiderik ezarri gabe deitzen bada, akatsa itzuliko da.
- `setFetch(fn)` funtzioak `(url, init) => Promise<Response>` transferentzia-funtzio pertsonalizatu bat txertatzen du. `langFetch`-k hizkuntza-buruak gehitzen ditu bidali aurretik.
- `setOnError(fn)` funtzioaren itzulerak HTTP eskaeraren helbidea eta egoera-kodea edo akats-objektua jasotzen ditu. Itzulpenik ez da behar. Aktiboki eteten bada, ez da akatsen itzulera pizten.

## HTTP interfazeen itzulpenak

`apiUrl(path)` funtzioak bideak elkartuta sortutako helbide osoaren katea itzultzen du. Hurrengo eskaera-funtzio guztiek `(path, init?)` hartzen dute; lehenetsiz, kredentzialak eta uneko hizkuntza-buruak eramaten dituzte. Emaitzak `await` erabiliz irakur daitezke.

- `fReq`-k jatorrizko `Response` objektua itzultzen du; erantzun-buruak edo fluxua irakur daitezke.
- `fTxt`-k testu arrunten katea itzultzen du; testu hutsa dagoenean, kate hutsa itzultzen du.
- `fJson`-k deskonprimatutako JSON balioa itzultzen du; testu hutsa dagoenean, `undefined` itzultzen du, eta formatu okerra dagoenean deskonprimatze-akatsa jaurtitzen du.
- `fBin`-k `Uint8Array` bat itzultzen du; ziurtapen-kodeak eta bestelako datu binarioak irakurtzeko egokia da.
- `fRaw`-k `[status, bytes]` itzultzen du: egoera-kode numerikoa eta `Uint8Array` bat. HTTP egoera-egiaztapen bateratua eta akatsen itzulerak saihesten ditu; sareko akatsak zuzenean jaurtitzen ditu.

Lehen lau funtzioek `fReq`-ren akats-kudeaketa partekatzen dute. Sareko eskaerak huts egiten duenean, jatorrizko akatsa jaurtitzen da. HTTP egoera 2xx, 0, 301 edo 304 bada, erantzuna itzultzen da; bestelako egoeretan, akatsen itzulera pizten da eta jatorrizko `Response` objektua jaurtitzen da.
