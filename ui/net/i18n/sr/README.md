# Конфигурација захтева за сајт

Pokrenite `webc add net` za instalaciju komponente, a pomoću `init(url)` podesite adresu zahteva za sajt.

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` prihvata potpunu HTTP ili HTTPS adresu u obliku niza. Putanja zahteva počinje jednim `/`, npr. `apiUrl('/user')`. Pozivanje bez podešene adrese izaziva grešku.
- `setFetch(fn)` uvodi funkciju za prenos `(url, init) => Promise<Response>`. `langFetch` dodaje jezičko zaglavlje pre slanja.
- Povratna funkcija u `setOnError(fn)` prima adresu zahteva i kod statusa ili objekat greške. Namerno prekidanje ne aktivira povratnu funkciju za grešku.
- Prilikom napuštanja sajta pozovite `offError()` da otkažete povratnu funkciju, a `unset()` da oslobodite vezu adrese.

## Повратне вредности HTTP интерфејса

`apiUrl(path)` враћа спојени потпун URL као низ. Све наведене функције за захтеве примају `(path, init?)` и подразумевано шаљу акредитиве и заглавље са тренутним језиком. Резултат се чита помоћу `await`.

- `fReq` враћа изворни `Response`; могу се читати заглавља одговора или ток.
- `fTxt` враћа низ са главним текстом; ако је текст празан, враћа празан низ.
- `fJson` враћа парсирани JSON-податак; ако је текст празан, враћа `undefined`, а при неправилном формату избацује изузетак парсирања.
- `fBin` враћа `Uint8Array`, што је погодно за читање бинарних података као што су верификациони кодови.
- `fRaw` враћа `[status, bytes]`, односно нумерички статусни код и `Uint8Array`. Прескаче уједињену проверу HTTP статуса и повратну функцију за грешке, а при мрежном проблему одмах избацује изузетак.

Прве четири функције деле исти механизам обраде грешака из `fReq`. Ако мрежни захтев не успее, избацује се изворна грешка. Одговор се враћа када је HTTP статус 2xx, 0, 301 или 304; у свим другим случајевима покреће се повратна функција за грешке и избацује изворни `Response`.
