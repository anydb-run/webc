# Odliczanie w pierścieniu

Czarny łuk skraca się w miarę upływu czasu, a w jego środku wyświetlane są pozostałe sekundy. Można go umieścić obok tekstu przycisku lub używać samodzielnie.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` zwraca funkcję uruchamiającą oraz funkcję odinstalowującą. Wywołanie zwrotne jest uruchamiane natychmiast po starcie, a następnie aktualizowane co sekundę. Po zakończeniu wywoływane jest z wartością `0`, a pierścień jest ukrywany.
- `init(seconds, end?)` przyjmuje całkowitą liczbę sekund oraz opcjonalny znacznik czasu zakończenia (w milisekundach). Jeśli znacznik czasu zakończenia zostanie pominięty, odliczanie rozpoczyna się od bieżącej chwili. Aby wznowić istniejące odliczanie, należy przekazać poprzednią całkowitą liczbę sekund oraz znacznik czasu zakończenia; łuk zachowa swój aktualny postęp.
- Ponowne wywołanie `init` zastępuje poprzednie odliczanie. `init(0)` natychmiast kończy odliczanie, a `unmount()` usuwa timer i pierścień.
