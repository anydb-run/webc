# Vous pouvez saisir manuellement ou sélectionner une date, un mois et une année dans le calendrier

Choisissez la précision souhaitée. Utilisez `InputDate` pour la date de départ, `InputMonth` pour le mois de facturation et `InputYear` pour l'année d'obtention du diplôme. Les mois et les années ne complètent pas de jour ou de mois fictif.

```js
const departure = InputDate(form)
departure.init('Date de départ')
```

## Saisie et sélection

- Saisissez `20280229`, `2028/2/29` ou `2028-2-29`, puis appuyez sur Entrée ou quittez le champ de saisie : la valeur s'affichera uniformément au format `2028-02-29`. Les dates invalides sont conservées en l'état avec un message d'avertissement ; appuyez sur Échap pour restaurer la dernière valeur valide.
- Cliquez sur le calendrier à droite ou appuyez sur ↓ dans le champ de saisie pour le déployer. Cliquez sur l'année ou le mois en haut pour naviguer directement, et utilisez les boutons gauche/droite pour changer de page. Chaque semaine commence le lundi.
- Déplacez-vous entre les cases de dates avec les touches directionnelles, changez de page avec Page Up et Page Down, puis validez la sélection avec Entrée ou Espace. Appuyez sur Échap pour replier le calendrier ; la valeur sélectionnée n'est pas modifiée pendant la navigation.
- En bas, vous pouvez effacer la sélection ou choisir aujourd'hui, ce mois ou cette année selon la date locale de l'appareil.

## Précision et valeurs retournées

```js
const bill = InputMonth(form, onChange),
  graduation = InputYear(form)

bill.init('Mois de facturation')
bill.setVal('2026-06')
graduation.init('Année d\'obtention du diplôme')
graduation.setVal('2024')
```

- Le même module exporte par défaut `InputDate` ainsi que les exports nommés `InputMonth` et `InputYear`. Les trois points d'entrée acceptent un conteneur de montage et une fonction optionnelle `onChange(value)`.
- Les valeurs sont au format `YYYY-MM-DD`, `YYYY-MM` et `YYYY` respectivement, avec une plage d'années allant de 0001 à 9999. En cas d'effacement, la valeur est `''`. Une notification n'est déclenchée que lorsque la valeur valide soumise par l'utilisateur change.
- `init(label)` met à jour l'étiquette flottante. Elle peut être rappelée lors d'un changement de langue ; la saisie, la sélection et la position de navigation sont conservées.
- `setVal(text, notify = false)` écrit la valeur et en normalise le format. Retourne `true` en cas de succès, `false` en cas de valeur invalide (la valeur précédente est alors conservée). Passer `true` déclenche une notification en cas de changement de valeur.
- `getVal()` renvoie la dernière valeur valide soumise. `input` est le champ de saisie natif et permet de définir `name`, `required` et `disabled`. Pour lire la valeur brute non soumise, utilisez `input.value`.
- `unmount()` replie le calendrier et supprime les nœuds ainsi que les écouteurs d'événements.
