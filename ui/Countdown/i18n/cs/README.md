# Odpočítávání v kruhovém oblouku

Černý kruhový oblouk se s postupem času zkracuje, ve středu se zobrazuje zbývající počet sekund. Lze jej umístit vedle popisku tlačítka nebo používat samostatně.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` vrací funkci pro spuštění a funkci pro odinstalaci. Při spuštění se zpětné volání vyvolá okamžitě, poté se hodnota aktualizuje jednou za sekundu. Po skončení se vyvolá zpětné volání s hodnotou `0` a kruh se skryje.
- `init(seconds, end?)` přijímá celkový počet sekund a volitelné časové razítko konce v milisekundách. Pokud je časové razítko konce vynecháno, odpočítávání začíná od aktuálního okamžiku. Při obnovení stávajícího odpočítávání předávejte původní celkový počet sekund a časové razítko konce; oblouk si zachová aktuální postup.
- Opětovné volání `init` nahradí předchozí odpočítávání. `init(0)` odpočítávání okamžitě ukončí a `unmount()` odstraří časovač i kruh.
