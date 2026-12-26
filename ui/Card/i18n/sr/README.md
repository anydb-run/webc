# Глатке матиране стаклене картице и листе

Полупрозиране стаклене картице за линкове/радње и адаптивне мрежасте листе; приликом задржавања курсора са десне стране појављује се танка стрелица, подржано је и истакнуто активацијско стање.

## Кључне тачке прикључивања

Позовите `Card(dom)` за монтирање, а затим `init(item_li, index?)` за приказ обичних веза — тада прегледач сам обавља прелазак. Када се проследи `onPick(item, index)`, кликом се најпре мења означени елемент, а затим се изворни елемент и индекс предају повратној функцији; навигацију тада обрађује апликација. Користите `setActive(-1)` за уклањање истакнућа, а при напуштању странице позовите `unmount()`.

## Пример употребе

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Компонента за копирање једним кликом', '/Copy']], 0)
```

## Параметри и извоз

- `Card(dom, onPick?)` враћа `[init, setActive, unmount]`. Сваки елемент има облик `[name, brief, href?]`. Када се код `init` изостави индекс, задржава се тренутно важећа позиција избора.
- Именовано се извози `cardOne(dom, name, brief, href, onTap)`: монтира једну картицу и враћа `unmount()`
- `.Card > .Name` — horizontalni fleksibilni raspored sa prelomom, omogućava paralelan prikaz oznaka statusa pored naslova
- `.Card.Draft`：varijanta za stanje nacrta, sa isprekidanim tankim rubom boje ambre i svetlom toplom staklastom pozadinom; služi za razlikovanje nepublikovanih stavki u režimu razvoja
