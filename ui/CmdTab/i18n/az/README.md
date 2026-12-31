# Çoxsaylı mənbə əmrləri keçid paneli

`Tab`、`Select`、`Code` və `store` elementlərindən ibarət birləşmiş əmr göstərmə paneli; səhifə başlıqlarına daxili endirimli seçimlər əlavə etmək, real vaxtda əmr çıxışını sinxronizasiya etmək və yerli tərcihləri qorumaq mümkündür.

## Giriş nöqtələri

Hər bir tab `renderCmd(value)` funksiyasını təmin etməli və cari seçimə uyğun əmr sətrini qaytarmalıdır. Açılan siyahı seçimi olmadıqda boş siyahı ötürülməlidir. Tablar və açılan siyahılar ayrı yaddaş açarlarından istifadə edir. Xarici parametrlər dəyişdikdə əmrləri yenidən hesablamaq üçün `refresh()`, yükləmə ləğv edildikdə isə `unmount()` çağırılmalıdır.

## İstifadə nümunəsi

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Onlayn',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokal',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametr və qayıt dəyərləri

- `dom`：sahib düyünün montaj nöqtəsi
- `tab_li`: Sekme tuple siyahısı `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, burada `opt_li` `[[value, label, meta?], ...]` tuple siyahısıdır
- `active_val`：defolt aktiv səhifənin açar dəyəri
- `store_key`：seçilmiş səhifənin qorunması üçün istifadə olunan seçilən açar adı
- Qayıtdırır `[setLabels, refresh, unmount]`：səhifə başlıqlarının dinamik yenilənməsi, əmr məzmununun məcburi yenilənməsi və montajdan çıxarılma təmizləmə funksiyası
