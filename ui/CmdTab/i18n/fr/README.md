# Panneau de commutation des commandes multi-sources

Panneau d'affichage des commandes composites combinant `Tab`, `Select`, `Code` et `store`, prenant en charge l'intégration d'options déroulantes dans les titres d'onglets, la synchronisation en temps réel des sorties de commandes et la persistance des préférences locales.

## Exemple d'utilisation

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'En ligne',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `tab_li` : liste de tuples d'onglets `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, où `opt_li` est une liste de tuples `[[value, label, meta?], ...]`
- `active_val` : valeur de l'onglet activé par défaut
- `store_key` : nom de clé optionnel pour la persistance de la sélection d'onglet
- Retourne `[setLabels, refresh, unmount]` : fonctions pour mettre à jour dynamiquement les titres d'onglets, forcer l'actualisation du contenu des commandes et effectuer le nettoyage lors du démontage
