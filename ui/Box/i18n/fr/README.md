# Fenêtre modale (prend en charge le masque, le bouton de fermeture et la fermeture via la touche Échap)

La fenêtre contextuelle s'affiche au centre et le contenu de la carte peut être personnalisé. Cliquez sur le bouton de fermeture circulaire situé sous la carte ou sur le masque pour la fermer. Lorsque plusieurs fenêtres contextuelles sont superposées, la touche `Esc` ne ferme que la plus au-dessus.

## Cartes intégrées

Appelez `boxCard(cls?)` pour créer une carte partageant la même apparence que les fenêtres contextuelles. Insérez-la dans la page avec `$add(dom, card)` ; le contenu est monté par l'appelant. Les cartes intégrées ne disposent ni de masque, ni de bouton de fermeture, ni d'écoute du clavier, ce qui les rend adaptées à l'aperçu de formulaires.

## Fenêtres contextuelles préliées

- [Confirm](https://webc.site/zh/ui/Confirm) permet d'attendre la confirmation de l'utilisateur via `await Confirm(标题, 说明)`.
- [BoxMd](https://webc.site/zh/ui/BoxMd) affiche un document Markdown via `await BoxMd(url)`.
- [Auth](https://webc.site/zh/ui/Auth) initialise la gestion des comptes et, après avoir enregistré les méthodes d'inscription et de connexion nécessaires, appelle directement `await authOpen()`.
- [Captcha](https://webc.site/zh/ui/Captcha) utilise `const [, open] = init(load, submit)`, puis appelle `await open()`.
- [I18n](https://webc.site/zh/ui/I18n) et [Search](https://webc.site/zh/ui/Search) fournissent respectivement `i18nOpen` et `searchOpen` ; leur appel renvoie une fonction de fermeture manuelle.

## Attendre l'action de l'utilisateur

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = 'Confirmer'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

L'appel à `boxOpen(render, cls, signal?, dom?)` déclenche `done()` pour indiquer une validation et renvoie `true`. Le masque, le bouton de fermeture, la touche Esc ou un signal d'annulation renvoient tous `false`. Lors de la fermeture, le contenu est d'abord désinstallé, le focus d'origine est restauré, puis l'attente se termine.

## Gérer les fenêtres contextuelles et leurs résultats

- `boxDialog(render, cls, dom?)` renvoie `[result, close]`. Appelez `done(value)` pour terminer et renvoyer le résultat métier ; si vous appelez `close()` pour fermer, `await result` renvoie `false`.
- `boxScope(dialog)` renvoie `[open, dismiss]`. Utilisez `await open(...args)` pour attendre le résultat. Lors de la désinstallation de la page concernée, appelez `dismiss()` pour fermer uniquement les fenêtres contextuelles ouvertes depuis cette page ; les opérations métier déjà soumises continuent leur exécution.

## Contrôle manuel de la fermeture

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'Contenu de l'invite')
  $add(card, title)
  return () => {}
})
```

## Description des paramètres

- L'export par défaut `Box(render, dom?, cls?, onClose?, closable?)` renvoie une fonction de fermeture manuelle `close()`.
- `render(card, boxClose)`：monte le contenu de la fenêtre modale et peut renvoyer une fonction de nettoyage
- `dom` : Conteneur de montage cible, utilise par défaut `$root()`
- cls : classe supplémentaire ajoutée au nœud racine `.Box` (par exemple, `Wide` pour une fenêtre pop-up large)
- onClose : rappel de notification après la fermeture de la fenêtre pop-up
- `closable` : indique si la fermeture par le masque, le bouton de fermeture ou la touche `Esc` est autorisée, par défaut `true`
