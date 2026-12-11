import { ATTR_BIN, ATTR_NORMAL, ATTR_REL } from './attr.js'
import { TYPE_FUNC, TYPE_IDENT, TYPE_OP, TYPE_SPACE } from './type.js'

export const SYM_MAP = { __proto__: null }

const parseSymbols = (str, type, attr) => {
  for (const [, k, v] of str.matchAll(/([a-zA-Z]+)([^a-zA-Z]+)/g)) {
    SYM_MAP[k] = attr ? [type, v, attr] : [type, v]
  }
}

parseSymbols(
  'alphaαbetaβgammaγthetaθpiπdeltaδepsilonϵzetaζetaηiotaιkappaκlambdaλmuμnuνxiξrhoρsigmaσtauτupsilonυphiϕchiχpsiψomegaωellℓhbarℏneg¬varphiφvarpiϖvarrhoϱvarthetaϑvarepsilonεvarsigmaς',
  TYPE_IDENT
)
parseSymbols(
  'DeltaΔGammaΓThetaΘLambdaΛXiΞPiΠSigmaΣUpsilonΥPhiΦPsiΨOmegaΩinfty∞nabla∇partial∂forall∀exists∃emptyset∅degree°alephℵwp℘top⊤bot⊥angle∠',
  TYPE_IDENT,
  ATTR_NORMAL
)
parseSymbols(
  'prime′cdot⋅times×pm±div÷sum∑prod∏coprod∐int∫iint∬iiint∭oint∮leftrightarrow↔Leftarrow⇐Rightarrow⇒Leftrightarrow⇔cdots⋯in∈notin∉subset⊂supset⊃subseteq⊆supseteq⊇cup∪cap∩to→rightarrow→leftarrow←gets←dots…ldots…le≤leq≤ge≥geq≥bigcap⋂bigcup⋃bigvee⋁bigwedge⋀bigoplus⨁bigotimes⨂bigodot⨀biguplus⨄bigsqcup⨆downarrow↓uparrow↑updownarrow↕Downarrow⇓Uparrow⇑Updownarrow⇕longrightarrow⟶longleftarrow⟵longleftrightarrow⟷Longrightarrow⟹Longleftarrow⟸Longleftrightarrow⟺mapsto↦longmapsto⟼nearrow↗searrow↘nwarrow↖swarrow↙hookrightarrow↪hookleftarrow↩rightharpoonup⇀rightharpoondown⇁leftharpoonup↼leftharpoondown↽',
  TYPE_OP
)
parseSymbols('neq≠ne≠lt<gt>', TYPE_OP, ATTR_NORMAL)
parseSymbols(
  'mp∓lor∨land∧oplus⊕ominus⊖otimes⊗oslash⊘odot⊙circ∘bullet∙star⋆ast∗setminus∖wr≀diamond⋄sqcap⊓sqcup⊔triangleleft◁triangleright▷',
  TYPE_OP,
  ATTR_BIN
)
parseSymbols(
  'approx≈sim∼cong≅propto∝equiv≡ni∋perp⟂parallel∥mid∣nmid∤ll≪gg≫simeq≃prec≺succ≻preceq⪯succeq⪰vdash⊢dashv⊣models⊨owns∋sqsubset⊏sqsupset⊐sqsubseteq⊑sqsupseteq⊒',
  TYPE_OP,
  ATTR_REL
)

// Register standard math function names
for (const name of 'sin cos tan cot sec csc log lg ln lim exp max min sup inf det gcd arcsin arccos arctan sinh cosh tanh coth deg arg'.split(
  ' '
)) {
  SYM_MAP[name] = [TYPE_FUNC, name]
}

// Register TeX spacing commands with px widths
for (const [k, v] of [
  [',', 3],
  [':', 4],
  [';', 5],
  ['!', -3],
  [' ', 4],
  ['quad', 16],
  ['qquad', 32],
  ['thinspace', 3],
  ['medspace', 4],
  ['thickspace', 5],
  ['enspace', 8],
  ['negthinspace', -3],
  ['negmedspace', -4],
  ['negthickspace', -5]
]) {
  SYM_MAP[k] = [TYPE_SPACE, v + 'px']
}
