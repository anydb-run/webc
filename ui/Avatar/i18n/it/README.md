# Avatar circolare

Eseguire `webc add Avatar`. L'avatar viene visualizzato nell'elenco degli account o nel profilo, con l'immagine ritagliata in cerchio a partire dal centro.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` monta l'immagine e restituisce una funzione di smontaggio. Se accanto all'immagine è già presente un nickname, il testo alternativo viene omesso.
- Se non è specificato alcun indirizzo per l'avatar, non è necessario montarlo. In caso di fallimento del caricamento dell'immagine, il componente si rimuove autonomamente, senza mostrare alcuna iniziale, immagine segnaposto o icona di immagine non caricata.
- Per gli avatar statici è possibile utilizzare l'esportazione nominata `avatarClass(dom, cls, alt?)`. Impostare `background-image: url('./svg/sunset.svg')` per `.Avatar.Sunset` e chiamare `avatarClass(host, 'Sunset', 'Mira')` per utilizzarlo. Anche in questo caso, il valore restituito è una funzione di smontaggio.
- Il diametro predefinito è di 40 pixel; è possibile regolarlo impostando `--avatar-size` sul contenitore. Al momento di lasciare la pagina, chiamare `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) utilizza l'indirizzo opzionale dell'avatar presente nell'elenco degli account. L'avatar si trova alla fine della riga dell'account. Per gli account disconnessi, all'avatar viene applicato un filtro in scala di grigi, mentre per gli altri account vengono mantenuti i colori originali.
