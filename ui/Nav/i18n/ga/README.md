# Barra nascleanúna snámhach trédhearcach atá greamaithe den bharr

Barra nascleanúna trédhearcach gan teorainn le sliotáin ar an dá thaobh, a thacaíonn le fillte go huathoibríoch nuair a scrollaítear síos sa choimeádán scrollaithe agus le nochtadh nuair a scrollaítear suas.

## Sampla úsáide

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paraiméadair agus luachanna ar ais

- `dom`: an nód óstach le feistiú
- `scroll_view`: coimeádán roghnach le haghaidh faireacháin scrollaithe; nuair a chuirtear isteach é, cumasaítear fillte ar scrollú síos agus nochtadh ar scrollú suas
- Ar ais `[left, right, unmount]`: coimeádáin sliotáin ar chlé agus ar dheis agus feidhm ghlanta dífheistithe
