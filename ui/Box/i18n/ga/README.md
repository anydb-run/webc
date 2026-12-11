# Pop-up módal (tacaíonn sé le masc, cnaipe dúnadh agus dúnadh le hEsc)

Módail ghloine mhaoile lárnaithe, ag tacú le gábháil chárta saincheaptha, le cliceáil ar an gclúdach le dúnadh agus leis an eochair scorchláir `Esc`.

## Sampla úsáide

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Ábhar an chomhairle')
  $add(card, title)
  return () => {}
})
```

## Míniú ar na paraiméadair

- `render(card, boxClose)`：agus á chur i bhfeidhm ar ábhar an tseolta pop-up agus féadann sé cuntas glantacháin a thabhairt ar ais
- `dom`：Cuir i bhfeidhm an coimeádán sprioc, agus `$root()` a úsáid mar rogha réamhshocraithe
- `cls`：Ainm aicme breise a chuirtear leis an nód fréamhach `.Box` (mar shampla, `Wide` do fhuinneog phop-up leathan)
- an call ar ais fógraíochta tar éis an t-uinneog pop-up a dhúnadh
- `closable`: An gceadaítear dúnadh trí chlódach a chliceáil, trí chnaipe dúnadh agus trí `Esc`? Réamhshoc: `true`
