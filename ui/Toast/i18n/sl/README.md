# Skladne lahke obvestilne vrstice (podpirajo običajno stanje in stanje napake)

V zgornjem desnem kotu zaslona zloženo prikazuje plavajoče pasove z obvestili, ki jih je mogoče ročno zapreti ali pa izgineta samodejno.

## Ključne točke za integracijo

Eno besedilo izvedite z `toast(msg)` ali `toastErr(msg)`. Če potrebujete vstavljeno dejanje, uporabite `toastRender(render)`; `render(body, close)` lahko vrne funkcijo za čiščenje. Za trajna obvestila nastavite časovni omejitev na 0 in shranite vrnjeno funkcijo za zaprtje ter jo pokličite ob koncu opravila.

## Primer uporabe

```js
toast('Spremembe shranjene', 3)
toastRender((body, close) => {
  body.textContent = 'Lastna vsebina'
  close()
})
toastErr('Omrežna zahteva ni uspela')
```

## Parametri in izvoz

- `toast(msg, timeout_s = 5, dom = null)`: prikaže opombo s samodejnim navadnim besedilom in vrne funkcijo `close()` za zaprtje; ko je `timeout_s = 0`, se ne zapre samodejno
- `toastRender(render, timeout_s = 5, dom = null)`: `render(body, close)` omogoča lastno vsebino in vrne funkcijo za čiščenje
- `toastErr(msg, timeout_s = 5, dom = null)`: uporablja isto spodnjo implementacijo in prikaže opombo z rdečim slogom za napake
- Privzeti izvoz je enak kot `toast`
