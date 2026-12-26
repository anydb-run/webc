# Liste déroulante à sélection unique prenant en charge la recherche par nom, code abrégé et alias

Saisissez des mots-clés pour filtrer les options. Utilisez les touches directionnelles et Entrée pour confirmer, ou cliquez avec la souris ou le doigt sur un écran tactile. Appuyez sur Échap pour annuler l'édition et restaurer l'option précédente. Lorsque le champ de saisie perd le focus, une correspondance exacte est automatiquement confirmée. La fenêtre flottante utilise [dropPanel](https://webc.site/zh/ui/dropPanel) pour son positionnement, et les listes longues réutilisent la barre de défilement virtuelle de [Scroll](https://webc.site/zh/ui/Scroll) ; sa hauteur s'ajuste automatiquement en fonction du contenu après filtrage.

```js
const city = SelectSearch(form)
city.init('Ville', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Aéroport', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` se monte à l'intérieur de `dom`. Lorsque l'utilisateur confirme une nouvelle option, `onChange(value)` est appelé. Par défaut, la fenêtre flottante a la même largeur que le champ de saisie ; vous pouvez également transmettre une ligne de formulaire composée comme élément d'alignement.
- `init(label, item_li, value?)` met à jour sur place l'étiquette et les options. Chaque élément est de la forme `[valeur_unique, nom, code_abrégé?, liste_aliases?]`. Tous les champs sont des chaînes de caractères, et la liste des alias est un tableau de chaînes. Le nom prend en charge la correspondance partielle, tandis que le code abrégé et les alias prennent en charge la correspondance par préfixe. Lorsqu'un code abrégé est défini, il s'affiche après sélection, tandis que le nom apparaît en surimpression.
- Si `value` est omis, la sélection actuelle est conservée ; si elle est invalide, la première option est sélectionnée. Une liste vide désactive le champ de saisie. Lors de la mise à jour de la liste, les mots-clés en cours de saisie sont conservés.
- `input` est un champ de saisie natif. `getVal()` renvoie la valeur confirmée ; si la liste est vide, une chaîne vide est renvoyée. `isEditing()` indique s'il existe une saisie non confirmée.
- `setVal(value, notify = false)` définit l'option ; par défaut, le rappel n'est pas déclenché. Les valeurs inexistantes sont ignorées.
- `unmount()` ferme la fenêtre flottante et nettoie les nœuds, les écouteurs et les abonnements linguistiques.
