# Horní ukazatel průběhu načítání se zpožděným zobrazením (podporuje idempotentní singleton i souběžné sčítání)

Zobrazí ukazatel průběhu načítání nahoře ve viewportu se zpožděným zobrazením. Výchozí zpoždění 200 ms zamezuje záblesku při rychlých požadavcích; víceré souběžné volání se automaticky sloučí do jednoho ukazatele.

## Klíčové body integrace

Jednotlivý asynchronní úkol lze přímo předat do `barRun(fn)`; po dokončení nebo vyhození chyby se měření času zastaví. Při ruční integraci je třeba při každém volání `barStart()` uložit vlastní `done`. Například pokud předáte `() => barStart()` do `setOnStart` [routeru](https://webc.site/zh/ui/router), router jej zavolá po skončení aktuální navigace.

## Příklady použití

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametry a exporty

- `barStart(delay_ms = 200, host = null)`: Spustí počítadlo načítání a vrátí idempotentní ukončovací funkci `done()`; opakované volání `done()` je bezpečné.
- `barRun(fn, delay_ms = 200, host = null)`: Obalí asynchronní úlohu, automaticky spustí i zastaví ukazatel průběhu a vrátí výsledek úlohy.
- `barDone(host)`: Naléhavě dokončí a odstraní ukazatel průběhu u zadaného hostitele.
- `delay_ms`: Zpoždění zobrazení v milisekundách; `0` znamená okamžité zobrazení.
- `host`: Uzel kontejneru, do kterého se ukazatel připojí; výchozí hodnota je `document.body`.
- Výchozí export je totožný s `barStart`.
