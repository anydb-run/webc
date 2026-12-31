# Prepnutie nastavenia

Prepnutie je možné kliknutím na text alebo prepínač, prípadne po zameraní stlačením medzerníka. Prepínač používa natívne zaškrtávacie políčko a podporuje odosielanie formulára, resetovanie aj ovládanie klávesnicou.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Už existujúci avatar')
```

- `Switch(dom, checked, onChange)` je predvolene vypnutý. Pri prepnutí používateľom sa volá voliteľná funkcia `onChange(checked)`, ktorej sa odovzdá hodnota typu boolean.
- `init(text)` nastaví viditeľný štítok a názov pre čítačky obrazovky. Možno ju znova zavolať pri zmene jazyka, pričom stav prepínača zostane nezmenený.
- Stav možno načítať alebo nastaviť pomocou `input.checked`. Priradenie hodnoty v kóde nespustí spätné volanie. Dočasné deaktivovanie prepínača sa vykoná nastavením `input.disabled = true`.
- Volaním `unmount()` sa odstráni uzol a poslucháče udalostí.
