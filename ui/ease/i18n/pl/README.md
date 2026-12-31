# Postęp animacji i easing

Na wspólnej osi czasu obliczane są glikfy, pozycje i przezroczystość. Wystarczy zaimportować potrzebne funkcje — nie wymagają one płótna ani urządzenia graficznego.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` ogranicza wartość do przedziału 0–1. Wywołanie `smooth(x)` dla wartości z tego przedziału spowalnia zmianę na obu krańcach.
- `progress(x, start, end)` zwraca liniowy postęp ograniczony do 0–1. `ramp` przyjmuje te same parametry i zwraca wygładzony postęp. Zamiana wartości początkowej na końcową powoduje odtwarzanie wstecz. Gdy są równe, postęp zmienia się bezpośrednio z 0 na 1 w tej chwili.
- `press(x, start, end, power = 2.2)` zwraca postęp kompresji z przyspieszeniem potęgowym – początek włącza się łagodnie, koniec przyspiesza do osadzenia. Im większe `power`, tym ostrzej dochodzi do dopasowania przed zderzeniem.
- `settle(t, damping = 18, freq = 34)` zwraca tłumiony sinusoidalny impuls wstrząsu po momencie kontaktu. Dla `t <= 0` zwraca 0 – nadaje się do nakładania subtelnego osiadania lub odbicia w punkcie docelowym.
- `mix(a, b, u)` interpoluje proporcjonalnie. Gdy proporcja wykracza poza przedział 0–1, interpolacja jest przedłużana w tym samym kierunku.
- `follow(from, to, rate, dt, eps = 0)` wykładniczo podąża za wartością docelową względem upływu sekund `dt`. Im większy dodatni `rate`, tym szybsze podążanie. Po podaniu dodatniego `eps`, gdy pozostała odległość jest mniejsza niż ta wartość, zwracana jest od razu wartość docelowa, co ułatwia zaprzestanie odświeżania.
- `TURN` oznacza pełny obrót wyrażony w radianach.

Funkcje nie przechowują stanu odtwarzania, nie tworzą timerów i nie wymagają sprzątania.
