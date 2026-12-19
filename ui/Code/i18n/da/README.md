# Lys kodedisplay-beholder med kopiering i ét klik

Kodeblok og enkeltlinjet kommandoboks i let gradient med glasstruktur, med indbygret `Copy`-ikon til kopiering

## Adgangspunkter

Når der kun vises et enkelt tekststykke, skal du bruge `Code(dom, text)`. Sprogangivelse og inline-mønstre kan udelades. Når kommandoen ændres, skal du blot kalde `setText(next)`, og kopieringsknappen vil læse det opdaterede indhold. Når kodeblokken fjernes, skal du kalde `unmount()` for samtidig at rydde kopieringsinteraktionen.

## Brugseksempel

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametre og returværdier

- `dom`: Værtnoden til montering
- `text`: Initial kodestreng, som efterfølgende opdateres in-place via `setText(text)`
- `lang`: Valgfrit sprogidentifikation
- `inline`: Om den kompakte enkeltlinjede kommandotilstand skal aktiveres; standardværdi er `false`
- Returnerer `[setText, unmount]`: Funktion til opdatering af indhold og funktion til afinstallering og oprydning
- Når der allerede findes et kodeelement, skal du bruge den navngivne eksport `codeCopy(root, code)` til at føje en kopieringsknap til beholderen. Ved at kalde den returnerede oprydningsfunktion kan du fjerne knappen og bevare den oprindelige kode.
