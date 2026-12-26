# Goialdeko kanpoko esteken menua

Kodea alokatzeko plataformak, sare sozialetako kontuak edo bestelako kanpoko estekak botoi berean bildu. Esteka bakoitza fitxa berri batean irekitzen da, eta nabigatzailearen eskuineko botoiko menuaren bidez helbidea kopiatu daiteke.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` funtzioak estekak transmititutako ordenan erakusten ditu. Elementu bakoitza `[gako-izena, helbidea]` da; bidali HTTP edo HTTPS helbide fidagarriak.
- Zerrenda hutsa denean, ez da botoirik erakusten. Elementu bakarra dagoenean, ikonoa klik egitean esteka zuzenean irekitzen da. Elementu bat baino gehiago daudenean, botoia klik egin edo gora-beherako norabide-teklak erabili behar dira menua zabaltzeko; ondoren, norabide-teklekin hautatu eta Sartu tekla sakatu esteka irekitzeko. Sakatu Esc menua ixteko eta fokua botoira itzultzeko.
- `github` eta `atomgit` gakoek berez dakartzate ikonoa eta plataformaren izena. Gainerako gakoek, lehenetsiz, katearen ikonoa eta gakoaren izena erakusten dituzte. Gako-izena estekaren CSS klasea ere bada; `:is(.LinkMenu.bsky, .LinkMenu .bsky)` erabiliz, `--link-icon: url('./svg/bsky.svg')` ezar daiteke.
- `$i18n` itzulera-funtzioan `init(menuaren izena, esteken izen-zerrenda)` deitu daiteke, izenak jatorrizko ordenan eguneratu eta fokua mantenduz. Izen-zerrenda baztertzen bada, lehenetsitako izenak erabiltzen dira. Esteka bakarra dagoenean, zerrendako lehen elementua erabiltzen da botoiaren izen gisa.
- `unmount()` funtzioak menua ixten du, nodoa eta entzuleak kentzen ditu, eta behin eta berriz deitu daiteke.
