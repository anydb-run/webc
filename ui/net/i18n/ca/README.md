# Configuració de les sol·licituds del lloc

Executeu `webc add net` per instal·lar el component i utilitzeu `init(url)` per configurar l'adreça de peticions del lloc.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` accepta una cadena d'adreça HTTP o HTTPS completa. El camí de la petició comença per una sola `/`, per exemple `apiUrl('/user')`. Si no s'ha configurat cap adreça, la invocació produirà un error.
- `setFetch(fn)` injecta la funció de transport `(url, init) => Promise<Response>`. `langFetch` afegeix les capçaleres d'idioma abans d'enviar la sol·licitud.
- El callback de `setOnError(fn)` rep l'adreça de la sol·licitud i el codi d'estat o un objecte d'error. La interrupció activa no dispara el callback d'error.
- Quan sortiu del lloc, executeu `offError()` per desregistrar el callback i `unset()` per desvincular l'adreça.

## Valors retornats per les interfícies HTTP

`apiUrl(path)` retorna la cadena d'adreça web completa després de concatenar-la. Totes les funcions de sol·licitud següents reben `(path, init?)` i, per defecte, inclouen les credencials i l'encapçalament d'idioma actual. Llegiu el resultat amb `await`.

- `fReq` retorna el `Response` original, de manera que es poden llegir els encapçalaments o el flux de la resposta.
- `fTxt` retorna la cadena del cos; si el cos és buit, retorna una cadena buida.
- `fJson` retorna el valor JSON després de parsejar-lo; si el cos és buit, retorna `undefined`, i si el format és incorrecte, llança una excepció de parseig.
- `fBin` retorna un `Uint8Array`, adequat per llegir dades binàries com ara codis de verificació.
- `fRaw` retorna `[status, bytes]`, és a dir, el codi d'estat numèric i un `Uint8Array`. Omét la comprovació unificada d'estats HTTP i el callback d'error; en cas d'error de xarxa, llança directament l'excepció.

Les quatre primeres funcions comparteixen el maneig d'errors de `fReq`. Si la sol·licitud de xarxa falla, es llança l'error original. Quan l'estat HTTP és 2xx, 0, 301 o 304, es retorna la resposta; en qualsevol altre estat, s'activa el callback d'error i es llança el `Response` original.
