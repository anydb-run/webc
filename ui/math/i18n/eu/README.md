# math LaTeX arina jatorrizko MathMLera bihurtzeko eta behar adina letra-tipo kargatzea

JS hutsean LaTeX formulak jatorrizko MathML bihurtzen ditu. [Markdown](../../../markdown/i18n/zh/README.md) eta [scan](../../../scan/i18n/zh/README.md) moduluak karaktereen eskaneatze, parentesen parekatze eta ihes-sekuentzien logika partekatzen dute, hirugarren enpresako analisagailurik gabe.

## Integratzeko gako-puntuak

Deialdi minimoa `mathml(tex)` da, lerro barruko formula baten HTML katea itzultzen duena. Lerro bereizia behar bada, `true` pasa behar da bigarren parametro gisa. Nabigatzailean, `mathFontEnsure(url)` erabil daiteke letra-tipoak kargatzeko; orrialde estatikoetan, berriz, `mathHeadHtml(url)` funtzioak goialdeko edukia sortzen du.

## Erabilera

```js
import mathml, { mathHeadHtml } from '@webc.site/ui/math.js'

const inline_html = mathml('E = mc^2')
const block_html = mathml(String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`, true)

// Orrialde estatikoen sortzean (SSG), formula duten orrialdeetan soilik txertatzen dira goialdeko etiketak, site.nt math.font konfigurazioaren arabera
const head_tags = mathHeadHtml('https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css')
```

## Ezaugarriak

- Adierazpen nagusiak banan-banan analizatu eta irteeran jartzen ditu, eta formula-iturburua mantentzen du `<annotation encoding="application/x-tex">` barruan
- Goiko eta beheko indizeak, frakzioak, erroak, matrizeak, `cases`, `align`, grezierazko letreak eta kalkulu-operadoreak onartzen ditu
- Moduluak inportatzean, `18s@0.2.26/m.css` automatikoki eta dinamikoki kargatzen da. Guneak `site.nt` konfigurazioko `math.font` bidez gainordezka dezake; formula gabeko orrialdeek ez dute letra-tiporik edo eskuizkriburik kargatzen

## Parametroak eta esportazioak

- Esportazio lehenetsia `mathml(tex, block = false)` da: `tex` LaTeX iturburu-katea da, eta `block` egia bada `display="block"` gehitzen du; jatorrizko MathML katea itzultzen du.
- `mathFontEnsure(css_url = '', doc = globalThis.document)`: letra-tipoen estilo-orria eta diseinu-arau oinarrizkoak txertatzen ditu dokumentuan. `doc` falta bada, `false` itzultzen du. Lehen aldiz txertatzean `true` itzultzen du; dagoeneko existitzen bada edo edukiera bera duen estilo-orria badago, `false` itzultzen du. `css_url` desberdin bat emanez gero, dagoen estekaren helbidea eguneratzen du.
- `mathHeadHtml(css_url = MATH_CSS_URL)`: orrialde estatikoetako goialdean erabiltzeko `<link data-webc-math>` eta `<style data-webc-math>` barruko kateak sortzen ditu.
- Konstante hauek esportatzen dira: `MATH_CSS`, `MATH_CSS_URL` eta `MATH_FONT_FAMILY`; hurrenez hurren, diseinu-arau oinarrizkoak, letra-tiporako helbide lehenetsia eta `m` letra-tipoen familia ematen dituzte.
