# Īsās apakšsvītras cilņu josla

Izpildiet `webc add TabLine`. Tā ir piemērota vairāku skatījumu pārslēgšanai tajā pašā jomā, piemēram, „Nesen lasītais" un „Mani favorīti". Pašlaik izvēlētā cilne tiek atzīmēta ar tumšu tekstu un īsu apakšsvītru. Ja nepieciešams, varat izmantot [Tab](https://webc.site/zh/ui/Tab), lai nodrošinātu satura paneli vai saglabātu izvēli.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Lasījuma vēsture', ['Nesen lasītais', 'Mani favorīti'])
```

- `TabLine(dom, value_li, active_val, onChange)` pievieno cilnes secībā; vērtības var būt skaitļi vai virknes. Sākotnējo saturu lappuse renderē pati.
- `init(title, label_li)` vienā darbā nosaka cilņu joslas pieejamības nosaukumu un katras cilnes tekstu. Pārslēdzot valodu, funkciju jāizsauc atkārtoti, saglabājot izvēlēto elementu un fokusu.
- Cilnes var pārslēgt, noklikšķinot vai nospiežot kreisās un labās bultiņas; taustiņi `Home` un `End` pārvieto fokusu uz pirmo vai pēdējo cilni. Kad izvēlētā vērtība mainās, tiek izsaukta funkcija `onChange(value, keyboard)`, un atgrieztā vērtība nav nepieciešama. Parametrs `keyboard` norāda, ka pārslēgšana veikta ar bultiņām vai taustiņiem `Home`/`End`, kas ir noderīgi, atjaunojot fokusu pēc veidlapas pārveidošanas.
- `setVal('saved')` pārslēdz izvēli programmiski; `setVal('saved', false)` sinhronizē tikai izvēles statusu. Pirms lappuses aizvēršanas izsauciet `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) apvieno šo komponentu ar [DropChoice](https://webc.site/zh/ui/DropChoice). Tālruņa numura ar paroli un īsziņu pieteikšanās kopā izmanto vienu cilni, bet nokrītošajā izvēlnē tiek atzīmēts pašlaik izmantotais pieteikšanās veids.
