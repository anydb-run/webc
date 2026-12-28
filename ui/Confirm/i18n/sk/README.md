# Počkajte na potvrdenie používateľa a potom vykonajte operáciu

Používa sa na operácie, ktoré vyžadujú ďalšie potvrdenie, napríklad obnovenie tokenu alebo odstránenie záznamu. Kliknutím na potvrdenie sa vráti `true`; zrušenie, stlačenie klávesu Esc, kliknutie na prekryv alebo tlačidlo zatvorenia dole vrátia `false`. Po zatvorení vyskakovacieho okna a obnovení pôvodného zamerania rozhodne volajúci kód, či odosla požiadavku.

```js
if (await Confirm('Obnoviť token?')) await refresh()
```

## Pomenovávajte tlačidlá podľa operácie

```js
const accepted = await Confirm(
  'Odstrániť token?',
  'Po odstránení ho nebude možné obnoviť a pridružené aplikácie stratia prístup.',
  'Odstrániť token',
  'Ponechať'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` vráti `Promise<boolean>`. Nadpis je povinný, popis sa predvolne skrýva a tlačidlá sa predvolne zobrazujú ako „Potvrdiť" a „Zrušiť".
- Všetok text sa zobrazuje ako čistý text. Po otvorení je zameranie na tlačidle Zrušiť; klávesom Tab prepínajte medzi tlačidlami a klávesom Enter alebo medzerníkom vykonajte aktuálnu operáciu.
- Každé volanie čaká samostatne. Pri prekrývanom otvorení klávesa Esc zruší iba najvrchnejšie okno.

## Aktualizácia textu a predčasné zatvorenie

```js
const [result, init, close] = confirmOpen('Odstrániť token?')
init('Odstrániť token?', 'Po odstránení ho nebude možné obnoviť.', 'Odstrániť', 'Ponechať')
```

- V kolbacku `$i18n` stránky zavolajte `init(title, detail?, accept?, cancel?)` a aktualizujte text na mieste, pričom zachovajte zameranie. Predvolený text tlačidiel sa aktualizuje podľa jazyka.
- Pri odinštalovaní stránky zavolajte `close()`, čím sa zruší iba aktuálne potvrdenie; opakované volanie nemá žiadny účinok. Hodnota vrátená z `await result` je rovnaká ako z `await Confirm(...)`.
- Pri vlastnom rozložení [Box](https://webc.site/zh/ui/Box) funkcia `confirmMount(card, done)` vráti `[init, unmount]`. Kliknutie na tlačidlo zavolá `done(true)` alebo `done(false)`; zatvorenie a odinštalovanie spravuje nadradená vrstva.
