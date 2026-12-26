# Capa de superposició d'acotació de dimensions en dibuix tècnic

Capa vectorial de superposició que, juntament amb el pla de dibuix WebGPU, mostra acotacions numèriques en temps real. A pantalles d'alta densitat de punts es manté nítida, sense cost addicional de memòria de textura ni de shaders; en replegar la regla, es desmunten automàticament els nodes.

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

- `Dim3d(host, spec_li, opt?)`: `host` és el contenidor que allotja la capa de superposició; `spec_li` és un tauler de tuples d'acotació `[x, y, value_units, align, prefix]`, on `align` pren el valor `0` (alineada a l'esquerra), `1` (centrada) o `2` (alineada a la dreta), i `prefix` és opcional (per exemple, el símbol de diàmetre `Ø `).
- Opcions `opt`: `span` (longitud del costat del marc de vista, per defecte `128`), `font_size` (mida de la font en unitats d'usuari d'SVG, per defecte `3.25`), `ink` (tauler RGB normalitzat), `flip_y` (si s'ha d'invertir l'eix Y per ajustar-lo a WebGPU, on cap amunt és positiu, per defecte `true`), `count` (si la comptabilització ha d'evolucionar segons l'avanç, per defecte `true`), `slide` (desplaçament d'entrada per lliscament, per defecte `1.6`), `decimals` (nombre de decimals, per defecte `2`).
- `update(prog_li, unit?, alpha?)`: actualitza els valors numèrics i les posicions segons el progrés de cada element (`0..1`) i el factor d'escala en temps real; quan el progrés s'acosta a `1`, s'adsorbeix automàticament al valor final exacte, i si no hi ha cap canvi s'ometeix l'escriptura al DOM; retorna si en aquest fotograma s'ha produït una actualització.
- Condicions de límit: no s'hi mostren sufixos d'unitat i s'usen xifres de calada fixa per evitar tremolors en la comptabilització; quan la transparència de totes les acotacions no supera el valor `0.002`, es elimina automàticament el node `<svg>`; `unmount()` es pot cridar de forma idempotent.
