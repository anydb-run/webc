# Timeline navigation ng mga date card na nakagroup ayon sa taon

Listahan ng mga date card na naka-grupo ayon sa taon para sa listahan ng blog post at version log; sa desktop, isang sticky sidebar ito, habang sa narrow screen (`<= 860px`) ay nagiging ordinaryong listahan na kasing-lapad ng page. Sinusuportahan ang CSR rendering at SSG static hydration.

## Mga Pangunahing Punto ng Integrasyon

Ang timeline ay gumagamit ng grouped list bilang data source. Kapag ipinasa ang `onPick(href, name)`, ang app ang maghahandle ng pag-redirect. Sabay na ina-update ng `init(title, group_li)` ang title, mga year group, at total. Ang `setActive(indexOrHref)` ay nag-uupdate lang ng kasalukuyang item. Para sa static page, tawagin lang ang `timelineHydrate(root)` para pamahalaan ang tag filtering.

## Halimbawa ng paggamit

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Release ng Engine', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Progresibong hydration ng static DOM (pag-mount ng tag dropdown filter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Mga parameter at export

- Ang `Timeline(dom, onPick = null, extraRender = null)` ay nagbabalik ng `[init, setActive, unmount]`.
- Ang `init(title, group_li)` ay nag-uupdate ng title, mga grupo, at bilang. Ang bawat grupo ay `[taon, listahan ng artikulo]`, at ang bawat artikulo ay `[pamagat, petsa, link, naka-select, ISO na petsa]`; default na empty string ang link, default na false ang selected, at kapag hindi ibinigay ang ISO date, gagamitin ang nakikitang date text.
- Ang `setActive(indexOrHref)` ay nag-uupdate ng kasalukuyang item ayon sa zero-based na index o link address. Kapag ipinasa ang `onPick(href, name)`, pipigilan ng pag-click sa card ang native na pag-redirect at magca-callback; pagkatapos bumalik ang callback, ang app ang magdedesisyon sa navigation.
- Ang `extraRender(act)` ay tumatanggap ng action area node sa unang pag-mount, maaaring magdagdag ng button o component at nagbabalik ng cleanup function.
- Named export na `timelineHydrate(root)`: ini-hydrate ang SSR-direct na `.TagFilter` dropdown papuntang `ui/TagFilter`, itinatago ang mga hindi tugmang card at walang laman na year ayon sa card na `data-tag`, at nagbabalik ng unmount function.
