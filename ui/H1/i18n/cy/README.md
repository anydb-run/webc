# Pennawd graddiant argraffu canolbwyntiedig

Ar gyfer cyfuniad o deitl fawr a theitl isafael canolbwyntiedig ar ben y dudalen, drwy `background-clip: text` a chysgod mewnol crwp i greu teimlad argraffu pentwr glir.

## Pwyntiau Cysylltu

Ar ôl mowntio, galwch `init(title, brief?)` i osod y teitl a'r is-deitl yn gydamserol. Os yw'r eitem ail yn cael ei heithrio, clirir yr is-deitl. Wrth newid iaith, cadewch y nod gwreiddiol; pan fydd y dudalen yn cael ei dinistrio, galwch `unmount()`.

## Enghraifft o ddefnydd

```js
const [init, unmount] = H1(host)
init('WebC', 'Llyfrgell gydrannau croes-lwyfan minimal')
```

## Paramedrau a gwerthoedd dychwelyd

- `dom`: nod host i'w fwrw
- `title`: testun y prif deitl
- `brief`: testun y teitl isafael
- Dychwelir `[init, unmount]` i ddiweddaru cynhwys a dad-fowntio'r cydran.
