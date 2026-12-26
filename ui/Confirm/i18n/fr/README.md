# Attendre la confirmation de l'utilisateur avant d'exécuter l'opération

Applicable aux opérations nécessitant une confirmation supplémentaire, comme l'actualisation d'un jeton ou la suppression d'un enregistrement. Cliquer sur « Confirmer » renvoie `true` ; annuler, appuyer sur Échap, cliquer sur la superposition ou sur le bouton de fermeture en bas renvoie `false`. Une fois la fenêtre modale fermée et le focus d'origine restauré, l'appelant décide s'il doit lancer la requête.

```js
if (await Confirm('Actualiser le jeton ?')) await refresh()
```

## Nommer les boutons selon l'opération

```js
const accepted = await Confirm(
  'Supprimer le jeton ?',
  'Irréversible après suppression. Les applications associées perdront leur accès.',
  'Supprimer le jeton',
  'Conserver'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` renvoie un `Promise<boolean>`. Le titre est obligatoire ; le descriptif est masqué par défaut et les boutons affichent « Confirmer » et « Annuler » par défaut.
- Tous les textes sont affichés en texte brut. À l'ouverture, le focus est sur le bouton d'annulation. Appuyez sur Tab pour passer d'un bouton à l'autre, puis sur Entrée ou Espace pour exécuter l'opération en cours.
- Chaque appel attend de manière indépendante. En cas d'empilement, Échap n'annule que la fenêtre la plus haute.

## Mettre à jour le texte et fermer prématurément

```js
const [result, init, close] = confirmOpen('Supprimer le jeton ?')
init('Supprimer le jeton ?', 'Irréversible après suppression.', 'Supprimer', 'Conserver')
```

- Dans le rappel `$i18n` de la page, appelez `init(title, detail?, accept?, cancel?)` pour mettre à jour le texte sur place tout en conservant le focus. Les libellés par défaut des boutons sont mis à jour selon la langue.
- Au déchargement de la page, appelez `close()` pour annuler uniquement cette confirmation ; les appels répétés n'ont aucun effet. La valeur renvoyée par `await result` est identique à celle de `await Confirm(...)`.
- Lors de la personnalisation de la disposition [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` renvoie `[init, unmount]`. Un clic sur un bouton appelle `done(true)` ou `done(false)` ; la
