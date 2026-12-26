# Stellanebula Flug-Kaptokontrolo

Rigardu la oran dinamikan legendon sur la blankfonda karteto, trenu la militavion sube por vizi la flugantan diskon kun la sama ŝablono, kaj premu por pafi. Daŭra trefo de la sama fluganta disko dum 300 milisekundoj forigas unu gradon. Ĉe laso, forplaso aŭ ŝanĝo de celo, la nekompletigita parto de la vitalaĵbando rebotu. Ĉe la dua sanaĵforigo, la fluganta disko hazarde elektu unu el la aliaj kvar flugantaj diskoj kaj interŝanĝu lokojn kun ĝi. Sekvu la lumitajn randojn por re-vizi la originalan ŝablono; post forigo de kvar gradoj, la disko estas detruota. Ĉiu rondo daŭras 25 sekundojn. La inversa tempobando pasas de verda al flava, kaj en la lastaj 5 sekundoj fariĝas ruĝa kaj milde fulmiĝas. Post detruo de erara celo, malsukceso de verifiko aŭ tempopaso, la blankfonda karteto montras "Verifiko malsukcesis". Klaku "Kliku por nova rondo" por rebaze preni taskon.

- Sur tuŝeblaskevo, oni povas vizi kaj pafi samtempe per du fingroj. Sur mesa kliento, uzu la muson por treni la militavion, kaj premu F-on aŭ la pafbutonon por pafi.
- Prendo de tasko, kodeco de la legendo aŭ atendado de submeto super 8 sekundoj ĉesigas la nunan operacion; klaku "Provu denove" por rebaze preni taskon. Jam submetitaj operacioj ne estas aŭtomate resendataj.
- Ĉe perdo de fokuso, ĉesu ekzempligadon kaj desegnadon. Dum atendado de fenestra aktiveco, montru la lanĉbutonon; post refokusiĝo, aŭtomate daŭrigu. La inversa tempo daŭras; se jam superis, reveninte al la paĝo oni restas sur la repaĝo.
- La ora sago indikas la duŝovan SVG-legendon. La tridimensia partikla desegno ene de la fluganta disko komenciĝas de hazarda angulo kaj rotacias plenan viron ĉirkaŭ la vertika akso, cirkla montrado. La ludo estas rendrita per [Captcha3d](../Captcha3d); ĉe lingvoŝanĝo konserviĝas la nuna tasko, la pozicio de la viziado kaj la progreso.

## Konektado

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` revenas `[id, hint, field]`. La demandonombro estas 16 bajtoj, la legendo estas SVG-Blob, la ludodatumoj estas Uint8Array.
- `submit(id, commands, trace, signal)` revenu `[PASS]` aŭ `[RETRY]`. Malsukcesa respondo ne enhavas novan taskon. Retaj eraroj estas rekte ekigitaj.
- `commands` unu bajto ĉiujn 50 milisekundojn. La spuro estas `[eniga speco, daŭro en milisekundoj, specimilaj punktoj]`; ĉiu punkto enhavas la distancon en milisekundoj de la submeto, la horizontajn kaj vertikalajn koordinatojn rilate al la kanvaso, kaj interrompo-markon. Nur dum la aktiva periodo de ĉi tiu demando registriĝas la paĝaj montriloj, maksimume 63 punktoj konserviĝas. Se movaj eventoj ne estas ricevitaj, la punktaro estas malplena.
- Alvoko de `unmount()` purigas la aŭskultilojn, animaciojn, la legendan adreson kaj nesploditajn petojn. Fermado de la popo revenas false, pasado revenas true.

La loka demonstrado alvokas Wasm en Worker, konvena por spori la manipuladojn. Por servflanka kontrolo, uzu [Captcha.api](../Captcha.api).
