# Växla en inställning

Klicka på texten, klicka på brytaren eller fokusera och tryck på mellanslag för att växla. Brytaren använder en inbyggd kryssruta och stöder formulärinsändning, återställning och tangentbordsanvändning.

```js
const [input, init, unmount] = Switch(dom, true, showAvatar)
init('Befintlig profilbild')
```

- `Switch(dom, checked, onChange)` är avstängd som standard. När användaren växlar anropas den valfria funktionen `onChange(checked)` med ett booleskt värde.
- `init(text)` ställer in den synliga etiketten och namnet för skärmläsare. Funktionen kan anropas igen vid språkväxling och brytarens läge bibehålls.
- Använd `input.checked` för att läsa eller ställa in läget. Värdeinställningar i koden utlöser inte callback-funktionen. Ställ in `input.disabled = true` för att tillfälligt inaktivera brytaren.
- Anropa `unmount()` för att ta bort noden och händelseavlyssnarna.
