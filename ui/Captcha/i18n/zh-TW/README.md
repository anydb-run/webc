# 多輪二進制點選驗證碼

基於零依賴二進制幀協議的點選驗證碼元件，支援多語言即時切換與設定產生、驗證介面位址，點選校驗完全交由後端完成。

- 掛載：`Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` 回傳卸載函式
- 彈出視窗：`captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` 在玻璃彈出視窗中驗證並回傳後端傳回的二進制通行權杖 `Uint8Array`
- 協定解碼模組位於 `js/` 目錄，回傳位置陣列，零動態物件配置

## 參數

- `dom`：掛載容器節點
- `create_url`：取得二進制挑戰幀的 `GET` 介面位址（必填）
- `verify_url`：提交二進制點選座標的 `POST` 介面位址（必填）
- `browser_id`：瀏覽器綁定識別碼 `string | Uint8Array`（必填，無預設產生）
- `fetch_bin`：二進制請求器（必填），簽名為 `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`：驗證成功回調，接收後端傳回的通行權杖 `Uint8Array`
