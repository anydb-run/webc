# Kohaliku püsiva võtm-väärtuse lugemine ja kirjutamine

Turvaline ümbris brauseri `localStorage` stringide lugemiseks ja kirjutamiseks, ühilduv SSR-i või keskkondadega, millel puudub salvestusõigus.

## Kasutusnäide

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## Eksporditavad liidesed

- `storeRead(key)`: loeb stringväärtuse võtme järgi; salvestuskeskkonna puudumisel või tühja väärtuse korral tagastab tühja stringi
- `storeWrite(key, val)`: kirjutab stringväärtuse; kui `key` on tühi või keskkond ei toeta salvestamist, jätab tegutsemata vaikselt
