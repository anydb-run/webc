# Vinculación bidireccional entre o almacenamento local e o estado da páxina

No navegador, vincula o nome dunha tecla a unha cadea. Reutiliza [store](https://webc.site/zh/ui/store) para ler e escribir en localStorage, [rx](https://webc.site/zh/ui/rx) para sincronizar instancias da mesma páxina e [dom](https://webc.site/zh/ui/dom) para compartir a escucha de storage entre pestañas.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` recibe un nome de tecla non baleiro e unha función de actualización. Na primeira vinculación, chama inmediatamente a `apply(value)`. Se non hai ningún rexistro ou o almacenamento non está dispoñible, pásase unha cadea baleira.
- `save(value)` escribe a cadea e notifica as demais vinculacións co mesmo nome, sen reescribir o valor no emisor. Se o valor é idéntico, non se envía ningunha notificación. Cando se modifica ou elimina un rexistro noutra pestaña, vólvese ler esa tecla.
- Emprega nomes de tecla diferentes para campos distintos. Mesmo cando o almacenamento non está dispoñible, continúan sincronizándose as instancias xa montadas na páxina actual.
- `unbind()` cancela a vinculación e desactiva a función de escritura devolta nesta chamada. Pódese chamar varias veces.
