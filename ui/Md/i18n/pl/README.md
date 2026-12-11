# Lekki, bezpieczny komponent renderowania Markdown

Renderuje tekst Markdown do bezszwowych węzłów układu na płótnie, filtruje niebezpieczne protokoły linków i osadza bloki kodu `Code` z przyciskiem kopiowania.

## Przykład użycia

```js
const [setMd, unmount] = Md(host, '# Tytuł\n\nTreść główna')
```

## Parametry i eksporty

- Domyślny eksport `Md(dom, md_text)`: montuje kontener dokumentu i zwraca `[setMd, unmount]`
- Eksport nazwany `mdSplit(md_text)`: wyodrębnia pierwszy wiersz `# ` jako skrót, zwraca `[brief, body]`
- Eksport nazwany `mdRender(host, md_text)`: renderuje treść bezpośrednio do określonego węzła i zwraca funkcję czyszczącą
- Nazwij i wyeksportuj `mdHydrate(root)`: automatycznie opakowuje bloki kodu `pre.MdCode` renderowane statycznie w kontenerze i montuje przycisk kopiowania `Copy`, zwracając funkcję odinstalowującą
