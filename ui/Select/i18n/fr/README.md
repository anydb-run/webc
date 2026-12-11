# Sélecteur de liste déroulante en verre liquide

Contrôleur de sélection déroulant flottant en verre dépoli, personnalisé par des fonctions pures, prenant en charge la mise à jour dynamique des libellés des options à l'exécution, la navigation par les touches directionnelles du clavier et la fermeture par un clic externe.

## Exemple d'utilisation

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- Retourne `{ setVal, getVal, setOpts, unmount }` : fonctions de définition de la valeur, de récupération de la valeur, d'actualisation dynamique des options et de désinstallation/nettoyage
