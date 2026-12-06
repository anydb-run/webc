# Lahka varna komponenta za upodabljanje Markdowna

Markdown besedilo upodobi v vozlišča z brezšivno postavitvijo na platnu, filtrira nevarne protokole povezav ter vstavi bloke kode `Code` in gumb za kopiranje.

## Primer uporabe

```js
const [setMd, unmount] = Md(host, '# Naslov\n\nVsebina')
```

## Parametri in izvozi

- Privzeti izvoz `Md(dom, md_text)`: priklopi vsebnik dokumenta in vrne `[setMd, unmount]`
- Imenovani izvoz `mdSplit(md_text)`: iz prve vrstice `# ` izlušči uvod in vrne `[brief, body]`
- Imenovani izvoz `mdRender(host, md_text)`: vsebino neposredno upodobi v določeno vozlišče in vrne funkcijo za čiščenje
