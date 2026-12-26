# Combinació de configuracions de compte segons necessitat

Follicha una pàgina de configuració amb `init(load)` i `push` els camps en l'ordre de visualització. Cada instància es configura de manera independent; els camps no afegits no es mostren. La configuració mínima només requereix un camp.

```js
const settings = init(load).push(nameField(rename))
```

En obrir la pàgina de configuració, es mostra primer `Load` i, quan les dades estiguin preparades, es mostra el resum. El menú i el quadre de confirmació d'esborrament només es carreguen en obrir la llista de contactes; durant la càrrega es mostra `Load`. Els components corresponents per introduir el número de telèfon, el codi de verificació, la contrasenya o retallar imatges només es carreguen en accedir a la pàgina d'edició. Durant l'espera es pot tornar enrere; els resultats que arribin tard no substituiran la pàgina actual.

El commutador «Avatar existent» de la demostració serveix per comparar les dues opcions: pujar-ne una imatge o retallar-ne una. Si es desactiva i es torna a activar, es recupera l'avatar desat l'última vegada. Aquest commutador només afecta la demostració; en la integració, l'estat de visualització el determina l'adreça de l'avatar inclosa a les dades.

## Camps combinats

`push(...field_li)` retorna la mateixa funció de vinculació, de manera que permet cadenes de crides. Si s'afegeixen camps mentre la pàgina està oberta, les entrades existents i el recompte enrere dels codis de verificació es conserven.

```js
const settings = init(load)
  .push(avatarField(upload), nameField(rename))
  .push(emailField(sendEmail, saveEmail, primaryEmail, removeEmail))
  .push(phoneField(sendPhone, savePhone, primaryPhone, removePhone))
  .push(passwordField(changePassword))

const off = initAuth(accountLi, switchAccount, signout, signoutAll, forget, settings)
```

`initAuth` és l'`init` de [Auth](https://webc.site/zh/ui/Auth). També es pot cridar directament `const unmount = settings(dom, uid, onSaved, onBack)`. Si es passa `onBack`, la pàgina principal mostra un botó de retrocés. Un cop desat correctament, es crida l'`onSaved` opcional per notificar a l'exterior que s'ha d'actualitzar la llista de comptes. En abandonar la pàgina, es crida `unmount()`.

## Maneres d'edició

- Quan no hi ha avatar, es mostra «Avatar»; en tocar el text o el llapis, es selecciona directament una imatge. Si ja hi ha un avatar, en tocar la imatge o el llapis s'accedeix a [ImgCrop](https://webc.site/zh/ui/ImgCrop), on es pot tornar a retallar o canviar la imatge. L'avatar només s'actualitza després de desar-lo.
- El nom d'usuari s'edita in situ amb [InlineEdit](https://webc.site/zh/ui/InlineEdit). Es desa amb Retorn i es cancel·la amb Esc.
- La contrasenya i les dades de contacte s'editen en pàgines independents. En tornar, es descarten els continguts no enviats. La pàgina principal de configuració només mostra l'adreça electrònica principal i el número de telèfon principal.

## Lectura de dades

`load(uid, signal)` retorna `[nom d'usuari, llista d'adreces electròniques, llista de números de telèfon, adreça de l'avatar, si ja s'ha establert una contrasenya]`. Cada dada de contacte és `[valor, si és principal]`. Hi pot haver només un element principal per a cada tipus de contacte; les llistes buides es representen amb `[]` i, si no hi ha avatar, s'utilitza una cadena buida. No es retorni cap contrasenya.

```js
const profile = [
  'Mira',
  [['mira@example.com', true], ['work@example.com', false]],
  [['+8613900000000', true]],
  '/avatar/mira.webp',
  true
]
```

`uid` és l'ID d'usuari de la fila des de la qual s'ha obert la configuració i pot ser diferent del compte actual. El servidor ha de comprovar l'estat d'inici de sessió i els permisos d'operació d'acord amb aquest ID. Si la càrrega falla, es pot tornar a intentar; en abandonar la pàgina de configuració, la càrrega s'anul·la i es desaten els resultats que arribin tard.

## Desa de dades

El callback pot retornar directament un resultat o bé un Promise. Excepte per a les pujades i l'enviament de codis de verificació, un desament correcte retorna `1`, un desament rebutjat retorna `0` i qualsevol error de sol·licitud llança una excepció. En cas de fallida, es conserven les entrades. Durant el desament es prohibeixen els enviaments duplicats. Després que es retorni el resultat o es tanqui el quadre de diàleg, les operacions ja enviades continuen executant-se i, si tenen èxit, continuen notificant a l'exterior que cal actualitzar la llista.

- `rename(uid, name)` desa el nom d'usuari sense espais en blanc al principi ni al final; aquest nom correspon al nom de visualització de la llista de comptes.
- `upload(uid, file)` rep un fitxer PNG retallat de 512 × 512. Si té èxit, retorna una adreça de l'avatar que es pot mostrar; si falla, retorna una cadena buida. Es pot personalitzar la visualització de l'avatar amb `avatarField(upload, renderAvatar)`, on `renderAvatar(dom, url)` retorna una funció de desvinculació. L'adreça de l'avatar ha de poder ser llegida per un canvas. Si el valor mostrat és un identificador de recurs, es pot passar un tercer paràmetre `source(value, container)` que retorni una adreça d'imatge llegible.
- El quart paràmetre d'`avatarField(upload, renderAvatar, source, min_size)` permet especificar la longitud mínima del costat a retallar sobre la imatge original. Per defecte, es mostra amb un factor de 2 i es conserven 256 píxels. Si s'utilitza el renderitzador per defecte, es pot escriure `avatarField(upload, undefined, undefined, 320)`. Si la imatge no es pot desxifrar o les dimensions són insuficients, no es podrà desar.
- `changePassword(uid, current, next)` modifica la contrasenya. Quan s'estableix per primera vegada, `current` és una cadena buida. La interfície comprova dues vegades la nova contrasenya i el servidor valida tant la contrasenya actual com la nova.

## Més d'una adreça electrònica o número de telèfon

Ambdós tipus de dades de contacte comparteixen el mateix conjunt d'operacions. En tocar el llapis per primera vegada, s'afegeix directament un nou registre. Si ja n'hi ha, en tocar el llapis s'accedeix a la llista de gestió, on el botó de més de la part inferior permet afegir-ne més. Tots els registres es poden editar. Des del menú dels altres elements es pot establir un altre com a principal o confirmar-ne l'esborrament. Per esborrar l'element principal, primer cal establir-ne un altre com a principal.

- `send(uid, value, signal)` envia un codi de verificació a una adreça electrònica o a un número de telèfon nous i retorna els segons d'espera abans de poder tornar a enviar-lo. Si l'enviament falla, llança una excepció. En cancel·lar l'edició, s'interromp l'enviament. Els números de telèfon inclouen el prefix internacional, per exemple `+8613900000000`.
- `save(uid, previous, value, code)` valida i afegeix o substitueix una dada de contacte. En afegir-ne una, `previous` és una cadena buida i el primer registre es converteix automàticament en el principal. En substituir-ne una, es conserva l'estat principal original.
- `primary(uid, value)` estableix el valor especificat com l'únic element principal d'aquell tipus. L'element principal anterior es conserva com a element normal.
- `remove(uid, value)` esborra un element que no sigui el principal.

## Extensió

`settings.push(customField)` afegeix un component personalitzat. `customField(dom, uid, profile, onSaved, open)` rep el node de vinculació, l'ID d'usuari, les dades actuals, el callback d'actualització i la funció per obrir una subpàgina. El component pot combinar [EditRow](https://webc.site/zh/ui/EditRow); després d'un desament correcte, crida `onSaved?.()` i retorna una funció de desvinculació per alliberar els seus escoltadors i recursos.

En cridar `open(view)` s'accedeix a una subpàgina. `view(body, setTitle, back)` vincula el contingut dins de `body`, permet actualitzar el títol mitjançant `setTitle(text)` i retorna una funció de desvinculació. En desar correctament o cancel·lar, es crida `back()`. Per a pàgines anidades, es pot utilitzar `open(view, previous)` per especificar com reconstruir la pàgina anterior; si s'omet, es torna a la pàgina principal de configuració.
