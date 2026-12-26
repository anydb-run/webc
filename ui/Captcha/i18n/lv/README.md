# Nebulas lidojuma verifikācijas kods

Skaties oranšo dinamisko leģendu uz baltas kartes. Velciet apakšējo kara lidmašīnu, lai mērķētu uz lidojošo disku ar tādu pašu rakstu, un turiet, lai atvērtu uguni. Nepārtraukti trāpīt tajā pašā lidojošajā diskā pilnas 300 ms atņem vienu joslu. Atbrīvojot, novirzot vai mainot mērķi, neatņemtais daļa no dzīvības joslām atgriežas. Otrreiz atņemot dzīvību, lidojošais disks nejauši izvēlēsies vienu no pārējiem četriem lidojošajiem diskiem, lai mainītos vietām. Sekojiet spīdīgajai kontūrai, lai atkal mērķētu uz sākotnējo rakstu; atņemot visas četras joslās, diskus var iznīcināt. Katra partija ilgst 25 s. Atskaites josla pāriet no zaļas uz dzeltenu, pēdējās 5 s pāriet uz sarkano un viegli mirgo. Pēc nepareiza mērķa iznīcināšanas, neizpildīta pārbaudījuma vai laika pārsnieguma baltā karte rāda „Pārbaudījums neizdevies". Noklikšķiniet „Šeit vēl partijai", lai saņemtu jaunu uzdevumu.

- Pieskāriena ekrānā ar diviem pirkstiem var vienlaicīgi mērķēt un šaut. Datorversijā velciet kara lidmašīnu ar peli, turiet F vai šaušanas pogu, lai šautu.
- Ja uzdevuma saņemšana, leģendas dekodēšana vai nosūtīšanas gaidījums pārsniedz 8 s, tālējā darbība tiek pārtraukta. Jauna uzdevuma saņemšana notiek tikai, noklikšķinot „Atkārtot". Jau iesniegtās darbības netiek automātiski pārsūtītas.
- Fokusa zuduma gadījumā paraugņemšana un renderēšana tiek apturētas. Gaidot loga aktivizāciju, tiek parādīta sākuma poga; pēc fokusa atgriešanas darbība turpinās automātiski. Atskaites turpina, un, ja laiks jau ir pārsniegts, atgriežoties lapā, tā joprojām paliek atkārtota mēģinājuma lapā.
- Oranšā bultiņa rāda uz divdimensiju SVG leģendu. Trīsdimensiju daļiņu raksts lidojošajā diskā sākas nejaušā leņķī un rotē ap vertikālo asi pilnu apgriezienu, cikliski rādoties. Spēli renderē [Captcha3d](../Captcha3d); pārslēdzot valodu, pašreizējais uzdevums, mērķa atrašanās vieta un progress tiek saglabāti.

## Integrācija

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` atgriež `[id, hint, field]`. Uzdevuma ID ir 16 baiti, attēls — SVG Blob, bet spēles dati — Uint8Array.
- `submit(id, commands, trace, signal)` atgriež `[PASS]` vai `[RETRY]`. Neveiksmes atbilde neietver jaunu uzdevumu. Tīkla izņēmumi tiek tieši izmetti.
- `commands` — viens baits ik pēc 50 milisekundēm. Trajektorija ir `[ievades tips, ilgums milisekundēs, paraugu punkti]`; katrs punkts satur laiku līdz nosūtīšanai milisekundēs, horizontālās un vertikālās koordinātas attiecībā pret audeklu un pārtraukuma marķieri. Pilnās lapas rādītāja ieraksts notiek tikai šī uzdevuma darbības laikā, un tiek saglabāti ne vairāk kā 63 punkti. Ja pārvietošanās notikumi netiek saņemti, punktu saraksts ir tukšs.
- Izsaucot `unmount()`, tiek iztīrīti klausītāji, animācijas, attēla adrese un nepabeigtie pieprasījumi. Aizverot uznirstošo logu, tiek atgriezta vērtība false; veiksmīgas pabeigšanas gadījumā — true.

Lokālajā demonstrācijā Wasm tiek izsaukts Worker vidē, kas ir piemērots darbību izmēģināšanai. Ja nepieciešama verifikācija servera pusē, izmantojiet [Captcha.api](../Captcha.api).
