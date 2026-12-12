# JS 代码规范与审查指南

## 1. 运行时与现代语法

- 命令行工具首行加 `#!/usr/bin/env -S bun`，并赋予可执行权限
- 用 `import.meta.dirname` 取当前目录，禁用 `__dirname`、`__filename` 和 `fileURLToPath(import.meta.url)`
- 读写文本用 `@1-/read`、`@3-/write`，二进制用 `fs/promises`
- 优先现代语法：`replaceAll()`、`??`、`?.`，但不过度使用，禁止为不可能发生的情况兜底

## 2. 设计与代码风格

- 设计原则：模块高内聚、接口低耦合，禁用 `class`，以纯函数和单向数据流管道组织逻辑
- 拆分与组合：单函数只做一件事，逻辑变长或嵌套加深即拆分，用组合代替堆叠
- 减少分支：少写 `if/else` 链，优先提前返回、查表映射，或将分支差异下沉到独立函数
- 公共复用：底层通用逻辑抽到公共模块，重复即抽取，上层只做编排
- 箭头函数：统一 `const fn = () => {}`，不用 `function`（生成器除外）；能用 `.bind` 绑定参数就不额外包一层
- 声明合并：连续的 `const`（含 `export const`）合并为一条逗号分隔语句，常量和函数都是值，一并合并

  ```js
  export const LIMIT = 10,
    lineTrim = (text) => text.trim(),
    urlJoin = (base, path) => base + "/" + path;
  ```

- 异步：统一 `async/await`，禁用 `.then()` 链
- 异常：不盲目添加 `try/catch`，由人工按需维护
- 防御：只对真实可选值做兜底，契约明确的参数直接访问，详见 3.3
- 标识与状态：状态码、错误码等内部标识统一用数字常量，禁止用字符串；配置对象的字段名按语义命名
- 字符串：拼接用 `+`
- 循环与数组：数组操作优先 `map`、`forEach`、`filter`、`find`；`for` 需要序号时用 `++i`，不用 `i++`

## 3. 接口与数据：顺序数据用数组，配置按需用对象

- 顺序数据、同类项列表、多值返回用数组；对象只用于真正需要具名的配置，不为单个参数或单个开关套对象
- 内部拿到外部对象（如 `JSON.parse` 或第三方接口返回）时优先解构，避免在循环或深层逻辑中反复点号访问

### 3.1 参数

- 必选参数按位置平铺：`fn(a, b, c)`，不写 `fn({ a, b, c })`
- 可选参数优先直接追加位置默认值；可选参数在 3 个以内且顺序稳定时，不套对象

  ```js
  export const ping = async (url_li, timeout = 3000, retry = 3) => {
    // ...
  };
  ```

- 可选参数超过 3 个，或字段语义独立、调用方经常只指定其中一两项时，才在末尾使用单层对象，并直接在参数列表中解构默认值；调用方只传需要的字段，可省略或传 `{}`

  ```js
  export const request = (
    url,
    { timeout = 3000, retry = 3, headers = null, redirect = 'follow' } = {}
  ) => {
    // ...
  };
  ```

- 单个可选值或单个布尔开关禁止写成 `{ flag = true }`；开关会引出明显不同的行为分支时，拆成多个函数并共用底层实现

  ```js
  const toastMake = (msg, timeout_s, dom, cls) => {
    // ...
  };

  export const toast = (msg, timeout_s = 5, dom = null) =>
      toastMake(msg, timeout_s, dom, ''),
    toastErr = (msg, timeout_s = 5, dom = null) =>
      toastMake(msg, timeout_s, dom, 'Err');
  ```

- 底层函数直接接收上层已解构的标量参数，避免对象层层透传；默认值只在入口解构一次
- 配置字段多且被多处复用时，导出默认配置常量对象，调用方用展开覆盖

  ```js
  export const REQUEST_OPT = { timeout: 3000, retry: 3, headers: null },
    request = (url, { timeout, retry, headers } = REQUEST_OPT) => {
      // ...
    };
  // request(url, { ...REQUEST_OPT, retry: 1 })
  ```

- 配置对象保持单层扁平，禁止再拆成键值对数组做合并或映射；已有的 `[[键, 值]]` 协议仅作兼容保留，新接口不再新增

### 3.2 类型判断与单一类型契约

- 一个参数只规定一种类型，禁止“字符串或函数”“单项或列表”这类双形态参数；确实需要两种入口时拆成两个函数，共用底层实现
- 可选参数只表示“没有传”，不表示“另一种类型”；契约明确时直接调用或访问，不做 `typeof`、`Array.isArray` 之类的防御式兜底
- 确需判断运行时类型时用构造器比较，例如 `val?.constructor === String`、`=== Array`、`=== Buffer`；Node 侧构建代码统一复用 [pkg/compile/src/type.js](../pkg/compile/src/type.js) 的 `isStr`/`isArr`/`isBuf`/`isU8`
- 数据元素也统一形状，例如下拉选项固定为 `[value, label, meta?]` 元组，不再同时接受裸字符串和元组
- 可选回调优先写成 `fn?.(...)`；热路径或需要统一调用时用共享空函数作为默认值，不写 `if (typeof fn === 'function') fn()`
- 可选卸载句柄直接交给 `$unPush` 收集，由 `$un` 统一清理，不在业务代码里逐处判断返回值类型
- 归一化只做同类型内的形状转换，且只发生在数据边界；不要写成“多种输入类型都兼容”的适配层
- 内部多态、节点类型与状态分支使用数字常量标签，配合查表分派，禁止字符串标签和长 `if/else` 链
- 能力检测（如 `typeof globalThis.requestAnimationFrame === 'function'`）属于环境适配，可以保留；业务参数不做类型兼容

  ```js
  // 反例：同一参数兼容字符串与函数，内部反复判断
  const codeMount = (dom, text) => {
    const get = typeof text === 'function' ? text : () => text;
    // ...
  };

  // 正例：按类型拆成两个入口，共用底层
  const codeMake = (dom, textGet) => {
    // ...
  };

  export const code = (dom, text) => codeMake(dom, () => text),
    codeGet = (dom, textGet) => codeMake(dom, textGet);

  // 可选回调与可选清理句柄
  onPick?.(item);
  $unPush(un_li, render(card));

  // 数字类型标签 + 查表分派
  export const N_TEXT = 1,
    N_LINK = 2,
    MOUNT = {
      [N_TEXT]: mountText,
      [N_LINK]: mountLink
    };

  MOUNT[node[0]]?.(node);
  ```

### 3.3 防御式编程边界

- 可选链只用于真实可选值：可选回调、可能为 `null` 的卸载句柄、外部输入字段、环境能力检测
- 原生事件回调收到的 `e` 一定是完整 `Event`，直接调用 `e.preventDefault()`、`e.stopPropagation()`，直接读取 `e.key`、`e.target`、`e.touches[0]`；禁止写成 `e?.preventDefault?.()` 或 `e?.target?.closest?.('a')`
- 必选 DOM 节点和 `document` 方法不做可选链：`el.getAttribute()`、`el.classList.contains()`、`el.contains()`、`doc.getElementById()`、`history.pushState()`、`location.assign()` 都按契约直接调用
- 不为内部契约补第二种形状：如 `el.getAttribute() ?? el.attrs.get()`、`token instanceof Uint8Array ? token : new Uint8Array(token)`；在数据边界统一归一化，或拆成两个入口共用底层
- 必需参数不做 `if (!el) return () => {}` 这类静默兜底；只有确实允许缺省的状态或句柄才判空
- 必需回调不写 `typeof fn === 'function'`，可选回调统一 `fn?.()`；`typeof globalThis.requestAnimationFrame === 'function'` 这类环境能力检测可以保留
- 不兼容不存在的事件字段，例如 `e.detail?.value ?? ipt.value`；`input` 事件直接读 `ipt.value`
- 测试中的事件载荷要带 `target`、`preventDefault()` 等真实字段，不能为了让测试通过而让产品代码退化

  ```js
  // 反例：事件字段和 DOM 方法都被当成可能不存在
  $on(btn, 'tap', (e) => {
    e?.preventDefault?.()
    if (root?.contains?.(e?.target)) return
  })

  // 正例：原生事件与必选节点按契约直接访问
  $on(btn, 'tap', (e) => {
    e.preventDefault()
    if (root.contains(e.target)) return
  })

  // 允许保留：真正的环境能力检测
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  ```

### 3.4 返回值

- 单值直接返回标量，无值不返回
- 多值返回数组 `[值1, 值2, ...]`，并用 `export const` 导出下标常量（从 `0` 起）；调用方可按位置解构，只取单个字段时用下标常量访问，避免硬编码位置

  ```js
  export const LIST_LEN = 0,
    LIST_HEAD = 1,
    listScan = (item_li) => [item_li.length, item_li[0]];
  // 解构：const [len, head] = listScan(item_li)
  // 单取：listScan(item_li)[LIST_HEAD]
  ```

- 需返回错误时采用 `[状态码, 数据...]`：`0` 表示成功，后续元素只传错误相关数据，禁止放错误描述字符串

## 4. 命名规范

- 极简语义：用简短明确的词（如 `rm` 代替 `remove`/`delete`），禁止无意义单字母（循环下标等惯例除外）和过度缩写
- 词序与前缀：文件名与函数名采用名词在前、动词在后（如 `profileSet.js`、`profileSet`，不写 `setProfile`）；去掉无意义的 `get`/`do` 前缀（如 `cookieByHeader`，不写 `getCookie`）
- 命名风格：
  - 变量：`snake_case`（如 `user_auth_token`）；禁用英文复数，如果是列表，统一加 `_li` 后缀（如 `user_li`、`cmd_li`）
  - 函数与回调参数：`camelCase`（如 `readmeSync`、`onChange`）
  - 模块级/全局常量：`UPPER_SNAKE_CASE`（如 `DEFAULT_TIMEOUT`）

## 5. 模块化

- 导入：按需导入，禁用 `import * as x` 和整包导入庞大对象；`import` 路径保持字面量，便于打包器静态分析
- 禁止聚合导出（barrel）：入口文件（如 `_.js`）只保留可执行逻辑，不得用 `export { ... } from` 或 `export *` 转发，调用方直接导入具体文件
- 导出：
  - 单一功能文件用 `export default`
  - 多项导出禁用单一大对象，按函数与常量逐个导出：可变全局状态（如语言、用户信息）用 `export let`，其余用 `export const`
