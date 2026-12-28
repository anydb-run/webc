# Stillingar fyrir fyrirspurnir á síðunni

Keyrðu `webc add net` til að setja upp þættinn og stilltu `init(url)` til að skilgreina vismunu vefsvæðisins.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` tekur við fullkomnum HTTP- eða HTTPS-vismunastrengi. Vismunarleiðin hefst á einu `/`, t.d. `apiUrl('/user')`. Ef engin vismuna er skilgreind, villir köllunin.
- `setFetch(fn)` skrefur inn flutningsfallið `(url, init) => Promise<Response>`. `langFetch` bætir við tungumálshöfðum áður en sent er.
- Frásögnin í `setOnError(fn)` tekur við vismunu, ástæðutölu eða villustrekli. Áætluð afpöntun villir ekki frásögnina.
- Þegar farið er úr vefsvæðinu, keyrðu `offError()` til að fella frásögnina og `unset()` til að fella vismunarbindsluna.

## Afturköll frá HTTP-viðmótum

`apiUrl(path)` skilar samsettri heilli vefslóðarstreng. Fylgjandi fyrirspurnarfall taka öll `(path, init?)` og bera sjálfgefið auðkenningar og núverandi tungumálshaus. Notaðu `await` til að lesa niðurstöðu.

- `fReq` skilar upprunalega `Response`, þannig að hægt er að lesa svörunarhaus eða streym.
- `fTxt` skilar textastreng; ef enginn texti er til staðar er skilað tómum strengi.
- `fJson` skilar greindu JSON-gildi; ef enginn texti er til staðar er skilað `undefined`, og ef málsvið er ógilt er greiningarvilla kastað.
- `fBin` skilar `Uint8Array`, sem hentar til að lesa tvíundargögn á borð við staðfestingarkóða.
- `fRaw` skilar `[status, bytes]`, þar sem `status` er tölulegur stöðukóði og `bytes` er `Uint8Array`. Hún sleppir samræmdu HTTP-stöðuathugun og villuafturköllum; netvilla er kastað beint.

Fyrstu fjögur föllin deila villumeðhöndlun `fReq`. Ef netfyrirspurn mistekst er upprunalega villan kastað. Þegar HTTP-stöðun er 2xx, 0, 301 eða 304 er svörun skilað; aðrar stöður kalla villuafturkall og kasta upprunalega `Response`.
