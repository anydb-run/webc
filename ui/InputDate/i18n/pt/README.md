# Insira manualmente ou selecione a data, o mês e o ano a partir do calendário

Selecione a precisão conforme necessário. Use `InputDate` para a data de partida, `InputMonth` para o mês da fatura e `InputYear` para o ano de formatura. Mês e ano não completam dias ou meses inexistentes.

```js
const departure = InputDate(form)
departure.init('Data de partida')
```

## Entrada e seleção

- Insira `20280229`, `2028/2/29` ou `2028-2-29`. Após pressionar Enter ou sair do campo de entrada, o valor é exibido uniformemente como `2028-02-29`. Datas inválidas mantêm o texto original e exibem um aviso; pressione Esc para restaurar o último valor válido.
- Clique no calendário à direita ou pressione ↓ dentro do campo de entrada para expandi-lo. Clique no ano ou no mês no topo para pular a seleção; use os botões à esquerda e à direita para navegar entre as páginas. Cada semana começa na segunda-feira.
- Dentro das células de data, use as teclas de seta para se mover, Page Up e Page Down para navegar entre as páginas, e Enter ou Espaço para selecionar. Pressione Esc para recolher; a navegação não altera o valor já selecionado.
- Na parte inferior, é possível limpar o valor ou selecionar a data atual, o mês atual ou o ano atual com base na data local do dispositivo.

## Precisão e valores de retorno

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mês da fatura')
bill.setVal('2026-06')
graduation.init('Ano de formatura')
graduation.setVal('2024')
```

- O mesmo módulo exporta por padrão `InputDate` e, por nome, `InputMonth` e `InputYear`. As três entradas aceitam um contêiner de montagem e um `onChange(value)` opcional.
- Os valores são, respectivamente, `YYYY-MM-DD`, `YYYY-MM` e `YYYY`, com o ano variando de 0001 a 9999. Quando limpo, o valor é `''`. A notificação ocorre apenas quando um valor válido enviado pelo usuário muda.
- `init(label)` atualiza o rótulo flutuante. Pode ser chamado novamente ao mudar de idioma, mantendo a entrada, a seleção e a posição de navegação.
- `setVal(text, notify = false)` grava e formata o valor. Retorna `true` em caso de sucesso e `false` se o valor for inválido, mantendo o valor original. Passe `true` para notificar quando o valor mudar.
- `getVal()` retorna o último valor válido enviado. `input` é o campo de entrada nativo e suporta a definição de `name`, `required` e `disabled`. Para ler o texto original não enviado, use `input.value`.
- `unmount()` recolhe o calendário e remove os nós e ouvintes.
