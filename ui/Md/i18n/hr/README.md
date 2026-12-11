# Podrazumijevano lagana i sigurna komponenta za renderiranje Markdowna

Renderira Markdown tekst u besšavne čvorove tipografskog rasporeda na platnu, filtrira opasne protokole poveznica te ugrađuje blokove koda `Code` i gumb za kopiranje.

## Primjer uporabe

```js
const [setMd, unmount] = Md(host, '# Naslov\n\nGlavni sadržaj')
```

## Parametri i izvozi

- Podrazumijevani izvoz `Md(dom, md_text)`: montira kontejner dokumenta i vraća `[setMd, unmount]`
- Imenovani izvoz `mdSplit(md_text)`: izdvaja prvi redak `# ` kao sažetak i vraća `[brief, body]`
- Imenovani izvoz `mdRender(host, md_text)`: izravno renderira sadržaj u navedeni čvor i vraća funkciju za čišćenje
- Nazovite izvoz `mdHydrate(root)`: automatski obavijte kontejnerom blokove koda `pre.MdCode` koji se statički renderiraju i pridružite gumb za kopiranje `Copy`, a zatim vratite funkciju za deinstalaciju
