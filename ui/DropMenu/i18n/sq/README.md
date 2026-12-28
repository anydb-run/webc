# Meniu rënie i veprimeve

Zbulo veprimet me butonin me trekëndësh. Meniu shfaqet në shtresën më të lartë të shfletuesit; mund të vendoset brenda një dritareje pop-up ose një liste me rrëshqitje. Mbyllet automatikisht kur klikohet jashtë menusë ose kur rrëshqitet lista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Më shumë veprime', ['Rinomino', 'Krijo kopje'])
```

- `DropMenu` përshtatet për veprime me tekst. Për një element të vetëm, ikona dhe teksti qendrohen së bashku. Për një menu me disa elemente, gjerësia përcaktohet sipas rreshtit më të gjatë, teksti rreshtohet majtas.
- Çdo element i menusë është `[callback, emri_i_klasës_së_stilit_të_ikonës?]`. Kur përcaktohet një emër klase, ikona vendoset me `.emërKlase > .Ico`.
- Parametri i tretë është emri i klasës së stilit për butonin aktivizues. `DropMenu` përdor si parazgjedhje `BtnIco`.
- Në funksionin e kthimit `$i18n`, thirrni `init(emri_i_menusë, lista_e_tekstesh_të_elementeve)` për të ndërruar gjuhën. Butoni dhe meniu përdorin të njëjtin emër për aksesibilitet; flluskë nuk shfaqet kur mbahet treguesi mbi të.
- Përdorni shigjetat lart-poshtë për të hapur menunë ose për të zhvendosur fokusin; shtypni Enter për të ekzekutuar veprimin, Esc për ta mbyllur menunë dhe për t'u kthyer te butoni aktivizues.
- Thirrni `unmount()` për të hequr komponentin dhe dëgjuesit.

## Pika kryesore për integrimin

Së pari sigurohuni funksionin e kthimit për klikimin e çdo elementi, pastaj përdorni `init(trigger, label_li)` për të vendosur emrat e butonit dhe të elementeve të menusë në të njëjtin rend. Kur ndryshoni vetëm gjuhën, mjafton të rivendosni etiketat. Gjatë çinstalimit, thirrni `unmount()`.

## Parametrat dhe eksportet

- Eksportimi parazgjedhues `DropMenu(dom, item_li, cls = 'BtnIco')` kthen `[init, unmount]`. Çdo element është `[pick, iconClass?]`, `cls` është emri i klasës së stilit për butonin aktivizues.
- Eksportimi me emër `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` kthen `[init, buttons, unmount]`. `panel_cls` shton emra klasash për panelin, `fit(menu, width, height)` rregullon vendosjen e shtresës lundruese, `nextRow(buttons, index, delta)` trajton lëvizjen me shigjetat në një rrjetë me shumë rreshta.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` merr si argument nyjen e krijuar të elementit të menysë dhe kthen `[init, unmount]`. Pas zgjedhjes, menuja mbyllet fillimisht, pastaj thirret `onPick(index)`, duke ruajtur kalimin origjinal të lidhjes. Menutë me lidhje të jashtme mund të përdorin drejtpërdrejt [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Për panelin e ikonave përdorni [DropGrid](https://webc.site/zh/ui/DropGrid), për mbledhjen automatike të butonave përdorni [DropBar](https://webc.site/zh/ui/DropBar) dhe, kur duhet të shënohet elementi aktual, përdorni [DropChoice](https://webc.site/zh/ui/DropChoice).
