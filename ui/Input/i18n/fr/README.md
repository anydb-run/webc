# Champ de saisie à étiquette flottante en verre liquide

Champ de saisie à étiquette flottante entièrement réalisé en CSS. Quand aucun contenu n'est saisi, l'étiquette est centrée et sert d'indication de remplissage ; lors du focus ou en présence de contenu, elle se réduit en douceur et se déplace vers le haut pour devenir l'étiquette du champ. Une fonction de montage légère est également exportée, permettant d'actualiser sur place l'étiquette et les indications lors d'un changement de langue, sans perdre le contenu saisi ni le focus.

## Exemple d'utilisation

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

Une page HTML statique peut également écrire directement la structure suivante pour réutiliser les styles CSS purs :

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## Interface et paramètres

- `Input(dom, val = '', type = 'text', cls = '')` : monte un `<label class="Input">` dans `dom` et renvoie `[ipt, set, unmount]`
- `ipt` : élément `<input>` natif, permettant de lire ou écrire directement `.value` ou de définir `.disabled = true`
- `set(label, hint?)` : met à jour sur place le texte de l'étiquette flottante ; si `hint` est fourni, met également à jour l'indication secondaire au focus (en l'absence de valeur ou si vide, conserve automatiquement `' '` pour piloter le changement d'état CSS)
- `unmount()` : démonte le nœud et nettoie les ressources

## Classes de style et états

- `.Input` : champ de saisie flottant en verre liquide par défaut, hauteur de `52px`, prenant en charge le positionnement logique RTL et un halo de focus au survol
- `.Input.Sm` : version compacte, hauteur de `42px` et coins arrondis de `10px`, adaptée aux barres d'outils et aux lignes de formulaires groupées
- `.Input.Mono` : le contenu saisi passe à la police monospace `--font-mono`, tandis que l'étiquette conserve la police sans empattement standard
- `.Input.Err` : état de validation d'erreur ; la bordure, le halo de focus, le curseur et l'étiquette flottante passent uniformément au rouge d'alerte
- `input:disabled` : affiche automatiquement un fond gris semi-transparent et un curseur désactivé en état désactivé
