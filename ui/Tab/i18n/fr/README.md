# Composant de bascule d'onglets (avec coins rentrants sans couture et persistance)

Composant de barre d'onglets multiplateforme, prenant en charge le simple changement par navigation, le rendu personnalisé des étiquettes et une vue d'onglets à coins concaves sans couture, dotée de panneaux de contenu.

Lorsque vous n'avez besoin que d'une barre d'onglets à simples tirets bas, utilisez [TabLine](https://webc.site/zh/ui/TabLine). Les deux partagent le même état de sélection et les mêmes raccourcis clavier. Les flèches gauche et droite permettent de passer en boucle d'un onglet à l'autre, tandis que `Home` et `End` permettent d'aller au premier ou au dernier.

## Points clés d'intégration

Chaque élément fournit au minimum une valeur et un libellé. Si vous avez besoin de personnaliser le contenu, transmettez en plus `renderPanel(panel)` et `labelRender(button)`. Par défaut, `setVal(value)` déclenche `onChange(value)` lorsque la valeur change ; pour synchroniser uniquement l'interface, utilisez `setVal(value, false)`. Appelez `unmount()` lors du démontage.

## Exemple d'utilisation

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## Paramètres et valeur de retour

- `dom` : nœud hôte de montage
- `item_li` : tableau de configuration des onglets `[[val, label, renderPanel?, labelRender?], ...]` ; `label` est toujours une chaîne, et `labelRender(btn)` sert à monter un contenu personnalisé dans le bouton.
- `active_val` : valeur de l'élément sélectionné par défaut
- `onChange(val)` : fonction de rappel sur changement de l'élément sélectionné
- `store_key` : nom de clé de persistance `localStorage` facultatif
- Le sixième paramètre `lazy` vaut `false` par défaut. Si vous passez `true`, `renderPanel` n'est exécuté que lors de la première sélection de chaque panneau, et le contenu déjà saisi est conservé lorsqu'on quitte le panneau puis qu'on y revient. En cas de chargement asynchrone, la fonction de rappel du panneau peut renvoyer directement la fonction de nettoyage de [lazyMount](../lazyMount/).
- Retourne `[setVal, setLabels, unmount]` : fonction de changement actif, fonction de mise à jour du texte des onglets par position `setLabels([label, ...])` et fonction de nettoyage.
