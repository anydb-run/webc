# Cinn teidil láraithe le grádán impres

Le húsáid ag barr an leathanaigh: comhcheangal teidil mhóir agus fotheidil láraithe, ag cruthú éifeacht shaideáil shoilíre trí `background-clip: text` agus scáth inmheánach Crisp.

## Sampla úsáide

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Leabharlann chomhpháirteach thar ardáin, simplí')
```

## Paraiméadair agus luachanna ar ais

- `dom`: an nóid óstach chun an comhpháirt a cheangal
- `title`: téacs an phríomhtheidil
- `brief`: téacs an fhotheidil
- Ar ais: `[setTitle, setBrief, unmount]` — feidhmeanna chun an teideal agus an míniú a nuashonrú agus chun an comhpháirt a dhícheangal agus a ghlanadh
