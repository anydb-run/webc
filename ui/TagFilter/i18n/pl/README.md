# Selektor rozwijany do filtrowania kart według tagów

Hydratuj rozwijaną listę `.TagFilter` renderowaną bezpośrednio przez serwer (strukturę DOM `ui/Select`), przekształcając ją w interaktywny komponent `Select`. Po wybraniu tagu ukryj w bieżącym scope niezgodne `.TlCard` oraz `.TlYear` bez widocznych kart.

## Kluczowe punkty integracji

Do `tagFilter(scope)` przekaż węzeł główny zawierający jednocześnie pasek filtrów i karty osi czasu. Filtrowanie dotyczy wyłącznie tego kontenera. Pasek główny i szufladę powiąż po razie, a przy niszczeniu wywołaj odpowiednio ich funkcje czyszczące. Opcjonalny drugi parametr określa początkowo wybraną wartość tagu; po pominięciu zaznaczone są wszystkie.

## Przykład użycia

```js
// Scope wyrenderowany bezpośrednio na stronie lub sklonowany zawiera .TagFilter oraz .TlCard[data-tag]
const un = tagFilter(scope)
```

## Konwencje

- Elementy opcji: `.Opt[data-val]` — pusty `data-val` oznacza „wszystko"; `.OptTxt` to nazwa tagu, opcjonalnie `.OptMeta` zawiera liczbę wpisów
- Karty: `.TlCard[data-tag]` — wartości `data-tag` to listy slugów tagów oddzielone spacjami
- Zwraca funkcję odinstalowującą; można ją ponownie wywołać dla sklonowanych zawartości szuflad — każda z nich będzie filtrowana niezależnie
