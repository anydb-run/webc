# Konfigurimi i kërkesave të faqes

Kur dërgohen vetëm kërkesa HTTP, ekzekutoni `webc add net` dhe konfiguroni faqen me `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` pranon vetëm vargje të plota adrese HTTP ose HTTPS. Për secilën kërkesë, përcaktoni vetëm një rrugë që fillon me një slash `/`, për shembull `apiUrl('/user')`. Thirrja pa adresë të konfiguruar do të shkaktojë një gabim.
- `setFetch(fn)` injekton një funksion të personalizuar transmetimi `(url, init) => Promise<Response>`. `langFetch` shton kokën e gjuhës përpara dërgimit.
- Funksioni i kthimit i `setOnError(fn)` merr adresën e kërkesës HTTP dhe kodin e statusit ose objektin e gabimit. Nuk kërkohet vlerë kthyese. Ndalimi i kërkesës në mënyrë aktive nuk e aktivizon funksionin e kthimit për gabime.

## Vlerat e kthyera nga ndërfaqet HTTP

`apiUrl(path)` kthen vargun e plotë të adresës së internetit të përbërë. Të gjitha funksionet e mëposhtme të kërkesave pranojnë `(path, init?)` dhe, parazgjedhje, përfshijnë besueshmërinë dhe kokën e gjuhës aktuale. Përdorni `await` për të lexuar rezultatin.

- `fReq` kthen `Response`-in fillestar, duke mundësuar leximin e kokave ose rrjedhës së përgjigjes.
- `fTxt` kthen vargun e tekstit; kur trupi është bosh, kthen një varg të boshatisur.
- `fJson` kthen vlerën e analizuar JSON; kur trupi është bosh, kthen `undefined`, ndërsa kur formati është i pavlefshëm, hedh një përjashtim analize.
- `fBin` kthen `Uint8Array`, i përshtatshëm për leximin e të dhënave binare, siç janë kodet e verifikimit.
- `fRaw` kthen `[status, bytes]`, përkatësisht kodin numerik të statusit dhe `Uint8Array`. Ajo anashkalon kontrollin e unifikuar të statusit HTTP dhe funksionin e kthimit për gabime; kur ndodh një problem rrjeti, përjashtimi hidhet drejtpërdrejt.

Katër funksionet e para përdorin të njëjtën trajtim gabimesh për `fReq`. Kur kërkesa rrjetit dështon, hidhet gabimi fillestar. Kur statusi HTTP është 2xx, 0, 301 ose 304, kthehet përgjigja; për statuset e tjera, aktivizohet funksioni i kthimit për gabime dhe hidhet `Response`-i fillestar.
