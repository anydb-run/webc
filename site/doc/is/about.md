# Um WebC

WebC samanstendur af kjarnaprimitífapakka `@webc.site/*` og útbreiðanlegum einingum `ui/`, og heldur fast við arkitektúrmarkmiðið „SEO-hagkvæmt innihald berst út stöðugt, en víxlverkunareiginleikar eru virkjaðir með eyjarefnun“.

## Staðfesting á formúlaviðmótun að þörfum

Þessi síða inniheldur stærðfræðiformúlur. Smíði- og þróunarservarinn greinir þær sjálfkrafa og innleitar að þörfum stílblað fyrir stærðfræðiletri úr `site.nt`-stillingunni (sjálfstætt `m.css` fyrir `18s`) ásamt innfæddum MathML-merkjum; síður án formúlna valda engum aukakostnaði vegna formúluskripta eða innlestrar leturgerða.

Línubundin orkujafna $E = mc^2$ og lyftikraftajafna $L = \frac{1}{2}\rho v^2 S C_L$, auk Gauss-heildis:

$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$

## Lagauppbygging

| Laga | Stikla | Ábyrgð |
| :--- | :--- | :--- |
| Grunnprimitíf | `pkg/` | Web DOM-primitíf, i18n á þýðingartíma, Rsbuild, SSG-vél |
| Útbreiðanlegar einingar | `ui/` | Stílaprimitíf, hrein JS-verkfæri, víxlverkunarþættir, Markdown án reglulegra mynstur og MathML |
| Samsetning vefsamstæðu | `site/` | `site.nt`-leiðareglur, Pug-grindarsniðmát, léttvægar kvikar eyjar |
