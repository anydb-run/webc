# Vienas rindas teksta rediģēšana vietā

Der īsiem tekstiem, piemēram, lietotājvārdiem un iesaukām. Noklikšķinot uz zīmuļa ikonas vai veicot dubultklikšķi uz pašreizējās vērtības, rediģēšanas lauks aizstāj rādīto rindu un atlasa sākotnējo tekstu. Lai saglabātu, nospiediet Enter vai noklikšķiniet uz atzīmes; lai atceltu, nospiediet Esc vai noklikšķiniet uz krustiņa. Pārejot fokusu citur, melnraksts tiek saglabāts.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Lietotājvārds', 'Šis lietotājvārds jau ir aizņemts')
```

- `rename(value)` saņem tekstu, no kura ir noņemti sākuma un beigās esošie tukšie simboli. Veiksmīgas saglabāšanas gadījumā tiek atgriezta vērtība `1`, atteikuma gadījumā — `0`, bet tīkla kļūdas gadījumā tiek tieši izmesta izņēmuma vērtība. Atbalstīta asinhrona atgriešanās.
- Tukšu saturu nevar nosūtīt. Ja saturs nav mainījies, rediģēšanas lauks tiek nekavējoties aizvērts. Saglabāšanas neveiksmes gadījumā ievadītais teksts tiek saglabāts, un pēc korekcijas varat mēģināt vēlreiz. Izvēles kauls `onSaved(value)` tiek izsaukts tikai tad, ja faktiskās izmaiņas ir veiksmīgi saglabātas.
- Pēdējais parametrs ir natīvā ievades lauka `autocomplete` vērtība; noklusējumā tā ir `off`.
- `init(title, invalid?)` atjaunina etiķeti un atteikuma paziņojumu. Mainot valodu, funkciju var izsaukt atkārtoti, un pašreizējā ievade paliek nemainīga.
- Ārējā poga var izsaukt `start()`, lai sāktu rediģēšanu. Pirms lapas atvaēršanas izsauciet `unmount()`.

Vienlaikus nosūtot vairākus ievades laukus, varat izmantot [EditRow](https://webc.site/zh/ui/EditRow) metodi `editForm`, lai pievienotu veidlapu atsevišķā lapā.
