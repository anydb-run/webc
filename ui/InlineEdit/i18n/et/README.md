# Kohapeal ühe tekstirida redigeerimine

Sobib lühitekstidele, näiteks kasutajanimele või hüüdnimedele. Klõpsake pliiatsi ikooni või topeltklõpsake praegust väärtust, et sisestusväli asendaks näidatava rea ja valiks algse teksti. Salvestage Enter või tšäki abil, tühistage Esc või riistega. Fookuse eemaldamisel säilib mustand.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('Kasutajanimi', 'See kasutajanimi on juba kasutusel')
```

- `rename(value)` vastuab teksti, mille alg- ja lõppruumid on eemaldatud. Salvestamise õnnestumisel tagastatakse `1`, keeldumisel `0`, võrguvigade korral visatakse erand otse. Toetatakse asünkroonset tagastamist.
- Tühja sisu ei saa esitada. Kui sisu ei ole muutunud, volditakse väli kohe. Salvestamise ebaõnnestumisel säilib sisestus; pärast muutmist saab uuesti proovida. Valikuline `onSaved(value)` kutsutakse ainult siis, kui muudatus on tegelikult õnnestunud.
- Viimane parameeter on algse sisestusvälja omadus `autocomplete`, vaikimisi väärtusega `off`.
- `init(title, invalid?)` uuendab silti ja keeldumise hoiatust. Keele vahetamisel võib funktsiooni uuesti kutsuda; praegune sisestus jääb muutumatuks.
- Väline nupp võib kutsuda `start()`-i, et redigeerimine alustada. Lehelt lahkudes kutsuge `unmount()`-i.

Mitme sisestusvälja ühiseks esitamiseks võib [EditRow](https://webc.site/zh/ui/EditRow) omaduse `editForm` abil vormi eraldi lehel kinnitada.
