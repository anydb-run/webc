# Logotip tridimensional sincronitzat amb la icona

Comparteix el dispositiu WebGPU, la entrada del cursor i el bucle de fotogrames amb l'icono principal. El logotip i la descripció s'esbossen traç a traç de manera sincronitzada: primer es projecten línies obliques sobre l'esborrany bidimensional; aquest roman al seu lloc mentre el separador central i l'estructura tridimensional superior, més elevada, s'eleven com a esquelet buit, i a continuació s'omplen lentament de líquid de forma escalonada. Quan els elements sòlids tornen al seu lloc, l'esborrany es desvaeix. En passar el cursor o fer un tocamet a qualsevol línia, les dues línies oscil·len juntes en la mateixa posició i l'icono es desvia en conseqüència.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

A la contenidora pare només s'estableix `--hero-aspect` (relació d'aspecte del marc visual). El codi font del logotip SVG s'importa a JS mitjançant `?raw`; la paleta de colors i el gruix de línia espassen mitjançant el paràmetre `theme`. Ja no s'utilitza `--hero-word`. Per a la maquetació del títol i la descripció, vegeu [Hero](../../../Hero/i18n/zh/README.md).

- Requisits dels glifs SVG: totes les lletres es fusionen en un sol traçat de dret a esquerra, les cavitats internes segueixen de prop el contorn extern, es fan servir només coordenades absolutes `M/L/H/V/Q/Z` i es tanquen, i els rangs horitzonals no se superposen. Utilitzar un degradat vertical de tres colors al 0 %, 55 % i 100 %; el primer `<use>` especifica l'amplada d'extrusió i el color de les parets laterals amb `y`, i el segon dibuixa la cara frontal, amb tots els colors en hexadecimal de sis dígits.
- Funció de sincronització `track(out, pose)`: escriu els desplaçaments definits als [paràmetres de lletra](../../../wgpu/draft/letter.js) i retorna el progrés del [resum tridimensional](../../../Text3d/i18n/zh/README.md) (de 0 a 1).
- [Progrés de formació](../../js/form.js) per defecte s'atura `form(out, t)`, on `t` és el progrés total des de 0 fins a 1. Quan calgui seguir el muntatge o desmuntatge de la icona, s'atura la [funció de muntatge](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` i `assembly(out, time, paper, written = 1)`. `assembly` retorna `FORM`; es pot passar directament a l'introducció per sincronitzar-ne l'escriptura, i `written` especifica el moment en què s'acaba d'escriure.
- `HATCH` controla el progrés de les línies obliques de l'esborrany, `GAP` i `SPACER` controlen l'espaiament de les juntes i la injecció de la capa mitjana, `FRAME` controla l'espessor de l'estructura buida de la capa superior sense línies obliques, `FILL` controla la superfície principal del líquid, i `LAYER` controla la distància entre la superfície de la lletra i l'esborrany. El `CLEARANCE` dels [paràmetres de projecció](../../js/projection.js) només augmenta l'alçada de flotació del títol principal, expressada en alçades de lletra.
- `SWEEP` controla la propagació del plegament. `PULL`, `DUST` i `CLOCK` controlen la força i les partícules del costat proper a la icona; en repòs, valen zero.
- El logotip i la descripció tridimensional admeten inicialització en paral·lel; es deixa d'enviar fotogrames un cop els paràmetres es fan estables. En desactivar els efectes dinàmics, en sortir del viewport o en perdre el dispositiu, es restauren el glif ocult i la descripció completa.
