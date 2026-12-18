# Навигација по садржају чланка

Компонента садржаја која се креће десно, заснована на комбинацији `Menu` и `scrollSpy`; подржава аутоматско скенирање наслова са атрибутом `id` из контејнера чланка, синхронизовано истицање при скроловању, као и директну хидратацију статичког садржаја при SSG-у.

## Пример употребе

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR аутоматско скенирање и рендеровање
const [setSource, setTitle, unmount] = Toc(aside, 'Садржај', spyScan(article_el))

// SSG статичка хидратација
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## Параметри и извози

- Podrazumevano se izvozi `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` je uvek niz `[[id, label, level, el?], ...]`, identičan izlazu `spyScan`, a vraća se `[setSource, setTitle, unmount]`; ako treba skenirati kontejner, prvo pozovite `spyScan(container)`
- Именовани извоз `tocHydrate(root, scroll_view = window, offset = 110)`: преузима статички рендероване чворове `.Menu.Toc` и повезује их са истицањем при скроловању, враћајући функцију за уклањање
