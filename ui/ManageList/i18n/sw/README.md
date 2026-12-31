# Orodha yenye vipaumbele na menyu ya vitendo

Inaonyesha kwa mpangilio kuanzia kipaumbele cha juu hadi cha chini; vipaumbele vinavyofanana hudumisha mpangilio wa awali. Inafaa kuweka akaunti ya sasa au mawasiliano makuu katika mstari wa kwanza. Orodha ya asili haibadilishwi.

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
    init(name, ['Chagua'])
  }
)
```

`render(item, { row, tools, menu, un_li })` hutekelezwa mara moja kwa kila kipande cha data. Weka sehemu kuu kwenye `row`, picha ya wasifu au vitufe vya ziada kwenye `tools`. Sehemu ya zana inapokuwa tupu, hufutwa kiotomatiki.

`menu([[pick, iconClass?], ...])` hutumia [DropMenu](https://webc.site/zh/ui/DropMenu), na baada ya kuchagua huita `pick(trigger)`. `init(title, label_li)` inayorudishwa inaweza kusasisha maandishi mahali pake. Ongeza masikilizi ya ziada na vitendaji vya kuondoa vipengele vya ndani kwenye `un_li`; ukiondoka kwenye ukurasa, ita `unmount()`.

## Vigezo na Utoaji

`ManageList(dom, item_li, priority, render)` hurudisha kitendaji cha kuondoa.

- `dom` ni chombo cha kuunganisha, `item_li` ni orodha ya awali ya data, na `priority(item)` hurudisha namba ya kipaumbele; data hupangwa kwa uthabiti kuanzia kipaumbele cha juu hadi cha chini, na orodha ya asili haibadilishwi.
- `render(item, context)` hujenga maudhui kwa kila kipande cha data; `context` inajumuisha `row`, `tools`, `menu` na `un_li`. `row` ni nodi ya mstari mkuu, `tools` ni nodi ya sehemu ya zana, na `un_li` hukusanya masikilizi na vitendaji vya kuondoa vipengele vya ndani.
- `menu(action_li)` hujenga menyu ya vitendo; kila kipande cha `action_li` ni `[pick, iconClass?]`, na hurudisha kitendaji cha uanzishaji cha DropMenu, `init(title, label_li)`.
