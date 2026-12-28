# Sélecteur de pays ou de régions avec recherche

Dépliez la liste pour sélectionner directement, ou saisissez le nom dans la langue actuelle, le nom anglais, le code régional à deux lettres ou l'indicatif téléphonique pour filtrer. Utilisez les touches directionnelles et Entrée pour confirmer, et Échap pour annuler. Le champ de saisie affiche le nom localisé, et le rappel renvoie le code régional stable à deux lettres.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` déduit la région initiale par défaut en fonction de la langue de l'interface. Lors d'un changement de langue, les options et le terme de recherche en cours de saisie sont conservés.
- `input` est un champ de saisie natif. `getVal()` renvoie le code régional confirmé. `isEditing()` indique qu'une recherche est en cours.
- `setVal(code, notify = false)` met à jour la sélection sans déclencher le rappel par défaut. `unmount()` libère le nœud, les écouteurs et l'abonnement à la langue.
- Le sélecteur réutilise l'interaction clavier et la barre de défilement virtuel de [SelectSearch](https://webc.site/zh/ui/SelectSearch). Il partage les données [country](https://webc.site/zh/ui/country) avec [InputPhone](https://webc.site/zh/ui/InputPhone). Une région ne s'affiche qu'une seule fois ; les régions partageant le même indicatif peuvent être sélectionnées séparément.
