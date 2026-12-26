# Konfigureer siteversoeke

Wanneer slegs HTTP-versoeke gestuur word, voer `webc add net` uit en konfigureer die site met `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` aanvaar slegs volledige HTTP- of HTTPS-URL-reekse. Vir elke versoek word slegs 'n pad wat met 'n enkele `/` begin oorgedra, byvoorbeeld `apiUrl('/user')`. Indien geen URL gekonfigureer is nie, sal 'n aanroep 'n fout veroorsaak.
- `setFetch(fn)` voeg 'n pasgemaakte oordrafunksie `(url, init) => Promise<Response>` in. `langFetch` voeg die taalkop voor die versending by.
- `setOnError(fn)` se terugroep ontvang die HTTP-versoekadres en die statuskode of foutobjek. Geen terugwaarde is nodig nie. Aktiewe afbreek aktiveer nie die foutterugroep nie.

## Terugwaardes van HTTP-koppelvlakke

`apiUrl(path)` gee die saamgevoegde volledige URL-reeks terug. Al die volgende versoekfunksies aanvaar `(path, init?)` en dra standaard gloofsdata en die huidige taalkop. Gebruik `await` om die resultaat te lees.

- `fReq` gee die oorspronklike `Response` terug, sodat responskoppe of -strome gelees kan word.
- `fTxt` gee die hooftekstreeks terug; 'n leë hoofteks gee 'n leë reeks terug.
- `fJson` gee die ontbinde JSON-waarde terug; 'n leë hoofteks gee `undefined` terug, en 'n formaatfout veroorsaak 'n ontbindingsuitsondering.
- `fBin` gee 'n `Uint8Array` terug, geskik vir die lees van binêre data soos CAPTCHA's.
- `fRaw` gee `[status, bytes]` terug, onderskeidelik 'n numeriese statuskode en 'n `Uint8Array`. Dit slaan die eenvormige HTTP-statuskontrole en foutterugroep oor, en netwerkuitsonderings word direk gegooi.

Die eerste vier funksies deel `fReq` se fouthantering. Wanneer 'n netwerkversoek misluk, word die oorspronklike fout gegooi. Wanneer die HTTP-status 2xx, 0, 301 of 304 is, word die respons teruggegee; ander statusse aktiveer die foutterugroep en gooi die oorspronklike `Response`.
