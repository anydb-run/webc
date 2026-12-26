# Podeu introduir manualment o seleccionar la data, el mes i l'any des del calendari

Seleccioneu la precisió necessària. Utilitzeu `InputDate` per a la data de sortida, `InputMonth` per al mes de facturació i `InputYear` per a l'any de graduació. Els mesos i els anys no s'omplen amb dies o mesos ficticis.

```js
const departure = InputDate(form)
departure.init('Data de sortida')
```

## Introducció i selecció

- Introduïu `20280229`, `2028/2/29` o `2028-2-29`; després de prémer Retorn o sortir del camp d'introducció, es mostra uniformement com a `2028-02-29`. Les dates no vàlides es conserven amb el text original i es mostra un avís; premeu Esc per restaurar l'últim valor vàlid.
- Feu clic al calendari de la dreta o premeu ↓ dins del camp d'introducció per desplegar-lo. Feu clic a l'any o al mes de la part superior per saltar directament, i utilitzeu els botons esquerre i dret per canviar de pàgina. Cada setmana comença dilluns.
- Utilitzeu les tecles de direcció per moure-us dins de les cel·les de data, Page Up i Page Down per canviar de pàgina, i Retorn o Espai per seleccionar. Premeu Esc per plegar-lo; durant la navegació no es modifica el valor seleccionat.
- A la part inferior podeu esborrar el valor o seleccionar avui, aquest mes o aquest any segons la data local del dispositiu.

## Precisió i valors de retorn

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mes de facturació')
bill.setVal('2026-06')
graduation.init('Any de graduació')
graduation.setVal('2024')
```

- El mateix mòdul exporta per defecte `InputDate` i, mitjançant exportació nominada, `InputMonth` i `InputYear`. Les tres entrades accepten un contenidor d'ancoratge i una funció opcional `onChange(value)`.
- Els valors són successivament `YYYY-MM-DD`, `YYYY-MM` i `YYYY`, amb un interval d'anys comprès entre 0001 i 9999. Quan s'esborra, el valor és `''`. Només es notifica quan canvia un valor vàlid enviat per l'usuari.
- `init(label)` actualitza l'etiqueta flotant. Podeu tornar a cridar-lo quan canvieu d'idioma; es conserven la introducció, la selecció i la posició de navegació.
- `setVal(text, notify = false)` escriu i ordena el format. En cas d'èxit retorna `true`; si el valor no és vàlid, retorna `false` i manté el valor original. Si transmeteu `true`, es notifica quan canvia el valor.
- `getVal()` retorna l'últim valor vàlid enviat. `input` és el camp d'introducció natiu i admet la definició de `name`, `required` i `disabled`. Per llegir el text original no enviat, utilitzeu `input.value`.
- `unmount()` tanca el calendari i elimina els nodes i els escoltadors.
