# Barra de progresso de atualização no topo com exibição adiada (suporta idempotência de instância única e contagem concorrente)

Exibe uma barra de progresso de carregamento com exibição adiada no topo da viewport, com atraso padrão de 200 ms para evitar cintilação em solicitações rápidas; chamadas concorrentes múltiplas são mescladas automaticamente em uma única barra de progresso.

## Pontos-chave de integração

Uma única tarefa assíncrona pode ser passada diretamente para `barRun(fn)`, e a contagem será interrompida tanto ao final da execução quanto em caso de erro. Ao integrar manualmente, salve o próprio `done` a cada chamada de `barStart()`. Por exemplo, passe `() => barStart()` para o `setOnStart` do [roteador](https://webc.site/zh/ui/router); o roteador o chamará ao final da navegação atual.

## Exemplos de uso

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Parâmetros e exportações

- `barStart(delay_ms = 200, host = null)`: Inicia uma contagem de carregamento e retorna a função `done()` idempotente para encerrar; chamadas repetidas de `done()` são seguras
- `barRun(fn, delay_ms = 200, host = null)`: Envelopa uma tarefa assíncrona, inicia e para automaticamente a barra de progresso e retorna o resultado da tarefa
- `barDone(host)`: Força a conclusão e remove a barra de progresso no host especificado
- `delay_ms`: Atraso em milissegundos antes da exibição; `0` indica exibição imediata
- `host`: Nó do contêiner de anexação; padrão `document.body`
- A exportação padrão equivale a `barStart`
