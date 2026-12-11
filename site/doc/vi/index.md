# WebC

Thành phần Web dạng hàm siêu nhẹ, đa ngôn ngữ biên dịch giai đoạn biên dịch không tốn chi phí runtime, cùng công cụ xây dựng nhóm trang HTML tĩnh + các đảo động lực.

## Thiết kế cốt lõi

- Không ràng buộc framework ở runtime: thành phần chỉ xuất ra hàm thuần `(dom, ...args) => unmount`, trực tiếp điều khiển DOM gốc qua các nguyên ngữ `$` có độ chi tiết cao
- Macro `$i18n` ở giai đoạn biên dịch: trong build, nội dung đa ngôn ngữ được biên dịch trực tiếp thành các gói ngôn ngữ phân mảnh theo yêu cầu, dùng slot số và closure rời rạc để tối thiểu hóa chi phí
- Chuỗi phân phối không phụ thuộc: `webc dl` và `webc pub` tạo mã nguồn thành phần không cần cài npm, có thể nhập trực tiếp qua URL ESM trong trình duyệt hoặc sao chép cục bộ để dùng
- Ưu tiên tĩnh, đảo động lực (SSG + Islands): tài liệu cốt lõi, điều hướng, danh mục thành phần và công thức MathML được xuất trực tiếp thành HTML ngữ nghĩa hoàn chỉnh tại thời điểm build; tìm kiếm, chuyển ngôn ngữ, sao chép mã và sandbox thành phần được tăng cường dần bằng các đảo nhẹ

> [!TIP]
> Chạy `bun dev` trong terminal để xem trước trực tiếp trang web này tại `http://127.0.0.1:3000`, hỗ trợ cập nhật nóng tệp `.md`, `.pug`, `.nt`.

## Bắt đầu nhanh

```sh
bun dev
bun site --ext .html --preview
```
