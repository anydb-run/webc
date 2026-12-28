# Conteneur d'affichage de code en clair et copie en un clic

Blocs de code et boîtes de commandes sur une seule ligne au style glassmorphism légèrement dégradé, intégrant un bouton de copie avec icône `Copy`.

## Points clés d'intégration

Lorsque vous n'affichez qu'un seul bloc de texte, utilisez `Code(dom, text)`. L'indicateur de langue et les modes en ligne peuvent être omis. Lorsque la commande change, appelez directement `setText(next)` ; le bouton de copie lira le contenu mis à jour. Pour supprimer un bloc de code, appelez `unmount()` afin de nettoyer également l'interaction de copie.

## Exemples d'utilisation

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `text` : chaîne de code initiale, mise à jour sur place ultérieurement via `setText(text)`
- `lang` : identifiant de langue optionnel
- `inline` : active le mode de commande compact sur une seule ligne, par défaut `false`
- Retourne `[setText, unmount]` : fonction de mise à jour du contenu et fonction de nettoyage lors du démontage
- Lorsqu'un nœud de code existe déjà, utilisez l'export nommé `codeCopy(root, code)` pour ajouter un bouton de copie au conteneur. L'appel de la fonction de nettoyage renvoyée permet de supprimer le bouton tout en conservant le code d'origine.
