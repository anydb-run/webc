# Vrstica zavihkov s kratkim podčrtajem

Izvedite `webc add TabLine`. Primerno za preklop med več pogledi v istem območju, na primer med »Zadnje brano« in »Moje priljubljene«. Trenutni zavihek je označen s temnim besedilom in kratkim podčrtajem. Če potrebujete lastno vsebino ali shranjevanje izbire, uporabite [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Zgodovina branja', ['Zadnje brano', 'Moje priljubljene'])
```

- `TabLine(dom, value_li, active_val, onChange)` zavihke namesti po vrstnem redu; vrednosti so lahko številke ali nizi. Začetno vsebino mora stran prikazati sama.
- `init(title, label_li)` hkrati nastavi dostopno ime vrstice zavihkov in besedilo posameznih zavihkov. Ob preklopu jezika jo znova pokličite, pri čemer se ohranita izbrani zavihek in fokus.
- Zavihke preklopite s klikom ali s smermi levo in desno; tipki `Home` in `End` vas premaknejo na začetek oziroma konec. Ob spremembi izbrane vrednosti se pokliče `onChange(value, keyboard)`; vrnjene vrednosti ni treba. `keyboard` označuje preklop s smermi ali s tipkama za začetek in konec, kar je priročno za obnovitev fokusa po ponovnem ustvarjanju obrazca.
- `setVal('saved')` zavihek preklopi na zahtevo, `setVal('saved', false)` pa sinhronizira le stanje izbire. Pred zapustitvijo strani pokličite `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) združuje to komponento s [DropChoice](https://webc.site/zh/ui/DropChoice). Prijava z geslom za mobilne naprave in prijava po SMS-u uporabljata isti zavihek, spustni meni pa označi trenutni način prijave.
