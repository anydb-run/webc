# Horná lišta postupu obnovenia s oneskoreným zobrazením (podporuje idempotentnosť jediného inštancu a súbežné sčítanie)

V hornej časti výseku sa zobrazí lišta postupu načítania s oneskoreným zobrazením. Predvolené oneskorenie 200 ms slúži na vyhnutie sa blikaniu pri rýchlych požiadavkách; viacero súbežných volaní sa automaticky zlúči do jednej lišty postupu.

## Kľúčové body integrácie

Jednu asynchrónnu úlohu možno priamo odovzdať do `barRun(fn)`; po dokončení alebo po vyvolaní chyby sa meranie času zastaví. Pri manuálnej integrácii si treba pri každom volaní `barStart()` uložiť vlastný `done`. Napríklad odovzdajte `() => barStart()` do `setOnStart` komponentu [router](https://webc.site/zh/ui/router) – router ho zavolá po skončení aktuálnej navigácie.

## Príklad použitia

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametre a exportované funkcie

- `barStart(delay_ms = 200, host = null)`：spustí jedno počítanie načítania a vráti idempotentnú koncovú funkciu `done()`; opakované volanie `done()` je bezpečné
- `barRun(fn, delay_ms = 200, host = null)`：obalí asynchrónnu úlohu, automaticky spustí a zastaví lištu postupu a vráti výsledok úlohy
- `barDone(host)`：nútene dokončí a odstráni lištu postupu na určenom hostiteľskom uzle
- `delay_ms`：oneskorenie pred zobrazením v ms; `0` znamená okamžité zobrazenie
- `host`：uzel kontajnera, na ktorý sa lišta pripojí; predvolene `document.body`
- Predvolený export je rovnaký ako `barStart`
