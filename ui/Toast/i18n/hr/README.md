# Stapljiva lagana traka s obavijestima (podržava standardno i pogrešno stanje)

Na gornjem desnom kutu zaslona prikazuje se hrpa obavijesti koje se mogu ručno zatvoriti ili automatski nestati.

## Ključne točke integracije

Za jedan tekst upotrijebite `toast(msg)` ili `toastErr(msg)`. Kada su potrebne ugrađene radnje, upotrijebite `toastRender(render)`; `render(body, close)` može vratiti funkciju za čišćenje. Za trajne poruke postavite timeout na 0, spremite vraćenu funkciju zatvaranja i pozovite je po završetku zadatka.

## Primjer upotrebe

```js
toast('Izmjene su spremljene', 3)
toastRender((body, close) => {
  body.textContent = 'Prilagođeni sadržaj'
  close()
})
toastErr('Zahtjev preko mreže nije uspio')
```

## Parametri i izvozi

- `toast(msg, timeout_s = 5, dom = null)`：Prikazuje traku s tekstualnom obavijesti i vraća funkciju `close()` za zatvaranje; kada je `timeout_s = 0`, traka se ne zatvara automatski
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` prilagođava sadržaj i vraća funkciju za čišćenje
- `toastErr(msg, timeout_s = 5, dom = null)`：Koristi zajedničku temeljnu implementaciju i prikazuje tekstualnu traku s obavijesti u crvenom stilu pogreške
- Zadani izvoz isti je kao `toast`
