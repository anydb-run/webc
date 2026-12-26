---
publish: false
---

# 水晶飛碟與弧軌戰機

獨立遊戲展示五艘飛碟。拖動戰機瞄準，按住開火。每次命中扣除一格能量，飛碟會橫向閃避。

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` 是出題端生成的 5761 位元組數據，包含運動初相與交錯儲存的圖樣亮度。元件不接觸正確答案、圖例或網路。
- `onBreak(commands, input, x, y)` 收到操作記錄、輸入類型與擊破位置。座標系是 1000 × 1200。逾時觸發 `onExpire()`。兩種結果只觸發其一。
- `setActive(false)` 釋放按鍵並停繪，時間繼續流逝。卸載使用 `drop()`。
- WebGPU 負責星雲、晶體反射與飛碟外殼。減少動態效果、裝置遺失或無 WebGPU 時保留平面飛碟、圖樣與相同操作。
- 文案由元件詞典提供。滑軌與說明共用水平中點，切換語言時原地更新文字、無障礙名稱與倒數數字。
