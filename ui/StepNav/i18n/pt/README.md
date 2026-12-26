# Avançar e voltar dentro do mesmo contêiner

Ao abrir a página seguinte, limpe primeiro os nós e os listeners da página anterior. Ao voltar, chame a função especificada para reconstruir a página, sem armazenar em cache senhas, códigos de verificação ou outros dados de formulários.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Detalhes' : 'Lista', 'Voltar para a lista')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Ver detalhes')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monta uma nova página e retorna `[header, un_li]`. Adicione a função de limpeza desta página a `un_li`.
- Se precisar de um título, chame `header()` uma vez. Use `init(title, backLabel)` para atualizar o texto ou insira a barra de abas em `head`. Chame `setBack(fn)` para alterar a ação de voltar; passe `undefined` para ocultar o botão de voltar.
- `nav.back()` tem o mesmo efeito que clicar no botão de voltar. Ao sair do contêiner, chame `nav.unmount()`.
