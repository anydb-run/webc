# Dûmeya vegerê ya dorpêj ya camê mat

Dûmeya vegerê ya dorpêj ya camê mat, bi taybetmendiyên dûmeyên amûrên giştî re lihevhatî ye; piştgirî dide derbasbûna girêdanê û vegera xwerûkirî ya tikeandinê.

## Xalên girêdanê

Dema girêdanê tenê `Back(dom, href)` bişîne. Dema ku bi router re tê girêdan, `onTap(event)` jî bişîne; pêkhate dê derbasbûna standard a girêdanê rawestîne û callback diyar bike ku ber bi ku ve were çûn. Ji bo bişkojka tenê, adresek vala bikar bîne. Dema navigasyon were rakirin, fonksiyona betalkirinê ya vegerandî bixebitîne.

## Mînakên bikaranînê

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametre û nirxên vegerê

- `dom`：girêdana mêvandar a ku tê veqetandin
- `href`：navnîşana girêdana derbasbûnê, bi awayê bingehîn `'/'` e; dema rêzikeke vala tê şandin, wekî dûmeyeke ku dikare were tikeandin tê nîşandan
- `onTap(e)`：vegera tikeandinê ya bijarte
- Nirxa vegerê：fonksiyona paqijkirinê ya `unmount()`, girêdanê radike û aboneyên bûyeran û zimanî berdidin
