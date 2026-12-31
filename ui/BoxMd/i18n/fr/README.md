# Lire du Markdown dans une fenêtre contextuelle

Exécutez `webc add BoxMd` pour afficher les conditions d'utilisation, la documentation d'aide et les pages d'explication. Transmettez l'adresse du fichier Markdown lors de l'appel.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` réutilise [Box](https://webc.site/zh/ui/Box) et [Md](https://webc.site/zh/ui/Md). Par défaut, il est monté sur le nœud racine de la page ; à sa fermeture, le focus est restauré. `await BoxMd(url)` renvoie `false`. La fenêtre contextuelle sert uniquement à la lecture ; sa fermeture n'enregistre aucun consentement.

- Le composant émet une requête `GET` vers l'adresse du document ; en cas de succès côté serveur, le texte Markdown est renvoyé directement. Le composant lit le corps via `Response.text()` ; une erreur réseau ou une réponse non 2xx affiche un bouton de réessai.
- `$LANG` dans l'adresse est remplacé par la langue courante, par exemple `/legal/zh/terms.md`. Un changement de langue dans la fenêtre contextuelle déclenche un rechargement ; les requêtes antérieures sont interrompues.
- Le titre de premier niveau de la première ligne du document s'affiche au-dessus du corps du texte. Les liens relatifs et les images sont résolus par rapport au répertoire du document.
- La fenêtre contextuelle occupe au plus 76 % de la hauteur de la fenêtre d'affichage, et la zone de défilement du texte au plus 68 %. Les documents courts se réduisent selon leur contenu ; les documents longs défilent via la barre de défilement virtuelle de [Scroll](https://webc.site/zh/ui/Scroll), qui prend en charge le glisser-déposer, la molette et le toucher.
- À l'ouverture de la fenêtre contextuelle, [Load](https://webc.site/zh/ui/Load) s'affiche immédiatement, tandis que le document est demandé et que les composants de rendu et de défilement sont chargés au besoin. En cas d'échec, un réessai est possible. La touche `Esc` ne ferme que la fenêtre contextuelle la plus au premier plan. Pour une fermeture manuelle, utilisez l'export nommé `mdDialog(url, dom?)` qui renvoie `[result, close]`. Appelez `close()` pour fermer la fenêtre et `await result` pour en attendre la fin.
