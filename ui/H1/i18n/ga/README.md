# Cinn teidil láraithe le grádán impres

Le húsáid ag barr an leathanaigh: comhcheangal teidil mhóir agus fotheidil láraithe, ag cruthú éifeacht shaideáil shoilíre trí `background-clip: text` agus scáth inmheánach Crisp.

## Príomhphointí Nascachta

Iar ghríomh an greamaithe, glaoigh ar `init(title, brief?)` chun an teideal agus an fotheideal a shocrú go comhuaineach. Má fhaightear an dara paraméadar ar lár, baintear an fotheideal. Nuair a athraítear an teanga, coinnítear an nod bunaidh; nuair a scriostar an leathanach, glaoigh ar `unmount()`.

## Sampla úsáide

```js
const [init, unmount] = H1(host)
init('WebC', 'Leabharlann chomhpháirteach shimplí thar ardáin')
```

## Paraiméadair agus luachanna ar ais

- `dom`: an nóid óstach chun an comhpháirt a cheangal
- `title`: téacs an phríomhtheidil
- `brief`: téacs an fhotheidil
- Ar ais `[init, unmount]`, chun ábhar a nuashonrú agus an comhpháirt a dhíghreamú
