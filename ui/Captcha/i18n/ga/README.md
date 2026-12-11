# Deimhneoir Cliceáil Binéir Ilbhealaigh

Comhpháirt deimhneora cliceáil bunaithe ar phrótacal frámaí binéir gan spleáchais; tacaíonn sé le hathrú teanga fíor-ama agus le cumraíú seoltaí comhéadain ghinnte agus fíoraithe, agus déantar an fíorú cliceáil go hiomlán ar an taobh cúil.

- Nascadh: `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` — tugann sé fúnctún dí-nascadh ar ais
- Pop-up: `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` — déanann sé fíorú i bpop-up gloine agus tugann sé ar ais teideal ceadúcháin binéir `Uint8Array` ón taobh cúil
- Tá modúl déchódaithe prótacail suite sa fhilléad `js/`; tugann sé aicme suíomh ar ais, gan aon leithdháileadh dinimiciúil oibiachtaí

## Paraiméadair

- `dom`: nóid coimeádáin chun an comhpháirt a nascadh
- `create_url`: seoladh comhéadan `GET` chun fráma dúshláin binéir a fháil (riachtanach)
- `verify_url`: seoladh comhéadan `POST` chun comhordanáidí cliceáil binéir a chur isteach (riachtanach)
- `browser_id`: sainaitheantas nascadh an brabhsálaí `string | Uint8Array` (riachtanach, gan giniúint réamhshocraithe)
- `fetch_bin`: iarratasóir binéir (riachtanach), le sainíomh `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`: fúnctún cúlra ar scéal fíoraithe, a ghlacann teideal ceadúcháin `Uint8Array` ón taobh cúil
