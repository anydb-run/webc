# Мөлдір қалқымалы төбеге жабысатын навигациялық тақта

Мөлдір, шекарасыз екі жақты слотты навигация жолағы `Lg` макеттік токендері — `--w-max` және `--pad-x` арқылы төмендегі мазмұнмен солға және оңға тураланады, жылжыту контейнерімен бірге төмен сырғығанда автоматты түрде жиналып, жоғары сырғығанда қайта шығады және `rx.hook(true)` негізіндегі `[onNav, navEmit]` экспорттап, бүкіл беттің `--nav-top` сияқты сыртқы күйлермен байланысуына мүмкіндік береді.

## Қолдану мысалы

```js
import Nav, { navBind, navEmit, onNav } from './ui/Nav/_.js'

const [left, right, unmount] = Nav(scroll_inner, scroll_view)
navBind(header_el, window, navEmit)
const un_sync = onNav((hide) => document.documentElement.classList.toggle('NavHide', hide))
```

## Параметрлер және экспорттар

- Әдепкі экспорт `Nav(dom, scroll_view, onState)`: сол және оң жақ слоттарды және жылжыту кезінде көрсету/жасыру мониторингін орнатып, `[left, right, unmount]` қайтарады
- Атаулы экспорттар `navBind(root, scroll_view, onState)`, `onNav(fn)`, `navEmit(hide, floated)`: бар навигация түйіндерін байланыстырып, көрсету/жасыру күйі туралы хабарламаларды ортақ пайдаланады
