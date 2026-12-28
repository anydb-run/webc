# Quadre d'entrada amb etiqueta flotant de vidre líquid

Quadre d'entrada amb etiqueta flotant implementat amb CSS pur: quan no s'ha escrit res, l'etiqueta es troba centrada i fa de text suggeridor; quan s'hi dona el focus o ja hi ha contingut, l'etiqueta escala i puja suau fins a la part superior. S'exporta també una funció lleugera de muntatge que actualitza l'etiqueta i l'avís in situ en canviar l'idioma, sense perdre el contingut ni el focus.

## Punts clau d'integració

Per muntar només cal el contenidor. Per defecte, es genera un camp de text buit. `init(label, hint?)` estableix alhora l'etiqueta flotant i l'avís de focus; el valor introduït, l'estat obligatori i l'estat deshabilitat es controlen directament mitjançant el camp d'entrada natiu. Abans d'eliminar el formulari, crideu `unmount()`.

Per a les contrasenyes, podeu utilitzar [InputPassword](https://webc.site/zh/ui/InputPassword), i per als codis de verificació, [InputCode](https://webc.site/zh/ui/InputCode). Tant el camp de contrasenya com el camp de codi de verificació vinculat a un compte existent tornen `[input, init, unmount]`.

## Exemple d'ús

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

En pàgines HTML estàtiques també es pot escriure directament la següent estructura per reaprofitar els estils de CSS pur:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interfície i paràmetres

- `Input(dom, val = '', type = 'text', cls = '')`: munta `<label class="Input">` dins de `dom` i torna `[ipt, init, unmount]`
- `ipt`: element `<input>` natiu; es pot llegir i escriure `.value` directament o establir `.disabled = true`
- `init(label, hint?)` actualitza el text in situ i conserva el contingut introduït i el focus. Si s'omet l'avís, elimina l'anterior però manté els espais necessaris per als canvis d'estat de CSS.
- `unmount()`: desmunta el node i neteja

## Classes d'estil i estat

- `.Input`: quadre d'entrada flotant de vidre líquid amb alçada per defecte de `52px`; admet posicionament lògic RTL i halo de focus en passar-hi
- `.Input.Sm`: versió compacta d'alçada de `42px` amb cantonall de `10px`; apta per a barres d'eines i files combinades de formularis
- `.Input.Mono`: el contingut de l'entrada passa a ser amb tipografia monoespaçada `--font-mono`; l'etiqueta manté la tipografia sans-serif habitual
- `.Input.Err`: estat de validació d'error; el contorn, el halo de focus, el cursor i l'etiqueta flotant canvien tots al color vermell d'avís
- `input:disabled`: presenta automàticament el fons gris semitransparent en estat desactivat i el cursor de desactivació

## Camps d'entrada combinats

- `.InputStack` disposa els controls del formulari en vertical, de manera que els avisos d'error quedin just a sota del camp corresponent. Podeu modificar l'espaiament mitjançant `--input-gap`.
- `.InputRow` fa que el camp d'entrada es mostri en línia amb controls com el selector de prefix telefònic o el botó de codi de verificació, ocupant l'amplada restant.
- Importeu `inputAction` per defecte des de `Input/action.js` i utilitzeu-lo amb [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` torna `{ input, init, row, button, unmount }`. Passeu la classe d'icona del botó i, a continuació, configureu-ne el nom d'accessibilitat i el comportament en fer-hi clic. L'interruptor per mostrar la contrasenya i el selector de data comparteixen aquesta mateixa estructura.
- Quan s'afegeix `.InputGroup` a una fila combinada, l'avís d'error es mostra a sota de tota la fila. El prefix telefònic, el botó de codi de verificació i l'interruptor per mostrar la contrasenya es mantenen al seu lloc.

## Avisos d'error

Durant la introducció, s'amaguen els avisos anteriors. Quan es perd el focus, es comprova el format del contingut ja introduït; els camps obligatoris buits mostren un avís en enviar el formulari o en cridar `reportValidity()`. Si diversos camps presenten errors alhora, el focus torna al primer camp erroni. Els avisos s'associen al camp d'entrada mitjançant `aria-errormessage` i es conserva l'`aria-describedby` existent.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? "El nom d'usuari no pot contenir @" : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label("Nom d'usuari")
inputRequired(name)
```

- `inputRequired(input)` estableix el camp com a obligatori. En els camps de text normals que no tinguin un format personalitzat, també es bloqueja el contingut format únicament per espais en blanc. En les contrasenyes es conserven els espais introduïts per l'usuari.
- `inputValidity(input, message, show?)` actualitza immediatament la validació nativa i torna l'avís que es mostra actualment. En introduir, paseu `false` per ajornar-ne la visualització, i `true` en casos que requereixin un avís immediat, com ara seleccionar un fitxer incorrecte. En canviar d'idioma, ometeu el tercer paràmetre per conservar l'estat de visualització. Una cadena buida elimina l'error personalitzat, però les comprovacions natives de camp obligatori i format continuen actives.
- `Input` vincula automàticament els avisos. En controls natius independents, després de muntar-los podeu cridar `const unbind = inputFeedback(input)`, per exemple en un selector de fitxers per a l'avatar. Abans d'eliminar-los, crideu `unbind()`.
- Per als resultats determinats conjuntament per diversos camps, podeu utilitzar `errorBox('EditError')` per crear un node d'avís a nivell de formulari. El formulari hi escriu el text quan es produeix un error i el buida quan es torna a introduir la informació o es torna a provar. Les excepcions de xarxa i els errors de desat no alteren la validesa nativa dels camps.
