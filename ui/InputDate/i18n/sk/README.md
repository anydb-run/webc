# Dátum, mesiac a rok možno zadať ručne alebo vybrať z kalendára

Podľa potreby vyberte presnosť. Na dátum odchodu použite `InputDate`, na mesiac účtu `InputMonth` a na rok ukončenia štúdia `InputYear`. Pri mesiacoch a rokoch sa nevymieňajú fiktívne dni ani mesiace.

```js
const departure = InputDate(form)
departure.init('Dátum odchodu')
```

## Zadanie a výber

- Zadajte `20280229`, `2028/2/29` alebo `2028-2-29`. Po stlačení klávesu Enter alebo opustení poľa sa hodnota jednotne zobrazí ako `2028-02-29`. Neplatný dátum zostane v pôvodnom tvare a zobrazí sa upozornenie; stlačením Esc sa obnoví posledná platná hodnota.
- Kliknutím na kalendár napravo alebo stlačením ↓ vo vstupnom poli ho rozbaľte. Kliknutím na rok alebo mesiac v hornej časti môžete prejsť priamo na požadovanú hodnotu a tlačidlami doľava a doprava prepínať mesiace. Každý týždeň začína pondelkom.
- Pomocou klávesov so šípkami sa pohybujte po dňoch, pomocou Page Up a Page Down prepínajte mesiace a Enterom alebo medzerníkom vyberte hodnotu. Stlačením Esc kalendár zabaľte; počas prehliadania sa vybraná hodnota nezmení.
- V dolnej časti môžete hodnotu vymazať alebo podľa miestneho dátumu zariadenia vybrať dnešný deň, aktuálny mesiac alebo aktuálny rok.

## Presnosť a návratové hodnoty

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mesiac účtu')
bill.setVal('2026-06')
graduation.init('Rok ukončenia štúdia')
graduation.setVal('2024')
```

- Z rovnakého modulu sa predvolene exportuje `InputDate` a menovito `InputMonth` a `InputYear`. Všetky tri vstupy prijímajú kontajner na pripojenie a voliteľný callback `onChange(value)`.
- Hodnoty majú postupne tvar `YYYY-MM-DD`, `YYYY-MM` a `YYYY`, pričom rozsah rokov je od 0001 do 9999. Po vymazaní je hodnota `''`. Upozornenie sa odosiela iba vtedy, keď sa zmení používateľom odoslaná platná hodnota.
- `init(label)` aktualizuje plávajúci štítok. Možno ho znova zavolať pri zmene jazyka; pritom sa zachovajú zadanie, výber aj poloha prehliadania.
- `setVal(text, notify = false)` zapíše hodnotu a upraví jej formát. V prípade úspechu vráti `true`, pri neplatnej hodnote `false` a ponechá predchádzajúcu hodnotu. Odoslaním `true` možno pri zmene hodnoty odoslať upozornenie.
- `getVal()` vracia poslednú odoslanú platnú hodnotu. `input` je natívne vstupné pole a podporuje nastavenie atribútov `name`, `required` a `disabled`. Pôvodný nezadaný text sa načíta pomocou `input.value`.
- `unmount()` zabalí kalendár a odstráni jeho uzly a odpočúvače.
