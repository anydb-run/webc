# 按标签筛选卡片的下拉选择器

把服务端直出的 `.TagFilter` 下拉（`ui/Select` 的 DOM 结构）水合为可交互的 `Select`，选择标签后隐藏 scope 内不匹配的 `.TlCard` 以及没有可见卡片的 `.TlYear`。

## 接入要点

给 `tagFilter(scope)` 传入同时包含筛选栏和时间线卡片的根节点。筛选只影响该容器。主栏与抽屉各绑定一次，销毁时分别调用各自的清理函数。可选第二个参数指定初始选中的标签值，省略时为全部。

## 使用示例

```js
// 页面直出或克隆得到的 scope 内含 .TagFilter 与 .TlCard[data-tag]
const un = tagFilter(scope)
```

## 约定

- 选项节点 `.Opt[data-val]`，空 `data-val` 表示全部；`.OptTxt` 为标签名，可选 `.OptMeta` 为篇数
- 卡片 `.TlCard[data-tag]` 为空格分隔的标签 slug
- 返回卸载函数；对克隆出的抽屉内容可再次调用，各自独立筛选
