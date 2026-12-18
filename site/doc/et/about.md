# WebC kohta

WebC koosneb `@webc.site/*` põhiprimtiividest ja `ui/` jagatavatest moodulitest ning järgib arhitektuuripõhimõtet „SEO-sõbralik sisu antakse staatiliselt otse välja, interaktiivsus hüdratakse isoleeritud saartena“.

## Valemite vajaduspõhise renderdamise kontroll

See leht sisaldab matemaatilisi valemeid; ehitus- ja arendusteenindus tuvastab need automaatselt ning lisab vajaduse korral Latin Modern Math'i fondi (`math.woff2`) ja kohaliku MathML-i märgendid. Lehtedel, mis ei sisalda valemeid, ei teki valemiskriptide ega fontide laadimise lisakulu.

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
