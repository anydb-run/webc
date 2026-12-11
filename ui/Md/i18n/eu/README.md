# Markdown errendatze osagarri arin eta segurua

Markdown testua mihisean josturarik gabe antolatutako nodo bihurtzen du, esteka-protokolo arriskutsuak iragaziz eta `Code` kode-blokeak eta kopiatzeko botoia txertatuz.

## Erabilera-adibidea

```js
const [setMd, unmount] = Md(host, '# Izenburua\n\nTestu nagusia')
```

## Parametroak eta esportazioak

- Esportazio lehenetsia `Md(dom, md_text)`: dokumentu-edukiontzia muntatzen du eta `[setMd, unmount]` itzultzen du
- Esportazio izendatua `mdSplit(md_text)`: lehen lerroko `# ` laburpen gisa ateratzen du eta `[brief, body]` itzultzen du
- Esportazio izendatua `mdRender(host, md_text)`: edukia zuzenean adierazitako nodoan errendatzen du eta garbiketa-funtzio bat itzultzen du
- Esportatu izendapena: `mdHydrate(root)` — renderizazio estatikoetarako `pre.MdCode` kode-blokeentzat, automatikoki bildu edukia kontainer batean eta muntatu `Copy` kopiatu-botoia; desmuntatzeko funtzioa itzuli.
