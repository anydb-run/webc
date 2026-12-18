# Quadre d'entrada amb etiqueta flotant de vidre líquid

Quadre d'entrada amb etiqueta flotant implementat amb CSS pur: quan no s'ha escrit res, l'etiqueta es troba centrada i fa de text suggeridor; quan s'hi dona el focus o ja hi ha contingut, l'etiqueta escala i puja suau fins a la part superior. S'exporta també una funció lleugera de muntatge que actualitza l'etiqueta i l'avís in situ en canviar l'idioma, sense perdre el contingut ni el focus.

## Exemple d'ús

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

En pàgines HTML estàtiques també es pot escriure directament la següent estructura per reaprofitar els estils de CSS pur:

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interfície i paràmetres

- `Input(dom, val = '', type = 'text', cls = '')`: munta `<label class="Input">` a `dom` i retorna `[ipt, set, unmount]`
- `ipt`: element `<input>` natiu; es pot llegir i escriure `.value` directament o establir `.disabled = true`
- `set(label, hint?)`: actualitza el text de l'etiqueta flotant in situ; si es passa `hint`, s'actualitza simultàniament l'avís secundari de focus (si no es passa o és buit, es manté automàticament `' '` per impulsar el canvi d'estat del CSS)
- `unmount()`: desmunta el node i neteja

## Classes d'estil i estat

- `.Input`: quadre d'entrada flotant de vidre líquid amb alçada per defecte de `52px`; admet posicionament lògic RTL i halo de focus en passar-hi
- `.Input.Sm`: versió compacta d'alçada de `42px` amb cantonall de `10px`; apta per a barres d'eines i files combinades de formularis
- `.Input.Mono`: el contingut de l'entrada passa a ser amb tipografia monoespaçada `--font-mono`; l'etiqueta manté la tipografia sans-serif habitual
- `.Input.Err`: estat de validació d'error; el contorn, el halo de focus, el cursor i l'etiqueta flotant canvien tots al color vermell d'avís
- `input:disabled`: presenta automàticament el fons gris semitransparent en estat desactivat i el cursor de desactivació
