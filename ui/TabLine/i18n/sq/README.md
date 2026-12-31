# Shiriti i etiketave me vijë të shkurtër

Ekzekutoni `webc add TabLine`. Është i përshtatshëm për të kaluar mes disa pamjeve në të njëjtën zonë, për shembull «Leximet e fundit» dhe «Të preferuarat e mia». Etiketa aktuale shënohet me tekst të errët dhe një vijë të shkurtër. Mund të përdoret [Tab](https://webc.site/zh/ui/Tab) kur nevojitet një panel përmbajtjeje i integruar ose ruajtja e zgjedhjes.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historia e leximeve', ['Leximet e fundit', 'Të preferuarat e mia'])
```

- `TabLine(dom, value_li, active_val, onChange)` vendos etiketat me radhë; vlerat mund të jenë numra ose vargje. Faqja duhet ta paraqesë vetë përmbajtjen fillestare.
- `init(title, label_li)` cakton njëkohësisht emrin për aksesueshmëri të shiritit të etiketave dhe tekstin e secilës etiketë. Kur ndryshon gjuha, thirrni përsëri; zgjedhja dhe fokusi ruhen.
- Kaloni mes etiketave duke klikuar ose duke përdorur shigjetat majtas-djathtas; `Home` dhe `End` ju çojnë te etiketa e parë ose e fundit. Kur ndryshon vlera e zgjedhur, thirret `onChange(value, keyboard)`; nuk kërkohet asnjë vlerë kthimi. `keyboard` tregon se kalimi është bërë me shigjetat ose me butonat e fillit dhe fundit, gjë që është e dobishme për rivendosjen e fokusit pas rindërtimit të formularit.
- `setVal('saved')` kalon aktivisht te kjo vlerë; `setVal('saved', false)` sinkronizon vetëm gjendjen e zgjedhjes. Kur largoheni nga faqja, thirrni `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) ndërthur këtë komponent me [DropChoice](https://webc.site/zh/ui/DropChoice). Fjalëkalimi për celular dhe hyrja me SMS përdorin të njëjtën etiketë, ndërsa lista e rrëshqitshme shënon mënyrën aktuale.
