# Posouvání vpřed a zpět v rámci stejného kontejneru

Při otevření další stránky se nejprve odstraní uzly a posluchače z předchozí stránky. Při návratu se stránka znovu vytvoří pomocí zadané funkce; obsah formulářů, jako jsou hesla nebo ověřovací kódy, se neukládá do mezipaměti.

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? 'Podrobnosti' : 'Seznam', 'Zpět na seznam')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, 'Zobrazit podrobnosti')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` namontuje novou stránku a vrátí `[header, un_li]`. Funkci pro vyčištění této stránky přidejte do `un_li`.
- Je-li potřeba nadpis, zavolejte jednou `header()`. Aktualizujte text pomocí `init(title, backLabel)` nebo vložte panel se záložkami do `head`. Pomocí `setBack(fn)` změňte akci při návratu; předáním `undefined` tlačítko zpět skryjete.
- `nav.back()` funguje stejně jako kliknutí na tlačítko zpět. Při opuštění kontejneru zavolejte `nav.unmount()`.
