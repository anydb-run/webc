# Qısa alt xəttli nişançı paneli

`webc add TabLine` əmrini işə salın. Eyni bölmədə bir neçə görünüş arasında keçid etmək üçün uyğundur, məsələn, «Son oxunanlar» və «Seçdiklərim». Hazırda aktiv nişançı tünd rəngli mətn və qısa alt xəttlə işarələnir. Öz məzmun paneliniz olsun və ya seçimi saxlamaq istəyirsinizsə, [Tab](https://webc.site/zh/ui/Tab) komponentindən istifadə edə bilərsiniz.

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Oxu tarixçəsi', ['Son oxunanlar', 'Seçdiklərim'])
```

- `TabLine(dom, value_li, active_val, onChange)` nişançıları ardıcıllıqla yerləşdirir; qiymətlər ədəd və ya simvol sırası şəklində ola bilər. Səhifə ilkin məzmunu özü render edir.
- `init(title, label_li)` nişançı panelinin əlçatanlıq adını və hər elementin mətnini bir dəfəyə təyin edir. Dil dəyişdirildikdə yenidən çağırın; seçilmiş element və fokus qorunur.
- Nişançılar arasında keçid etmək üçün klikləyin və ya sol-sağ ox düymələrindən istifadə edin; `Home` və `End` ilk və son nişançılara keçir. Seçilmiş qiymət dəyişdikdə `onChange(value, keyboard)` çağırılır; qaytarılacaq qiymət tələb olunmur. `keyboard` keçidin ox düymələri və ya başlanğıc/son düymələri vasitəsilə edildiyini bildirir; bu, formanı yenidən qurduqdan sonra fokusu bərpa etmək üçün faydalıdır.
- `setVal('saved')` aktiv keçidi proqramlı şəkildə dəyişir, `setVal('saved', false)` isə yalnız seçilmiş vəziyyəti sinxronlaşdırır. Səhifədən çıxarkən `unmount()` çağırın.

[Auth](https://webc.site/zh/ui/Auth) bu komponenti [DropChoice](https://webc.site/zh/ui/DropChoice) ilə birləşdirir. Telefon parolu və SMS vasitəsilə giriş eyni nişançıdan istifadə edir; açılan menyu cari üsulu işarələyir.
