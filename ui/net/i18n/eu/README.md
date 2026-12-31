# Gunearen eskaerak konfiguratzea

`webc add net` exekutatu osagarria instalatzeko, eta `init(url)` erabili gunearen eskaintza-hileta konfiguratzeko.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` HTTP edo HTTPS URL osoak onartzen ditu kate gisa. Eskaintza-bideak `/` bakarrekin hasten dira, adibidez `apiUrl('/user')`. URLa ez badago konfiguraturik, deialdiak akatsa sortuko du.
- `setFetch(fn)` transferentzia-funtzioa sartzen du `(url, init) => Promise<Response>`. `langFetch`-k hizkuntza-burua gehitzen du bidali aurretik.
- `setOnError(fn)`-ren deitu-ostea eskaintza-hileta eta egoera-kodea edo akats-objektua jasotzen ditu. Berehela gelditzeak ez du akats-deitu-ostea aktibatzen.
- Gunea utzitzen, `offError()` deitu deitu-ostea deskonatzeko, eta `unset()` deitu URL lotura kentzeko.

## HTTP interfazeen itzulpenak

`apiUrl(path)` funtzioak bideak elkartuta sortutako helbide osoaren katea itzultzen du. Hurrengo eskaera-funtzio guztiek `(path, init?)` hartzen dute; lehenetsiz, kredentzialak eta uneko hizkuntza-buruak eramaten dituzte. Emaitzak `await` erabiliz irakur daitezke.

- `fReq`-k jatorrizko `Response` objektua itzultzen du; erantzun-buruak edo fluxua irakur daitezke.
- `fTxt`-k testu arrunten katea itzultzen du; testu hutsa dagoenean, kate hutsa itzultzen du.
- `fJson`-k deskonprimatutako JSON balioa itzultzen du; testu hutsa dagoenean, `undefined` itzultzen du, eta formatu okerra dagoenean deskonprimatze-akatsa jaurtitzen du.
- `fBin`-k `Uint8Array` bat itzultzen du; ziurtapen-kodeak eta bestelako datu binarioak irakurtzeko egokia da.
- `fRaw`-k `[status, bytes]` itzultzen du: egoera-kode numerikoa eta `Uint8Array` bat. HTTP egoera-egiaztapen bateratua eta akatsen itzulerak saihesten ditu; sareko akatsak zuzenean jaurtitzen ditu.

Lehen lau funtzioek `fReq`-ren akats-kudeaketa partekatzen dute. Sareko eskaerak huts egiten duenean, jatorrizko akatsa jaurtitzen da. HTTP egoera 2xx, 0, 301 edo 304 bada, erantzuna itzultzen da; bestelako egoeretan, akatsen itzulera pizten da eta jatorrizko `Response` objektua jaurtitzen da.
