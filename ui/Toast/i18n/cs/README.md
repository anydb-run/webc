# Stohovatelný lehký panel s upozorněními (podporuje běžný i chybový stav)

V pravém horním rohu obrazovky zobrazuje nahromaděné plovoucí lišty zpráv, které lze ručně zavřít nebo které zmizí automaticky.

## Klíčové body integrace

Jeden text se zobrazí pomocí `toast(msg)` nebo `toastErr(msg)`. Pokud je potřeba vložit interaktivní prvek, použijte `toastRender(render)`; `render(body, close)` může vrátit funkci pro vyčištění. U trvalých upozornění nastavte časový limit na 0, uložte vrácenou funkci pro zavření a zavolejte ji po dokončení úlohy.

## Příklad použití

```js
toast('Změny uloženy', 3)
toastRender((body, close) => {
  body.textContent = 'Vlastní obsah'
  close()
})
toastErr('Síťový požadavek selhal')
```

## Parametry a exporty

- `toast(msg, timeout_s = 5, dom = null)`：zobrazí oznamovací lištu s čistým textem a vrátí funkci `close()` pro uzavření, při `timeout_s = 0` se automaticky nezavře
- `toastRender(render, timeout_s = 5, dom = null)`：funkce `render(body, close)` umožňuje vlastní obsah a vrací funkci pro úklid
- `toastErr(msg, timeout_s = 5, dom = null)`：sdílejí společnou podkladovou implementaci a zobrazí oznamovací lištu s červeným chybovým stylem
- Výchozí export je stejný jako `toast`.
