# ബഹുഭാഷാ മൂലകാലിക അക്ഷരലേഖനം

റൻഡർ ചെയ്ത റേഖയ്ക്കും ഗ്ലൈഫ് ഔട്ട്‌ലൈനിനും ഒരേ സമയത്ത് വരച്ചു ചേർക്കുന്നു; ആദ്യം താഴെയുള്ള മൗലിക രേഖയിൽ ചരിവ് വരകൾ വച്ച് കെട്ടുന്നു, പിന്നെ ഉയരം കുറഞ്ഞ ഷിമ്മുകളും ഉയരം കൂടിയ മുകളിലെ ശൂന്യമായ ഘടനയും മുകളിലേക്ക് ഉയർത്തുന്നു, അതിനു ശേഷം താഴെ മുതൽ മുകളിലേക്ക് നിറക്കളം പൂരിപ്പിക്കുന്നു. ഒത്തു ചേരുമ്പോൾ മൗലിക രേഖ മങ്ങിപ്പോകുന്നു; ചരിവ് വരകൾ മൗലിക രേഖയുടെ വരകളുടെ ഉൾക്കുള്ളിലെ മാത്രം കാണപ്പെടുന്നു; അക്ഷശൂന്യത സുതാര്യമായി തുടരുന്നു. ബ്രൗസർ അക്ഷരശൈലി, ലിഗറ്റേറുകൾ, വരി ഓട്ടം എന്നിവയ്ക്ക് ഉത്തരവാദി; പല വരിയുള്ള റേഖയുടെ ഉയരം പരിമിതി, യഥാർത്ഥ ഗ്ലൈഫിന്റെ മുകളിലെ വര പ്രകാരം നിശ്ചയിക്കുന്നു.

[ത്രിമാന അക്ഷലേഖനത്തിന്](../../../Word3d/i18n/zh/README.md) അടുത്ത് അക്ഷരം മാത്രമുള്ള ഒരു `.Brief` വെച്ചാൽ മതി. ഒറ്റയ്ക്ക് ഉപയോഗിക്കുമ്പോൾ ഹോസ്റ്റ് ഉപകരണവും [അക്ഷലേഖന പരാമീറ്ററുകളും](../../../wgpu/draft/letter.js) ഫ്രെയിം ലൂപ്പും നൽകുന്നു.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Initialization മുൻപ് `pose`-ൽ letter gradient-ന്റെ മൂന്ന് നിറങ്ങളും side wall നിറവും നൽകണം. ഓരോ frame-ലും parameters update ചെയ്ത് `draw(progress, force)` call ചെയ്യുന്നു; stroke progress 0 മുതൽ 1 വരെ. Size, font, translation മാറ്റങ്ങൾ host-നെ re-layout ചെയ്യാൻ ഉണർത്തുന്നു.
- Canvas commit ചെയ്ത ശേഷം original text node-നെ take over ചെയ്യുന്നു; രണ്ടാം text layer വേണ്ടതില്ല. Host display ചെയ്യപ്പെടാത്തപ്പോൾ അല്ലെങ്കിൽ dynamic effects കുറയ്ക്കേണ്ടപ്പോൾ `hide()` call ചെയ്യുന്നു; unmount ചെയ്യുമ്പോൾ `dispose()` call ചെയ്യുന്നു. खाली text, multi-node content, canvas create ചെയ്യാനാവാത്ത environments എന്നിവയിൽ original layout തുടരുന്നു.
- [Chinese strokes](../../js/han.js) reveal order മാത്രം control ചെയ്യുന്നു. ഓരോ hex digit pair-ഉം x, y coordinate ആയി കാണിക്കുന്നു; space = pen lift. Configure ചെയ്യാത്ത characters reading order പ്രകാരം glyph-ൽ spread ചെയ്യുന്നു; cursive joins, combining marks എന്നിവ full-line layout നിലനിർത്തുന്നു.
