# Argi-fluxuko hautapeneko egiaztapen-kodea

Goiko jarraibideen hurrenmendatan, hiru irudiak hurrenez hurren klikatu behar dira hodei nebuloso mugikorrean. Markatutako zenbakiak klikatuz gero, oraingo klik eta ondorengoak bertan behera utz daitezke; berritu botoia klikatuz gero, galdera aldatu daiteke.

`webc add Captcha` exekutatu osagaia instalatzeko, itzulera-funtzio baten bidez galdera eta egiaztapen-emaitza emanez. [hix](https://crates.io/crates/hix) atzealdea erabiltzean, zuzenean exekutatu `webc add Captcha.hix`; ikus [Egiaztapen-kodearen integrazioa](https://webc.site/zh/ui/Captcha.hix).

## Lehenetsitako integrazioa

[api](https://webc.site/zh/ui/api) erabiliz gune osoko eskaerak hasi ondoren, `Captcha.hix/default.js`-k automatikoki eskuratzen du galdera, irekitzen du [Box](https://webc.site/zh/ui/Box) eta erantzunarekin berriz saiatzen da jatorrizko eskaeran. Orrialdeak ez du berriro plexu bat sortu behar, ezta bidalketa-funtzio bat erregistratu ere.

## Integrazio independentea

Galdera eskuratzea eta bidaltzea biak beharrezkoak dira; egiaztapen bakoitza independenteki hasi behar da.

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## Galdera eskuratzeko eta egiaztatzeko itzulera-balioak

Bi itzulera-funtzioek array bat zuzenean itzul dezakete, edo array bera asinkronoki itzul dezakete. Konstanteak `./ui/Captcha/_.js`-etik inportatu behar dira.

- `load(signal)`-k galdera bat itzultzen du: `[seed, round_li, width, height]`. `seed` galderaren identifikatzailea da, bidaltzean jatorrizko moduan itzuli behar dena; zabalera eta altuera jatorrizko irudiaren pixelak erabiltzen ditu.
- `round_li`-n, txanda bakoitza `[kind, hint_li, image]` da. Galderan klikatutako `kind` balioa `KIND_ICON` da (zenbakia 1). `hint_li`-k SVG Blob-ak kliken ordenan antolatzen ditu; klik kopurua `hint_li.length` da. `image` animazioaren WebP Blob-a da.
- `submit(seed, click_li, signal)`-k txandaka bateratutako jatorrizko irudiaren koordenatuak
- Eskaerak akats bat gertatzen denean, errorea jaurtitzen da; oraindik muntatuta dagoen osagaiek 3 segundoko kontu-urruneko denbora-tartea amaitu ondoren galdera berria eskuratzen du. Bi itzulketak `AbortSignal` jasotzen dute, eta desmuntatzean uneko eskaera bertan behera uzten da.

## Muntaketa eta plexu-leioa

- `mount(dom, onDone?, challenge?)` funtzioak desmuntatzeko funtzioa itzultzen du. Egiaztapena zuzen pasatzen denean, `onDone()` deitzen da.
- `open(signal?, challenge?, dom?)` funtzioak aurrez lotutako plexu-leihoa irekitzen du; arrakastaz gero `true` itzultzen du, eta ixita edo bertan behera utzita gero `false`. Dagoeneko badagoen galdera eta plexu-leihozko kontainer zehaztu bat pasatu daitezke.
- Barnean txertatzean, `const unmount = mount(dom, onDone)` erabiltzen da; orrea utzi ondoren `unmount()` deitzen da.
- Barnean txertatzea soilik behar denean, esportazio lehenetsia ere erabil daiteke: `Captcha(dom, load, submit, onDone?, challenge?)`; galdera-eskurazteko eta bidaltzeko funtzioak posizioaren arabera pasatzen dira.
- Deskodetutako `challenge` bat pasatuz gero, lehen galdera-eskaera salta daiteke.

## Tokiko demoa

Demok gunearen `/captcha/` direktoriotik fit

Txertakatutako modua eta pop-up leihailua bakoitzak uneko galdera dauka. Freskatzean galdera zaharra ordezten da, eta erantzun okerra ematean edo denbora igarotzean galdera berri bat sortzen da. Pop-upa ixtean edo osagaia desmontatzean, dagokion Worker amaitzen da.

Demoa eguneratzean, `captcha_verify` direktorioan `./wasm.sh` eta `bun tests/wasm.js` exekutatu, eta `npm/`-ko `captcha_verify.js` eta `captcha_verify_bg.wasm` fitxategiak baterako webgune honetako `public/captcha/` direktoriora kopiatu.

Integrazio formalan, zerbitzariak galderak eta egiaztapen-erantzunak sortzen ditu, eta nabigatzaileak jasotako animazioa zuzenean erreproduzitzen du. Osagaiak galderaren irudi-eremuaren arabera soilik kalkulatzen ditu jatorrizko irudiaren koordenatuak; eskalatzeak edo lerro-bidakatzeak ez du iradokizun-barra klik kokapenean kontuan hartzen.
