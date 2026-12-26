# Ikono-botoen barra adaptatiboa

Exekutu `webc add DropBar`. Botoen barrak ikono biribil batzuen ilara erakusten du, ordenan. Espazioa eskasa denean, azken posizioan triangelu-botoi bat agertzen da; sakatzean [DropGrid](https://webc.site/zh/ui/DropGrid) zabaltzen da. Ontzia zabalago bihurtzean, botoi gehiago itzultzen dira ilarara.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Sartzeko beste modu batzuk', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` ontzia, `[deitura, ikonoaren klase-izena]` zerrenda eta botoen barraren estilo-klase aukerakoa hartzen ditu. Ikonoen estiloak, hala nola `.Google > .Ico`, ilaran zein panelean aplikatzen dira.
- `init(title, label_li, aria_li?)` zabaltze-botoiaren irakurketa-izena, panelaren testua eta, aukeran, ilarako botoien irakurketa-testua ezartzen ditu. Hirugarren parametroa falta denean, panelaren testua berrerabiltzen da.
- `unmount()` tamaina-entzunketa desaktibatzen du, puzgarria ixten du eta botoia kentzen du.
