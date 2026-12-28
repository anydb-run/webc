# Combine as configurações da conta conforme necessário

Crie a página de configurações com `init(load)` e adicione os campos com `push` na ordem de exibição. Cada instância é configurada de forma independente; os campos não adicionados não são exibidos. A configuração mínima requer apenas um campo.

```js
const settings = init(load).push(nameField(rename))
```

Ao abrir a página de configurações, exiba primeiro `Load`; quando os dados ficarem prontos, mostre a visão geral. O menu e a caixa de confirmação de exclusão só são carregados ao abrir a lista de contatos; durante o carregamento, exiba `Load`. Os componentes de entrada de número de telefone, código de verificação, senha ou recorte de imagem correspondentes só são carregados ao entrar na página de edição. É possível voltar durante a espera; os resultados atrasados não substituirão a página atual.

O interruptor "Avatar existente" na demonstração serve para comparar as duas entradas: upload e recorte. Ao desativar e reativar, o último avatar salvo é restaurado. O interruptor afeta apenas a demonstração; na integração, o estado de exibição é determinado pelo endereço do avatar nos dados.

## Campos combinados

`push(...field_li)` retorna a mesma função de montagem, suportando chamadas encadeadas. Ao adicionar campos durante a abertura da página, as entradas existentes e a contagem regressiva do código de verificação são mantidas.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` é o `init` do [Auth](https://webc.site/zh/ui/Auth). Também é possível chamar diretamente `const unmount = settings(dom, uid, onSaved, onBack)`. Ao passar `onBack`, um botão de retorno é exibido na página inicial. Após a salvagem bem-sucedida, a função opcional `onSaved` é chamada para notificar a atualização da lista de contas externamente. Ao sair da página, chame `unmount()`.

## Modos de edição

- Sem avatar, exiba "Avatar"; clique no texto ou no lápis para selecionar uma imagem diretamente. Com avatar, clique na imagem ou no lápis para entrar no [ImgCrop](https://webc.site/zh/ui/ImgCrop), onde é possível recortar novamente ou trocar a imagem. O avatar só é atualizado após salvar.
- O nome de usuário é editado no local com [InlineEdit](https://webc.site/zh/ui/InlineEdit). Enter salva, Esc cancela.
- Senha e informações de contato são editadas em páginas independentes. Ao voltar, o conteúdo não enviado é descartado. A página inicial de configurações exibe apenas o e-mail principal e o número de telefone principal.

## Leitura de dados

`load(uid, signal)` retorna `[nome de usuário, lista de e-mails, lista de números de telefone, endereço do avatar, se a senha já foi definida]`. Cada item de contato é `[valor, se é principal]`. Cada tipo de contato tem um item principal; listas vazias usam `[]` e a ausência de avatar usa string vazia. Não retorne a senha.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` é o ID do usuário da linha que abriu as configurações, podendo diferir da conta atual. O servidor deve verificar o status de login e as permissões de operação com base nesse ID. Em caso de falha no carregamento, é possível tentar novamente; ao sair da página de configurações, o carregamento é cancelado e os resultados atrasados são ignorados.

## Salvamento de dados

O callback pode retornar diretamente um resultado ou um Promise. Com exceção do upload e do envio do código de verificação, salvagem bem-sucedida retorna `1`, rejeição retorna `0` e exceções de requisição são lançadas diretamente. Em caso de falha, as entradas são mantidas. Durante a salvagem, envios duplicados são proibidos. Após voltar ou fechar o pop-up, as operações já enviadas continuam a ser executadas e, se bem-sucedidas, ainda notificam a atualização externa.

- `rename(uid, name)` salva o nome de usuário com espaços iniciais e finais removidos, correspondendo ao nome de exibição na lista de contas.
- `upload(uid, file)` recebe um arquivo PNG de 512 × 512 após o recorte. Em caso de sucesso, retorna o endereço do avatar que pode ser exibido; em caso de falha, retorna string vazia. É possível personalizar a exibição do avatar com `avatarField(upload, renderAvatar)`, onde `renderAvatar(dom, url)` retorna a função de desmontagem. O endereço do avatar precisa ser legível por canvas. Se o valor exibido for um identificador de recurso, um terceiro parâmetro `source(value, container)` pode ser passado para retornar um endereço de imagem legível.
- O quarto parâmetro de `avatarField(upload, renderAvatar, source, min_size)` pode especificar o comprimento mínimo da borda a recortar na imagem original. Por padrão, mantem-se 256 pixels com fator de escala 2. Ao usar a renderização padrão, é possível escrever `avatarField(upload, undefined, undefined, 320)`. Se a decodificação da imagem falhar ou o tamanho for insuficiente, a salvagem não será permitida.
- `changePassword(uid, current, next)` altera a senha. Na primeira definição, `current` é string vazia. A interface solicita a nova senha duas vezes para conferência; o servidor valida a senha atual e a nova.

## Múltiplos e-mails e números de telefone

Os dois tipos de informações de contato compartilham o mesmo conjunto de operações. No primeiro clique no lápis, um item é adicionado diretamente. Com registros existentes, clicar no lápis abre a lista de gerenciamento, onde o botão de adição na parte inferior permite incluir mais registros. Cada item pode ser editado. No menu dos outros itens, é possível definir como principal ou confirmar a remoção. Para remover o item principal, primeiro defina outro como principal.

- `send(uid, value, signal)` envia um código de verificação para um novo e-mail ou número de telefone e retorna os segundos de espera para reenvio. Em caso de falha no envio, uma exceção é lançada. Ao cancelar a edição, o envio é interrompido. Números de telefone incluem o código do país, por exemplo `+8613900000000`.
- `save(uid, previous, value, code)` valida e adiciona ou substitui uma informação de contato. Ao adicionar, `previous` é string vazia e o primeiro item se torna automaticamente o principal. Ao substituir, o status de principal original é mantido.
- `primary(uid, value)` define o valor especificado como o único item principal desse tipo. O item principal anterior permanece como item comum.
- `remove(uid, value)` remove um item que não seja o principal.

## Extensão

`settings.push(customField)` adiciona um componente personalizado. `customField(dom, uid, profile, onSaved, open)` recebe o nó de montagem, o ID do usuário, os dados atuais, o callback de atualização e a função para abrir subpáginas. O componente pode combinar [EditRow](https://webc.site/zh/ui/EditRow) e, após a salvagem bem-sucedida, chamar `onSaved?.()`. Deve retornar uma função de desmontagem para liberar seus próprios listeners e recursos.

Chame `open(view)` para entrar em uma subpágina. `view(body, setTitle, back)` monta o conteúdo em `body`, chama `setTitle(text)` para atualizar o título e retorna uma função de desmontagem. `back()` é chamado ao salvar com sucesso ou cancelar. Para páginas aninhadas, use `open(view, previous)` para especificar como reconstruir a página anterior; se omitido, retorna a página inicial de configurações.
