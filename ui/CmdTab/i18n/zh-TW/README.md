# 多來源命令切換面板

整合 `Tab`、`Select`、`Code` 與 `store` 的複合命令展示面板，支援在分頁標題內嵌下拉選單、實時聯動命令輸出與本機偏好設定持久化。

## 接入要點

每個頁籤都要提供 `renderCmd(value)`，傳回目前選項對應的命令字串。沒有下拉選項時傳空清單。頁籤與下拉選單各自使用獨立的儲存金鑰。外部參數變化後呼叫 `refresh()` 重新計算命令，解除安裝時呼叫 `unmount()`。

## 使用範例

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      '線上',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      '本地',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## 參數與傳回值

- `dom`：掛載宿主節點
- `tab_li`：頁籤元組列表 `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`，其中 `opt_li` 為 `[[value, label, meta?], ...]` 元組列表
- `active_val`：預設啟動的分頁鍵值
- `store_key`：可選的分頁選取狀態持久化鍵名
- 傳回 `[setLabels, refresh, unmount]`：動態更新分頁標題、強制刷新命令內容與解除掛載清理函式
