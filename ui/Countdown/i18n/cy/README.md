# Cownt i lawr cylch

Mae bwa du yn byrrhau dros amser, ac mae canol y cylch yn dangos nifer yr eiliadau sydd weddill. Gellir ei roi wrth ymyl testun botwm, neu ei ddefnyddio ar ei ben ei hun.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- Mae `Countdown(dom, onTick?)` yn dychwelyd ffwythiant cychwyn a ffwythiant dadsefydlu. Ar gychwyn, gelwir y ffwythiant yn syth, ac yna mae'n diweddaru unwaith yr eiliad. Pan fydd yn dod i ben, gelwir y ffwythiant gyda `0` a chuddir y cylch.
- Mae `init(seconds, end?)` yn derbyn cyfanswm yr eiliadau ac amserstamp terfynol dewisol (mili-eiliadau). Os na roddir amserstamp terfynol, mae'n dechrau cyfrif o'r foment honno ymlaen. Wrth adfer cownt i lawr sydd eisoes yn bodoli, rhowch y cyfanswm eiliadau gwreiddiol a'r amserstamp terfynol, a chadwir cynnydd cyfredol y bwa.
- Bydd galw `init` eto yn disodli'r cyfrif blaenorol. Mae `init(0)` yn ei orffen ar unwaith, ac mae `unmount()` yn clirio'r timer ac yn tynnu'r cylch.
