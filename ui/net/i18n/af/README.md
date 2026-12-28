# Konfigureer siteversoeke

Voer `webc add net` uit om die komponent te installeer, en gebruik `init(url)` om die webwerf se aanvraagadres te konfigureer.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` aanvaar 'n volledige HTTP- of HTTPS-URL-string. Aanvraagspore begin met 'n enkele `/`, byvoorbeeld `apiUrl('/user')`. Roep sonder 'n gekonfigureerde URL aan, dan ontstaan 'n fout.
- `setFetch(fn)` spuit die oordragfunksie `(url, init) => Promise<Response>` in. `langFetch` vul die taalheader by voor aflewering.
- Die terugroep van `setOnError(fn)` aanvaar die aanvraagadres en statuskode of foutvoorwerp. 'n Aktiewe onthou aktiveer nie die fout-terugroep nie.
- Wanneer jy die webwerf verlaat, roep `offError()` aan om die terugroep te deklaas, en roep `unset()` aan om die URL-binding los te maak.

## Terugwaardes van HTTP-koppelvlakke

`apiUrl(path)` gee die saamgevoegde volledige URL-reeks terug. Al die volgende versoekfunksies aanvaar `(path, init?)` en dra standaard gloofsdata en die huidige taalkop. Gebruik `await` om die resultaat te lees.

- `fReq` gee die oorspronklike `Response` terug, sodat responskoppe of -strome gelees kan word.
- `fTxt` gee die hooftekstreeks terug; 'n leë hoofteks gee 'n leë reeks terug.
- `fJson` gee die ontbinde JSON-waarde terug; 'n leë hoofteks gee `undefined` terug, en 'n formaatfout veroorsaak 'n ontbindingsuitsondering.
- `fBin` gee 'n `Uint8Array` terug, geskik vir die lees van binêre data soos CAPTCHA's.
- `fRaw` gee `[status, bytes]` terug, onderskeidelik 'n numeriese statuskode en 'n `Uint8Array`. Dit slaan die eenvormige HTTP-statuskontrole en foutterugroep oor, en netwerkuitsonderings word direk gegooi.

Die eerste vier funksies deel `fReq` se fouthantering. Wanneer 'n netwerkversoek misluk, word die oorspronklike fout gegooi. Wanneer die HTTP-status 2xx, 0, 301 of 304 is, word die respons teruggegee; ander statusse aktiveer die foutterugroep en gooi die oorspronklike `Response`.
