# Barra lixeira de mensaxes apilable (admite estados normal e de erro)

Na esquina superior dereita da pantalla, amosa en pila barras flotantes de mensaxes que se poden pechar manualmente ou desaparecer automaticamente.

## Exemplo de uso

```js
toast('Modificacións gardadas', 3)
toastRender((body, close) => {
  body.textContent = 'Contido personalizado'
  close()
})
toastErr('Fallo na solicitude de rede')
```

## Parámetros e exportacións

- `toast(msg, timeout_s = 5, dom = null)`：mostra unha barra de aviso de texto plano e devolve a función de peche `close()`; cando `timeout_s = 0`, non se pecha automaticamente
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` permite personalizar o contido e devolve a función de limpeza
- `toastErr(msg, timeout_s = 5, dom = null)`：comparte a mesma implementación subxacente e mostra unha barra de aviso de texto cun estilo de erro en vermello
- A exportación por defecto é a mesma que a de `toast`
