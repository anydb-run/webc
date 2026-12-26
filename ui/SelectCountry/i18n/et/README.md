# Otsimisega riikide või piirkondade valikukast

Ava loend, et otse valida, või sisestage nimi praeguses keeles, inglisekeelne nimi, kahe tähe piirkonnakood või telefonipiirkonnakood, et filtreerida. Kinnitamiseks kasutage nooleklahve ja Enterit, tühistamiseks Esci. Sisestuskast kuvab lokaliseeritud nime, tagasiside tagastab stabiilse kahe tähe piirkonnakoodi.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` määrab vaikimisi algse piirkonna praeguse kasutajaliidese keele alusel. Keele vahetamisel säilitatakse valikud ja parajasti sisestatav otsingusõna.
- `input` on nativne sisestuskast. `getVal()` tagastab kinnitatud piirkonnakoodi. `isEditing()` näitab, kas otsing on käimas.
- `setVal(code, notify = false)` uuendab valikut; vaikimisi ei käivita tagasisidet. `unmount()` puhastab sõlmed, kuulajad ja keele tellimused.
- Valik kasutab uuesti [SelectSearch](https://webc.site/zh/ui/SelectSearch) klaviatuurinteraktsiooni ja virtuaalset kerimisribi. Jagab [InputPhone](https://webc.site/zh/ui/InputPhone)-ga [country](https://webc.site/zh/ui/country) andmebaasi. Iga piirkond kuvatakse ainult üks kord; erinevad piirkonnad, mis jagavad sama telefonipiirkonnakoodi, on võimalik eraldi valida.
