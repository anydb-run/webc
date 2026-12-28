# Entrada de código de verificação e contagem regressiva para reenvio

Execute `webc add InputCode`. Um componente monta duas caixas de entrada para conta e código de verificação, definindo as duas linhas de texto de uma só vez.

```js
const [[email, code], init, unmount] = InputCode(form, sendCode)
init('E-mail', 'Código de verificação', 'Insira o código de verificação do e-mail')
code.required = true
```

- `InputCode(dom, sendCode, type = 'email')` usa e-mail por padrão; a conta é obrigatória. Se o formato estiver incorreto, uma mensagem é exibida abaixo da conta e o envio é interrompido. Para formulários de SMS, passe `'tel'` e, em seguida, chame `init('Número de telefone', 'Código de verificação', 'Insira o código de verificação do SMS')`.
- `init(account_label, code_label, hint?)` atualiza no local os rótulos das duas linhas e a dica do código de verificação. Se a dica for omitida, a anterior é removida. Ao mudar de idioma, os valores inseridos, o foco e a contagem regressiva são mantidos.
- `sendCode(account, signal)` recebe uma string de e-mail ou número de telefone sem espaços nas extremidades e um `AbortSignal`. Pode retornar diretamente os segundos de espera ou um `Promise<number>`. A demonstração retorna `60` por padrão, permitindo o reenvio após 60 segundos. Em produção, use os segundos retornados pelo servidor.
- Apenas números positivos iniciam a contagem regressiva. Retornar `0` indica que o código não foi enviado; em caso de erro, o botão exibe uma mensagem para tentar novamente. Durante o envio, o botão mostra a animação [Load](https://webc.site/zh/ui/Load); após o sucesso, exibe "Enviado" e a [contagem regressiva em círculo](https://webc.site/zh/ui/Countdown). Ao passar o mouse, tocar ou focar com o teclado, a dica de reenvio é exibida. O reenvio é bloqueado durante o envio e a contagem regressiva. A desmontagem do componente interrompe a requisição de envio.
- Após o envio bem-sucedido, o foco é colocado na caixa de entrada do código de verificação. `code.value` é uma string que preserva os zeros iniciais. Ao trocar de conta ou após o envio bem-sucedido, o código antigo e a mensagem de erro correspondente são limpos. Ao voltar à conta anterior, o tempo restante é restaurado.
- `unmount()` desmonta as duas linhas, cancela a requisição e limpa o código de verificação, o temporizador e os listeners.

## Formulário já possui caixa de entrada para conta

No exemplo, `initSender` é o `init` exportado por este componente.

```js
const mount = initSender(sendCode),
  [code, init, unmount] = mount(form, account)
init('Código de verificação', 'Insira o código de verificação do e-mail')
```

`account` é uma caixa de entrada nativa já existente, gerenciada pelo formulário. Reutilizar o mesmo `mount` permite manter a contagem regressiva entre formulários. Login por SMS, registro e redefinição de senha criam um emissor cada, com contagens independentes.

Ao combinar com [InputPhone](https://webc.site/zh/ui/InputPhone), use `mount(form, phone.input, phone.number)`. O terceiro parâmetro opcional é uma função que lê a string da conta; o envio, a detecção de mudança na conta e a contagem regressiva usam o número completo retornado por ela.
