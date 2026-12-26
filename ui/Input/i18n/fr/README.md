# Champ de saisie à étiquette flottante en verre liquide

Champ de saisie à étiquette flottante entièrement réalisé en CSS. Quand aucun contenu n'est saisi, l'étiquette est centrée et sert d'indication de remplissage ; lors du focus ou en présence de contenu, elle se réduit en douceur et se déplace vers le haut pour devenir l'étiquette du champ. Une fonction de montage légère est également exportée, permettant d'actualiser sur place l'étiquette et les indications lors d'un changement de langue, sans perdre le contenu saisi ni le focus.

## Points d'intégration

Le montage ne nécessite que le conteneur. Une zone de texte vide est générée par défaut. `init(label, hint?)` configure en une seule fois l'étiquette flottante et l'infobulle de focus. La valeur saisie, l'état obligatoire et l'état de désactivation sont directement contrôlés par le champ d'entrée natif. Appelez `unmount()` avant de supprimer le formulaire.

Pour les mots de passe, utilisez [InputPassword](https://webc.site/zh/ui/InputPassword) ; pour les codes de vérification, [InputCode](https://webc.site/zh/ui/InputCode). Les champs de mot de passe et les champs de code de vérification liés à un compte existant renvoient tous deux `[input, init, unmount]`.

## Exemple d'utilisation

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

Une page HTML statique peut également écrire directement la structure suivante pour réutiliser les styles CSS purs :

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## Interface et paramètres

- `Input(dom, val = '', type = 'text', cls = '')` : monte un `<label class="Input">` dans `dom` et renvoie `[ipt, init, unmount]`
- `ipt` : élément `<input>` natif, permettant de lire ou écrire directement `.value` ou de définir `.disabled = true`
- `init(label, hint?)` met à jour le texte sur place, en conservant le contenu saisi et le focus. Si l'infobulle est omise, l'ancienne est effacée, tout en conservant les espaces nécessaires aux transitions d'état CSS.
- `unmount()` : démonte le nœud et nettoie les ressources

## Classes de style et états

- `.Input` : champ de saisie flottant en verre liquide par défaut, hauteur de `52px`, prenant en charge le positionnement logique RTL et un halo de focus au survol
- `.Input.Sm` : version compacte, hauteur de `42px` et coins arrondis de `10px`, adaptée aux barres d'outils et aux lignes de formulaires groupées
- `.Input.Mono` : le contenu saisi passe à la police monospace `--font-mono`, tandis que l'étiquette conserve la police sans empattement standard
- `.Input.Err` : état de validation d'erreur ; la bordure, le halo de focus, le curseur et l'étiquette flottante passent uniformément au rouge d'alerte
- `input:disabled` : affiche automatiquement un fond gris semi-transparent et un curseur désactivé en état désactivé

## Champs d'entrée combinés

- `.InputStack` aligne verticalement les contrôles du formulaire, de sorte que les messages d'erreur s'affichent juste sous le champ correspondant. L'espacement peut être modifié via `--input-gap`.
- `.InputRow` affiche les champs d'entrée côte à côte avec des contrôles tels que le sélecteur d'indicatif régional ou le bouton de code de vérification ; le champ d'entrée occupe la largeur restante.
- `inputAction` est importé par défaut depuis `Input/action.js` et s'utilise avec [Btn](https://webc.site/zh/ui/Btn). `inputAction(dom, icon, value?, type?, cls?)` renvoie `{ input, init, row, button, unmount }`. Transmettez la classe d'icône du bouton, puis définissez son nom d'accessibilité et son comportement au clic. L'interrupteur d'affichage du mot de passe et le sélecteur de date partagent cette structure.
- Une ligne combinée enveloppée dans `.InputGroup` place les messages d'erreur sous la ligne entière. L'indicatif régional, le bouton de code de vérification et l'interrupteur d'affichage du mot de passe restent à leur place.

## Messages d'erreur

Les anciens messages sont masqués pendant la saisie. Le contenu déjà saisi est vérifié quant à son format lors de la perte de focus ; les champs obligatoires vides affichent un message à la soumission ou lors de l'appel à `reportValidity()`. Lorsque plusieurs champs sont erronés simultanément, le focus revient au premier champ incorrect. Les messages sont associés au champ d'entrée via `aria-errormessage`, tout en conservant tout `aria-describedby` existant.

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'Le nom d\'utilisateur ne peut pas contenir de @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('Nom d\'utilisateur')
inputRequired(name)
```

- `inputRequired(input)` marque le champ comme obligatoire. Pour les champs de texte ordinaires sans format personnalisé, il rejette également un contenu entièrement vide. Les espaces saisis par l'utilisateur sont conservés pour les mots de passe.
- `inputValidity(input, message, show?)` met immédiatement à jour la validation native et renvoie le message actuellement affiché. Pendant la saisie, transmettez `false` pour différer l'affichage ; dans les cas nécessitant une notification immédiate (mauvais fichier sélectionné, etc.), transmettez `true`. Lors du changement de langue, omettez le troisième paramètre pour conserver l'état d'affichage. Une chaîne vide efface l'erreur personnalisée ; les vérifications natives d'obligation et de format restent actives.
- `Input` lie automatiquement les messages d'erreur. Pour les contrôles natifs indépendants, vous pouvez appeler `const unbind = inputFeedback(input)` après le montage, par exemple pour un sélecteur de fichier d'avatar. Appelez `unbind()` avant la suppression.
- Pour un résultat dépendant de plusieurs champs, utilisez `errorBox('EditError')` pour créer un nœud de message au niveau du formulaire. Le formulaire y écrit le texte en cas d'échec et le vide en cas de nouvelle saisie ou de nouvelle tentative. Les erreurs réseau et les échecs de sauvegarde ne modifient pas la validité native des champs.
