# Configurarea cererilor pentru site

Rulați `webc add net` pentru a instala componenta, apoi folosiți `init(url)` pentru a configura adresa cererilor site-ului.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` acceptă un șir de caractere cu o adresă HTTP sau HTTPS completă. Căile de cerere încep cu un singur `/`, de exemplu `apiUrl('/user')`. Dacă adresa nu este configurată, apelul va genera o eroare.
- `setFetch(fn)` injectă funcția de transport `(url, init) => Promise<Response>`. `langFetch` adaugă antetul de limbă înainte de trimitere.
- Callback-ul `setOnError(fn)` primește adresa cererii și codul de stare sau obiectul de eroare. Întreruperea activă nu declanșează callback-ul de eroare.
- La părăsirea site-ului, apelați `offError()` pentru a anula callback-ul și `unset()` pentru a dezlega adresa.

## Valori returnate de interfața HTTP

`apiUrl(path)` returnează șirul complet de adrese URL concatenat. Următoarele funcții de cerere acceptă toate `(path, init?)` și, în mod implicit, includ datele de autentificare și antetul de limbă curent. Citiți rezultatul folosind `await`.

- `fReq` returnează obiectul `Response` brut, permițând citirea antetelor de răspuns sau a fluxului.
- `fTxt` returnează șirul de caractere al corpului; dacă corpul este gol, se returnează un șir gol.
- `fJson` returnează valoarea JSON analizată; dacă corpul este gol, se returnează `undefined`, iar la un format incorect se aruncă o excepție de analiză.
- `fBin` returnează un `Uint8Array`, potrivit pentru citirea datelor binare, cum ar fi codurile de verificare.
- `fRaw` returnează `[status, bytes]`, respectiv codul de stare numeric și un `Uint8Array`. Ocolește verificarea unificată a stării HTTP și callback-ul de eroare; excepțiile de rețea sunt aruncate direct.

Primele patru funcții partajează mecanismul de gestionare a erorilor din `fReq`. În cazul eșecului cererii de rețea, se aruncă eroarea originală. Când starea HTTP este 2xx, 0, 301 sau 304, se returnează răspunsul; alte stări declanșează callback-ul de eroare și aruncă obiectul `Response` original.
