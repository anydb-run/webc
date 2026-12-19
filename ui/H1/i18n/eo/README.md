# Centra embosita gradita titolkapo

Uzata por centra kombinon da granda titolo kaj subtitolo ĉe la supro de paĝo, atingante klaran gravuritan teksturon per `background-clip: text` kaj interna ombro de Crisp.

## Ĉefaj punktoj de enkonduko

Post montado, alvoku `init(title, brief?)` por sinkrone agordi la titolon kaj subtitolon. Se la dua parametro estas preterlasita, la subtitolo estas forigita. Dum lingvŝanĝo konservu la originan nodon; kiam la paĝo estas detruata, alvoku `unmount()`.

## Ekzemplo de uzo

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalisma plurplatforma komponenta biblioteko')
```

## Parametroj kaj revenvaloroj

- `dom`: la gastiga nodo por montado
- `title`: la ĉeftitola teksto
- `brief`: la subtajla teksto
- Returnas `[init, unmount]`, uzata por ĝisdatigi la enhavon kaj malŝargi la komponanton
