# Qisqa pastki chiziq belgilar paneli

`webc add TabLine` komandasini ishga tushiring. Bir xil hududda bir nechta ko‘rinishni almashtirish uchun mos, masalan, «So‘nggi o‘qilganlar» va «Meniing saqlaganlarim». Hozirgi belgi to‘q rangdagi matn va qisqa pastki chiziq bilan belgilanadi. O‘z kontent paneliga ega bo‘lish yoki tanlovni saqlash zarur bo‘lsa, [Tab](https://webc.site/zh/ui/Tab) dan foydalaning.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('O‘qish tarixi', ['So‘nggi o‘qilganlar', 'Meniing saqlaganlarim'])
```

- `TabLine(dom, value_li, active_val, onChange)` belgilarni ketma-ket ulaydi; qiymatlar son yoki satr shaklida bo‘lishi mumkin. Dastlabki kontentni sahifa o‘zi chizib chiqaradi.
- `init(title, label_li)` belgilar panelining kirish imkoniyati uchun nomini va har bir belgi matnini bir martada sozlaydi. Til almashtirilganda uni qayta chaqiring; tanlangan belgi va fokus saqlanib qoladi.
- Belgini bosish yoki chap-o‘ng yo‘nalish tugmalarini bosish orqali almashtiring; `Home` va `End` tugmalari boshlang‘ich yoki oxirgi belgiga o‘tkazadi. Tanlangan qiymat o‘zgarganda `onChange(value, keyboard)` chaqiriladi, qaytish qiymatini qaytarish shart emas. `keyboard` yo‘nalish tugmalari yoki boshlang‘ich/oxirgi tugmalar orqali almashtirilganini bildiradi; bu shaklni qayta yaratgandan keyin fokusni tiklash uchun qulay.
- `setVal('saved')` orqali faol ravishda almashtiring; `setVal('saved', false)` esa faqat tanlangan holatni sinxronlaydi. Sahifadan chiqishda `unmount()` ni chaqiring.

[Auth](https://webc.site/zh/ui/Auth) ushbu komponentni [DropChoice](https://webc.site/zh/ui/DropChoice) bilan birlashtiradi. Telefon paroli va SMS orqali kirish uchun bitta belgi ishlatiladi; tushirib ochiladigan menyuda joriy kirish usuli belgilanadi.
