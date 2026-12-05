# @webc.site/i18n

Couvrant Web et [Lynx](https://lynxjs.org/), gestion d'état de runtime multilingue léger et chargeur à la demande.

Via `globalThis[Symbol.for('webc:i18n')]`, partage un bus d'état en temps réel, garantissant la synchronisation en temps réel du changement de langue entre plusieurs composants importés en ligne ou instances chargées de manière mixte dans l'onglet actuel, et synchronisable via `BroadcastChannel` vers d'autres onglets de même origine.

## Utilisation

Démonstration issue de [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)：

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['Bienvenue', ['Bonjour ', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configure les langues prises en charge, la langue initiale et le chargeur asynchrone des paquets linguistiques
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// Après le changement de langue, le paquet linguistique cible est automatiquement récupéré et les callbacks des composants activés sont réexécutés
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## API

### Variables d'état

- `LANG`：export en lecture seule du code de la langue actuellement active
- `LANG_LI`：export en lecture seule de la liste complète des langues disponibles configurées

### langConf

`langConf(opts)` initialise ou met à jour la configuration d'exécution, en acceptant un objet de configuration nommé：

- `lang_li`：tableau des codes de langues disponibles
- `lang`：langue initiale forcée ; si omise, lit successivement `localStorage.L`, `lang_li[0]` ou revient à `'zh'`
- `from_lang`：code de la langue source de repli
- `lang_map`：objet de correspondance entre les codes de langue et les adresses des paquets linguistiques de production
- `base`：préfixe du chemin relatif vers les paquets de production, par défaut `'/'`
- `dev_base`：préfixe du chemin de récupération par composant en mode développement, par défaut `'/_i18n/'`
- `prod_load` / `dev_load`：chargeurs asynchrones personnalisés, adaptés au pontage inter-threads ou aux tests en mémoire

### langSet

`langSet(code)` change la langue actuelle, met à jour le stockage local et synchronise via `BroadcastChannel('webc:lang')` vers d'autres onglets de même origine, puis notifie tous les abonnés.

### onLang

`onLang(fn)` enregistre un callback global de changement de langue ; si `LANG` est déjà initialisé, il est exécuté immédiatement et une fonction de désabonnement est retournée.

### $i18n

Fonction de balise de substitution en phase de compilation. Un appel direct en temps d'exécution, sans avoir été transformée par [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), lève une exception.

### API d'exécution des produits compilés

Les fonctions suivantes sont générées et appelées automatiquement par le plugin de compilation ou le packager de composants indépendants：

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`：liaison de chargement à la demande autonome pour les exports indépendants et les composants via URL en ligne ; si `langConf` n'est pas explicitement appelé, la langue initiale est déterminée successivement à partir de `localStorage.L`, `navigator.language` et `from_lang`, puis le paquet linguistique est chargé et mis en cache via `new URL(base_rel + lang + '.js', meta_url)`
- `i18nReg(comp_id, apply)`：liaison en mode paquet complet de production pour un ID de composant ; après récupération du paquet complet, appelle `apply` via `bundle_li[comp_id]`, avec un numéro de séquence de requête pour éviter les écrasements dus à des appels concurrents désordonnés
- `i18nDev(comp_key, apply)`：en mode développement, récupère les entrées d'un seul composant selon `comp_key` et enregistre un hook de rafraîchissement du numéro de version
- `i18nDevDrop(comp_key)`：en mode développement, incrémente le numéro de version du composant, supprime le cache de ce composant et recharge immédiatement l'entrée actuelle
- `devUrl(comp_key, code)`：calcule l'URL de requête du paquet de développement avec un paramètre d'invalidation de cache `?v=`
- `i18nApply(code, bundle_li)`：après réception des données transmises par l'arrière-plan par le thread principal de Lynx, injecte dans le cache de production et applique la langue
- `i18nReset()`：réinitialise le cache d'exécution, ferme le `BroadcastChannel` et efface les abonnements ainsi que l'état de configuration, destiné à l'isolation lors des tests unitaires

### tplBind

Importer depuis `@webc.site/i18n/tpl.js`：

- `tplBind(entry_li)`：lie un tableau de fragments compacts de Lynx (les entiers simples représentant les index d'interpolation de paramètres bruts, les tableaux à un seul élément `[idx]` représentant les interpolations avec échappement HTML) en une chaîne ou fonction de fermeture invocable.
