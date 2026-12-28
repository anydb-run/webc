# Üst panelin xarici keçidlər menyusu

Kod evsahibliyi platformalarını, sosial media hesablarını və ya digər xarici keçidləri eyni düymənin altında toplayın. Hər keçid yeni sekmedə açılır, eyni zamanda brauzerin sağ klik menyusundan ünvanı kopyalamaq da mümkündür.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` keçidləri ötrrülən ardıcıllıq üzrə göstərir. Hər element `[açar adı, ünvan]` formatındadır, zəhmət olmasa etibarlı HTTP və ya HTTPS ünvanları ötürün.
- Boş siyahı halında düymə göstərilmir. Yalnız bir element olduqda, ikonə klikləməklə keçid birbaşa açılır. Birdən çox element olduqda, düyməyə klikləyin və ya yuxarı-aşağı ox düymələri ilə menyunu açın, sonra ox düymələri ilə element seçin və Enter ilə keçidi açın. Esc düyməsi ilə menyu bağlanır və fokus yenidən düyməyə qaytarılır.
- `github` və `atomgit` standart olaraq ikon və platforma adını özündə daşıyır. Digər açarlar üçün standart olaraq zəncir ikonu və açar adı göstərilir. Açar adı keçidin CSS sinif adıdır; `--link-icon: url('./svg/bsky.svg')` dəyərini `:is(.LinkMenu.bsky, .LinkMenu .bsky)` seçicisi vasitəsilə təyin etmək olar.
- `$i18n` callback-inin daxilində `init(menyu_adı, keçid_adları_siyahısı)` çağıraraq adları ilkin ardıcıllıq üzrə yeniləmək və fokusun saxlanmasını təmin etmək olar. Ad siyahısı göstərilmədikdə standart adlardan istifadə olunur. Tək keçid halında düymə adı kimi siyahının ilk elementi istifadə edilir.
- `unmount()` menyunu bağlayır, düyünləri və hadisə dinamiklərini silir; təkrar çağırıla bilər.
