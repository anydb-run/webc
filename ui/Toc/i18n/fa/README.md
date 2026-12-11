# پیمایش فهرست و چارچوب مقاله

مؤلفهٔ چارچوب شناور در سمت راست، مبتنی بر ترکیب `Menu` و `scrollSpy`؛ از اسکن خودکار عناوین دارای `id` درون حاوی مقاله، برجسته‌سازی هم‌گام با اسکرول، و هیدراسیون مستقیم فهرست استاتیک SSG پشتیبانی می‌کند.

## نمونهٔ استفاده

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'

// رندر و اسکن خودکار در CSR
const [setSource, setTitle, unmount] = Toc(aside, 'فهرست', article_el)

// هیدراسیون استاتیک SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پارامترها و خروجی‌ها

- خروجی پیش‌فرض `Toc(dom, title, src, scroll_view = window, offset = 110)` است: `src` می‌تواند یک عنصر حاوی یا `[[label, id, level], ...]` باشد و `[setSource, setTitle, unmount]` را برمی‌گرداند
- خروجی نام‌گذاری‌شده `tocHydrate(root, scroll_view = window, offset = 110)` است: گره‌های استاتیکِ رندرشدهٔ `.Menu.Toc` را مدیریت کرده و برجسته‌سازی اسکرول را به آن‌ها متصل می‌کند و تابع حذف‌بارگذاری را برمی‌گرداند
