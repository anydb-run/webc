# Menu ng mga external link sa top bar

Ilagay ang code hosting platform, social media account, o iba pang external link sa iisang button. Bawat link ay bubukas sa bagong tab, at maaari ring kopyahin ang address gamit ang right-click menu ng browser.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` Nagpapakita ng mga link ayon sa pagkakasunod-sunod na ipinasa. Bawat item ay `[pangalan ng key, address]`; mangyaring magpasa ng mapagkakatiwalaang HTTP o HTTPS address.
- Hindi ipapakita ang button kung walang laman ang listahan. Kung iisa lang ang item, direktang bubuksan ang link kapag pinindot ang icon. Kung marami, i-click ang button o pindutin ang up/down arrow key para i-expand ang menu, pagkatapos ay pumili gamit ang arrow keys at pindutin ang Enter para buksan. Pindutin ang Esc para isara ang menu at ibalik ang focus sa button.
- Ang `github` at `atomgit` ay may kasamang icon at pangalan ng platform. Para sa ibang key, default na ipinapakita ang chain-link icon at ang pangalan ng key. Ang pangalan ng key ay CSS class name din para sa link; maaaring gamitin ang `:is(.LinkMenu.bsky, .LinkMenu .bsky)` para itakda ang `--link-icon: url('./svg/bsky.svg')`.
- Maaaring tawagin ang `init(pangalan ng menu, listahan ng mga pangalan ng link)` sa loob ng `$i18n` callback para i-update ang mga pangalan ayon sa orihinal na pagkakasunod-sunod habang pinapanatili ang focus. Kung hindi isasama ang listahan ng mga pangalan, gagamitin ang mga default na pangalan. Para sa iisang link, gagamitin ang unang item sa listahan bilang pangalan ng button.
- `unmount()` Isasara ang menu, inaalisan ang node at mga listener; maaaring tawagin nang paulit-ulit.
