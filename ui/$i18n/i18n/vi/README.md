# Nạp từ điển theo nhu cầu, cập nhật thành phần tại chỗ khi chuyển đổi ngôn ngữ

Thành phần đăng ký nhận nội dung thông qua `$i18n`. Nhiều thành phần dùng chung ngôn ngữ hiện tại, các tab cùng nguồn đồng bộ hóa qua `BroadcastChannel`. Khi cần nút chọn ngôn ngữ, hãy sử dụng kết hợp với [I18n](../../../I18n/i18n/zh/README.md).

## Chuyển đổi ngôn ngữ

Các trang WebC và bản xem trước độc lập sẽ tự động khởi tạo. Khi tự lắp ráp ứng dụng, hãy thiết lập danh sách ngôn ngữ và ngôn ngữ nguồn trước khi gắn thành phần. Nếu bỏ qua tham số thứ ba, `init` sẽ tự động phát hiện ngôn ngữ ban đầu.

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- Khi ứng dụng thoát, trước tiên gọi `un()` để hủy đăng ký của chính nó, sau đó gọi `unLang()` để đóng kênh liên tab, dọn dẹp bộ nhớ đệm và ngừng liên kết từ điển. Sau khi khởi tạo lại, hàm dọn dẹp cũ sẽ không đóng phiên bản mới.
- `init(lang_li, source, initial?)`：thiết lập danh sách ngôn ngữ khả dụng và ngôn ngữ nguồn, nếu bỏ qua `initial` sẽ tự động phát hiện, trả về hàm dọn dẹp. Gọi không có tham số sẽ ngừng lắng nghe, đóng kênh và xóa bộ nhớ đệm.
- `LANG` và `LANG_LI` lần lượt là ngôn ngữ hiện tại và danh sách ngôn ngữ khả dụng.
- `langDetect(lang_li, source, candidate?)` lần lượt khớp với ngôn ngữ được chỉ định, bộ nhớ cục bộ, tùy chọn trình duyệt, cuối cùng chuyển về ngôn ngữ nguồn hoặc mục đầu tiên trong danh sách.
- `onLang(fn)` gọi ngay một lần khi đã có ngôn ngữ. Khi hủy gắn, hãy gọi `un()` được trả về.
- `setLang(code)` cập nhật ngôn ngữ hiện tại và thông báo cho các bên đăng ký. Thiết lập lại cùng một ngôn ngữ sẽ không làm mới.

## Nội dung thành phần

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` cần được trình biên dịch WebC xử lý. Tham số của hàm callback tương ứng với khóa trong `_.nt` của ngôn ngữ nguồn thành phần. Khi hủy gắn, hãy gọi `un()`. Trong quá trình chạy, các yêu cầu cũ được trả về trước khi chuyển đổi ngôn ngữ hoặc sau khi hủy gắn sẽ bị bỏ qua. Khi yêu cầu hiện tại thất bại, nội dung đã hiển thị sẽ được giữ lại, lỗi được ghi ra bảng điều khiển và bộ nhớ đệm thất bại được xóa. Lần sau khi nạp ngôn ngữ đó, có thể yêu cầu lại. Các thành phần được cài đặt trực tiếp hoặc nhập từ CDN đã được biên dịch xong.

## Phương thức nạp

- Để sử dụng cho toàn trang, dùng `setPacks(prefix, hash_li)`, thứ tự của `hash_li` tương ứng với danh sách ngôn ngữ. `setProdLoad(load)` đăng ký bộ nạp tùy chỉnh, `load(code)` trả về Promise, được phân giải thành mảng hai chiều sắp xếp theo số hiệu thành phần, các mục từ của mỗi thành phần được sắp xếp theo thứ tự biên dịch. Đăng ký lại sẽ xóa toàn bộ bộ nhớ đệm gói ngôn ngữ của trang.
- `langWait(code)` nạp trước gói ngôn ngữ cho toàn trang. Nó đọc bộ nhớ đệm theo kết quả khớp ngôn ngữ, nếu nạp thất bại sẽ ném ra lỗi. Ở chế độ phát triển, nhập `devWait(comp_key, code)` từ `$i18n/dev.js` để nạp trước từ điển của một thành phần.
- `i18nReg(comp_id, apply)` đăng ký từ điển toàn trang, `i18nComp(meta_url, source, lang_li, base_rel, apply)` đăng ký từ điển thành phần độc lập, `i18nDemo(source, lang_li, prefix, hash_li, apply)` đăng ký từ điển demo trực tuyến. Cả ba đều trả về hàm dọn dẹp, `apply` nhận mảng hoặc đối tượng chứa các mục từ tương ứng với thành phần.
- `@webc.site/ui/$i18n/dev.js` còn xuất ra `i18nDev(key, apply)`, `i18nDevDrop(key)`, `devWait(key, code)` và `devWatch(path, refresh = i18nDevDrop)`. `devWatch` trả về hàm dừng, tự động đóng luồng sự kiện khi trang bị ẩn. Mã nguồn thành phần đều sử dụng `$i18n`, trình biên dịch phát triển tự động chọn điểm vào dành cho phát triển, phiên bản tải xuống và phiên bản CDN không bao gồm logic cập nhật nóng.
