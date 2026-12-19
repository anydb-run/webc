# Componente leve de balão de dica flutuante em estilo vidro

Uma bolha de dica pode ser posicionada acima, abaixo, à esquerda ou à direita do elemento de gatilho. Ela é exibida ao passar o mouse ou focar pelo teclado e é ocultada ao clicar e afastar o cursor. Para manter a bolha visível ou interagir com seu conteúdo, chame `setOpen(true)` e, ao terminar, chame `setOpen(false)` para soltar a fixação.

## Pontos-chave de integração

São necessárias duas funções de renderização, uma para criar a área de gatilho e outra para o conteúdo da bolha. Ambas podem retornar uma função de limpeza. No controle manual, use `setOpen(true, cls)` para abrir e aplicar o estilo de estado, `setOpen(false)` para fechar e `unmount()` para liberar as duas áreas.

## Exemplo de uso

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## Parâmetros e valores de retorno

- `dom`: nó hospedeiro de montagem
- `triggerRender(trig)`: monta o conteúdo da área de gatilho e pode retornar uma função de limpeza
- `popRender(tip)`: monta o conteúdo do balão e pode retornar uma função de limpeza
- `pos`: direção de exibição, com suporte a `'top'`, `'bottom'`, `'left'` e `'right'`; o padrão é `'top'`. Ao usar `'start'` ou `'end'`, a bolha muda de lado automaticamente de acordo com a direção de escrita da página.
- `cls`: nome de classe extra anexado ao nó raiz
- Retorna `[setOpen, unmount]`: `setOpen(open, extra_cls)` é usado para abertura controlada e classes de estado adicionais (como `'Done'`), e `unmount()` é usado para desmontagem e limpeza
