# WebC kohta

WebC koosneb `@webc.site/*` põhiprimtiividest ja `ui/` jagatavatest moodulitest ning järgib arhitektuuripõhimõtet „SEO-sõbralik sisu antakse staatiliselt otse välja, interaktiivsus hüdratakse isoleeritud saartena“.

## Valemite vajaduspõhise renderdamise kontroll

See leht sisaldab matemaatilisi valemeid. Ehitus- ja arendusteenindaja tuvastab need automaatselt ning lisab vajaduse korral `site.nt` konfiguratsioonis määratud matemaatiliste fondide stiililaadi (`18s` eraldiseisev `m.css`) ja kohaliku MathML-i märgendid; lehed ilma valemiteta ei laadi ühtegi valemi skripti ega fondi, mistõttu puudub seotud koormus.

Reasisene energia valem $E = mc^2$ ja tõukejõu valem $L = \frac{1}{2}\rho v^2 S C_L$ ning Gaussi integraal:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Arhitektuuri kihistus

| Tase | Kataloog | Ülesanded |
| :--- | :--- | :--- |
| Alusprimitiivid | `pkg/` | Web DOM-i primitiivid, kompilatsiooniaegne i18n, Rsbuild, SSG-mootor |
| Jagatavad moodulid | `ui/` | Stiiliprimitiivid, puhtad JS-tööriistad, interaktiivsed komponendid, nullregulaaravaldustega Markdown ja MathML |
| Veebisaitide koostamine | `site/` | `site.nt` marsuutereeglid, Pug-i skelettmallid, kerged dünaamilised isoleeritud saared |
