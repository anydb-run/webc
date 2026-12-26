# Sélecteur de liste déroulante en verre liquide

Contrôleur de sélection déroulant flottant en verre dépoli, personnalisé par des fonctions pures, prenant en charge la mise à jour dynamique des libellés des options à l'exécution, la navigation par les touches directionnelles du clavier et la fermeture par un clic externe.

## Points clés d'intégration

Chaque élément est représenté par `[value, label, meta?]`. Le choix de l'utilisateur déclenche `onChange(value)`. Lorsque le programme appelle `setVal(value)`, la mise à jour est silencieuse par défaut ; pour notifier de manière synchrone, passez `setVal(value, true)`. `init(opt_li, val?)` met à jour les options et la valeur sélectionnée de manière synchrone : si la valeur est omise, la sélection valide existante est conservée, sinon le premier élément est sélectionné. À la désinstallation, appelez `unmount()`.

## Exemple d'utilisation

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `opt_li` : liste de tuples d'option `[[value, label, meta?], ...]`, `meta` correspond au texte d'assistance atténué à droite, par exemple le nombre de chapitres, affiché avec des chiffres à largeur fixe
- `val` : valeur sélectionnée par défaut
- les nœuds d'option portent `data-val` (valeur), `.OptTxt` (texte) et, le cas échéant, `.OptMeta` (texte d'assistance), afin de permettre la réhydratation via le DOM après clonage
- `onChange(val)` : rappel de changement d'option
- `Select(dom, onChange?)` renvoie `{ init, setVal, getVal, unmount }`. `getVal()` lit la valeur actuelle ; `init` ne déclenche pas `onChange`.
