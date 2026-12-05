# 堆叠式轻量消息提示条（支持普通与错误态）

在屏幕右上角堆叠展示可手动关闭或自动消失的消息浮条，兼容 Web 与 Lynx。

## 使用示例

```js
import { toast, toastErr } from './Toast/_.js'

toast('已保存修改', 3)
toastErr('网络请求失败')
```

## 参数与导出

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：显示提示条并返回 `close()` 关闭函数，`timeout_s = 0` 时不自动关闭
- `toastErr(msg_or_render, timeout_s = 5, dom)`：显示红色错误样式提示条
- 默认导出同 `toast`
