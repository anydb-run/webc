# Barra de notificació lleugera apilable (amb estat normal i d'error)

En la cantonada superior dreta de la pantalla, mostra barres flotants de missatges apilades que es poden tancar manualment o desaparèixer automàticament.

## Punts clau d'integració

Per a un sol text, feu servir `toast(msg)` o `toastErr(msg)`. Quan calguin accions incrustades, feu servir `toastRender(render)`; `render(body, close)` pot retornar una funció de neteja. Per a les notificacions persistents, establiu el temps d'expiració a 0, deseu la funció de tancament retornada i crideu-la quan finalitzi la tasca.

## Exemple d'ús

```js
toast('Canvis desats', 3)
toastRender((body, close) => {
  body.textContent = 'Contingut personalitzat'
  close()
})
toastErr('La sol·licitud de xarxa ha fallat')
```

## Paràmetres i exportacions

- `toast(msg, timeout_s = 5, dom = null)`：mostra una barra de notificació de text pla i retorna la funció `close()` per tancar-la; quan `timeout_s = 0`, no es tanca automàticament
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` permet personalitzar el contingut i retorna una funció de neteja
- `toastErr(msg, timeout_s = 5, dom = null)`：comparteix la implementació subjacent i mostra una barra de notificació de text amb estil d'error en vermell
- L'exportació per defecte és idèntica a `toast`
