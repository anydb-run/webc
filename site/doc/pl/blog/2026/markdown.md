---
date: 2026-12-02T10:00:00Z
tag: #markdown #math
---

# Projekt Markdown oparty na maszynie stanów bez wyrażeń regularnych oraz MathML na żądanie

Aby ograniczyć rozmiar pakietu pierwszego ekranu i wyeliminować narzut cofania w złożonych wyrażeniach regularnych, w `ui/markdown` zaimplementowaliśmy parser w całości oparty na maszynie stanów działającej na kodach znaków, a w przypadku wystąpienia wzorów matematycznych odroczyliśmy ładowanie `ui/math` do momentu potrzeby.

## Główny potok przetwarzania

1. Skanowanie pierwszego wiersza i usuwanie par klucz–wartość z frontmatteru, z zachowaniem tytułu dokumentu i metadanych daty
2. Maszyna stanów na poziomie bloków rozpoznaje nagłówki, tabele GFM, listy zadań, alerty GitHub oraz bloki wzorów w notacji `$$...$$`
3. Skanowanie na poziomie wiersza rozpoznaje fragmenty kodu w backtickach, linki, wyróżnienia oraz wzory w notacji `$...$`, a następnie generuje znacznik `has_math`
4. Po wyczyszczeniu i przefiltrowaniu niebezpiecznych tagów oraz atrybutów protokołów w celu zapobiegania atakom XSS, w razie potrzeby należy zaimportować `ui/math`, aby dynamicznie załadować arkusz stylów czcionki matematycznej `18s` (konfigurację można znaleźć w `math.font` w pliku `site.nt`).
