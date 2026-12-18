# WebC

Minimalistyczne funkcjonalne komponenty Web, wielojęzyczność na etapie kompilacji bez narzutu w czasie wykonania oraz silnik stacji oparty na statycznym HTML i dynamicznych wyspach.

## Kluczowe założenia projektowe

- Brak powiązań z frameworkiem w czasie wykonania: komponenty eksportują wyłącznie czyste funkcje `(dom, ...args) => unmount`, sterując natywnym DOM za pomocą precyzyjnych prymitywów `$`
- Makro `$i18n` na etapie kompilacji: na etapie budowania wielojęzyczne treści są kompilowane bezpośrednio do numerowanych slotów i dzielonych na żądanie pakietów językowych o minimalnym narzucie domknięć
- Łańcuch dystrybucji bez zależności: `webc dl` i `webc pub` generują kod źródłowy komponentów, który nie wymaga instalacji przez npm i można go bezpośrednio zaimportować w przeglądarce przez adres URL ESM lub skopiować lokalnie
- Statyczne jako priorytet, dynamiczne wyspy (SSG + Islands): kluczowe dokumenty, nawigacja, katalog komponentów i wzory MathML są podczas budowania bezpośrednio generowane jako kompletny, semantyczny HTML; wyszukiwanie, zmiana języka, kopiowanie kodu i piaskownica komponentów są stopniowo wzbogacane za pomocą lekkich wysp

> [!TIP]
> Uruchomienie `bun dev` w terminalu pozwala w czasie rzeczywistym podglądać tę witrynę pod adresem `http://127.0.0.1:3000`, z obsługą gorących aktualizacji plików `.md`, `.pug` i `.nt`.

## Szybki start

```sh
bun dev
bun site --ext .html --preview
```
