# Bidirekziozko lotura biltegiratze lokalaren eta orriaren egoerarekin

Nabigatzailean, tekla-izenaren bidez kateak lotzen dira. [store](https://webc.site/zh/ui/store) erabili localStorage irakurtzeko eta idazteko, [rx](https://webc.site/zh/ui/rx) orri bereko instantziak sinkronizatzeko, eta [dom](https://webc.site/zh/ui/dom) orrialdeen arteko storage entzuleak partekatzeko.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` funtzioak ez-hutsa den tekla-izen bat eta eguneratze-funtzio bat jasoten ditu. Lehen lotzean berehala deitzen du `apply(value)`. Erregistrarik ez badago edo biltegiratzea ez badago erabilgarri, kate hutsa igortzen du.
- `save(value)` funtzioak katea idazten du eta izen bereko beste loturei jakinarazten die, baina ez die igorleari berriro jakinarazten. Balio berriztua bada, ez da jakinarazpenik bidaltzen. Orrialdeen arteko aldaketa edo erregistroa garbitu gertatzen denean, tekla hori berriro irakurtzen da.
- Eremu desberdinentzat tekla-izen desberdinak erabili. Biltegiratzea ez badago erabilgarri, orri aktuko muntatutako instantziak hala ere sinkroniza daitezke.
- `unbind()` funtzioak lotura desegiten du eta itzultzen duen idazte-funtzioa desaktibatzen du. Behin eta berriz deitu daiteke.
