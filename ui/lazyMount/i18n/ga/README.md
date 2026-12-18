# Luchtaitheoir athdhéanta do mountáil asioncronach modúl

Uirlis JS glan chun sáibhreas asioncronach a chur i bhfeidhm; le linn an phróisis, taispeánann sé go huathoibríoch an t-anaiméad luchtaithe [Load](../Load/) atá déanta as CSS glan, déileálann sé le heaglaíocht agus le cur isteach `import()` dinimiciúil, gabhann sé earráidí, agus léiríonn sé cnaipe athdhéanaimh nuair a chliceáiltear air; agus é á dhíshuiteáil, déanann sé saolré na mionmhodúl a athchúrsáil go huathoibríoch.

## Sampla úsáide

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Theip ar an luchtú, cliceáil chun athdhéanamh'
)
```

## Paraiméadair agus luachanna ar ais

- `host`: an nód coimeádán do mountáil
- `loader`: feidhm luchtaithe modúil a thugann Promise ar ais `() => import(...)`, agus ní mór di aschur réamhshocraithe `(dom) => unmount` a bheith aici
- `onReady`: cúlchur roghnach críochnaithe (a tharlaíonn tar éis mountáil rathúil nó tar éis an cnaipe athdhéanta a thaispeáint)
- `errTextGet`: feidhm roghnach chun téacs teip a léamh `() => string`
- `unmount()` a thabhairt ar ais mar fheidhm glantacháin, lena stopaítear luchtuithe neamhiomlán agus a dhímountáiltear na radhairc fho-mhodúil atá mountáilte cheana féin
