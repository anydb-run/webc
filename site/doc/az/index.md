# WebC

Minimalist funksional veb komponentləri, sıfır işləmə zamanı xərcləri, kompilyasiya zamanı çoxdillilik və statik HTML + dinamik adacıqlar saytı mühərriki.

## Əsas dizayn

- İşləmə zamanı çərçivə asılılığının olmaması: komponentlər yalnız xalis funksiyalar `(dom, ...args) => unmount` ixrac edir və incə dərəcəli `$` primitivləri vasitəsilə nativ DOM-u birbaşa idarə edir
- Kompilyasiya zamanı `$i18n` makrosu: quraşdırma mərhələsində çoxdilli mətnləri birbaşa rəqəmli yuvalar və minimal qapanma xərcləri ilə tələb üzrə bölünmüş dil paketlərinə kompilyasiya edir
- Asılılıqsız yayım zənciri: `webc dl` və `webc pub` npm quraşdırmasına ehtiyac duymadan, birbaşa brauzer ESM URL-i ilə idxal edilə və ya yerli surətdə istifadə edilə bilən komponent mənbə kodu yaradır
- Statik üstünlük, dinamik adacıqlar (SSG + Islands): əsas sənədlər, naviqasiya, komponent kataloqu və düsturların MathML-i quraşdırma zamanı birbaşa tam semantik HTML kimi çıxarılır; axtarış, dil dəyişdirmə, kodun kopyalanması və komponent sandboxları isə yüngül adacıqlar vasitəsilə tədricən genişləndirilir

> [!TIP]
> Terminalda `bun dev` əmrini işə salmaqla bu saytı `http://127.0.0.1:3000` ünvanında real vaxt rejimində əvvəlcədən nəzərdən keçirə bilərsiniz; `.md`, `.pug` və `.nt` fayllarının isti yenilənməsi dəstəklənir.

## Tez başlamaq

```sh
bun dev
bun site --ext .html --preview
```
