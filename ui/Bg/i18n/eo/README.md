# Senjunta silka mildluma tela fono

Provizas tutrete unuforman helgrizblankan silkajn mildluman fonon kaj bazan tipografian repozicion, reuzebla per `.Bg` por sendependaj tela-konteniloj.

## Ĉefaj punktoj de integrado

En la enira punkto de la aplikaĵo, sufiĉas unufoje importi `import './ui/Bg/_.js'` por apliki la fonon kaj tipografiajn regulojn al la tuta paĝo. Por lokaj ujoj, uzu la klason `Bg`. Ne ekzistas montadaj revenvokoj aŭ demontadaj traktantoj.

## Ekzemplo de uzo

```js
const canvas = $div('Bg')
```

## Priskribo de la stilo

- En `@layer base`, unuece agordu por `html, :host` la ĝeneralan sen-serifan variabilan tipon `t`, glatan rulumadon kaj tipografian finagordon, por eviti superregi la lokan specifemon de komponantoj
- Aŭtomate agordu por `html, body` la fiksan vidkamparan fonon `svg/bg.svg` kaj la ĉefan inkkoloron `var(--c-ink, #111)`
- Por `code, kbd, samp, pre` kaj la utila klaso `.Mono` (inkluzive de `.Mono > input` / `.Mono > textarea`), unuece agordu la egallarĝan tipon `c`, kaj aktivigu `font-family: inherit` por formularaj regiloj
- La stila klaso `.Bg` povas esti rekte uzata por la fona plenigo de lokaj sekcioj
