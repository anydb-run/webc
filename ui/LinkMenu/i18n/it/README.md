# Menu dei link esterni nella barra superiore

Raggruppa la piattaforma di hosting del codice, gli account social o altri link esterni in un unico pulsante. Ogni link si apre in una nuova scheda; è inoltre possibile copiarne l'indirizzo tramite il menu contestuale del browser.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` mostra i link nell'ordine fornito. Ogni elemento è una coppia `[nome_chiave, indirizzo]`; si prega di fornire indirizzi HTTP o HTTPS attendibili.
- Se la lista è vuota, il pulsante non viene visualizzato. In caso di un solo elemento, il clic sull'icona apre direttamente il link. Con più elementi, il clic sul pulsante o l'uso dei tasti freccia su/giù espande il menu; si seleziona poi con i tasti freccia e si apre con Invio. Premendo Esc il menu si richiude e il focus torna al pulsante.
- `github` e `atomgit` includono di default l'icona e il nome della piattaforma. Le altre chiavi mostrano di default l'icona del collegamento e il nome della chiave. Il nome della chiave funge anche da classe CSS del link; è possibile impostare `--link-icon: url('./svg/bsky.svg')` mediante `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Nel callback `$i18n` è possibile chiamare `init(nome_menu, elenco_nomi_link)` per aggiornare i nomi nell'ordine originale mantenendo il focus. Se l'elenco dei nomi viene omesso, vengono usati i nomi predefiniti. In caso di un unico link, il primo elemento dell'elenco è usato come nome del pulsante.
- `unmount()` richiude il menu e rimuove i nodi e i listener; può essere chiamato in modo ripetuto.
