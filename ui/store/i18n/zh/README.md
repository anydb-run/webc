# 本地持久化键值读写

安全封装浏览器 `localStorage` 字符串读写，兼容 SSR 或无存储权限环境。

## 接入要点

传入非空存储键和值字符串。`storeRead(key)` 在没有记录或存储不可用时返回空字符串。需要保存结构化数据时，由调用方选择编码方式。不同组件使用独立的键，避免覆盖彼此偏好。

## 使用示例

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## 导出接口

- `storeRead(key)`：读取字符串键值，无存储环境或空值时返回空字符串
- `storeWrite(key, val)`：写入字符串键值，`key` 为空或环境不支持时静默跳过
