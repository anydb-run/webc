# Adaptibong button bar ng icon

Patakbuhin ang `webc add DropBar`. Ipapakita ng button bar ang isang hilera ng mga bilog na icon ayon sa pagkakasunod-sunod. Kapag kulang ang espasyo, isang triangular na button ang lilitaw sa huling posisyon; i-click ito para i-expand ang [DropGrid](https://webc.site/zh/ui/DropGrid). Kapag lumapad na ang container, babalik sa hilera ang mas maraming button.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('Higit pang paraan ng pag-log in', ['Google', 'GitHub', 'Apple'])
```

- Tumatanggap ang `DropBar(dom, item_li, cls?)` ng container, isang listahan ng `[callback, icon-class-name]`, at isang opsyonal na style class para sa button bar. Ang mga icon style tulad ng `.Google > .Ico` ay naa-apply sa parehong hilera at panel.
- Itinatakda ng `init(title, label_li, aria_li?)` ang screen-reader label para sa expand button, ang teksto ng panel, at ang opsyonal na screen-reader label para sa mga button sa hilera. Kung lalaktawan ang ikatlong argumento, gagamitin muli ang teksto ng panel.
- Pinuputol ng `unmount()` ang size listener, isinasara ang pop-up layer, at inaalis ang mga button.
