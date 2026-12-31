# Login plugável e shell de conta

`Auth` é responsável pela orquestração dos modais de login, registro e redefinição de senha e dos fluxos incorporados, sem incluir nenhuma implementação concreta de canal, plataforma de terceiros ou lista de contas. O gerenciamento de estado, o broadcast e as constantes de protocolo ficam no módulo de script puro [user](../user/), e os recursos concretos são registrados sob demanda via `use(...)`:

- [AuthAccount](../AuthAccount/): lista de várias contas, troca, logout e remoção
- [AuthMail](../AuthMail/): login com e-mail e senha, registro e redefinição de senha
- [AuthSms](../AuthSms/): login com telefone e senha, login com código de verificação por SMS, registro e redefinição de senha
- [AuthOauth](../AuthOauth/): login com autorização de conta de terceiros

## Carregamento e alternância

- Na abertura, as contas e a interface de carregamento são lidas em paralelo. Se já houver um snapshot da conta, o processo avança diretamente para a etapa correspondente.
- A barra de abas, os submenus e os campos de entrada da etapa atual são carregados em paralelo, utilizando o mesmo [Load](../Load/). Ao alternar o método de login, a barra de abas já carregada permanece operacional; após sair da etapa, resultados tardios são ignorados.
- Ao ativar o login por terceiros, o botão de autorização e o formulário de login são carregados em paralelo. Assim que o formulário estiver disponível, os dados podem ser inseridos; se o carregamento do botão de autorização falhar, é possível tentar novamente de forma independente. Somente quando o login por terceiros for a única opção disponível, ele exibe o indicador de carregamento.
- O código de área do celular, o código de verificação e o conteúdo do termo de adesão são carregados conforme necessário. Ao alternar repetidamente para um método de login já carregado, o cache é reutilizado diretamente.

## Uso básico

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- Quando apenas um método de login está ativado (por exemplo, registrando apenas `AuthMail`), a barra de alternância `TabLine` não é exibida no topo.
- Quando há apenas um canal disponível para registro ou redefinição de senha, após o clique entra-se diretamente no formulário correspondente, pulando a página de seleção de canal; com dois ou mais canais, exibe-se a página de seleção dinâmica; sem canais disponíveis, oculta-se a entrada.
- Quando `AuthAccount` não está registrado, ao abrir entra-se diretamente no formulário de login, sem exibir o botão de retorno à lista de contas.
- Instâncias isoladas independentes usam `authBind()`, que retorna `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]`.

## Demonstração e interruptores de recursos

A página de demonstração oferece cinco interruptores: 「Gerenciamento de contas」, 「E-mail」, 「Senha do celular」, 「SMS」 e 「Login de terceiros」, que chamam `use(...)` em tempo real para alternar os plugins registrados, a fim de verificar mudanças na barra de navegação, na página de seleção de canal de registro/redefinição e na lista de contas.
