# Componente leve de balão de dica flutuante em estilo vidro

Monta balões de dica flutuantes nas quatro direções (acima, abaixo, à esquerda e à direita) ao redor do elemento de gatilho, exibindo-os suavemente ao passar o mouse, focar ou por ativação controlada.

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
- `pos`: direção de exibição, suporta `'top'`, `'bottom'`, `'left'`, `'right'`, com `'top'` como padrão
- `cls`: nome de classe extra anexado ao nó raiz
- Retorna `[setOpen, unmount]`: `setOpen(open, extra_cls)` é usado para abertura controlada e classes de estado adicionais (como `'Done'`), e `unmount()` é usado para desmontagem e limpeza
