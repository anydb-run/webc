# Dvousměrné propojení lokálního úložiště se stavem stránky

V prohlížeči svážete řetězce klíčovými názvy. Využijte [store](https://webc.site/zh/ui/store) pro čtení a zápis do localStorage, [rx](https://webc.site/zh/ui/rx) pro synchronizaci instancí na stejné stránce a [dom](https://webc.site/zh/ui/dom) pro sdílení naslouchání na storage napříč kartami.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` přijme neprázdný klíčový název a funkci pro aktualizaci. Při prvním svázání se okamžitě zavolá `apply(value)`. Pokud záznam neexistuje nebo není úložiště dostupné, předá se prázdný řetězec.
- `save(value)` zapíše řetězec a upozorní ostatní svázání se stejným názvem, ale neodešle data zpět původnímu volajícímu. Při shodné hodnotě se žádné upozornění neodešle. Při změně nebo odstranění záznamu z jiné karty se tento klíč přečte znovu.
- Pro různá pole používejte různé klíčové názvy. I když není úložiště dostupné, lze stále synchronizovat již namontované instance na aktuální stránce.
- `unbind()` zruší svázání a deaktivuje funkci pro zápis vrácenou tímto voláním. Lze ji zavolat opakovaně.
