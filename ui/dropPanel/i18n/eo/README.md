# Malfermi ŝveban tavolon proksime al la aktiviga butono kaj administri la fermon

Reuzebla por Select, SelectSearch, DropMenu kaj InputDate. Kun LgPanel-stilo de Lg, ĝi unuigas randojn, rondigitajn angulojn, fonon kaj ombrojn. La ŝveba tavolo uzas la supran tavolon de la retumilo por eviti esti tranĉata de la rulinda ujo. La alvokanto respondecas pri la enhavo, rolo, aktiviga evento kaj la fokuso post malfermo.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- `root` enhavas la aktivigan butonon `trigger` kaj la ŝveban tavolon `menu`. La kvara parametro povas indiki la elementon por poziciigo; defaŭlte estas uzata la butono.
- La kvina parametro `fit(menu, width, height)` povas adapti la gridecon laŭ la larĝo de la ekstera vico kaj la disponebla alteco, preferante montri ĝin supre.
- `isOpen()` kontrolas la staton. La `aria-expanded` de la aktiviga elemento indikas la malfermitan staton; la ŝveba tavolo povas esti selektata per `:popover-open`. `position()` repoziciigas post enhav-ŝanĝo.
- `close()` fermas, `dismiss()` ankaŭ redonas la fokuson al la butono. Premo de Esc egalas al `dismiss()`. Klako ekstere, foriro de la fokuso, rulado de la ekstera ujo aŭ ŝanĝo de la fenestra grandeco kaŭzas fermon.
- `unmount()` fermas kaj forigas la aŭskultilojn; la nodo estas forigata de la alvokanto.
