# Trójwymiarowe płótno i statyczny obraz zapasowy

Domyślnie WebGPU jest uruchamiany bezpośrednio, bez renderowania obrazu zastępczego i bez limitu czasu oczekiwania. Wyłącznie w przypadku ograniczenia efektów dynamicznych, niedostępności WebGPU, błędu inicjalizacji lub rysowania oraz utraty urządzenia, JS dynamicznie montuje `<img class="StageFallback">`, który jest automatycznie usuwany po odzyskaniu pierwszej klatki.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: statyczny adres zastępczego SVG importowany przez JS za pomocą `import`. CSS nie używa już `::before` ani `--stage-image`.

- `poseMake()`: utworzenie stanu animacji dla bieżącej instancji.
- `render(device, canvas, pose)`: asynchronicznie zwraca `[draw, stop, drop]`. Gdy nie można przesłać klatki, `draw(force, rect)` zwraca `false`; `drop()` umożliwia zwolnienie tymczasowych załączników renderowania w okresie bezczynności.
- `animate(host, pose, frame, hide, connect)`: przypina pętlę sterowania i wejście oraz zwraca funkcję czyszczącą. Gdy `frame(force, rect, idle)` zwraca wartość fałszywą, bieżąca klatka zwraca `SKIP`, a klatka bezczynności zwraca `STOP`; `hide?.()` służy do synchronicznego resetu przy wyjściu z pola widzenia, ukryciu strony lub osłabieniu efektów dynamicznych.
- `companion`: opcjonalne płótno towarzyszące (np. [trójwymiarowy logotyp](../../../Word3d/i18n/zh/README.md)), przyjmuje `(device, host, pose)` i zwraca `[sync, release, reset, connect, rest]` (dwa ostatnie elementy mogą zostać pominięte). Niepowodzenie płótna towarzyszącego nie wpływa na dalsze działanie płótna głównego.
- Przy pierwszym zamontowaniu, jeśli włączono osłabianie efektów dynamicznych, komponent nie żąda urządzenia; inicjalizacja następuje dopiero po przywróceniu efektów dynamicznych. Gdy urządzenie jest niedostępne, inicjalizacja nie powiedzie się, wystąpi błąd rysowania lub urządzenie zostanie utracone — utrzymuj obraz statyczny i nie podejmuj automatycznego ponownej próby.
- Zwraca idempotentną funkcję odmontowania `unmount()`; odmontowanie podczas asynchronicznej inicjalizacji nie ponownie uruchomi pętli.
