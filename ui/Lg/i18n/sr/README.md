# Osnovni materijal i dizajnerski tokeni tečnog stakla

Обезбеђује јединствене за цео сајт `:root` CSS токене за визуелни изглед и распоред, као и класу `.Lg` за полупрозрачну површину од течног стакла; подржава преписивање променљивих од стране хоста ради једноклинчег прилагођавања теме и ширине странице.

## Primer upotrebe

```js
const panel = $div('Lg')
```

## Ugrađene varijable i stilovi

- Токени боја: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Градијенти површине и текстура наслова: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Токени распореда и ритма: `--w-max` (максимална ширина глобалног контејнера, подразумевано `1360px`), `--inset-x` (оптичка компензација унутрашњег размака за капсулу/бочну траку, `21px`), `--pad-x` (на десктопу `24px` / на мобилном `16px`), `--sp-sec` (горњи размак пре наслова поглавља, `16px` / на мобилном `14px`), `--nav-top` (помак врха прилепљене бочне траке, `68px`; у склопеном стању `:root.NavHide` аутоматски се прелази на `16px`)
- Stilska klasa `.Lg`: poluprozirna pozadina sa efektom matiranog stakla, tanka ivica i gornja unutrašnja istaknuta linija
