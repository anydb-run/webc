# Wygląd odznak liczników i pigułek statusu

Czysto stylizowana szklana mikroodznaka w kształcie pigułki (`.Badge`), współdzieląca szklany panel (`--bg-ctl`), włoskowatą ramkę i delikatny cień z komponentami `.BtnC`/`.BtnP`, domyślnie z monospacowanymi cyframi, z wbudowanymi wariantami semantycznymi: standardowym, głównym, pomyślnym i ostrzegawczym.

## Kluczowe punkty integracji

Po zaimportowaniu stylów wystarczy dodać `Badge` do węzła licznikowego. Podczas aktualizacji liczby należy bezpośrednio zmienić tekst, a przy zmianie stanu – zamienić klasy, takie jak `Ok` czy `Err`; nie jest wymagana inicjalizacja ani subskrypcja. Wyrażając stan za pomocą koloru, należy jednocześnie zachować opis tekstowy.

## Przykłady użycia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis klas stylizujących

- `.Badge`: podstawowa szklana odznaka z licznikiem (wysokość `20px`), z włączonymi monospacowanymi cyframi `tabular-nums`
- `.Badge.Main`: etykieta tekstowa z obwódką w kolorze głównym
- `.Badge.Ok`: etykieta tekstowa z zieloną obwódką
- `.Badge.Err`: etykieta tekstowa z czerwoną obwódką
