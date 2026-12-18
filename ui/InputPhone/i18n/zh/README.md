# 可搜索国家或地区区号的手机号输入框

使用 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 按区号、当前语言的地区名、英文名或两位地区代码筛选。按上下键选择，回车确认，Esc 取消。也可以在手机号栏粘贴带加号的完整号码。

```js
const phone = InputPhone(form)
phone.init('手机号')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('手机号', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')` 的第三个参数指定地区和区号。初始值可填本地号码或以 + 开头的完整号码，完整号码按最长区号拆分。
- `init(label, hint?)` 原地更新手机号标签和提示。切换界面语言时，地区名由浏览器的 `Intl.DisplayNames` 更新。
- `input` 是本地号码输入框。切换区号也会触发该输入框的 `input` 事件。
- `number()` 返回带加号和区号的号码字符串，去掉空格、括号与连字符，保留前导零。区号无效、本地号码为空、含非数字字符或总计超过 15 位数字时返回空字符串。各地号码规则由业务方校验。
- `selection()` 返回地区代码与区号组成的选项标识，例如 `CA+1`。重新挂载时传回该值，可区分共用区号的地区。
- `preference()` 返回已选的地区标识，自动推断时返回空字符串。重新挂载时传回该值，可保留自动匹配行为。
- `unmount()` 关闭下拉框，解除存储绑定，移除节点、监听与语言订阅。

## 默认区号与本地记忆

未指定初始号码和地区时，优先读取同名记录。没有记录时，使用 [$i18n](https://webc.site/zh/ui/$i18n) 的当前语言 `LANG`，通过 [country](https://webc.site/zh/ui/country) 推断常用地区。例如 `zh` 选 +86，`zh-TW` 选 +886，`ja` 选 +81。地区不在短信列表中时使用 +86。只有未编辑的空输入框会跟随语言切换默认区号。

默认不读写本地存储。调用 `setName('checkout')` 后，输入框的 `name` 为 `checkout`，通过 [storeBind](https://webc.site/zh/ui/storeBind) 在 `webc:phone:checkout` 记录最近输入的地区、区号与本地号码。同名实例在同一页面和同源标签页间同步。收件人与联系人等独立字段应使用不同名称。

清空号码会保留区号。调用 `setName('')` 停止同步，保留当前值和已有记录。号码以明文保存在浏览器中，共用设备时应谨慎启用。

## 区号来源

区号依据[阿里云国际电话代码](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)整理，并按[短信目的地清单](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)补充[荷属加勒比区号 +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)。列表保存在本地，实际可发送范围以短信服务开通情况为准。
