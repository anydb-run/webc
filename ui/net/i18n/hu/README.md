# Az oldal kérelmeinek konfigurálása

Futtassa a `webc add net` parancsot a komponens telepítéséhez, és használja az `init(url)`-t az oldal kérésének címének beállításához.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- Az `init(url)` teljes HTTP vagy HTTPS URL-sztringet fogad el. A kérelem-utak egyetlen `/`-vel kezdődnek, pl. `apiUrl('/user')`. Ha nincs beállított URL, a hívás hibát dob.
- A `setFetch(fn)` beilleszti a továbbítói függvényt: `(url, init) => Promise<Response>`. A `langFetch` küldés előtt hozzáteszi a nyelvi fejlécet.
- A `setOnError(fn)` visszahívása a kérés címét és a státuszkódot vagy a hibaobjektumot kapja. Az aktív megszakítás nem indítja el a hibavisszahívást.
- Az oldal elhagyásakor hívja meg az `offError()`-t a visszahívás törléséhez, és az `unset()`-et az URL-kötés feloldásához.

## Az HTTP-felvétel visszatérési értékei

A `apiUrl(path)` a hozzáillesztett, teljes webcím karakterláncát adja vissza. Az alábbi kérésfüggvények mindegyike `(path, init?)` argumentumokat fogad el, és alapértelmezés szerint hitelesítő adatokat, valamint a jelenlegi nyelvfejléccsel együtt továbbítja. Az eredményt `await` segítségével olvassa el.

- A `fReq` az eredeti `Response` objektumot adja vissza, amelyből a válaszfejléc vagy az adatfolyam is elolvasható.
- A `fTxt` a válasz törzsének szövegét adja vissza; üres törzs esetén üres karakterláncot.
- A `fJson` a beolvasott JSON-értéket adja vissza; üres törzs esetén `undefined` értéket, érvénytelen formátum esetén pedig elemzési kivételt dob.
- A `fBin` `Uint8Array` értéket ad vissza, amely alkalmas captcha-adatok vagy más bináris tartalmak beolvasására.
- A `fRaw` `[status, bytes]` értéket ad vissza, ahol az első elem a numerikus állapotkód, a második pedig `Uint8Array`. Ez kihagyja az egységes HTTP-állapot-ellenőrzést és a hibavisszahívást; hálózati hiba esetén közvetlenül kivételt dob.

Az első négy függvény az `fReq` hibakezelését használja közösen. Ha a hálózati kérés sikertelen, az eredeti hibát dobja. Ha az HTTP-állapot 2xx, 0, 301 vagy 304, a függvény visszaadja a választ; minden más állapot esetén kiváltja a hibavisszahívást, és az eredeti `Response` objektumot dobja.
