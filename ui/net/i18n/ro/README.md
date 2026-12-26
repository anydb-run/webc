# Configurarea cererilor pentru site

Când se trimit doar cereri HTTP, rulați `webc add net` și configurați site-ul cu `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` acceptă doar un șir complet de adrese URL HTTP sau HTTPS. Fiecare cerere transmite doar o cale care începe cu un singur `/`, de exemplu `apiUrl('/user')`. Apelarea fără a configura o adresă URL va genera o eroare.
- `setFetch(fn)` injectează o funcție de transfer personalizată `(url, init) => Promise<Response>`. `langFetch` adaugă antetul de limbă înainte de trimitere.
- Callback-ul din `setOnError(fn)` primește adresa cererii HTTP și codul de stare sau obiectul de eroare. Nu este necesară nicio valoare returnată. Anularea activă nu declanșează callback-ul de eroare.

## Valori returnate de interfața HTTP

`apiUrl(path)` returnează șirul complet de adrese URL concatenat. Următoarele funcții de cerere acceptă toate `(path, init?)` și, în mod implicit, includ datele de autentificare și antetul de limbă curent. Citiți rezultatul folosind `await`.

- `fReq` returnează obiectul `Response` brut, permițând citirea antetelor de răspuns sau a fluxului.
- `fTxt` returnează șirul de caractere al corpului; dacă corpul este gol, se returnează un șir gol.
- `fJson` returnează valoarea JSON analizată; dacă corpul este gol, se returnează `undefined`, iar la un format incorect se aruncă o excepție de analiză.
- `fBin` returnează un `Uint8Array`, potrivit pentru citirea datelor binare, cum ar fi codurile de verificare.
- `fRaw` returnează `[status, bytes]`, respectiv codul de stare numeric și un `Uint8Array`. Ocolește verificarea unificată a stării HTTP și callback-ul de eroare; excepțiile de rețea sunt aruncate direct.

Primele patru funcții partajează mecanismul de gestionare a erorilor din `fReq`. În cazul eșecului cererii de rețea, se aruncă eroarea originală. Când starea HTTP este 2xx, 0, 301 sau 304, se returnează răspunsul; alte stări declanșează callback-ul de eroare și aruncă obiectul `Response` original.
