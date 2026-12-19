# Purong CSS na loading animation

Sapat na ang pag-import lang ng `Load` para maipakita ang circular loading animation. Kung mayroon nang `Lg` na na-import sa page, gagamitin nito ang color scheme at glass background nito; maaari ring gamitin ang `--c-load` para itakda ang kulay ng bilog. Awtomatikong umaangkop ang component sa system setting na nagbabawas ng dynamic effects, at walang JS runtime export.

## Mga pangunahing punto sa pag-integrate

Ilagay ang `Load` node sa bahaging naghihintay. Kapag nagsimula ang request, itakda ang `aria-busy` ng container; pagkatapos, alisin ang indicator at ibalik ang status nito. Sa loob ng button, gamitin ang `Load Sm` at itakda rin ang native na `disabled`; ang caller ang kumokontrol kung kailan ito ibabalik.

## Halimbawa ng paggamit

```js
import './ui/Load/_.js'

const box = $div('LoadBox')
$add(box, $span('Load'))
```

## Paliwanag ng mga style class

- `.Load`: Default na `24x24px` na circular loading indicator
- `.Load.Sm`: Kompaktong `16x16px` na inline o button-sized na indicator
- `.Load.Big`: Kapansin-pansing `36x36px` na loading indicator
- Ang `.LoadBox` ay nagpapakita ng loading animation sa gitna ng content area, na may default minimum height na `120px`.
- Ang `.LoadBox.LoadFloat` ay nagpapakita ng loading animation sa gitna ng viewport, na angkop para sa yugto kung kailan hindi pa na-download ang code ng popup at wala pang popup container sa page. Hindi nito haharangan ang mga click.
