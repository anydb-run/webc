# Stapljiva lagana traka s obavijestima (podržava standardno i pogrešno stanje)

Na gornjem desnom kutu zaslona prikazuje se hrpa obavijesti koje se mogu ručno zatvoriti ili automatski nestati.

## Primjer upotrebe

```js
toast('Izmjene su spremljene', 3)
toastErr('Zahtjev preko mreže nije uspio')
```

## Parametri i izvozi

- `toast(msg_or_render, timeout_s = 5, dom, cls)`: prikazuje traku s obavijestima i vraća funkciju `close()` za njezino zatvaranje; kada je `timeout_s = 0`, traka se ne zatvara automatski
- `toastErr(msg_or_render, timeout_s = 5, dom)`: prikazuje traku s obavijestima s crvenim pogrešnim stilom
- Zadani izvoz isti je kao `toast`
