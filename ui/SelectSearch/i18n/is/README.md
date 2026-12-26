# Eintöl valskrá með leit eftir nafni, stuttum kóða og önnurum heitinum

Sláðu inn lykilorð til að sía valmöguleika, notaðu örnyflaeðir og Enter-lykil til að staðfesta, eða smelltu með mösku eða snertiskjá. Esc eyðir umbúriti og endurheimtar upprunalega val. Þegar fjarlægst inntaksrás er innihald með fullri samsvörun sjálfkrafa staðfært. Fljótandi panel notar [dropPanel](https://webc.site/zh/ui/dropPanel) í staðsetningu, langar listar endurnýtja sýningarskruna [Scroll](https://webc.site/zh/ui/Scroll) og hæðin stillist að efninu eftir sía.

```js
const city = SelectSearch(form)
city.init('bær', [['tokyo', 'Tókíó'], ['paris', 'París']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('flugvöllur', [
  ['pudong', 'Sjanghæ Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tókýó Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` festist inni í `dom`. Þegar notandi staðfestir nýjan valkost er `onChange(value)` kallað. Yfirlagið er sjálfgefið jafnbreitt og inntaksreiturinn, en einnig má senda inn samsetta eyðublaðsröð sem viðmiðunarþátt.
- `init(label, item_li, value?)` uppfærir merki og valkosti á staðnum. Hver liður er `[einkvæmt gildi, heiti, skammkóði?, samheitalisti?]`, allir reitir eru strengir og samheitalisti er strengjafylki. Heiti styðja hlutasamsvörun, en skammkóðar og samheiti styðja forskeytissamsvörun. Þegar skammkóði er stilltur birtist skammkóðinn eftir að valið er gert, en heitið flýtur fyrir ofan.
- Ef `value` er sleppt er núverandi val haldið; ef það er ógilt er fyrsti liður valinn. Tómur listi gerir inntaksreitinn óvirkan. Þegar listinn er uppfærður er leitarorðinu sem verið er að slá inn haldið.
- `input` er innbyggður inntaksreitur. `getVal()` skilar staðfestu gildi, og skilar tómum streng þegar listinn er tómur. `isEditing()` gefur til kynna að það sé óstaðfest inntak í gangi.
- `setVal(value, notify = false)` stillir valið og kallar sjálfgefið ekki á callback. Gildi sem ekki eru til eru hunsuð.
- `unmount()` lokar yfirlaginu og hreinsar hnúta, hlustendur og tungumáláskriftir.
