# Přepnutí položky v nastavení

Přepnutí provedete klepnutím na text, přepínač nebo stiskem mezerníku po zaměření. Přepínač používá nativní zaškrtávací políčko a podporuje odesílání formuláře, resetování i ovládání z klávesnice.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Existující profilový obrázek')
```

- `Switch(dom, checked, onChange)` je výchoze vypnutý. Při přepnutí uživatelem se zavolá volitelná funkce `onChange(checked)` s hodnotou typu boolean.
- `init(text)` nastaví viditelný štítek i název pro čtečku obrazovky. Při změně jazyka lze funkci zavolat znovu; stav přepínače zůstává beze změny.
- Stav lze přečíst nebo nastavit pomocí `input.checked`. Přiřazení v kódu neprovolá zpětné volání. Nastavením `input.disabled = true` lze přepínač dočasně deaktivovat.
- Voláním `unmount()` se odebere uzel i posluchači událostí.
