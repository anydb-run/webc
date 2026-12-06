# Coimeádán taispeántais cód éadrom le cóipeáil amháin

Blocanna cód agus boscaí ordaithe aon-líne le céimchruth gloine éadrom, le cnaipe cóipeála íocóin `Copy` ionsuite.

## Sampla úsáide

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paraiméadair agus luachanna ar ais

- `dom`: an nóid óstach ar a nascfar
- `textGet`: sreang cód nó feidhm a thugann sreang ar ais `() => string`
- `lang`: aithintéip teanga roghnach
- `inline`: an gcuirtear mód dlúth aon-líne i bhfeidhm; `false` mar réamhshocrú
- Tugtar ar ais `[setText, unmount]`: feidhm nuashonraithe ábhair agus feidhm glantacháin dí-nascadh
