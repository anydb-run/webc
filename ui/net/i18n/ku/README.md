# Mîhengkirina daxwazên malperê

`webc add net` bi meşandina beşê saz dike, `init(url)` jî navnîşana daxwazên malperê sênîn dike.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` rêza navnîşana HTTP an HTTPS ya tevahî qebûl dike. Rêya daxwazê bi tenê `/` dest pê dike, mînak `apiUrl('/user')`. Gava navnîşan nehatiye sênînkirin, bixwînîn şerhê dide.
- `setFetch(fn)` fonksiyona veguhastinê `(url, init) => Promise<Response>` tê de datîne. `langFetch` berî şandinê sernavê zimanê lê zêde dike.
- Callbacka `setOnError(fn)` navnîşana daxwazê û koda rewşê an jî objeya xeletiyê werdigire. Radestkirina destûrê callbacka xeletiyê aktîf nake.
- Gava ji malperê derkeve, `offError()` bi bixwînîna ve callbackê betal dike, `unset()` jî girêdana navnîşanê veqetîne.

## Nirxên vegerandina navgîniya HTTP

`apiUrl(path)` strînga navnîşana temam a hatî girêdan vedigere. Hemû fonksiyonên daxwazê yên jêrîn `(path, init?)` qebûl dikin û bi xweber krediyel û sernavê zimanê heyî bi xwe re dibin. Bi `await` encamê bixwînin.

- `fReq` `Response` ya orîjînal vedigere; dikarin sernavên bersivê an jî herikînê bixwînin.
- `fTxt` strînga naverokê ya sereke vedigere; heke naverok vala be, strîngeke vala vedigere.
- `fJson` nirxa JSON a hatî şîrovekirin vedigere; heke naverok vala be, `undefined` vedigere, û heke formata xelet be, xeletiya şîrovekirinê derdixe.
- `fBin` `Uint8Array` vedigere, ku ji bo xwendina daneyên binary wekî kodê piştrastkirinê guncaw e.
- `fRaw` `[status, bytes]` vedigere; ev bi rêzê koda rewşê ya hejmarî û `Uint8Array` ne. Ew kontrola yekpare ya rewşên HTTP û fonksiyona vegerandina xeletiyê derbas dike; di dema pirsgirêkên torê de xeletiyê rasterast derdixe.

Çar fonksiyonên pêşîn heman rêvebirina xeletiyên `fReq` parve dikin. Dema ku daxwaza torê têk diçe, xeletiya orîjînal tê derxistin. Heke rewşa HTTP 2xx, 0, 301 an 304 be, bersiv tê vegerandin; di rewşên din de, fonksiyona vegerandina xeletiyê tê xebitandin û `Response` ya orîjînal tê derxistin.
