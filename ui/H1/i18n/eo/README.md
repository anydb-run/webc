# Centra embosita gradita titolkapo

Uzata por centra kombinon da granda titolo kaj subtitolo ĉe la supro de paĝo, atingante klaran gravuritan teksturon per `background-clip: text` kaj interna ombro de Crisp.

## Ekzemplo de uzo

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalisma plurplatforma komponenta biblioteko')
```

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por montado
- `title`: la ĉeftitola teksto
- `brief`: la subtajla teksto
- Revenigas `[setTitle, setBrief, unmount]`: funkcioj por ĝisdatigi la titolon, ĝisdatigi la subtajlon kaj malmonti kun purigo
