# Kontejner za prikaz kode v svetlih barvah in kopiranje z enim klikom

Kodni blok in enovrstično polje za ukaze s svetlimi, nežnimi barvnimi prehodi in steklastim videzom, vgrajen gumb za kopiranje z ikono `Copy`.

## Ključne točke povezave

Če želite prikazati samo en odlomek besedila, uporabite `Code(dom, text)`. Jezikovno oznako in notranji način lahko izpustite. Ko se ukaz spremeni, neposredno pokličite `setText(next)`; gumb za kopiranje bo prebral posodobljeno vsebino. Ko odstranite blok kode, pokličite `unmount()`, da hkrati počistite tudi interakcijo kopiranja.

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
- Če že obstaja vozlišče kode, z imenovanim izvozom `codeCopy(root, code)` dodajte gumb za kopiranje vsebniku. Če pokličete vrnjeno funkcijo za čiščenje, lahko odstranite gumb in ohranite izvorno kodo.
