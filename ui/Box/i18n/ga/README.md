# Pop-up módal (tacaíonn sé le masc, cnaipe dúnadh agus dúnadh le hEsc)

Sraith módal gloine doiléir atá ceaptha chun meánú, agus tacaíonn sí le hábhar cárta saincheaptha agus le callbáil dúntha.

## Sampla úsáide

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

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
- `closable`：an bhfuil cead ag an gclúdach, ag an gcnaipe sa chúinne uachtarach ar dheis agus ag `Esc` an clúdach a dhúnadh, `true` mar rogha réamhshocraithe
