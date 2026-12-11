# Wygląd odznak liczników i pigułek statusu

Czyste, minimalistyczne odznaki w formie pigułek (`.Badge`), domyślnie z cyframi o stałej szerokości, z wbudowanymi wariantami semantycznymi: standardowym, głównym, pomyślnym i ostrzegawczym.

## Przykłady użycia

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## Opis klas stylizujących

- `.Badge`: podstawowa szara, zaokrąglona pigułka z licznikiem, z włączonymi cyframi o stałej szerokości `tabular-nums`
- `.Badge.Main`: główny, niebieski, półprzezroczysty znacznik statusu
- `.Badge.Ok`: zielony, półprzezroczysty znacznik pomyślny
- `.Badge.Err`: czerwony, półprzezroczysty znacznik ostrzegawczy
