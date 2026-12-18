# پیمایش فهرست و چارچوب مقاله

مؤلفهٔ چارچوب شناور در سمت راست، مبتنی بر ترکیب `Menu` و `scrollSpy`؛ از اسکن خودکار عناوین دارای `id` درون حاوی مقاله، برجسته‌سازی هم‌گام با اسکرول، و هیدراسیون مستقیم فهرست استاتیک SSG پشتیبانی می‌کند.

## نمونهٔ استفاده

```js
import Toc, { tocHydrate } from './ui/Toc/_.js'
import { spyScan } from './ui/scrollSpy/_.js'

// رندر و اسکن خودکار در CSR
const [setSource, setTitle, unmount] = Toc(aside, 'فهرست', spyScan(article_el))

// هیدراسیون استاتیک SSG
const unHydrate = tocHydrate(document.querySelector('.Toc'))
```

## پارامترها و خروجی‌ها

- خروجی پیش‌فرض، تابع `Toc(dom, title, src, scroll_view = window, offset = 110)` است: `src` به‌صورت ثابت آرایه‌ای به شکل `[[id, label, level, el?], ...]` است که با خروجی `spyScan` مطابقت دارد و `[setSource, setTitle, unmount]` را برمی‌گرداند؛ در صورت نیاز به اسکن از یک کانتینر، ابتدا `spyScan(container)` را فراخوانی کنید.
- خروجی نام‌گذاری‌شده `tocHydrate(root, scroll_view = window, offset = 110)` است: گره‌های استاتیکِ رندرشدهٔ `.Menu.Toc` را مدیریت کرده و برجسته‌سازی اسکرول را به آن‌ها متصل می‌کند و تابع حذف‌بارگذاری را برمی‌گرداند
