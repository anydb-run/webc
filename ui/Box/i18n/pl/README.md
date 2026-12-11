# Modalne okno wyskakujące (obsługuje maskę, przycisk zamknięcia i zamykanie klawiszem Esc)

Wyśrodkowana modalna warstwa z efektem szkła mlecznego, z możliwością niestandardowej zawartości karty, zamykania po kliknięciu na maskę oraz skrótem klawiaturowym `Esc`.

## Przykład użycia

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Treść podpowiedzi')
  $add(card, title)
  return () => {}
})
```

## Opis parametrów

- render(card, boxClose): montuje zawartość wyskakującego okna i zwraca domknięcie do czyszczenia
- dom: kontener docelowy do montowania, domyślnie używany jest `$root()`
- `cls`: Dodatkowa nazwa klasy dołączana do węzła głównego `.Box` (np. `Wide` dla szerokiego okna wyskakującego)
- `onClose`: Funkcja zwrotna powiadamiająca po zamknięciu wyskakującego okna
- `closable`：Określa, czy zezwala na zamykanie po kliknięciu na maskę, przyciskiem zamknięcia oraz klawiszem `Esc`. Domyślnie `true`
