# Kitufe cha Kurudi cha Duaraduru chenye Kioo cha Ukungu

Kitufe cha kurudi cha duaraduru chenye kioo cha ukungu, chenye vipimo vinavyolingana na vitufe vya zana vya jumla, kinaunga mkono urukiaji wa viungo na callback zilizobinafsishwa za kubofya.

## Pointi Muhimu za Kuunganisha

Unahitaji tu kutuma `Back(dom, href)` unapotaka kiungo pekee. Unapotaka router, tumia pia `onTap(event)`; kijenzi kitazuia kuingia kwa kawaida cha kiungo, na callback ndiyo itakayoamua kitakachoelea. Kwa vitufe tupu, tumia anwani tupu. Unapoelekeza navigesheni, ita utendaji wa kuondoa uliorudishwa.

## Mfano wa Matumizi

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Vigezo na Thamani Zinazorudishwa

- `dom`: nodi mwenyeji ya kupachikia
- `href`: anwani ya kiungo cha kurukia, chaguo-msingi ni `'/'`; ikipewa mstari mtupu, hutayarishwa kama kitufe kinachoweza kubofywa
- `onTap(e)`: callback ya kubofya ya hiari
- Thamani inayorudishwa: `unmount()`, utendaji wa usafishaji unaondoa nodi na kufuta usajili wa matukio na lugha
