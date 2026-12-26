# Mîhengkirina daxwazên malperê

Dema ku tenê daxwazên HTTP têne şandin, `webc add net` bimeşînin û bi `init(url)` malperê mîheng bikin.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` tenê strîngên navnîşana HTTP an HTTPS ya temam qebûl dike. Ji bo her daxwazê tenê rêyekê ku bi `/` yek dest pê dike bişînin, wekî `apiUrl('/user')`. Heke navnîşan nehatiye mîhengkirin, bangkirin xeletiyê dide.
- `setFetch(fn)` fonksiyoneke veguhastinê ya bi destxwestî `(url, init) => Promise<Response>` têxwe dike. `langFetch` berî şandinê sernavê zimanî zêde dike.
- Fonksiyona vegerandinê ya `setOnError(fn)` navnîşana daxwaza HTTP û koda rewşê an jî objeya xeletiyê wergire. Pêdivî bi nirxekî vegerandî tune ye. Betalkirina bi destê xwe fonksiyona vegerandina xeletiyê naxebitîne.

## Nirxên vegerandina navgîniya HTTP

`apiUrl(path)` strînga navnîşana temam a hatî girêdan vedigere. Hemû fonksiyonên daxwazê yên jêrîn `(path, init?)` qebûl dikin û bi xweber krediyel û sernavê zimanê heyî bi xwe re dibin. Bi `await` encamê bixwînin.

- `fReq` `Response` ya orîjînal vedigere; dikarin sernavên bersivê an jî herikînê bixwînin.
- `fTxt` strînga naverokê ya sereke vedigere; heke naverok vala be, strîngeke vala vedigere.
- `fJson` nirxa JSON a hatî şîrovekirin vedigere; heke naverok vala be, `undefined` vedigere, û heke formata xelet be, xeletiya şîrovekirinê derdixe.
- `fBin` `Uint8Array` vedigere, ku ji bo xwendina daneyên binary wekî kodê piştrastkirinê guncaw e.
- `fRaw` `[status, bytes]` vedigere; ev bi rêzê koda rewşê ya hejmarî û `Uint8Array` ne. Ew kontrola yekpare ya rewşên HTTP û fonksiyona vegerandina xeletiyê derbas dike; di dema pirsgirêkên torê de xeletiyê rasterast derdixe.

Çar fonksiyonên pêşîn heman rêvebirina xeletiyên `fReq` parve dikin. Dema ku daxwaza torê têk diçe, xeletiya orîjînal tê derxistin. Heke rewşa HTTP 2xx, 0, 301 an 304 be, bersiv tê vegerandin; di rewşên din de, fonksiyona vegerandina xeletiyê tê xebitandin û `Response` ya orîjînal tê derxistin.
