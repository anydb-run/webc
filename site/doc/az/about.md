# WebC haqqında

WebC `@webc.site/*` əsas primitiv paketləri ilə `ui/` paylanıla bilən modullarından ibarətdir və «SEO-uyğun məzmunun statik birbaşa çıxarılması, interaktiv qabiliyyətlərin adalar üzrə hidrasiya edilməsi» arxitektura sərhədinə sadiq qalır.

## Formulların tələb üzrə renderlənməsinin yoxlanılması

Bu səhifə riyazi formullar ehtiva edir; quruluş və inkişaf serverləri onları avtomatik müəyyən edərək tələb üzrə Latin Modern Math şriftini (`math.woff2`) və nativ MathML etiketlərini daxil edir; formulla ehtiva etməyən səhifələrdə heç bir formula skripti və ya şrift yükləmə yükü yaranmır.

Sətirdaxili enerji tənliyi $E = mc^2$ və qaldırma qüvvəsi formulu $L = \frac{1}{2}\rho v^2 S C_L$, eləcə də Qauss inteqralı:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arxitekturanın təbəqələşdirilməsi

| Təbəqə | Kataloq | Vəzifə |
| :--- | :--- | :--- |
| Aşağı səviyyə primitivləri | `pkg/` | Web DOM primitivləri, kompilyasiya zamanı i18n, Rsbuild, SSG mühərriki |
| Paylanıla bilən modullar | `ui/` | Stil primitivləri, sırf JS alətləri, interaktiv komponentlər, sıfır düzgün ifadəli Markdown və MathML |
| Sayt qrupunun yığılması | `site/` | `site.nt` marşrut qaydaları, Pug skelet şablonları, yüngül dinamik adalar |
