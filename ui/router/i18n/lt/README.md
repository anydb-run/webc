# Kliento JSON inkrementinis maršrutizatorius, grindžiamas grynųjų masyvų protokolu

Perima tos pačios svetainės nuorodas ir, įkeliant grynųjų masyvų duomenis, įgyvendina puslapių perjungimą be atnaujinimo. Palaiko lygiagretų atšaukimą, atminties talpyklą, išankstinį įkėlimą užvedus pelę, slinkimo padėties išsaugojimą, 404 perjungimą vietoje ir įkėlimo progreso kabliukus.

## Naudojimo pavyzdys

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Parametrai ir eksportai

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicijuoja maršrutizatorių ir grąžina `[go, curState, cacheClear, unmount]`
- Pasirenkami konfigūracijos parametrai: `main`（pagrindinis konteineris arba selektorius, pagal nutylėjimą `main.SiteMain`）, `skip_li`（praleisti priešdėlius）, `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Būsenos kodai: `RT_OK`（`0`）, `RT_NOT_FOUND`（`1`）, `RT_NET_ERR`（`2`）
- Maršruto tuple indeksai: `R_LANG`（`0`）, `R_OUT`（`1`）, `R_HASH`（`2`）, `R_CANON`（`3`）
- Grąžinamojo tuple indeksai: `RT_GO`（`0`）, `RT_CUR`（`1`）, `RT_CLEAR`（`2`）, `RT_UNMOUNT`（`3`）
