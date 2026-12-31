# Bindagem bidirecional entre o armazenamento local e o estado da página

No navegador, vincule strings por nome de chave. Reutilize [store](https://webc.site/zh/ui/store) para ler e gravar no localStorage, [rx](https://webc.site/zh/ui/rx) para sincronizar instâncias da mesma página e [dom](https://webc.site/zh/ui/dom) para compartilhar a escuta de eventos de storage entre abas.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` aceita um nome de chave não vazio e uma função de atualização. Na primeira vinculação, `apply(value)` é chamado imediatamente. Se não houver registro ou o armazenamento estiver indisponível, é passada uma string vazia.
- `save(value)` grava a string e notifica as demais vinculações com o mesmo nome, sem retroalimentar a origem. Valores repetidos não geram notificação. Quando um registro é alterado ou apagado em outra aba, a chave é relida.
- Campos distintos devem usar nomes de chave distintos. Mesmo com o armazenamento indisponível, as instâncias já montadas na página atual continuam sendo sincronizadas.
- `unbind()` desvincula e desativa a função de escrita retornada por esta chamada. Pode ser chamado repetidamente.
