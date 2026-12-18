# Verifikuesi i zgjedhjes së pikash binar me disa raunde

Komponenti i verifikimit me klikim bazuar në protokollin e kodimit binar `@i18n.site/icode`, me tërheqje të sfidës përmes `POST /captcha`, rifreskim në vend kur dështon, kalim realtim shumëgjuhësh dhe radhë FIFO me dritare pop-up në seri, i përshtatshëm me middleware-n e verifikimit në server të kuadrit `hix` dhe me verifikimin aktiv `reqCap`.

- Montimi: `Captcha(dom, onSubmit, opt_li?)` kthen një funksion çmontimi. Përmes një kërkesë `POST` drejt `CAP_PATH` (vlera e paracaktuar: `/captcha`), merret kuadri `Challenge`; pas përfundimit të klikimit, kodimi `(Seed, Vec<(u16, u16)>)` thërrill `onSubmit(frame, signal)`: kur kthehet `Uint8Array`, sfida rifreskohet në vend; kur kthehet `false`, sfida tërhiqet përsëri; kur kthehet `true` ose `undefined`, kalohet në gjendjen e përfundimit dhe aktivizohet `CAP_DONE`.
- Dritarja pop-up: `captchaOpen(onSubmit, opt_li?)` ekzekuton verifikimin brenda një dritareje pop-up transparente dhe i përcjell thirrjet `onSubmit`; kur përfundon kthen `true`, kur dritarja mbyllet ose ndërpritet nga `CAP_SIGNAL` i jashtëm kthen `undefined`.
- Integrimi: `captchaSolver(opt_li?)` kthen `[handler, abort]`, një përpunues FIFO me dritare pop-up në seri; `captchaSolve` është instanca parazgjedhuse dhe mund të përcillet drejtpërdrejt në `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Kur nisin njëkohësisht disa kërkesa verifikimi, dritaret pop-up hapen njëra pas tjetrës sipas rendit të mbërritjes; thirrjet që presin në radhë ndërpriten menjëherë kur aktivizohet `AbortSignal`, pa ndërprerë dritaren pop-up aktuale; ndalimi i thirrjes aktuale ose mbyllja e dritares pop-up kalon menjëherë te elementi tjetër që pret.
- Kodimi dhe dekodimi: `js/codec.js` ripërdor `challengeDecode` dhe `clickEncode` të eksportuara nga `@i18n.site/icode`; koordinatat përcillen drejtpërdrejt si vektor numrash.

## Konstantet e opsioneve (`[[çelësi, vlera], ...]`)

- `CAP_PATH`: rruga ose adresa `POST` për marrjen e kuadrit të sfidës; vlera e paracaktuar: `/captcha`.
- `CAP_CHALLENGE`: `Uint8Array` opsional i kuadrit binar të sfidës që ngarkohet paraprakisht; në rast dështimi të analizimit, kthehet automatikisht te `CAP_PATH`.
- `CAP_DOM`: nyja opsionale e enës ku montohet dritarja pop-up.
- `CAP_SIGNAL`: `AbortSignal` opsional; kur aktivizohet, mbyll dritaren pop-up dhe anullon kërkesat në proces.
- `CAP_DONE`: funksioni opsional i kthimit pas përfundimit, i cili aktivizohet pasi përfundon shfaqja e gjendjes së suksesit.
- `SOLVER_FN` / `SOLVER_ABORT`: konstantet e indekseve të tuplës së kthyer nga `captchaSolver()`.
