# Conteneur d'affichage de code en clair et copie en un clic

Blocs de code et boîtes de commandes sur une seule ligne au style glassmorphism légèrement dégradé, intégrant un bouton de copie avec icône `Copy`.

## Exemples d'utilisation

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Paramètres et valeurs de retour

- `dom` : nœud hôte de montage
- `textGet` : chaîne de code ou fonction de récupération renvoyant une chaîne `() => string`
- `lang` : identifiant de langue optionnel
- `inline` : active le mode de commande compact sur une seule ligne, par défaut `false`
- Retourne `[setText, unmount]` : fonction de mise à jour du contenu et fonction de nettoyage lors du démontage
