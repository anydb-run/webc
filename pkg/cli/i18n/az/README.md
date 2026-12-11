# @webc.site/cli

`webc` sətir komandası aləti; komponent skeletlərinin yaradılması, isti yeniləmə ilə sınaq, iki mərhələli müstəqil Web komponentlərinin qurulması, sıfır npm ilə komponentlərin yüklənməsi və quraşdırılması, çoxdilli tərcümə və kompilyasiya, statik nümayiş saytının qurulması funksiyalarını yerinə yetirir.

Hər bir alt əmr eyni zamanda modul kimi yol üzrə ixrac olunur və Node və ya Bun skriptlərində proqramlı şəkildə çağırıla bilər.

## Quraşdırma

Qlobal komanda sətiri alətini quraşdırın (əvvəlcə [Bun](https://bun.sh/) quraşdırılmalıdır):

```sh
bun i -g @webc.site/cli
```

## İstifadə

Bir komponent yaradın və onu əvvəlcədən nəzərdən keçirin və ya bütün nümayiş saytını göstərin:

```sh
# ui/Alert alt qovluğunda komponent, üslub, terminlər və nümayiş şablonu yaradın
webc new Alert

# Bütün kitabxananın nümayiş saytının inkişaf serverini işə salın
webc dev

# Tək komponent üçün sınaq serverini işə salın
webc dev Copy
```

İki mərhələdə npm asılılığı olmayan müstəqil komponent qurun və onu hədəf qovluğa endirin:

```sh
# Birinci mərhələ: ui/ qovluğunu oxunaqlı, nisbi yollu və npm asılılığı olmayan endirilə bilən komponentə (dist/dl) kompilyasiya edin
webc dl

# İkinci mərhələ: dist/dl qovluğundan CDN/npm üçün yayımlanacaq sıxılmış və onlayn URL importu mümkün olan məhsullar (dist/pub) yaradın
webc pub

# Standart npm CDN-dən Copy və onun asılı komponentlərini src/ui qovluğuna endirin (package.json dəyişdirilmir)
webc add Copy

# İhtiyaca görə yalnız müəyyən edilmiş dili endirin və mənbəni və ya çıxış qovluğunu fərdiləşdirin
webc add I18n --lang zh,en -o public/ui --src https://example.com/c/Copy.js
```

Nümayiş saytını və ya dil paketini tərcümə edib qurun：

```sh
# .nt sintaksisini yoxlayın və @i18n.site/sdk vasitəsilə artımlı tərcüməni icra edin
webc tran

# Yalnız dil paketlərini dist/i18n qovluğuna kompilyasiya edin
webc i18n

# Müstəqil nümayiş saytı qurun（eyni anda /c/ onlayn komponent paketini və komponentlər üzrə gec yüklənən nümayiş dil paketlərini ixrac edin），lokal önizləməni işə salmaq mümkündür
webc site --preview
```

## Komanda sətiri parametrləri

### `new <name>`

Göstərilən komponent qovluğunda sırf funksional komponent skeleti yaradın, eyni zamanda `i18n/<from>/README.md`, `i18n/<from>/_.nt`, `demo/_.js`, `demo/_.styl` və `demo/i18n/<from>/_.nt` fayllarını yaradın.

- `<name>`: Zorunlu mövqe parametri, komponentin adı
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`: Mənbə dilinin kodu, standart `zh`

### `dev [comp]`

Tək komponent üçün izolyasiya olunmuş sınaq və ya nümayiş saytının inkişaf serverini işə salın。

- `[comp]`: İxtiyari komponent adı; göstərilmədikdə bütün saytın nümayiş xidməti işə salınır
- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--site-dir`: Nümayiş saytının mənbə kodu qovluğu, standart `site`
- `--conf, -c`：sayt konfiqurasiya faylının yolu，standart olaraq `<site-dir>/site.nt` oxunur
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--ext`：sayt marşrutlarının uzantısını əvəz edin
- `--port`: Web sınaq portu, standart dəyər `3000`
- `--host`: Dinləmə hostu, standart `127.0.0.1`

### `dl`

Birinci mərhələli quraşdırma: Komponent qovluğunu oxunaqlı, npm asılılığı olmayan müstəqil ESM qovluğuna kompilyasiya edin (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, ortaq çalışma zamanı `_/` və `manifest.json`).

- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--out`: Çıxış qovluğu, standart `dist/dl`
- `--tran`: Quraşdırmadan əvvəl `tran` artımlı tərcüməsini icra edin, standart `false`

### `pub`

İkinci mərhələli quraşdırma: Yalnız `dl` çıxış qovluğunu oxuyun və kök qovluğunda sıxılmış `<Comp>.js` (daxili CSS, `svg/<hash>.js`-in təkrarlanmadan bölünməsi, tək komponent qovluğu `i18n/<Comp>/<lang>.js`) və `dl/` alt qovluğundan ibarət iki səviyyəli yayım paketi yaradın.

- `--dl`: Birinci mərhələli quraşdırmanın nəticə qovluğu, standart `dist/dl`
- `--out`: Yayım pakətinin çıxış qovluğu, standart `dist/pub`
- `--name`: Yaradılan `package.json` paketinin adı, standart `@webc.site/ui`
- `--ver`: Paketin versiya nömrəsini müəyyən edin; göstərilmədikdə cari iş qovluğunun `package.json` faylı oxunur və ya `0.1.0`-a qayıdılır

### `add <comp..>`

Birinci mərhələli `dl` məhsulundan npm asılılığı olmayan komponentləri və ötürülən asılılıqları hədəf qovluğa endirin; hostun `package.json` faylını dəyişdirməyin və çıxış qovluğunda yerli əl ilə dəyişdirilmiş faylları qoruyan `cache.csv` faylını saxlayın (yerli dəyişiklik aşkar edildikdə standart olaraq keçirilir və üstünə yazılmır).

- `<comp..>`: Zorunlu mövqe parametrləri; komponent adı (`Copy`), paketin tam adı (`@scope/pkg@ver/Comp`) və ya onlayn URL dəstəklənir
- `--from, --src`：komponentin mənbəyi，npm paket adı、lokal qovluq və ya uzaq HTTP ünvanı dəstəklənir，standart olaraq `@webc.site/ui`
- `-o, --out`: Hədəf yazma qovluğu, standart `src/ui`
- `--lang`: Endiriləcək dil kodlarının siyahısını müəyyən edin (geri qayıdış mənbə dili həmişə saxlanılır; göstərilmədikdə bütün mövcud dillər endirilir)
- `--force`: Yerli əl ilə dəyişdirilmiş fayllar mövcud olduqda zorla üstünə yazın, standart `false`

### `site`

Yayımlana bilən statik komponent nümayiş saytı qurun；çoxdilli HTML、`/ls/<lang>.json`、komponentlərin müstəqil nümayiş dil paketləri `/i18n/demo/<Comp>/<lang>.js` və `/c/` onlayn komponent yayım paketləri çıxış olaraq verilir。

- `--ui-dir`: Komponent kitabxanasının kök qovluğu, standart `ui`
- `--site-dir`: Nümayiş saytının mənbə kodu qovluğu, standart `site`
- `--conf, -c`：sayt konfiqurasiya faylının yolu，standart olaraq `<site-dir>/site.nt` oxunur
- `--from`: Mənbə dilinin kodu, standart `zh`
- `--ext`：marşrut keçidlərinin uzantısı（məsələn，`.html` və ya boş səth）
- `--out`: Çıxış qovluğu, standart `dist/site`
- `--suffix`: Məzmunun haslı dil paketi faylının sonluğu, standart `.js`
- `--s3`：əsas saytın istehsal dil paketlərini [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) vasitəsilə obyekt yaddaşına yükləyin，standart olaraq `false`
- `--tran`：quruluşdan əvvəl `tran` artımlı tərcüməsini icra edin（kök qovluqda `i18n.nt` mövcud olduqda onun qaydalarına uyğun tam tərcümə aparılır），standart olaraq `false`
- `--preview`：quruluşdan sonra lokal HTTP önizləmə xidmətini işə salın（404 geri qaytarma daxildir），standart olaraq `false`
- `--port`: Yerli əvvəlcədən baxış portu, standart `4173`
- `--host`: Yerli əvvəlcədən baxış hostu, standart `127.0.0.1`

### `i18n`

Qovluqdakı bütün komponent terminlərini skan edin və inkişaf rejimində komponent modulları üzrə və ya istehsal rejimində məzmun hasları üzrə yığılmış dil paketlərini kompilyasiya edib yaradın.

- `--dir`: Skan ediləcək qovluqların siyahısı, standart `['ui']`
- `--from`: Geri qayıdış mənbə dilinin kodu, standart `zh`
- `--mode`: Kompilyasiya rejimi; `prod` və `dev` dəstəklənir, standart `prod`
- `--suffix`: İstehsal paketi faylının sonluğu; boş sətr olaraq təyin edildikdə sadə has adı çıxışda yaradılır, standart `.js`
- `--out`: Yerli çıxış qovluğu, standart `dist/i18n`
- `--s3`: İstehsal dil paketlərini obyekt yaddaşına yükləyin və qaytarılan keçidləri `lang_map` faylına yazın, standart `false`
- `--tran`: Kompilyasiyadan əvvəl `tran` ilə terminləri tərcümə edin, standart `false`
- `--include-demo`: `demo` qovluğundakı terminlərin daxil edilib-edilməyəcəyi, standart `false`

### `tran`

Əvvəlcə [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile) vasitəsilə bir səviyyəli `.nt` sintaksisini və interpolyasiya dəyişənlərini yoxlayın, sonra [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) vasitəsilə terminləri və sənədləri tərcümə edin.

- `--dir`: Tərcümə ediləcək qovluqların siyahısı; boş olduqda və `i18n.nt` mövcud olduqda konfiqurasiya faylının qaydalarına uyğun icra olunur
- `-c, --conf`: Tapşırıq konfiqurasiya faylının yolunu müəyyən edin
- `--from`: Mənbə dilinin kodu, standart `zh`
- `-t, --to`: Hədəf dil kodlarının siyahısını müəyyən edin; vergüllə ayrılma və ya parametrin təkrarlanması dəstəklənir
- `--api-conf`: Model interfeysinin konfiqurasiya faylının yolu (standart olaraq `I18N_API_CONF` və ya sistem konfiqurasiya qovluğu `i18n.site/api.nt` oxunur)
- `-j, --jobs`: Ümumi tərcümənin paralellik həddi
- `--theirs`: Git ziddiyyət işarələri mövcud olduqda birləşdirmə tərəfini üstün tutun, standart `false`
- `--purge`: Hədəf qovluqdakı tərcümə keşini təmizləyin və çıxın, tərcümə interfeysinə sorğu göndərilmir, standart `false`
- `--check`: Tərcümədən əvvəl `.nt` struktur yoxlamasını icra edin; keçmək üçün `--no-check` istifadə edilə bilər, standart `true`
- `--plain`: Tərcümə irəliləyişini məcburi olaraq sətir-sətir çıxış edin; standart olaraq terminalda irəliləyiş zolağı avtomatik yenilənir, standart `false`
- `--quiet`: Real vaxt tərcümə irəliləyişinin çıxışını bağlayın, standart `false`
- `--retry`: bəzi fayllar uğursuz olduqda avtomatik təkrar tərcümə cəhdlərinin sayı, standart `3`

## Konfiqurasiya faylları

### Tərcümə tapşırığı konfiqurasiyası `i18n.nt`

`webc tran` işə salındıqda və `--dir` göstərilmədikdə, iş qovluğunda `i18n.nt` axtarılır:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: Skan ediləcək `i18n` qovluğunun yolu və ya wild-card modeli
- `from`: Mənbə dilinin kodu
- `to`: Hədəf dil kodlarının siyahısı; göstərilmədikdə bütün dəstəklənən dillərə tərcümə edilir

Model interfeysinin konfiqurasiyası `api.nt`, terminlər lüğəti `i18n.term.nt` və tərcümə keş mexanizmi [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) tərəfindən vahid şəkildə idarə olunur.

### Obyekt yaddaşına yükləmə üçün mühit dəyişənləri

`--s3` aktivləşdirildikdə, [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up) vasitəsilə məzmunun hashtına əsasən dil paketləri yüklənir; `--suffix` faylın uzantılı və ya uzantısız obyekt kimi yazılmasını müəyyən edir.
