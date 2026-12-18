# Kontejner za prikaz kode v svetlih barvah in kopiranje z enim klikom

Kodni blok in enovrstično polje za ukaze s svetlimi, nežnimi barvnimi prehodi in steklastim videzom, vgrajen gumb za kopiranje z ikono `Copy`.

## Primer uporabe

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri in vračane vrednosti

- `dom`: gostijsko vozlišče za priklop
- `text`: začetna nizna vrednost kode, ki se pozneje na mestu posodobi s `setText(text)`
- `lang`: neobvezna oznaka jezika
- `inline`: ali se omogoči stisnjeni način enovrstičnih ukazov, privzeto `false`
- Vrača `[setText, unmount]`: funkcija za posodobitev vsebine in funkcija za odklop ter čiščenje
