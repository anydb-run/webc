# Avancer et revenir au sein du même conteneur

À chaque ouverture d'une nouvelle page, les nœuds et les écouteurs de l'ancienne page sont d'abord nettoyés. Lors du retour, la fonction spécifiée est appelée pour reconstruire la page, sans mettre en cache les données de formulaires telles que les mots de passe ou les codes de vérification.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Détails' : 'Liste', 'Retour à la liste')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Voir les détails')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` monte une nouvelle page et renvoie `[header, un_li]`. Ajoutez la fonction de nettoyage de la page actuelle à `un_li`.
- Si un titre est nécessaire, appelez `header()` une fois. Mettez à jour le texte avec `init(title, backLabel)` ou insérez la barre d'onglets dans `head`. Appelez `setBack(fn)` pour modifier l'action de retour ; passez `undefined` pour masquer le bouton de retour.
- `nav.back()` a le même effet qu'un clic sur le bouton de retour. Pour quitter le conteneur, appelez `nav.unmount()`.
