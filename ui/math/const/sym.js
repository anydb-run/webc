import { isAlpha, scanWhile } from '../../scan/_.js'
import {
  ATTR_BIN,
  ATTR_REL,
  ATTR_BOLD,
  ATTR_BOLD_ITALIC,
  ATTR_DOUBLE_STRUCK,
  ATTR_FRAKTUR,
  ATTR_ITALIC,
  ATTR_MONOSPACE,
  ATTR_NORMAL,
  ATTR_SANSSERIF,
  ATTR_SCRIPT,
  ATTR_STRETCHY_FALSE
} from './attr.js'
import { STYLE_BOX, STYLE_CANCEL, STYLE_SOUT } from './styl.js'
import { TYPE_FUNC, TYPE_IDENT, TYPE_OP, TYPE_SPACE } from './type.js'

// Each packed ASCII name is followed by one BMP symbol.
const parseSymbols = (map, str, type, attr) => {
    for (let i = 0; i < str.length;) {
      const end = scanWhile(str, i, isAlpha),
        val = str[end]
      map[str.slice(i, end)] = attr ? [type, val, attr] : [type, val]
      i = end + 1
    }
    return map
  },
  symbols = () => {
    const map = { __proto__: null }
    parseSymbols(
      map,
      'alphaαbetaβgammaγthetaθpiπdeltaδepsilonϵzetaζetaηiotaιkappaκlambdaλmuμnuνxiξrhoρsigmaσtauτupsilonυphiϕchiχpsiψomegaωellℓhbarℏneg¬varphiφvarpiϖvarrhoϱvarthetaϑvarepsilonεvarsigmaς',
      TYPE_IDENT
    )
    parseSymbols(
      map,
      'DeltaΔGammaΓThetaΘLambdaΛXiΞPiΠSigmaΣUpsilonΥPhiΦPsiΨOmegaΩinfty∞nabla∇partial∂forall∀exists∃emptyset∅degree°alephℵwp℘top⊤bot⊥angle∠',
      TYPE_IDENT,
      ATTR_NORMAL
    )
    parseSymbols(
      map,
      'prime′cdot⋅times×pm±div÷sum∑prod∏coprod∐int∫iint∬iiint∭oint∮leftrightarrow↔Leftarrow⇐Rightarrow⇒Leftrightarrow⇔cdots⋯in∈notin∉subset⊂supset⊃subseteq⊆supseteq⊇cup∪cap∩to→rightarrow→leftarrow←gets←dots…ldots…le≤leq≤ge≥geq≥bigcap⋂bigcup⋃bigvee⋁bigwedge⋀bigoplus⨁bigotimes⨂bigodot⨀biguplus⨄bigsqcup⨆downarrow↓uparrow↑updownarrow↕Downarrow⇓Uparrow⇑Updownarrow⇕longrightarrow⟶longleftarrow⟵longleftrightarrow⟷Longrightarrow⟹Longleftarrow⟸Longleftrightarrow⟺mapsto↦longmapsto⟼nearrow↗searrow↘nwarrow↖swarrow↙hookrightarrow↪hookleftarrow↩rightharpoonup⇀rightharpoondown⇁leftharpoonup↼leftharpoondown↽',
      TYPE_OP
    )
    parseSymbols(map, 'neq≠ne≠lt<gt>', TYPE_OP, ATTR_NORMAL)
    parseSymbols(
      map,
      'mp∓lor∨land∧oplus⊕ominus⊖otimes⊗oslash⊘odot⊙circ∘bullet∙star⋆ast∗setminus∖wr≀diamond⋄sqcap⊓sqcup⊔triangleleft◁triangleright▷',
      TYPE_OP,
      ATTR_BIN
    )
    parseSymbols(
      map,
      'approx≈sim∼cong≅propto∝equiv≡ni∋perp⟂parallel∥mid∣nmid∤ll≪gg≫simeq≃prec≺succ≻preceq⪯succeq⪰vdash⊢dashv⊣models⊨owns∋sqsubset⊏sqsupset⊐sqsubseteq⊑sqsupseteq⊒',
      TYPE_OP,
      ATTR_REL
    )

    // Register standard math function names
    for (const name of 'sin cos tan cot sec csc log lg ln lim exp max min sup inf det gcd arcsin arccos arctan sinh cosh tanh coth deg arg'.split(
      ' '
    )) {
      map[name] = [TYPE_FUNC, name]
    }

    map[','] = map.thinspace = [TYPE_SPACE, '3px']
    map[':'] = map[' '] = map.medspace = [TYPE_SPACE, '4px']
    map[';'] = map.thickspace = [TYPE_SPACE, '5px']
    map['!'] = map.negthinspace = [TYPE_SPACE, '-3px']
    map.negmedspace = [TYPE_SPACE, '-4px']
    map.negthickspace = [TYPE_SPACE, '-5px']
    map.enspace = [TYPE_SPACE, '8px']
    map.quad = [TYPE_SPACE, '16px']
    map.qquad = [TYPE_SPACE, '32px']

    return map
  }

export const MENCLOSE_MAP = {
    __proto__: null,
    boxed: STYLE_BOX,
    cancel: STYLE_CANCEL,
    sout: STYLE_SOUT
  },
  CHAR_MAP = {
    '(': [TYPE_OP, '(', ATTR_STRETCHY_FALSE],
    ')': [TYPE_OP, ')', ATTR_STRETCHY_FALSE],
    '[': [TYPE_OP, '[', ATTR_STRETCHY_FALSE],
    ']': [TYPE_OP, ']', ATTR_STRETCHY_FALSE],
    '-': [TYPE_OP, '−'],
    '*': [TYPE_OP, '∗'],
    '/': [TYPE_OP, '/', ATTR_NORMAL],
    '|': [TYPE_OP, '|', ATTR_NORMAL + ' lspace="0px" rspace="0px"'],
    '.': [TYPE_OP, '.', ATTR_NORMAL],
    "'": [TYPE_OP, '′']
  },
  FONT_MAP = {
    __proto__: null,
    mathbf: ATTR_BOLD,
    boldsymbol: ATTR_BOLD_ITALIC,
    bm: ATTR_BOLD_ITALIC,
    mathrm: ATTR_NORMAL,
    mathbb: ATTR_DOUBLE_STRUCK,
    bb: ATTR_DOUBLE_STRUCK,
    mathcal: ATTR_SCRIPT,
    cal: ATTR_SCRIPT,
    mathfrak: ATTR_FRAKTUR,
    frak: ATTR_FRAKTUR,
    mathsf: ATTR_SANSSERIF,
    sf: ATTR_SANSSERIF,
    mathtt: ATTR_MONOSPACE,
    tt: ATTR_MONOSPACE,
    mathit: ATTR_ITALIC,
    it: ATTR_ITALIC,
    rm: ATTR_NORMAL,
    bf: ATTR_BOLD
  },
  ACCENT_MAP = /*#__PURE__*/ parseSymbols(
    { __proto__: null },
    'overline¯bar¯hat^tilde~vec→dot˙ddot¨checkˇacute´grave`breve˘mathring˚',
    TYPE_OP
  ),
  SYM_MAP = /*#__PURE__*/ symbols()
