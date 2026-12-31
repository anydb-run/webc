# Legare bidirecțională a stocării locale și stării paginii

În browser, asociază șiruri de caractere după numele cheii. Reutilizează [store](https://webc.site/zh/ui/store) pentru citirea și scrierea în localStorage, [rx](https://webc.site/zh/ui/rx) pentru sincronizarea instanțelor din aceeași pagină, precum și [dom](https://webc.site/zh/ui/dom) pentru monitorizarea storage partajată între taburi.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` primește un nume de cheie non-vid și o funcție de actualizare. La prima legare, se invocă imediat `apply(value)`. Dacă nu există înregistrare sau stocarea nu este disponibilă, se transmite un șir vid.
- `save(value)` scrie un șir de caractere și notifică alte legături cu același nume, fără a rescrie la inițiator. Valorile duplicate nu declanșează notificări. Dacă o înregistrare este modificată sau ștearsă în altă filă, reîncărcați această cheie.
- Câmpurile diferite folosesc chei cu nume diferite. Chiar dacă stocarea nu este disponibilă, instanțele montate din pagina curentă pot fi sincronizate în continuare.
- `unbind()` elimină legătura și dezactivează funcția de scriere returnată la acest apel. Poate fi apelată de mai multe ori.
