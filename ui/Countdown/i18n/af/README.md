# Ring-aftelklok

Die swart boog word mettertyd korter, terwyl die middelpunt die oorblywende sekondes vertoon. Dit kan langs die knoppie-tekst geplaas word of afsonderlik gebruik word.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` gee 'n startfunksie en 'n onkoppelingsfunksie terug. By die start word die terugroeper onmiddellik aangeroep, daarna elke sekonde opgedateer, en by voltooiing word `0` teruggeroep en die ring versteek.
- `init(seconds, end?)` aanvaar die totale aantal sekondes en 'n opsionele eindtydstempel (millisekondes). As die eindtydstempel weggelaat word, begin die aftelling nou. Om 'n bestaande aftelling te herstel, verskaf die oorspronklike totale sekondes en eindtydstempel; die boog behou sy huidige vordering.
- 'n Verdere aanroep van `init` vervang die vorige aftelling. `init(0)` beëindig dit onmiddellik, en `unmount()` skakel die tydhouer uit en verwyder die ring.
