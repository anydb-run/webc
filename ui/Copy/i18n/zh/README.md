# 一键复制按钮组件（带成功状态提示与自动复位）

跨平台复制控件，在 Web 与 Lynx 下通过同一套函数式原语运行。

## 使用示例

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## 参数说明

- `dom`：挂载目标节点
- `textGet`：点击复制时读取待复制文本的函数 `() => string`
- 返回值：`unmount()` 清理函数，销毁事件与语言订阅
