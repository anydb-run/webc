# Gestapelde ligte boodskapbalk (ondersteun gewone en fouttoestande)

Vertoon boodskappe in ’n gestapelde vryfbaan regs bo op die skerm, wat handmatig gesluit of outomaties kan verdwyn.

## Toegangpunte

Vir een teksreël gebruik `toast(msg)` of `toastErr(msg)`. Wanneer ingebedde aksies nodig is, gebruik `toastRender(render)`; `render(body, close)` kan ’n skoonmaakfunksie teruggee. Stel die tydsverloop vir aanhoudende kennisgewings op 0, en stoor die teruggegee sluitingsfunksie om dit aan die einde van die taak aan te roep.

## Gebruiksvoorbeeld

```js
toast('Wysigings is opgeslaan', 3)
toastRender((body, close) => {
  body.textContent = 'Pasgemaakte inhoud'
  close()
})
toastErr('Netwerkversoek het misluk')
```

## Parameters en uitvoer

- `toast(msg, timeout_s = 5, dom = null)`：Vertoon 'n suiwer-tekstwaarskouwingsbalk en gee die `close()`-sluitingsfunksie terug; wanneer `timeout_s = 0`, sluit dit nie outomaties nie
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` pas die inhoud aan en gee die skoonmaakfunksie terug
- `toastErr(msg, timeout_s = 5, dom = null)`：Gebruik dieselfde onderliggende implementering om 'n rooi foutstyl-tekswarskouwingsbalk te vertoon
- Die verstekuitvoer is dieselfde as `toast`
