# Login, registro e alternância entre múltiplas contas

Execute `webc add Auth`; se precisar da página de configurações integrada, execute também `webc add UserConf`. Primeiro, vincule a interface de gerenciamento de contas e, em seguida, selecione quais métodos de login serão habilitados. E-mail, senha por celular, SMS e autorização de terceiros podem ser ativados de forma independente.

O status das contas pode ser assinado separadamente. O formulário e a lista de contas só são carregados quando a caixa de login é aberta ou a visualização incorporada é montada; durante a espera, `Load` é exibido. Após fechar o pop-up, módulos que chegarem tardiamente não serão montados.

## Inicialização do gerenciamento de contas

Os cinco primeiros parâmetros de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` são funções fornecidas pela aplicação. No exemplo, `initSettings` é a função `init` do [UserConf](https://webc.site/zh/ui/UserConf). O sexto parâmetro é a função de montagem da página de configurações; se omitido, o acesso às configurações fica oculto. O sétimo parâmetro é o endereço Markdown do termo de usuário. Ao precisar apenas do termo, passe `undefined` no sexto lugar.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Configurações da conta

Tanto o menu de ações da conta atual quanto o das outras contas logadas podem exibir "Configurações". Ao clicar, os dados da conta selecionada são abertos na mesma camada, mantendo a identidade logada atual. O botão no canto superior esquerdo retorna à lista e o botão de fechamento inferior encerra o pop-up. Contas já deslogadas não possuem acesso às configurações.

`settings(dom, uid, refresh, onBack)` monta a interface com base no ID do usuário e retorna uma função de desmontagem. Uma página de configurações personalizada deve chamar `onBack()` para retornar à lista de contas. Após salvar os dados com sucesso, chame `refresh()` para atualizar a lista. Com o [UserConf](https://webc.site/zh/ui/UserConf), é possível adicionar em sequência avatar, nome de usuário, vários e-mails, vários números de celular, senha e campos personalizados. Na demonstração, o código de verificação é `123456` e a senha original é `demo`. As alterações permanecem apenas na página atual.

## O que é retornado após um login bem-sucedido

Após o sucesso do login por e-mail com senha, celular com senha, código de verificação por SMS ou terceiros, é retornado `[uid, name]`. Registrar e logar, bem como alternar de conta, também retornam esses dois valores. `uid` é um ID de usuário inteiro positivo atribuído pelo servidor e `name` é uma string de apelido. A interface exibe o apelido, mas todas as operações com a conta sempre usam o `uid`.

- `loginEmail(email, password)` retorna `[1, 'Mira']` em caso de sucesso.
- `loginPhone(phone, password)` e `loginSms(phone, code)`, ao logarem na mesma conta, retornam `[4, 'Noah']`.
- `authorize(type_id, uid)`, quando a autorização pelo WeChat é bem-sucedida, retorna, por exemplo, `[1042, '林夏']`.

Os dados acima são apenas para demonstração. Todas as chamadas de retorno do backend podem retornar diretamente o resultado ou um Promise que o resolve. Após um login bem-sucedido, o servidor já deve ter estabelecido a sessão, de modo que a próxima consulta a `accountLi()` leia os mesmos `uid` e `name`, com o status da linha definido como `CURRENT`.

## O que a lista de contas retorna

`accountLi()` retorna um array de linhas de conta, cada uma no formato `[uid, name, state, method, account?, avatar?]`. Se não houver registros, retorna `[]`. Em caso de falha na consulta, um erro é lançado e a interface oferece a opção de tentar novamente.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` e `name` são consistentes com os resultados do login. Cada usuário corresponde a uma linha. Quando um mesmo número de celular muda do login por senha para o por SMS, o `method` da linha original é atualizado.
- `state` indica o status da conta. `CURRENT` (2) é a conta atual, `SIGNIN` (1) é outra conta já logada e `EXITED` (0) é uma conta deslogada. No máximo, uma linha pode ser a conta atual.
- `method` é o número que identifica o método de login. E-mail é `EMAIL` (1), senha por celular é `PHONE` (5) e SMS é `SMS` (4). Para logins de terceiros, insira diretamente o ID da plataforma definido em `setProvider`.
- `account` é uma string com o e-mail ou número de celular, usada para exibição na lista e preenchimento automático ao relogar. Números de celular mantêm o código de área e o zero inicial. Quando a conta e o apelido são iguais, apenas um é exibido.
- `avatar` é um endereço opcional para a imagem do [avatar](https://webc.site/zh/ui/Avatar). Contas de terceiros com avatar devem deixar a quinta coluna como string vazia; sem avatar, a linha pode terminar na quarta coluna. Se nenhum endereço for passado ou o carregamento falhar, o avatar, o primeiro caractere do apelido e a imagem de marcador de posição não são exibidos. O avatar fica no final da linha e o avatar de contas deslogadas é exibido em cinza.

Por exemplo, em `[1042, '林夏', CURRENT, 15]`, `1042` identifica o usuário e `15` identifica o WeChat. O backend retorna apenas o ID da plataforma; a lista e os botões de login usam em conjunto o nome da plataforma definido em `setProvider`, exibindo "WeChat" em chinês e "WeChat" em inglês. A interface não mostra o ID do usuário nem o ID da plataforma.

## Alternar, deslogar e remover

- `switchAccount(uid)` alterna para uma conta já logada ou entra na conta atual e, em caso de sucesso, retorna `[uid, name]`.
- `signout(uid)` desloga uma conta e, em caso de sucesso, retorna `ACCEPTED`, mantendo a linha e alterando seu status para `EXITED`.
- `signoutAll()` desloga todas as contas deste dispositivo e, em caso de sucesso, retorna `ACCEPTED`, mantendo todos os registros.
- `forget(uid)` remove do servidor o registro de exibição de uma conta já deslogada na lista local e, em caso de sucesso, retorna `ACCEPTED`. O usuário ainda pode logar novamente.

O valor de `ACCEPTED` é `1`. Se uma dessas operações for recusada, retorna `REJECTED` (0); em caso de exceção na requisição, um erro é lançado. Durante a operação, a animação [Load](https://webc.site/zh/ui/Load) é exibida no local do botão. Após o sucesso, a lista é consultada novamente; em caso de falha, a tentativa pode ser repetida.

Fechar o pop-up apenas encerra a espera na interface. As operações de login, registro, redefinição de senha, alternância, deslogagem e remoção já enviadas continuam a ser executadas. Após a alteração da sessão ser confirmada, o Auth atualiza a lista de contas ainda inscritas e notifica outras abas. Apenas o callback `send` do envio de código de verificação recebe um `AbortSignal`.

## Habilitar métodos de login conforme necessário

Cada canal é configurado individualmente. Falha na verificação de login retorna `REJECTED` (0), conta não registrada retorna `NOT_REGISTERED` (-1) e exceção na requisição lança um erro. As constantes são importadas de `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` ativa o login por e-mail com senha.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` configura de forma unificada o login por SMS e por senha do celular.
- Para usar apenas a senha do celular, chame `setSms(undefined, loginPhone)`. Para usar apenas SMS, chame `setSms(loginSms, undefined, sendSms)`. A página de login usa o [TabLine](https://webc.site/zh/ui/TabLine) para alternar entre canais. Quando ambos os métodos de login por celular estiverem ativados, a alternância é feita por meio do [DropChoice](https://webc.site/zh/ui/DropChoice) ao lado de "Login por celular". O título permanece inalterado, e a seta indica o método atual. O número de celular é mantido, enquanto a senha e o código de verificação são limpos.
- Uma nova configuração substitui todo o canal. Chamar `offEmail()`, `offSms()` ou `offProvider()` desinscreve, respectivamente, cada conjunto completo de callbacks.

## Código de área do celular

O login por senha do celular, o login por SMS, o registro e a redefinição de senha compartilham o [InputPhone](https://webc.site/zh/ui/InputPhone). É possível inserir o código de área, o nome da região ou um código regional de dois dígitos para filtrar, ou colar o número completo no campo de celular. Ao alternar o método de login ou o idioma da interface, o número e o código de área já preenchidos são mantidos.

O Auth chama `setName('auth')` para salvar o último número de celular, código de área e região digitados no localStorage local, em `webc:phone:auth`. Os dados são sincronizados entre abas da mesma origem; senhas e códigos de verificação não são salvos. Ao fazer login novamente com uma conta específica, esse número é preenchido prioritariamente. Se não houver registro, o código de área padrão é inferido com base no idioma atual da interface. Após limpar o número de celular, o código de área permanece salvo. Outras pessoas no mesmo dispositivo também podem ver os números salvos.

Todos os callbacks de celular recebem uma string com o sinal de mais e o código de área. Por exemplo, ao selecionar +86 e preencher `13800000000`, a chamada para envio é `sendSms(SMS, '+8613800000000', signal)` e, para verificação, `loginSms('+8613800000000', '123456')`. A lista de contas também preenche os números nesse formato. Ao mudar o código de área, o código de verificação é limpo; ao voltar ao número anterior, a contagem regressiva de reenvio continua de onde parou.

## Registro e redefinição de senha

E-mail e celular compartilham o seguinte formato de callback. `account` é o e-mail ou número de celular do canal atual, e `code` é a string do código de verificação, mantendo os zeros iniciais. Falha na verificação retorna `REJECTED`; exceção na requisição lança um erro.

- `send(kind, account, signal)` retorna, em caso de sucesso, os segundos até a próxima permissão de envio. Na demonstração, o valor padrão é `60`; em produção, o valor retornado pelo servidor prevalece. `kind` pode ser `SMS` (4) para login por SMS, `SIGNUP` (2) para registro ou `RESET` (3) para redefinição de senha. O [InputCode](https://webc.site/zh/ui/InputCode) controla o tempo separadamente por finalidade, canal e conta; o botão de envio fica desativado durante o envio e durante a contagem regressiva.
- `reset(account, newPassword, code)` retorna `ACCEPTED` em caso de sucesso. Este canal exige a configuração simultânea do envio de código de verificação e do login por senha. Após o sucesso, o usuário retorna para a página de login por senha desse canal.
- `signup(account, name, password, code)` registra e faz login; em caso de sucesso, retorna `[uid, name]`. Este canal exige a configuração simultânea do envio de código de verificação. Se o login retornar `NOT_REGISTERED`, o usuário pode iniciar o processo de registro. Se apenas o registro estiver ativado, chame `setEmail(loginEmail, send, undefined, signup)`.
- Ao clicar em "Registrar" ou "Redefinir senha", a entrada é decidida com base nos canais disponíveis para aquela operação. Se ambos forem suportados, o usuário escolhe primeiro entre número de celular e e-mail; se houver apenas uma opção, o preenchimento é feito diretamente; se nenhum canal estiver disponível, a entrada é ocultada. Ao retornar para a página de seleção, o e-mail e o número de celular são mantidos separadamente. O campo de senha reutiliza o [InputPassword](https://webc.site/zh/ui/InputPassword).
- Quando `agreementUrl` é fornecido, um link para "Termos de Uso" aparece abaixo do botão de registro. Ao clicar, o documento é aberto por meio do [BoxMd](https://webc.site/zh/ui/BoxMd), e `$LANG` no endereço é substituído pelo idioma atual. Após fechar os termos, o formulário original e a contagem regressiva do código de verificação permanecem intactos. Se o endereço for omitido, a linha inteira é ocultada.

## Login por terceiros

`setProvider(authorize, provider_li)` exibe as plataformas na ordem da lista. O callback de autorização é `authorize(type_id, uid)`.

- Ao clicar no botão de uma plataforma, `uid` é `0`. Ao reautorizar a partir de uma conta já deslogada, o ID numérico do usuário daquela linha é passado para distinguir múltiplas contas na mesma plataforma.
- A autorização bem-sucedida retorna `[uid, name]`. Por exemplo, após o usuário "Lin Xia" fazer login pelo WeChat, a linha principal exibe "Lin Xia" e a linha secundária exibe "WeChat".
- Se o usuário cancelar a autorização, basta `return` ou retornar `null`. O pop-up mantém a página original, os dados preenchidos e as mensagens anteriores, permitindo nova tentativa. Somente um retorno explícito de `NOT_REGISTERED` inicia o processo de registro conforme a configuração.
- O ID de tipo da plataforma deve ser consistente com o valor de `method` nos registros de conta do servidor, usando inteiros positivos únicos e que não se sobreponham aos valores de `1` a `5`.

```js
const offProvider = setProvider(authorize, [
  ['Conta corporativa', 'CompanyLogin', 21],
  ['Parceiro', 'PartnerLogin', 22]
])
```

Cada linha corresponde a `[nome exibido, classe CSS, ID de tipo]`. O ícone é renderizado por meio de uma imagem de fundo SVG. A mesma classe é aplicada tanto ao botão inline do [DropBar](https://webc.site/zh/ui/DropBar) quanto ao painel pop-up do [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` fornece uma lista de exemplo com nove plataformas e importa os estilos correspondentes. As IDs de tipo podem ser selecionadas, ordenadas e modificadas conforme o negócio. Para personalização total, basta importar `setProvider` e fornecer os próprios estilos.

## Sessão e Sincronização

- `onAuth(renderUser, showError?)` consulta as contas na primeira assinatura e em seguida passa o ID do usuário atual e a lista para `renderUser(uid, rows)`. Sem conta atual, o ID é `0`. Em caso de falha na consulta, apenas `showError(error)` é chamado. Nenhum dos dois callbacks requer valor de retorno.
- `setBroadcast('app:auth')` ativa a sincronização entre abas da mesma origem. O canal apenas envia notificações de atualização; cada página consulta as contas por conta própria. Após modificar a sessão em outro ponto da aplicação, chame `await authRefresh()`. Este aguarda a conclusão da atualização atual, e a lista é entregue via `onAuth`.
- `init`, `onAuth` e cada `setXxx` retornam uma função de limpeza independente. Ao sair da página, chame `offWatch()` para cancelar a assinatura. Ao alternar entre aplicações, chame `offAccounts()`, `offEmail()` etc. para liberar as configurações.
- Para instâncias de login isoladas, use a exportação nomeada `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` retorna o array de callbacks do canal, `providerLi()` retorna `[função de autorização, lista de plataformas]`, `renderAvatar` renderiza o avatar da conta e `phone_name` é o nome do rascunho do número de telefone. Retorna `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` de uma instância independente; a exportação padrão do módulo compartilha a instância de nível de aplicação com `setEmail`, `setSms` e `setProvider`.

## Caixa de diálogo e uso embutido

`authOpen(dom?)` está vinculado a [Box](https://webc.site/zh/ui/Box) e, por padrão, é montado no nó raiz da página. Em caso de login ou troca bem-sucedida, retorna `[uid, name]`; ao fechar, cancelar ou quando ainda não inicializado, retorna `false`. O foco é restaurado após o fechamento. Se for necessário fechar a caixa de diálogo manualmente ao desmontar a página, chame `const [result, close] = authDialog(dom)` e obtenha o mesmo resultado com `await result`.

Para uso embutido, utilize a exportação padrão `Auth`. Chame `const unmount = Auth(dom, onDone)` para montar; em caso de sucesso, o callback opcional `onDone([uid, name])` é executado. Ao sair da página, chame `unmount()`.

## Exibição automática do login quando a solicitação requer autenticação

Execute `webc add api` e, na entrada da aplicação, chame [init(url)](https://webc.site/zh/ui/api). A configuração padrão trata `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Solicitações concurrentes compartilham uma única caixa de diálogo, e cada solicitação preserva o erro original. Após o login, é a lógica de negócio que decide se reexecuta. Ao usar apenas um quadro de login independente, não é necessário configurar RPC.

Ao vincular o RPC de login gerado à interface de contas, preserve o valor de retorno original. A interface de login deve permitir chamadas de visitantes.

```js
setEmail(loginRpc)
```

## Contas e senhas de demonstração

A demonstração não se conecta a serviços reais; não insira senhas verdadeiras. Clique em "Reiniciar demonstração" para restaurar as contas iniciais.

- Mira · `mira@example.com` · Senha `demo` · Conta atual
- Kai · `kai@example.com` · Senha `demo` · Conectado, clique para alternar
- Alex · `demo@example.com` · Senha `demo` · Desconectado, clique para fazer login novamente
- Na página de login por e-mail, insira `new@example.com` e qualquer senha de demonstração; após enviar, selecione "Registrar por e-mail" — o e-mail já estará preenchido, e o nome de exibição e a senha são de sua escolha. Para login por telefone, selecione +86 e insira `13800000000`, senha `demo`; também é possível alternar para login por SMS. O código de verificação de demonstração para registro, redefinição de senha e login por SMS é `123456`. Durante o envio, exibe-se apenas a animação de Load; o botão de envio é desabilitado durante o envio e na contagem regressiva de 60 segundos para reenvio. Após o envio bem-sucedido, o botão exibe "Código de verificação enviado" e os segundos restantes; o campo de entrada pode continuar sendo preenchido.
- O login com contas de terceiros oferece Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab e Facebook. Clique na seta do menu suspenso para experimentar mais formas de login. O usuário de demonstração do WeChat é "Lin Xia". Alterar o idioma apenas modifica os nomes de exibição das plataformas. Todas as autorizações são simuladas localmente.

## Sincronização entre múltiplas abas

Abra duas páginas de demonstração no mesmo navegador e abra a lista de contas em cada uma. Na primeira página, alterne para Kai — a conta atual da segunda página será sincronizada para o topo. Experimente também desconectar ou remover uma conta. Formulários de login e registro em preenchimento preservam os dados digitados.

A demonstração simula o back-end com armazenamento local da mesma origem; a lista de contas compartilha apenas o ID numérico, o estado de login e o método de autenticação. O número de telefone usa `webc:phone:auth-demo` de forma independente; clique em "Reiniciar demonstração" para limpar. O nome de exibição e a senha são mantidos apenas na memória da página atual; nas demais páginas, as contas criadas localmente aparecem como "Usuário de demonstração". Na integração definitiva, configure o canal de broadcast com `setBroadcast`.

## Login e gerenciamento de contas

- A conta atual está sempre em primeiro lugar. Clique na linha da conta ou na seta para a direita para entrar nessa conta. Clique em uma conta desconectada para fazer login novamente.
- Em desktop, ao passar o mouse ou focar com o teclado uma linha de conta, os botões de ação aparecem no lugar do avatar. Em dispositivos touch, os botões de ação ficam sempre visíveis. Clique no triângulo suspenso à direita da conta e selecione "Sair" para desconectar. Clique no ícone de lixeira para remover o registro de uma conta desconectada.
- "Sair de todas" no canto inferior direito da lista desconecta todas as contas deste dispositivo, preservando os registros. Após sair de todas, apenas "Adicionar conta" é exibido.
- Com muitas contas, a lista ocupa no máximo 40% da altura da área visível; é possível navegar com a roda do mouse, gesto de toque ou arrastando a barra de rolagem.
- Clique em "Adicionar conta" à esquerda para abrir o formulário de login; clique na seta de voltar no canto superior esquerdo para retornar à lista de contas. Quando o registro ou a redefinição tem dois métodos, a seta de voltar do formulário retorna primeiro à página de seleção e depois ao método de login original. Ao voltar de um registro a partir do login por SMS, o número de telefone é preservado e o código de verificação é limpo.
- Os botões de login com terceiros são dispostos em uma linha conforme a largura disponível. Quando o espaço é insuficiente, clique em "Mais formas de login" para expandir o painel de ícones, selecione a plataforma com as teclas direcionais e pressione Enter para fazer login.
- É possível alternar entre o login por e-mail e o login por telefone. Ao alternar, o e-mail e o número de telefone são mantidos; a senha e o código de verificação são limpos. Após a redefinição bem-sucedida da senha, retorna-se ao login por senha do canal correspondente.
