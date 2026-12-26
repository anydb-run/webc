# Konfiguracija zahtjeva za web-mjesto

Kada se šalju samo HTTP zahtjevi, pokrenite `webc add net` i konfigurirajte web-mjesto pomoću `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` prihvaća samo potpune URL-ove u obliku HTTP ili HTTPS. Za svaki zahtjev proslijedite samo putanju koja počinje s jednim `/`, primjerice `apiUrl('/user')`. Poziv bez konfiguriranog URL-a izazvat će pogrešku.
- `setFetch(fn)` ubrizgava prilagođenu funkciju prijenosa `(url, init) => Promise<Response>`. `langFetch` prije slanja dodaje zaglavlje s jezikom.
- Povratna funkcija `setOnError(fn)` prima adresu HTTP zahtjeva te statusni kod ili objekt pogreške. Ne mora vraćati vrijednost. Aktivno prekidanje ne pokreće povratnu funkciju za pogreške.

## Vraćene vrijednosti HTTP sučelja

`apiUrl(path)` vraća spojeni potpuni URL. Sve navedene funkcije zahtjeva primaju `(path, init?)` i zadano uključuju vjerodajnice te zaglavlje s trenutačnim jezikom. Rezultat pročitajte pomoću `await`.

- `fReq` vraća izvorni `Response`, pa mu možete pročitati zaglavlja ili tok.
- `fTxt` vraća tekstualni sadržaj, a za prazan sadržaj vraća prazan niz.
- `fJson` vraća parsiranu JSON vrijednost, za prazan sadržaj vraća `undefined`, a pri neispravnom formatu baca iznimku parsiranja.
- `fBin` vraća `Uint8Array`, prikladan za čitanje binarnih podataka poput CAPTCHA slika.
- `fRaw` vraća `[status, bytes]`, odnosno brojčani statusni kod i `Uint8Array`. Zaobilazi standardnu provjeru HTTP statusa i povratnu funkciju za pogreške, a mrežne iznimke izravno baca.

Prve četiri funkcije dijele isti mehanizam obrade pogrešaka iz `fReq`. Ako mrežni zahtjev ne uspije, baca se izvorna pogreška. Za HTTP status 2xx, 0, 301 ili 304 vraća se odgovor; za sve ostale statuse pokreće se povratna funkcija za pogreške i baca se izvorni `Response`.
