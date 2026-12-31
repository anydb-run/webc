# Global na search component para sa command panel

Bilog na frosted-glass na search button kasama ang pop-up na panel ng filter, sumusuport sa shortcut na `/` at `Cmd+K`, awtomatikong pag-update ng search data source nang walang refresh kapag nagbago ang wika, pili gamit ang up/down key ng keyboard, at adaptive layout para sa soft keyboard sa mobile.

## Mga Pangunahing Punto sa Pagkakabit

Buksin ang panel para magsimula sa pag-iinput. Sabay-sabay na ina-load ng component ang search list module at ang data; habang naghihintay, ipinapakita ang `Load`, at maaaring subukang muli kung nabigo. Kapag napili ang isang resulta, tatanggapin ng `onPick(item)` ang kumpletong entry, at sa application ang magpapasya kung paano mag-navigate. Kung isang beses lang gusto mong buksan ang panel, tawagin ang `searchOpen` at i-save ang close function na ibinabalik nito.

## Halimbawa ng paggamit

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

Kung galing sa dictionary ng component ang data, maaaring direkta itong i-initialize sa loob ng dictionary callback. Kapag nagbago ang wika, tawagin muli ang `init`; ire-refresh ng bukas na panel ang mga resulta gamit ang bagong listahan, na pinapanatili ang search term.

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

Kapag isinasara ang page, tawagin muna ang `un_i18n()` para itanggal ang external subscription, pagkatapos ay tawagin ang `unmount()` para isara ang panel at i-release ang shortcut key.

## Mga parameter at export

- Tawagin ang `Search(dom, pop_dom, onPick?)` para i-mount ang search button at shortcut key, at nagbabalik ng `[init, unmount]`. Gamitin ang `init(sourceGet)` para itakda o palitan ang load function.
- Named export na `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)`: direktang nagpapakita ng search panel at nagbabalik ng close function.
- Tinatanggap ng `sourceGet(lang, signal)` ang language code at isang opsyonal na cancellation signal, at nagbabalik ng array ng mga entry o isang Promise na magre-resolve sa array na iyon. Ang bawat entry ay `[name, brief, href?]`, na kumakatawan sa pangalan, buod, at opsyonal na link. Kung walang resulta, magbabalik ito ng `[]`. Kapag nagpalit ng wika, pinalitan ang data source, o isinara ang panel, ititigil ang lumang signal; hindi papalitan ng mga huling dumating na resulta ang bagong listahan.
- Tinatanggap ng `onPick(item)` ang napiling kumpletong entry, at hindi kailangan ng return value. Agad na isasara ng component ang panel pagkatapos nitong tawagin.
