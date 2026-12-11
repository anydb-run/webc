# Könnyű, biztonságos Markdown-renderő komponens

Markdown-szöveget renderel zökkenőmentes, vászonalapú elrendezésű csomópontokká, kiszűri a veszélyes hivatkozási protokollokat, és beágyazza a `Code` kódblokkokat és másológombokat.

## Használati példa

```js
const [setMd, unmount] = Md(host, '# Cím\n\nTartalom szöveg')
```

## Paraméterek és exportok

- Alapértelmezett export: `Md(dom, md_text)` – csatolja a dokumentumtartályhoz, és visszaadja a `[setMd, unmount]` párost.
- Név szerinti export: `mdSplit(md_text)` – kinyeri az első sor `# ` előtagját, mint rövid bevezetőt, és visszaadja a `[brief, body]` párost.
- Név szerinti export: `mdRender(host, md_text)` – közvetlenül rendereli a tartalmat a megadott csomópontba, és visszaadja a tisztítófüggvényt.
- `mdHydrate(root)` néven exportáljon egy függvényt: automatikusan csomagolja be a statikusan renderelt `pre.MdCode` kódblokkokat egy konténerbe, és rögzítse hozzá a `Copy` másolásgombot, majd adja vissza az eltávolítási függvényt.
