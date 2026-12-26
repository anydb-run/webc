# Contagem regressiva em anel

O arco preto encurta com o tempo, e o centro do círculo exibe os segundos restantes. Pode ser colocado ao lado do texto de um botão ou usado de forma independente.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` retorna a função de inicialização e a função de desmontagem. A callback é acionada imediatamente na inicialização, atualizada a cada segundo, e ao final aciona `0` e oculta o anel.
- `init(seconds, end?)` recebe o total de segundos e um timestamp de término opcional (em milissegundos). Se o término for omitido, a contagem começa a partir do momento atual. Para retomar uma contagem existente, passe o total original de segundos e o timestamp de término; o arco mantém o progresso atual.
- Chamar `init` novamente substitui a contagem anterior. `init(0)` encerra imediatamente, e `unmount()` limpa o temporizador e remove o anel.
