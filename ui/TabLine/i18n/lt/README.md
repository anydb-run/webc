# Trumpų brūkšnelių skirtukų juosta

Vykdykite `webc add TabLine`. Tinka keliems vaizdams toje pačioje srityje perjungti, pavyzdžiui, „Neseniai skaityta" ir „Mano mėgstamiausi". Dabartinis skirtukas pažymimas tamsiu tekstu ir trumpu brūkšneliu. Jei reikia turinio skydelio ar pasirinkimo išsaugojimo, naudokite [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Skaitymo istorija', ['Neseniai skaityta', 'Mano mėgstamiausi'])
```

- `TabLine(dom, value_li, active_val, onChange)` iš eilės prijungia skirtukus; reikšmės gali būti skaičiai arba eilutės. Puslapis pats atvaizduoja pradinį turinį.
- `init(title, label_li)` vienu metu nustato skirtukų juostos prieinamumo pavadinimą ir kiekvieno elemento tekstą. Keičiant kalbą komandą reikia iškviesti dar kartą; išrinktas elementas ir fokusas išlieka.
- Spustelėję arba paspaudę kairę arba dešinę rodyklę perjungiama; `Home` ir `End` perkelia į pirmąjį arba paskutinį. Pasikeitus pasirinktai reikšmei iškviestas `onChange(value, keyboard)`; grąžinti reikšmės nereikia. `keyboard` nurodo, kad perjungta rodyklėmis arba pradžios/pabaigos klavišais, todėl tinka fokusui atkurti, kai forma sukurta iš naujo.
- `setVal('saved')` aktyviai perjungia; `setVal('saved', false)` tik sinchronizuoja pasirinkimo būseną. Paliekant puslapį iškviesta `unmount()`.

[Auth](https://webc.site/zh/ui/Auth) sujungia šį komponentą su [DropChoice](https://webc.site/zh/ui/DropChoice). Telefono slaptažodžio ir SMS prisijungimas naudoja tą patį skirtuką; išskleidžiamasis meniu žymi dabartinį būdą.
