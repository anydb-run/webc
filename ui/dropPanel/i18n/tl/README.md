# Buksan ang floating layer malapit sa trigger button at pamahalaan ang timing ng pagsasara nito

Para sa paggamit-ulit ng Select, SelectSearch, DropMenu, at InputDate. Kasama ang LgPanel na istilo ng Lg upang iunify ang border, rounded corners, background, at shadow. Ginagamit ng floating layer ang top layer ng browser upang maiwasang maputol ng scrollable container. Responsibilidad ng tumatawag ang content, role, trigger event, at focus pagkatapos itong buksan.

```js
const panel = dropPanel(root, trigger, menu)
panel.open()
```

- Kasama sa `root` ang trigger button na `trigger` at ang floating layer na `menu`. Maaaring tukuyin sa ikaapat na parameter ang elementong gagamitin para sa pagpoposisyon; default na ginagamit ang button.
- Ang ikalimang parameter na `fit(menu, width, height)` ay maaaring i-adjust ang laki ng grid base sa lapad ng outer row at available height, na inuunang ipakita sa itaas.
- Iniuulat ng `isOpen()` ang kasalukuyang estado. Ipinapahiwatig ng `aria-expanded` ng trigger element kung nakabukas ito; maaaring piliin ang estilo ng floating layer gamit ang `:popover-open`. Muling pinoposisyon ng `position()` ang layer pagkatapos magbago ang content.
- Itinutupi ng `close()` ang layer; ibinabalik naman ng `dismiss()` ang focus sa button. Ang pag-press sa Esc ay katumbas ng `dismiss()`. Itinutupi rin ito kapag nag-click sa labas, lumipat ang focus palabas, nag-scroll ang outer container, o nagbago ang laki ng window.
- Itinutupi at nililinis ng `unmount()` ang mga listener; ang node ay aalisin ng tumatawag.
