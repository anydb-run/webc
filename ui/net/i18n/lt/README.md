# Svetainės užklausų konfigūravimas

Siunčiant tik HTTP užklausas, paleiskite `webc add net` ir sukonfigūruokite svetainę naudodami `init(url)`.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` priima tik visą HTTP arba HTTPS svetainės adreso eilutę. Kiekvienai užklausiai perduodamas tik kelias, pradedantis vienu `/`, pavyzdžiui, `apiUrl('/user')`. Iškvietus, kai svetainės adresas nenustatytas, sugeneruojama klaida.
- `setFetch(fn)` įterpia pasirinktinę perdavimo funkciją `(url, init) => Promise<Response>`. `langFetch` prieš siunčiant papildomai įtraukia kalbos antraštę.
- Grįžtamasis skambutis, nustatytas per `setOnError(fn)`, gauna HTTP užklausos adresą ir būsenos kodą arba klaidos objektą. Grąžinti reikšmės nereikia. Sąmoningas užklausos nutraukimas nesukelia klaidos grįžtamojo skambučio.

## HTTP sąsajos grąžinamos reikšmės

`apiUrl(path)` grąžina sujungtą visą svetainės adreso eilutę. Visos toliau nurodytos užklausos funkcijos priima `(path, init?)` ir numatytai kartu siunčia autentifikavimo duomenis bei dabartinės kalbos antraštę. Rezultatą skaitykite naudodami `await`.

- `fReq` grąžina originalų `Response`, iš kurio galima skaityti atsakymo antraštes arba srautą.
- `fTxt` grąžina teksto eilutę; esant tuščiam tekstui grąžinama tuščia eilutė.
- `fJson` grąžina suprojektuotą JSON reikšmę; esant tuščiam tekstui grąžinama `undefined`, o dėl netinkamo formato išmetama projekavimo klaida.
- `fBin` grąžina `Uint8Array`, tinkamą binariniams duomenims, pavyzdžiui, verifikacijos kodui, skaityti.
- `fRaw` grąžina `[status, bytes]` – atitinkamai skaitmeninį būsenos kodą ir `Uint8Array`. Ji praleidžia bendrą HTTP būsenos patikrą ir klaidų grįžtamuosius skambučius, o dėl tinklo problemų klaida išmetama tiesiogiai.

Pirmosios keturios funkcijos naudoja tą pačią `fReq` klaidų apdorojimo logiką. Nepavykus tinklo užklausai, išmetama originali klaida. Kai HTTP būsenos kodas yra 2xx, 0, 301 arba 304, grąžinamas atsakymas; kitais atvejais suaktyvinamas klaidos grįžtamasis skambutis ir išmetamas originalus `Response`.
