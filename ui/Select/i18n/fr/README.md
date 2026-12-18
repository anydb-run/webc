# Sélecteur de liste déroulante en verre liquide

Contrôleur de sélection déroulant flottant en verre dépoli, personnalisé par des fonctions pures, prenant en charge la mise à jour dynamique des libellés des options à l'exécution, la navigation par les touches directionnelles du clavier et la fermeture par un clic externe.

## Exemple d'utilisation

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  [
    ['bun', 'bun'],
    ['npx', 'npx'],
    ['deno', 'deno']
  ],
  'bun',
  (val) => console.log(val)
)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `opt_li` : liste de tuples d'option `[[value, label, meta?], ...]`, `meta` correspond au texte d'assistance atténué à droite, par exemple le nombre de chapitres, affiché avec des chiffres à largeur fixe
- `val` : valeur sélectionnée par défaut
- les nœuds d'option portent `data-val` (valeur), `.OptTxt` (texte) et, le cas échéant, `.OptMeta` (texte d'assistance), afin de permettre la réhydratation via le DOM après clonage
- `onChange(val)` : rappel de changement d'option
- Retourne `{ setVal, getVal, setOpts, unmount }` : fonctions de définition de la valeur, de récupération de la valeur, d'actualisation dynamique des options et de désinstallation/nettoyage
