# Stillingar fyrir fyrirspurnir á síðunni

Þegar aðeins er sent HTTP-fyrirspurn, keyrðu `webc add net` og stilltu síðuna með `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` samþykkir aðeins heila vefslóðarstreng á HTTP- eða HTTPS-formi. Í hverri fyrirspurn skal aðeins senda slóð sem byrjar á einum `/`, til dæmis `apiUrl('/user')`. Ef vefslóð er ekki stillt veldur köllun villu.
- `setFetch(fn)` setur inn sérsniðið sendingarfall `(url, init) => Promise<Response>`. `langFetch` bætir við tungumálshaus fyrir sendingu.
- Afturkallið í `setOnError(fn)` tekur við HTTP-fyrirspurnarvöndi og stöðukóða eða villuobjekt. Engin skilagildi þörf. Virk stöðvun veldur ekki því að villuafturkallið sé kallað.

## Afturköll frá HTTP-viðmótum

`apiUrl(path)` skilar samsettri heilli vefslóðarstreng. Fylgjandi fyrirspurnarfall taka öll `(path, init?)` og bera sjálfgefið auðkenningar og núverandi tungumálshaus. Notaðu `await` til að lesa niðurstöðu.

- `fReq` skilar upprunalega `Response`, þannig að hægt er að lesa svörunarhaus eða streym.
- `fTxt` skilar textastreng; ef enginn texti er til staðar er skilað tómum strengi.
- `fJson` skilar greindu JSON-gildi; ef enginn texti er til staðar er skilað `undefined`, og ef málsvið er ógilt er greiningarvilla kastað.
- `fBin` skilar `Uint8Array`, sem hentar til að lesa tvíundargögn á borð við staðfestingarkóða.
- `fRaw` skilar `[status, bytes]`, þar sem `status` er tölulegur stöðukóði og `bytes` er `Uint8Array`. Hún sleppir samræmdu HTTP-stöðuathugun og villuafturköllum; netvilla er kastað beint.

Fyrstu fjögur föllin deila villumeðhöndlun `fReq`. Ef netfyrirspurn mistekst er upprunalega villan kastað. Þegar HTTP-stöðun er 2xx, 0, 301 eða 304 er svörun skilað; aðrar stöður kalla villuafturkall og kasta upprunalega `Response`.
