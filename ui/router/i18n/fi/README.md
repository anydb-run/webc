# Asiakkaan JSON-incrementaali-reititin puhtaan taulukkoprotokollan perusteella

Kaappaa saman lähteen sisäiset linkit ja toteuttaa sivun vaihtamisen ilman uudelleenlatausta puhtaiden taulukkoaineistojen lataamisella. Tukeaa samanaikaista peruuttamista, työmuistin välimuistia, hover-predellausta, vieritysposition muistia, 404-sivun paikallista vaihtoa ja latausprosessin koukkuja.

## Käyttöesimerkki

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

## Parametrit ja palautukset

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Alustaa reitittimen ja palauttaa `[go, curState, cacheClear, unmount]`
- Valinnaiset asetukset: `main` (pääkonteineri tai valitsin, oletuksena `main.SiteMain`), `skip_li` (ohitettavat etuliitteet), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Tilakoodit: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Reitittuplen indeksit: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Palautustuplen indeksit: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
