# Urejanje enostavne vrstice na mestu

Primerno za kratka besedila, kot so uporabniška imena in vzdevki. S klikom na svinčnik ali dvoklikom trenutne vrednosti se polje za vnos nadomesti z vrstico za prikaz in izbere se izvirno besedilo. Za shranjevanje pritisnite Enter ali kliknite potrditveno kljukico, za preklic pa Esc ali kliknite znak za zapiranje. Če zapustite polje, se osnutek ohrani.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('uporabniško ime', 'To uporabniško ime je že zasedeno')
```

- `rename(value)` prejme besedilo, iz katerega so odstranjeni začetni in končni presledki. Ob uspešnem shranjevanju vrne `1`, ob zavrnitvi `0`, ob omrežni napaki pa neposredno sproži izjemo. Podpira asinhrono vračanje.
- Prazne vsebine ni mogoče oddati. Če se vsebina ni spremenila, se polje takoj skriva. Ob neuspešnem shranjevanju se vnos ohrani; po popravilih lahko poskusite znova. Izbirni `onSaved(value)` se pokliče le, ko je dejanska sprememba uspešna.
- Zadnji parameter je izvorni `autocomplete` polja za vnos; privzeto je `off`.
- `init(title, invalid?)` posodobi oznako in sporočilo o zavrnitvi. Ob preklopu jezika jo je mogoče znova poklicati, pri čemer se trenutni vnos ohrani.
- Zunanji gumb lahko pokliče `start()` za začetek urejanja. Ob zapustitvi strani pokličite `unmount()`.

Če se več polj za vnos oddaja skupaj, lahko z `editForm` iz [EditRow](https://webc.site/zh/ui/EditRow) obrazec namestite na ločeni strani.
