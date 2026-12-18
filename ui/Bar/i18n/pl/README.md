# Opóźniony pasek postępu odświeżania na górze (obsługuje pojedyncze wystąpienie, idempotentność i współbieżne liczenie)

Wyświetla na górze widoku opóźniony pasek postępu ładowania. Domyślnie opóźnienie wynosi 200 milisekund, aby uniknąć migotania przy szybkich żądaniach; wielokrotne współbieżne wywołania są automatycznie łączone w jeden pasek postępu.

## Przykład użycia

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parametry i eksporty

- `barStart(delay_ms = 200, host = null)`: uruchamia liczenie ładowania i zwraca idempotentną funkcję `done()` do jego zakończenia; wielokrotne wywołanie `done()` jest bezpieczne
- `barRun(fn, delay_ms = 200, host = null)`: opakowuje zadanie asynchroniczne, automatycznie uruchamiając i zatrzymując pasek postępu, a następnie zwraca wynik zadania
- `barDone(host)`: wymusza zakończenie i usuwa pasek postępu na określonym hoście
- `delay_ms`: opóźnienie wyświetlenia w milisekundach; `0` oznacza natychmiastowe wyświetlenie
- `host`: węzeł kontenera, do którego przypinany jest pasek; domyślnie `document.body`
- Domyślny eksport jest tożsamy z `barStart`
