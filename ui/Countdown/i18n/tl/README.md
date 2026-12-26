# Countdown sa anyong singsing

Umiikli ang itim na arko habang lumilipas ang oras, at ipinapakita sa gitna nito ang natitirang segundo. Puwede itong ilagay sa tabi ng teksto ng button o gamitin nang mag-isa.

```js
const [init, unmount] = Countdown(button, (remaining) => {
  button.disabled = remaining > 0
})
init(60)
```

- `Countdown(dom, onTick?)` Nagbabalik ng function para simulan ang countdown at function para alisin ito. Agad na tinatawag ang callback sa pagsisimula, pagkatapos ay nag-a-update kada segundo. Kapag natapos na, tinatawag ang callback na may `0` at itinatago ang singsing.
- `init(seconds, end?)` Tumatanggap ng kabuuang bilang ng segundo at ng opsyonal na timestamp ng deadline (sa millisecond). Kung hindi ilagay ang deadline, magsisimulang magbilang mula sa kasalukuyang oras. Para ipagpatuloy ang isang countdown na dati nang umiiral, ipasa ang orihinal na kabuuang segundo at deadline; mananatili ang kasalukuyang progreso ng arko.
- Ang muling pagtawag sa `init` ay papalitan ang nakaraang countdown. Ang `init(0)` ay agad na magtatapos, habang ang `unmount()` ay magpapalinis ng timer at tatanggalin ang singsing.
