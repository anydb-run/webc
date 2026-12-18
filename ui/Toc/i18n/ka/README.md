# სტატიის შინაარსის ორიენტაციის ნავიგაცია

`Menu`-სა და `scrollSpy`-ის კომბინაციაზე დაფუძნებული მარჯვნივ მცურავი შინაარსის კომპონენტი, რომელიც ავტომატურად სკანირებს სტატიის კონტეინერში `id`-იანი სათაურებს, ახდენს მათ გამოსაკვეთად მონიშვნას სქროლისას და უზრუნველყოფს SSG-ის სტატიკური კატალოგის პირდაპირ ჰიდრატაციას。

## გამოყენების მაგალითი

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// CSR-ის ავტომატური სკანირება და გამოსახულება
const [setSource, setTitle, unmount] = Toc(aside, 'ნუსხა', spyScan(article_el))

// SSG-ის სტატიკური ჰიდრატაცია
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## პარამეტრები და ექსპორტები

- ნაგულისხმევად ექსპორტდება `Toc(dom, title, src, scroll_view = window, offset = 110)`: `src` მყარად არის `[[id, label, level, el?], ...]` მასივი, რომელიც `spyScan`-ის გამოსახსნელს ემთხვევა და `[setSource, setTitle, unmount]`-ს დააბრუნებს; თუ კონტეინერის სკანირებაა საჭირო, ჯერ გამოიძახე `spyScan(container)`
- დასახელებული ექსპორტი `tocHydrate(root, scroll_view = window, offset = 110)`：აიღებს სტატიკურად გამოსახულ `.Menu.Toc` კვანძს და დააბამს მას სქროლისას გამოსაკვეთ მონიშვნას; აბრუნებს გაუქმების ფუნქციას
