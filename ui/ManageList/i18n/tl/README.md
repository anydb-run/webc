# Listang may priyoridad at menu ng operasyon

Ipapakita ayon sa priyoridad mula sa pinakamataas hanggang sa pinakamababa; para sa magkakaparehong priyoridad, pananatilihin ang orihinal na pagkakasunod-sunod. Angkop ito para ilagay ang kasalukuyang account o pangunahing contact sa unang linya. Hindi babaguhin ang orihinal na listahan.

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['Pumili'])
  }
)
```

Ang `render(item, { row, tools, menu, un_li })` ay isinasagawa nang isang beses para sa bawat data. Ilagay ang pangunahing nilalaman sa `row`, at ang avatar o karagdagang button sa `tools`. Awtomatikong hindi ipapakita ang tools area kung walang laman ito.

Ang `menu([[pick, iconClass?], ...])` ay gumagamit ng [DropMenu](https://webc.site/zh/ui/DropMenu); pagkatapos pumili, tatawagin ang `pick(trigger)`. Ang ibabalik na `init(title, label_li)` ay maaaring direktang mag-update ng teksto sa lugar. Idagdag ang mga karagdagang listener at cleanup function para sa mga subcomponent sa `un_li`; kapag umalis na sa page, tatawagin ang `unmount()`.

## Mga parameter at export

Ang `ManageList(dom, item_li, priority, render)` ay nagbabalik ng unmount function.

- Ang `dom` ay ang mounting container, ang `item_li` ay ang orihinal na data array, at ang `priority(item)` ay nagbabalik ng numeric na priyoridad. Ang pag-sort ay stable at mula sa pinakamataas hanggang sa pinakamababa; hindi babaguhin ang orihinal na array.
- Ang `render(item, context)` ay lumilikha ng nilalaman para sa bawat data. Kasama sa `context` ang `row`, `tools`, `menu`, at `un_li`. Ang `row` ay ang pangunahing row node, ang `tools` ay ang tools area node, at ang `un_li` ay kumokolekta ng mga listener at cleanup function para sa mga subcomponent.
- Ang `menu(action_li)` ay lumilikha ng menu ng operasyon. Ang bawat item sa `action_li` ay `[pick, iconClass?]`, at ibinabalik nito ang init function `init(title, label_li)` ng DropMenu.
