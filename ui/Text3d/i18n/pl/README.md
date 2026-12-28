# Tekst 3D w wielu językach

Renderowany tekst i etykiety znaków są synchronicznie konturowane; najpierw na szkicu nakłada się ukośne szrafowanie, po czym unosi się niższe podkładki oraz wyższe, górne otwarte szkielety, a następnie od dołu ku górze wypełnia się je pełnym kolorem. Przy domykaniu szkic blednie, a ukośne kreski pojawiają się wyłącznie wewnątrz pociągnięć szkicu – przestrzenie wewnętrzne znaków pozostają przezroczyste. Przeglądarka obsługuje fonty, pismo łączące i łamanie wierszy; w przypadku tekstu wieloliniowego dopuszczalną wysokość unoszenia ogranicza rzeczywista górna krawędź znaków.

Wystarczy umieścić obok [trójwymiarowego znaku](../../../Word3d/i18n/zh/README.md) plik `.Brief` zawierający wyłącznie tekst. W użyciu pojedynczym host dostarcza urządzenie, [parametry znaku](../../../wgpu/draft/letter.js) oraz pętlę klatek.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Przed inicjalizacją zapisz w `pose` trzy kolory gradientu twarzą oraz kolor bocznych ścian. Każdą klatką aktualizuj parametry i wywołaj `draw(progress, force)`; postęp pisania przyjmuje wartości od 0 do 1. Zmiana rozmiaru, czcionki lub tłumaczenia wybudza hosta do ponownego układania.
- Po zatwierdzeniu płótna przejmuje ono oryginalny węzeł tekstowy — nie trzeba nakładać drugiej warstwy tekstu. Wywołaj `hide()`, gdy host jest niewidoczny lub gdy należy ograniczyć efekty dynamiczne; przy odinstalowaniu wywołaj `dispose()`. Pusty tekst, treści wielowęzłowe oraz środowiska, w których nie można utworzyć płótna, pozostają w pierwotnym układzie.
- [Kreski pisma chińskiego](../../js/han.js) kontrolują jedynie kolejność pojawiania się. Każda para cyfr szesnastkowych oznacza kolejno współrzędne poziome i pionowe; spacja oznacza uniesienie pióra. Niekonfigurowane znaki rozwijają się wzdłuż glifu według kolejności czytania; ligatury i znaki kombinowane zachowują układ całego wiersza.
