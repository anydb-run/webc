# Sélecteur natif léger

Contrôle de sélection déroulant léger utilisant un `select` natif transparent surmonté d'une étiquette au style verre neutre, offrant une expérience de menu contextuel native aussi bien sur ordinateur que sur mobile.

## Exemple d'utilisation

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `opt_li` : liste d'options, prenant en charge un tableau de chaînes ou un tableau à deux dimensions `[value, label]`
- `val` : valeur sélectionnée par défaut
- `onChange(val)` : rappel de changement d'option
- Retourne `[setVal, getVal, unmount]` : fonctions pour définir la valeur, récupérer la valeur et nettoyer lors du démontage
