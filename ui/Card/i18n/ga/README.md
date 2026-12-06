# Cártaí gloine mhuaill gan uilleach agus liostaí

Cártaí naisc/nghníomhaíochta le teaglama gloine leaththréshoilseach agus liostaí gréasáin intomhaiste; ar fhorleabaithe nochtar saighead bheag ar dheis agus tacaítear le soilsiú staid ghníomhaithe.

## Sampla úsáide

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'Cóipeáil an comhpháirt le cliceáil amháin', '/Copy']],
  ([name]) => console.log(name)
)
```

## Paraiméadair agus aschur

- Aschur réamhshocraithe `Card(dom, item_li, onPick)`: nas gréasán na gcártaí, gach eintrear `[name, brief, href?]`, tugann sé ar ais `[setList, unmount, setActive]`
- Aschur ainmnithe `cardOne(dom, name, brief, href, onTap)`: nas cáirt aonair agus tugann sé ar ais `unmount()`
