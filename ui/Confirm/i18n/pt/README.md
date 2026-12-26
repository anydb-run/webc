# Aguardar a confirmação do usuário antes de executar a operação

Aplicável a operações que exigem nova confirmação, como atualizar tokens ou excluir registros. Clicar em confirmar retorna `true`; cancelar, pressionar Esc, clicar na sobreposição ou no botão de fechamento inferior retornam `false`. Após o fechamento da janela e a restauração do foco original, a parte que chamou a função decide se inicia a requisição.

```js
if (await Confirm('Atualizar token?')) await refresh()
```

## Nomear botões de acordo com a operação

```js
const accepted = await Confirm(
  'Excluir token?',
  'Após a exclusão, não será possível reverter. Os aplicativos associados perderão o acesso.',
  'Excluir token',
  'Manter'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` retorna `Promise<boolean>`. O título é obrigatório; a descrição fica oculta por padrão, e os botões exibem "Confirmar" e "Cancelar" por padrão.
- Todo o texto é exibido como texto puro. Ao abrir, o foco fica no botão de cancelar; use Tab para alternar entre os botões e Enter ou Espaço para executar a operação atual.
- Cada chamada aguarda de forma independente. Quando sobrepostas, pressionar Esc cancela apenas a camada mais externa.

## Atualizar texto e fechar antecipadamente

```js
const [result, init, close] = confirmOpen('Excluir token?')
init('Excluir token?', 'Após a exclusão, não será possível reverter.', 'Excluir', 'Manter')
```

- Chame `init(title, detail?, accept?, cancel?)` no callback `$i18n` da página para atualizar o texto no local, mantendo o foco. O texto padrão dos botões é atualizado conforme o idioma.
- Ao desmontar a página, chame `close()` para cancelar apenas esta confirmação; chamadas repetidas não têm efeito. O valor retornado por `await result` é o mesmo de `await Confirm(...)`.
- Ao personalizar o layout do [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` retorna `[init, unmount]`. Clicar em um botão chama `done(true)` ou `done(false)`; o fechamento e a desmontagem são gerenciados pela camada externa.
