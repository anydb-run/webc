# Konfiguracija zahtjeva za web-mjesto

Pokrenite `webc add net` za instalaciju komponente te s `init(url)` konfigurirajte adresu zahtjeva web stranice.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` prihvaća potpuni HTTP ili HTTPS URL. Putanja zahtjeva počinje s jednim `/`, npr. `apiUrl('/user')`. Ako URL nije konfiguriran, poziv rezultira pogreškom.
- `setFetch(fn)` ubrizava funkciju prijenosa `(url, init) => Promise<Response>`. `langFetch` dopunjuje jezična zaglavlja prije slanja.
- Povratna funkcija `setOnError(fn)` prima adresu zahtjeva i kod stanja ili objekt pogreške. Aktivno prekidanje ne pokreće povratnu funkciju pogreške.
- Pri napuštanju stranice pozovite `offError()` za odjavu povratne funkcije, a `unset()` za raskidanje veze s adresom.

## Vraćene vrijednosti HTTP sučelja

`apiUrl(path)` vraća spojeni potpuni URL. Sve navedene funkcije zahtjeva primaju `(path, init?)` i zadano uključuju vjerodajnice te zaglavlje s trenutačnim jezikom. Rezultat pročitajte pomoću `await`.

- `fReq` vraća izvorni `Response`, pa mu možete pročitati zaglavlja ili tok.
- `fTxt` vraća tekstualni sadržaj, a za prazan sadržaj vraća prazan niz.
- `fJson` vraća parsiranu JSON vrijednost, za prazan sadržaj vraća `undefined`, a pri neispravnom formatu baca iznimku parsiranja.
- `fBin` vraća `Uint8Array`, prikladan za čitanje binarnih podataka poput CAPTCHA slika.
- `fRaw` vraća `[status, bytes]`, odnosno brojčani statusni kod i `Uint8Array`. Zaobilazi standardnu provjeru HTTP statusa i povratnu funkciju za pogreške, a mrežne iznimke izravno baca.

Prve četiri funkcije dijele isti mehanizam obrade pogrešaka iz `fReq`. Ako mrežni zahtjev ne uspije, baca se izvorna pogreška. Za HTTP status 2xx, 0, 301 ili 304 vraća se odgovor; za sve ostale statuse pokreće se povratna funkcija za pogreške i baca se izvorni `Response`.
