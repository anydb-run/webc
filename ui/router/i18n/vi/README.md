# Bộ định tuyến tăng dần JSON phía client dựa trên giao thức mảng thuần túy

Chặn các liên kết cùng nguồn trong trang, thực hiện chuyển trang không cần làm mới bằng cách tải dữ liệu mảng thuần túy, hỗ trợ hủy đồng thời, bộ nhớ đệm, tải trước khi di chuột, ghi nhớ vị trí cuộn, chuyển đổi tại chỗ khi gặp 404 và hook tiến trình tải.

## Ví dụ sử dụng

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Tham số và xuất

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: khởi tạo bộ định tuyến và trả về `[go, curState, cacheClear, unmount]`
- Tùy chọn cấu hình: `main` (thùng chứa chính hoặc bộ chọn, mặc định `main.SiteMain`), `skip_li` (bỏ qua tiền tố), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Mã trạng thái: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Chỉ số tuple định tuyến: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Chỉ số tuple trả về: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
