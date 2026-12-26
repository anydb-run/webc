# Nebula-hegal CAPTCHA

Kartela zuriko laranjazko legend dinamikoak ikusi, beheko hegazkin borrokatzailea arrastatu eta irudi bera duen disko hegalariari begiratu; sakatu eta jaraian ziztu egin. Disko hegalari bera jarraian 300 milisegundoz jotzen baduzu, bizitza-lerroko gradu bat kentzen da. Eskua askatzean, eraurtzean edo helburua aldatzean, oraindik kendu gabe zegoen bizitza-lerroa berriro betetzen da. Bigarren kentsian, disko hegalariak beste lau disko hegalariatik bat aukeratzen du ausaz eta posizioak trukatu egiten ditu. Argien ertzari jarraitu eta jatorrizko irudiari begiratu berriro; lau gradu kentzean, disko hegalaria suntsitzen da. Partida bakoitza 25 segundokoa da. Atzera-zenbaketaren lerroa berdea urrezkoa bihurtzen da, eta azken 5 segundotan gorri bihurtzen da distira pixka batekin. Helburu okerra suntsitzean, baliozkapena igaro gabe geratzean edo denbora iragazten bada, kartela zuriko «Baliozkapena ez da igaro» agertzen da. «Hemen sakatu, partida berria» sakatu behar da galdera berria lortzeko.

- Pantail-ukipenean bi hatzez aldi berean begira egin eta ziztu egin dezakezu. Mahaigainekoan, saguarekin hegazkin borrokatzailea arrastatu eta F tekla edo ziztu-botoia sakatu ziztutzeko.
- Galdera lortzean, legendaren deskodifikatzean edo bidalketaren zainegitean 8 segundoz gaindiez gero, une horretako eragiketa eten egiten da; berriz saiatzeko klikatu behar da galdera berria lortzeko. Bidalitako eragirik ez da berriro bidaltzen automatikoki.
- Fokua galtzean, laginketa eta marrazte gelditzen dira. Leihoa aktibatzen utzita dagoenean, abio-botoia erakusten da; berriro fokuratzean automatikoki jarraitzen du. Atzera-zenbaketa jarraitzen da, eta denbora iragazten bada, orrira bueltatzean berriz saiakera-orri geratzen da.
- Gezi laranjak 2D SVG legendari begiratzen dio. Disko hegalariaren barneko partikulen irudikapen 3D-a ardatz bertikala inguruan biratzen da angelu ausazetik abiatuta, birada osoa eginez, zikloz erakutsiz. Jokoa [Captcha3d](../Captcha3d) renderizatzen da; hizkuntza aldatzean, galdera unean, begira-posizioa eta aurrerapena gordetzen dira.

## Integratzea

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` deituz `[id, hint, field]` itzultzen du. Auzia-zenbakia 16 byte-koa da, ikurra SVG Blob-koa, eta jokoen datuak Uint8Array-koa.
- `submit(id, commands, trace, signal)` funtzioak `[PASS]` edo `[RETRY]` itzultzen du. Akats-erantzurik galdera berria ez dakar. Sare-akatsak zuzenean jaurtitzen dira.
- `commands` 50 milisegundoz byte bat. Trazua `[sarrera-mota, denbora-ms, lagin-puntuak]` da; puntu bakoitzak bidalketarekiko milisegundo-zenbakia, mahaiarekiko koordenatuak eta atzemandun-marka. Auzi uneko denboran orri osoko erakurlea erregistratzen da, gehienez 63 punturaino. Mugimendu-ekitaldia jasotzen ez bada, puntu-zutabea hutsik egoten da.
- `unmount()` deituz entzunak, animazioak, ikurraren helbidea eta amaitu gabeko eskaerak garbitzen dira. Pop-up-ak itxitean false itzultzen da; zehaztean true.

Erakustaldi lokala Worker-en Wasm deitzen du, erabilera esperientziatzeko egokia. Zerbitzarian egiaztatzeko [Captcha.api](../Captcha.api) erabili behar da.
