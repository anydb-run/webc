# Superavido de Dimensiaj Anotaĵoj por Inĝeniera Desegno

Vektora superavido, kiu pare al la WebGPU-desa pano montras realtempan numeran anotadon. Ĝi restas klara sur altresoluciaj ekranoj, sen aldona tekstura VRAM kaj ŝadlerŝarĝo; post retroiro de la skalo, la nodo estas aŭtomate demuntita.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`：`host` estas la ujo, kiu enhavas la superavidon; `spec_li` estas masivo de anotaciaj tuploj `[x, y, value_units, align, prefix]`, kie `align` prenas `0` (maldekstre aligita), `1` (centrita), `2` (dekstre aligita); `prefix` estas elektinda (ekz. la diametrsimbolo `Ø `).
- Opcioj `opt`：`span` (flanka longeco de la vidkadro, defaŭlte `128`), `font_size` (SVG-uzunua fontgrando, defaŭlte `3.25`), `ink` (RGB-normalizita masivo), `flip_y` (ĉu inversigi la Y-akson por kongrui kun WebGPU, kie supren estas pozitiva, defaŭlte `true`), `count` (ĉu ruli nombrilon laŭ progreso, defaŭlte `true`), `slide` (ŝliĝanta devalo, defaŭlte `1.6`), `decimals` (nombro da decimaloj, defaŭlte `2`).
- `update(prog_li, unit?, alpha?)`：Laŭ la `0..1`-progoso de ĉiu ero kaj la realtempa proporcifaktoro ĝi ĝisdatigas la numerojn kaj poziciojn; kiam la progeso proksimiĝas al `1`, ĝi aŭtomate gluiĝas al la ekzakta fina valoro; sen ŝanĝoj ĝi preterpasas DOM-skribon; revenas ĉu ĉi-kriza ĝisdatigo okazis.
- Limkondicioj: Oni ne montras unuajn sufiksojn; oni uzas egaldiaj ciferojn por eviti nombrilan tremon. Kiam la opakeco de ĉiuj anotadoj ne superas `0.002`, la `<svg>`-nodo estas aŭtomate forigita; `unmount()` povas esti idempotente vokata.
