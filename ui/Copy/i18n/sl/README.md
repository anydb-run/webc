# Komponenta gumba za kopiranje ikone z enim klikom (z zračnim namigom in samodejno ponastavitvijo)

Ob postavitvi kazalnika se prikaže »Kopiraj«. Po zapisu v odložišče se prikaže »Kopirano«, če pa brskalnik zavrže zapis, se prikaže »Kopiranje ni uspelo«. Obvestilo se po dveh sekundah samodejno ponastavi.

## Ključne točke vključitve

Funkciji `Copy(dom, textGet)` predajte funkcijo za pridobivanje besedila. Na primer, za kopiranje vsebine polja za vnos uporabite `Copy(dom, () => input.value)`, da se trenutna vrednost prebere šele ob kliku. Ob spremembi besedila ni treba ponovno namestiti. Pred zapuščanjem strani pokličite vrnjeno funkcijo za odstranitev.

## Primer uporabe

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Opis parametrov

- `dom`: ciljno vozlišče za priklop
- `textGet()`：funkcija, ki ob vsakem kliku prebere besedilo za kopiranje in mora vrniti niz
- Vrnjena vrednost: čistilna funkcija `unmount()`, ki uniči dogodke, časovnik in naročnino na jezik
