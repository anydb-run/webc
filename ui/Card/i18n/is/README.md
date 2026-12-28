# Samfellt matt glerkort og listi

Hálfgegnsæu glerútlits tengla- og aðgerðakort ásamt sjálfvirkum nettlista; við yfirferð birtist fínn örvumálsmerki hægra megin og virkt ástand er framhaldslega framhelgt.

## Lykilatriði við inntengingu

Kallaðu á `Card(dom)` til að festa, og notaðu `init(item_li, index?)` til að sýna venjulega hlekk; vafri sér þá um að fara áfram. Þegar `onPick(item, index)` er sent inn skiptir smellur fyrst um valinn lið og sendir upprunalega liðinn og vísitöluna til afturkallsins, og forritið sér um leiðsluna. Notaðu `setActive(-1)` til að fjarlægja áherslu og kallaðu `unmount()` þegar farið er af síðu.

## Notkunardæmi

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Efnahlutur til að afrita með einum smelli', '/Copy']], 0)
```

## Stikar og útflutningur

- `Card(dom, onPick?)` skilar `[init, setActive, unmount]`. Hver liður er á formi `[name, brief, href?]`. Þegar vísitola er sleppt í `init` varðveitist gildur valstaður.
- Nafngreindur útflutningur `cardOne(dom, name, brief, href, onTap)`: festir eitt kort og skilar `unmount()`
- `.Card > .Name` notar láréttan sveigjanlegan útpall og leyfir línumskipti, sem auðveldar sýningu á staðamerkum hlið við hlið við titilinn
- `.Card.Draft`: Breytiháttur í krassstökum, notar þunnu brotlinu ambar-úmlínur með ljósan hlýlegan glergrunn, til að greina óútsendar færslur í þróunarham
