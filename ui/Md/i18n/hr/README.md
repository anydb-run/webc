# Podrazumijevano lagana i sigurna komponenta za renderiranje Markdowna

Renderira Markdown tekst u besšavne čvorove tipografskog rasporeda na platnu, filtrira opasne protokole poveznica te ugrađuje blokove koda `Code` i gumb za kopiranje.

## Ključne točke integracije

Dovoljno je proslijediti kontejner i Markdown tekst za prikaz glavnog sadržaja; blokovi koda i gumb za kopiranje montiraju se putem komponente. Ako je pozivatelj već generirao statički HTML, upotrijebite `mdHydrate(root)` kako biste preuzeli blokove koda i izbjegli ponovno renderiranje glavnog sadržaja.

## Primjer uporabe

```js
const [setMd, unmount] = Md(host, '# Naslov\n\nGlavni sadržaj')
```

Tekst koda odmah se prikazuje. Pri susretu s blokom koda učitavaju se `Code` i `Copy`, a tijekom čekanja u gornjem desnom kutu prikazuje se manji natpis `Load`. U slučaju neuspjeha učitavanja tekst se i dalje može ručno odabrati. Stvorite opcije renderiranja pomoću `mdOptions()` iz [markdown](https://webc.site/zh/ui/markdown) i proslijedite ih kao četvrti parametar. Za ažuriranje sadržaja pozovite `setMd(next_md, next_opt)`, a pri deinstalaciji pozovite `unmount()`.

## Parametri i izvozi

- Zadani izvoz `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` montira kontejner dokumenta i vraća `[setMd, unmount]`. `setMd(next_md, next_opt)` zamjenjuje glavni sadržaj i opcije.
- `codeMount(host, code, lang)` omogućuje prilagodbu blokova koda. `host` je čvor koji zauzima mjesto bloka koda, `code` je tekst koda, a `lang` oznaka jezika ograničenja. Drugi element vraćene vrijednosti služi kao funkcija za deinstalaciju. Ako se izostavi, upotrebljavaju se ugrađeni `Code` i gumb za kopiranje.
- `opt` prihvaća opcije renderiranja iz [markdown](https://webc.site/zh/ui/markdown), uključujući `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` i `font_url`.
- Opcioni povratni poziv `onTitle(title)` primuje naslov prvog zaglavlja razine 1 pri prvom renderiranju i nakon svake zamjene glavnog sadržaja. Ako naslova nema, primuje se prazan niz. Može se izravno upotrijebiti za ažuriranje naslova skočnog prozora.
- Ako su potrebni samo naslov i metapodaci, uvezite `mdBrief` iz `@webc.site/ui/markdown.js` kako biste izbjegli učitavanje stilova komponente.
- Imenovani izvoz `mdSplit(md_text = '')`: izdvaja prvi naslov s `# ` kao sažetak i vraća `[brief, body, meta]`.
- Imenovani izvoz `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` izravno renderira sadržaj u navedeni čvor i vraća funkciju za čišćenje.
- Nazovite izvoz `mdHydrate(root)`: automatski obavijte kontejnerom blokove koda `pre.MdCode` koji se statički renderiraju i pridružite gumb za kopiranje `Copy`, a zatim vratite funkciju za deinstalaciju
