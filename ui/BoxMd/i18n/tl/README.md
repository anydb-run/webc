# Basahin ang Markdown sa isang popup

Patakbuhin ang `webc add BoxMd` para ipakita ang kasunduan ng user, dokumentasyon ng tulong, at mga pahina ng instruksyon. Ipasa ang address ng Markdown file kapag tinatawag ito.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` ay muling gumagamit ng [Box](https://webc.site/zh/ui/Box) at [Md](https://webc.site/zh/ui/Md). Sa default, ikinakabit ito sa root node ng pahina; kapag isinara, ibinabalik nito ang orihinal na focus. Ang `await BoxMd(url)` ay nagbabalik ng `false`. Ang popup ay para lamang sa pagbabasa; ang pagsasara nito ay hindi magpapadala ng talaan ng pagsang-ayon.

- Ginagamit ng component ang `GET` request para sa address ng dokumento; kapag matagumpay ang server, direktang ibinabalik nito ang Markdown text. Binabasa ng component ang katawan gamit ang `Response.text()`. Kung may problema sa network o hindi 2xx ang response, ipapakita ang button para subukang muli.
- Ang `$LANG` sa address ay papalitan ng kasalukuyang wika, halimbawa, `/legal/zh/terms.md`. Kapag nagpalit ng wika sa loob ng popup, muling i-lo-load ito, at ititigil ang lumang request.
- Ang unang heading level 1 ng dokumento ay ipinapakita sa itaas ng katawan. Ang mga relative link at larawan ay batay sa direktoryo ng dokumento.
- Ang popup ay sumasakop ng hanggang 76% ng taas ng viewport; ang scrollable area ng katawan ay sumasakop ng hanggang 68%. Para sa maiikling dokumento, umaangkop ito sa nilalaman; para sa mahahabang dokumento, gumagamit ito ng virtual scrollbar ng [Scroll](https://webc.site/zh/ui/Scroll), na sumusuporta sa pag-drag, scroll wheel, at touch.
- Agad na ipinapakita ang [Load](https://webc.site/zh/ui/Load) kapag binuksan ang popup, habang hinihiling ang dokumento at naglo-load, nagre-render, at nag-i-scroll ng mga component ayon sa kailangan. Kung mabigo ang pag-load, maaaring subukang muli. Ang pagpindot sa `Esc` ay nagsasara lamang ng pinakamataas na popup. Kung kailangan ng manu-manong pagsasara, gamitin ang named export na `mdDialog(url, dom?)`, na nagbabalik ng `[result, close]`. Tawagin ang `close()` para isara ang popup, at gamitin ang `await result` para maghintay hanggang matapos ang popup.
