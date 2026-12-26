# Synchronisation bidirectionnelle entre le stockage local et l'état de la page

Dans le navigateur, liez des chaînes de caractères à des noms de touches. Réutilisez [store](https://webc.site/zh/ui/store) pour lire et écrire dans localStorage, [rx](https://webc.site/zh/ui/rx) pour synchroniser les instances de la même page, ainsi que [dom](https://webc.site/zh/ui/dom) pour partager l'écoute du storage entre les onglets.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` prend un nom de clé non vide et une fonction de mise à jour. Lors de la première liaison, `apply(value)` est immédiatement appelé. Si aucune donnée n'est enregistrée ou si le stockage n'est pas disponible, une chaîne vide est transmise.
- `save(value)` écrit la chaîne et notifie les autres liaisons portant le même nom, sans réécrire sur l'origine de l'appel. Aucune notification n'est envoyée en cas de valeur identique. Lors d'une modification ou d'une suppression d'enregistrement entre onglets, la clé est relue.
- Utilisez des noms de clés différents pour des champs distincts. Même lorsque le stockage n'est pas disponible, les instances déjà montées sur la page actuelle peuvent rester synchronisées.
- `unbind()` annule la liaison et désactive la fonction d'écriture renvoyée lors de cet appel. Elle peut être invoquée plusieurs fois.
