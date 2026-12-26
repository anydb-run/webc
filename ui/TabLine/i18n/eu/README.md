# Azpimarra laburreko tab-lerroa

Exekuta `webc add TabLine`. Area berean ikuspegi askoren artean aldatzeko egokia da, adibidez 「Orain irakurriak」 eta 「Nire gogokoak」. Uneko tab-a testu ilunarekin eta azpimarra laburrekin adierazten da. Barne eduki-panela behar duzunean edo aukerak gordetzeko [Tab](https://webc.site/zh/ui/Tab) erabil dezakezu.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Irakunderaren erregistroa', ['Orain irakurriak', 'Nire gogokoak'])
```

- `TabLine(dom, value_li, active_val, onChange)` ordenan muntatzen ditu tabak; balioa zenbakiak edo kateak izan daitezke. Orriak hasierako edukia berak renderizatzen du.
- `init(title, label_li)` tab-lerroaren osasunerako izena eta elementu bakoitzaren testua aldi berean ezartzen ditu. Hizkuntza aldatzean deitu berriro; aukeratutako elementua eta foka mantentzen dira.
- Sakatu edo ezker-eskuin tarteak erabili tabak aldatzeko; `Home` eta `End` hasiera eta bukaerara joateko. Aukeratutako balioa aldatzean deitu `onChange(value, keyboard)`; itzulketa ez da beharrezkoa. `keyboard` adierazten du tarte- edo hasiera/bukaera-tekla bidez aldatu dela; formularioa berriko eraikitzean fokua berreskuratzeko egokia da.
- `setVal('saved')` aktiboki aldatzeko, `setVal('saved', false)` aukeratze-egoera sinkronizatzeko soilik. Orritik irtetean deitu `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) osagai hau [DropChoice](https://webc.site/zh/ui/DropChoice)-kin konbinatzen du. Telefonoaren pasahitza eta SMS bidezko sarrera tab berean partekatzen dute; menu deskorriak uneko modua adierazten du.
