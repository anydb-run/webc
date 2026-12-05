# Stapljiva lagana traka s obavijestima (podržava standardno i pogrešno stanje)

U gornjem desnom kutu zaslona stapljeno prikazuje plutajuće trake s obavijestima koje se mogu ručno zatvoriti ili automatski nestati, kompatibilno s Webom i Lynxom.

## Primjer upotrebe

```js
import { toast, toastErr } from './Toast/_.js'

toast('Izmjene su spremljene', 3)
toastErr('Zahtjev preko mreže nije uspio')
```

## Parametri i izvozi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: prikazuje traku s obavijestima i vraća funkciju `close()` za njezino zatvaranje; kada je `timeout_s = 0`, traka se ne zatvara automatski
- `toastErr(msg_or_render, timeout_s = 5, dom)`: prikazuje traku s obavijestima s crvenim pogrešnim stilom
- Zadani izvoz isti je kao `toast`
