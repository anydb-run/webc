# Combinar axustes de conta segundo as necesidades

Use `init(load)` para crear a páxina de axustes e engada os campos con `push` segundo a orde de visualización. Cada instancia configúrase de forma independente; os campos que non se engadan non se mostran. A configuración mínima require só un campo.

```js
const settings = init(load).push(nameField(rename))
```

Cando se abre a páxina de axustes, móstrase primeiro `Load` e, unha vez que os datos están listos, amósase o resumo. O menú e a caixa de confirmación de supresión só se cargan ao abrir a lista de contactos; mentres se cargan, móstrase `Load`. Os compoñentes correspondentes para introducir o número de teléfono, o código de verificación, a contrasinal ou recortar a imaxe só se cargan ao entrar na páxina de edición. Durante a espera é posible volver atrás; os resultados atrasados non substitúen a páxina actual.

O interruptor «Avatar xa existente» da demostración serve para comparar as dúas vías: cargar unha imaxe e recortala. Se se desactiva e volve activarse, restablécese o avatar gardado anteriormente. O interruptor só afecta á demostración; na integración, o estado de visualización determíñao a dirección do avatar incluída nos datos.

## Campos combinados

`push(...field_li)` devolve a mesma función de montaxe, polo que permite encadear chamadas. Se se engaden campos mentres a páxina está aberta, os datos introducidos e a conta atrás dos códigos de verificación consérvanse.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` é o `init` de [Auth](https://webc.site/zh/ui/Auth). Tamén se pode chamar directamente `const unmount = settings(dom, uid, onSaved, onBack)`. Ao pasar `onBack`, a páxina inicial mostra un botón de retroceso. Tras gardar correctamente, chámase á función opcional `onSaved` para notificar ao exterior que actualice a lista de contas. Ao saír da páxina, chámase a `unmount()`.

## Modos de edición

- Cando non hai avatar, móstrase «Avatar»; ao tocar o texto ou o lapis, pódese seleccionar directamente unha imaxe. Se xa hai un avatar, ao tocar a imaxe ou o lapis accédese a [ImgCrop](https://webc.site/zh/ui/ImgCrop), onde se pode recortar de novo ou cambiar a imaxe. O avatar só se actualiza despois de gardar.
- O nome de usuario édita no sitio mediante [InlineEdit](https://webc.site/zh/ui/InlineEdit). Premendo Enter gárdase e con Esc cancélase.
- A contrasinal e os datos de contacto éditanse en páxinas independentes. Ao volver, descártanse os contidos non enviados. Na páxina inicial dos axustes só se mostran o correo electrónico principal e o número de teléfono principal.

## Lectura dos datos

`load(uid, signal)` devolve `[nome de usuario, lista de correos electrónicos, lista de números de teléfono, enderezo do avatar, se xa se estableceu unha contrasinal]`. Cada dato de contacto é `[valor, se é principal]`. Cada tipo de contacto ten un único elemento principal; as listas baleiras represéntanse con `[]` e, se non hai avatar, úsase unha cadea baleira. Non se debe devolver a contrasinal.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` é o ID de usuario da liña na que se abriron os axustes e pode ser distinto do da conta actual. O servidor debe comprobar o estado de inicio de sesión e os permisos de operación segundo ese ID. Se a carga falla, pódese reintentar; ao saír da páxina de axustes, a carga cancélase e ignoranse os resultados que cheguen tarde.

## Guarda dos datos

As funcións de retroceso poden devolver directamente o resultado ou un Promise. Agás para as cargas e o envío de códigos de verificación, se a garda se realiza correctamente devólvese `1`; se se rexeita, devólvese `0`; se se produce unha excepción na solicitude, esta lánzase directamente. En caso de fallo, mantense a entrada. Durante a garda, non se permiten envíos repetidos. Despois de que se devolva o resultado ou de pechar a xanela emerxente, as operacións xa enviadas continúan executándose e, se teñen éxito, segue notificándose ao exterior que actualice a lista.

- `rename(uid, name)` garda o nome de usuario despois de eliminar os espazos en branco do principio e do final; este é o nome que se mostra na lista de contas.
- `upload(uid, file)` recibe un ficheiro PNG recortado de 512 × 512. En caso de éxito, devolve un enderezo de avatar visualizable; en caso de fallo, devolve unha cadea baleira. Pódese usar `avatarField(upload, renderAvatar)` para personalizar a visualización do avatar; `renderAvatar(dom, url)` devolve unha función de desmontaxe. O enderezo do avatar debe ser lexible polo lienzo. Se o valor mostrado é un identificador de recurso, pódese pasar como terceiro parámetro `source(value, container)` para obter un enderezo de imaxe lexible.
- O cuarto parámetro de `avatarField(upload, renderAvatar, source, min_size)` permite especificar a lonxitude mínima do recorte na imaxe orixinal. Por defecto, ao mostrar cun factor de 2 mantense a 256 píxeles. Cando se usa a renderización predeterminada, pódese escribir `avatarField(upload, undefined, undefined, 320)`. Non se poderá gardar se a descodificación da imaxe falla ou se as dimensións son insuficientes.
- `changePassword(uid, current, next)` modifica a contrasinal. Ao establecer a contrasinal por primeira vez, `current` é unha cadea baleira. A interface compara a nova contrasinal dúas veces, e o servidor valida a contrasinal actual e a nova.

## Múltiples enderezos de correo electrónico e números de teléfono

Os dous tipos de datos de contacto comparten o mesmo conxunto de operacións. Ao premer o lapis por primeira vez, engádese directamente. Se xa hai rexistros, ao premer o lapis ábrese a lista de xestión, onde o botón de engadir na parte inferior permite engadir máis rexistros. Cada entrada pódese editar. No menú das demais entradas pódese marcar unha como principal ou confirmar a eliminación. Para eliminar a entrada principal, primeiro cómpre establecer outra como principal.

- `send(uid, value, signal)` envía un código de verificación a un novo enderezo de correo electrónico ou número de teléfono e devolve os segundos de espera para reenvialo. Se o envío falla, lánzase unha excepción. Ao cancelar a edición, interrómpease o envío. Os números de teléfono inclúen o código internacional, por exemplo `+8613900000000`.
- `save(uid, previous, value, code)` valida e engade ou substitúe un dato de contacto. Ao engadir, `previous` é unha cadea baleira e a primeira entrada convértese automaticamente na principal. Ao substituír, consérvase o estado principal orixinal.
- `primary(uid, value)` establece o valor especificado como a única entrada principal dese tipo. A entrada principal anterior consérvase como entrada normal.
- `remove(uid, value)` elimina unha entrada non principal.

## Expansión

`settings.push(customField)` engade un compoñente personalizado. `customField(dom, uid, profile, onSaved, open)` recibe o nodo de montaxe, o ID de usuario, o perfil actual, a función de reactualización e a función para abrir unha subpáxina. O compoñente pode combinar [EditRow](https://webc.site/zh/ui/EditRow); tras un gardado exitoso chámase a `onSaved?.()` e devólvese unha función de desmontaxe para liberar os propios escoitadores e recursos.

Ao chamar a `open(view)` accédese a unha subpáxina. `view(body, setTitle, back)` monta o contido dentro de `body`, chama a `setTitle(text)` para actualizar o título e devolve unha función de desmontaxe. Ao gardar correctamente ou ao cancelar, chámase a `back()`. En páxinas de varios niveis, pódese especificar como reconstruír a páxina anterior con `open(view, previous)`; se se omite, vólvese á páxina principal de axustes.
