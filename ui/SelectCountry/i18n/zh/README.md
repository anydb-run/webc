# 可搜索的国家或地区选择框

展开列表直接选择，或输入当前语言的名称、英文名、两位地区代码或电话区号筛选。使用方向键和回车确认，Esc 取消。输入框显示本地化名称，回调返回稳定的两位地区代码。

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` 默认根据当前界面语言推断初始地区。切换语言时保留选项和正在输入的搜索词。
- `input` 为原生输入框。`getVal()` 返回已确认的地区代码。`isEditing()` 表示正在搜索。
- `setVal(code, notify = false)` 更新选择，默认不触发回调。`unmount()` 清理节点、监听与语言订阅。
- 选择器复用 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 的键盘交互和虚拟滚动条。与 [InputPhone](https://webc.site/zh/ui/InputPhone) 共用 [country](https://webc.site/zh/ui/country) 数据。一个地区只显示一次，共用区号的不同地区可分别选择。
