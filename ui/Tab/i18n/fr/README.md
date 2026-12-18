# Composant de bascule d'onglets (avec coins rentrants sans couture et persistance)

Composant de barre d'onglets multiplateforme, prenant en charge le simple changement par navigation, le rendu personnalisé des étiquettes et une vue d'onglets à coins concaves sans couture, dotée de panneaux de contenu.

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
- Retourne `[setVal, setLabels, unmount]` : fonction de changement actif, fonction de mise à jour du texte des onglets par position `setLabels([label, ...])` et fonction de nettoyage.
