# Charger les dictionnaires à la demande et mettre à jour les composants en place lors du changement de langue

Les composants s'abonnent aux textes via `$i18n`. Plusieurs composants partagent la langue actuelle ; les onglets de même origine se synchronisent via `BroadcastChannel`. Pour un bouton de sélection de langue, utiliser en association avec [I18n](../../../I18n/i18n/zh/README.md).

## Changer de langue

Les sites WebC et les aperçus autonomes s'initialisent automatiquement. Pour assembler une application manuellement, définir la liste des langues et la langue source avant de monter les composants. Si le troisième paramètre est omis, `init` détecte automatiquement la langue initiale.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- À la fermeture de l'application, appeler d'abord `un()` pour annuler son propre abonnement, puis `unLang()` pour fermer le canal inter-onglets, vider le cache et arrêter la liaison des dictionnaires. Après une réinitialisation, l'ancienne fonction de nettoyage ne ferme pas la nouvelle instance.
- `init(lang_li, source, initial?)` : définit la liste des langues disponibles et la langue source ; si `initial` est omis, détection automatique ; renvoie une fonction de nettoyage. Un appel sans paramètre arrête l'écoute, ferme le canal et vide le cache.
- `LANG` et `LANG_LI` correspondent respectivement à la langue actuelle et à la liste des langues disponibles.
- `langDetect(lang_li, source, candidate?)` tente successivement de correspondre à la langue spécifiée, au stockage local, puis aux préférences du navigateur, avant de revenir en dernier recours à la langue source ou au premier élément de la liste.
- `onLang(fn)` appelle immédiatement `fn` si une langue est déjà disponible. À la désinstallation, appeler la fonction `un()` renvoyée.
- `setLang(code)` met à jour la langue actuelle et en notifie les abonnés. Redéfinir la même langue ne déclenche aucune mise à jour.

## Textes des composants

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` doit être traité par le compilateur WebC. Les paramètres du rappel correspondent aux clés de la langue source du composant `_.nt`. À la désinstallation, appeler `un()`. En temps d'exécution, les anciennes requêtes renvoyées avant le changement de langue ou après la désinstallation sont ignorées. Si la requête en cours échoue, le texte déjà affiché est conservé, l'erreur est affichée dans la console et le cache défaillant est supprimé. La langue pourra être rechargée lors de la prochaine requête. Les composants installés directement ou importés depuis un CDN sont déjà compilés.

## Méthodes de chargement

- Pour tout le site, utiliser `setPacks(prefix, hash_li)` ; l'ordre de `hash_li` correspond à celui de la liste des langues. `setProdLoad(load)` enregistre un chargeur personnalisé : `load(code)` renvoie une Promise qui se résout en un tableau bidimensionnel classé par numéro de composant, chaque composant contenant ses entrées dans l'ordre de compilation. Une réinscription vide le cache des paquets linguistiques de tout le site.
- `langWait(code)` précharge le paquet linguistique de tout le site. Il lit le cache selon les résultats de correspondance linguistique et lève une erreur en cas d'échec de chargement. En mode développement, importer `devWait(comp_key, code)` depuis `$i18n/dev.js` pour précharger le dictionnaire d'un composant individuel.
- `i18nReg(comp_id, apply)` s'abonne au dictionnaire de tout le site ; `i18nComp(meta_url, source, lang_li, base_rel, apply)` s'abonne au dictionnaire d'un composant autonome ; `i18nDemo(source, lang_li, prefix, hash_li, apply)` s'abonne au dictionnaire de la démo en ligne. Les trois renvoient une fonction de nettoyage ; `apply` reçoit le tableau ou l'objet d'entrées correspondant au composant.
- `@webc.site/ui/$i18n/dev.js` exporte également `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` et `devWatch(path, refresh = i18nDevDrop)`. `devWatch` renvoie une fonction d'arrêt qui ferme automatiquement le flux d'événements lorsque la page est masquée. Le code source des composants utilise uniformément `$i18n` ; le compilateur de développement sélectionne automatiquement le point d'entrée de développement, tandis que les versions téléchargeables et CDN n'incluent pas la logique de mise à jour à chaud.
