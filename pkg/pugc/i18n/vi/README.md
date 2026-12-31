# Biên dịch đồng cấu trúc Pug và cập nhật DOM tăng dần

Biên dịch mẫu Pug thành hàm kết xuất HTML phía máy chủ và mô-đun cập nhật DOM chi tiết phía trình duyệt. Sản phẩm trình duyệt không bao gồm trình phân tích cú pháp Pug, chỉ phụ thuộc vào môi trường chạy nhẹ.

## Cách sử dụng

Ví dụ tham khảo từ [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/pugc/examples/basic.js):

```js
import { domCompile } from '@webc.site/pugc'
import { ssrCompile } from '@webc.site/pugc/ssr.js'

// Cùng một mẫu Pug đồng thời tạo ra HTML phía máy chủ và mô-đun cập nhật tăng dần cho trình duyệt
const src = [
    '- const [title, item_li] = p',
    'section.Card',
    '  h1= title',
    '  ul',
    '    each item in item_li',
    '      li= item'
  ].join('\n'),
  render = ssrCompile(src)

console.log(render(['Component', ['A', 'B']]))
console.log(domCompile(src).split('\n')[0])
```

## Giao diện

### ssrCompile

Nhập `ssrCompile` và `ssrCompileFile` từ `@webc.site/pugc/ssr.js`.

- `ssrCompile(src, filename = 'tpl.pug', basedir = '', param_li = ['p', 's', 'c', 'h'])` biên dịch mã nguồn Pug, trả về hàm kết xuất `(...args) => html`. `filename` dùng để phân tích các lệnh `include` tương đối, `basedir` là thư mục gốc của đường dẫn bao gồm, `param_li` chỉ định tên tham số của hàm kết xuất.
- `ssrCompileFile(file_path, basedir = '', param_li = ['p', 's', 'c', 'h'])` đọc trực tiếp tệp mẫu để biên dịch, khi `basedir` trống sẽ dùng thư mục chứa tệp mẫu.
- Tham số mặc định là `['p', 's', 'c', 'h']`, trong mẫu có thể dùng `- const [...] = p` để lấy dữ liệu trang. Văn bản và thuộc tính động tự động được chuyển nghĩa, `!=` xuất ra HTML thô. Hỗ trợ thẻ, thuộc tính, điều kiện, `each` và `include`.
- Hàm được tạo ra chỉ phụ thuộc vào các hàm hỗ trợ của môi trường chạy, không tải mô-đun Pug. Khi phân tích mẫu thất bại sẽ ném ra `ERR_PUGC_PARSE`, khi gặp loại nút chưa được hỗ trợ sẽ ném ra `ERR_PUGC_UNSUPPORTED`.

### domCompile

Nhập `domCompile` và `domCompileFile` từ điểm vào mặc định `@webc.site/pugc`.

- `domCompile(src, filename = 'tpl.pug', basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` biên dịch thành chuỗi mô-đun ESM độc lập. `filename` và `basedir` dùng để phân tích `include`, `rt_spec` chỉ định mô tả mô-đun môi trường chạy, `param_sig` chỉ định chữ ký tham số của hàm xuất mặc định trong mô-đun.
- Mô-đun xuất mặc định `(p, s, c, h) => [frag, node_li, patch, unmount]`. `frag` là đoạn tài liệu có thể chèn trực tiếp vào trang, `node_li` là các nút khung tĩnh, `patch(...args)` cập nhật tại chỗ văn bản, thuộc tính, điều kiện và danh sách, `unmount()` dọn dẹp các nút con.
- `domCompileFile(file_path, basedir = '', rt_spec = DEFAULT_RT_SPEC, param_sig = 'p,s,c,h')` đọc tệp mẫu để biên dịch, khi `basedir` trống sẽ dùng thư mục chứa tệp mẫu.
- Sau khi biên dịch danh sách, các nút được tái sử dụng theo khóa; không có DOM ảo, môi trường chạy chỉ nhập các hàm hỗ trợ.

### pugAstParse và pugFileParse

Nhập `pugAstParse` và `pugFileParse` từ `@webc.site/pugc/parse.js`.

- `pugAstParse(src, filename = 'tpl.pug', basedir = '')` phân tích chuỗi mã nguồn và mở rộng `include` thông qua `pug-load`, trả về AST của Pug đã được làm phẳng; khi phân tích thất bại sẽ ném ra `[ERR_PUGC_PARSE, filename, message]`.
- `pugFileParse(file_path, basedir = '')` đọc và phân tích tệp mẫu; khi `basedir` rỗng, `pug-load` sẽ sử dụng thư mục chứa tệp mẫu.

### Hỗ trợ thuộc tính và điều kiện

Nhập từ `@webc.site/pugc/attr.js`:

- `htmlEsc(val)`: Chuyển nghĩa văn bản và giá trị thuộc tính HTML.
- `attrHtml(name, val)`: Tạo một đoạn thuộc tính HTML duy nhất. `null`, `undefined` và `false` trả về chuỗi rỗng; `true` chỉ xuất tên thuộc tính; các giá trị khác được chuyển nghĩa rồi đặt trong dấu ngoặc kép.
- `attrParts(attr_li = [], strip_key = false)`: Chia danh sách thuộc tính `{ name, val }` thành các đoạn tĩnh và biểu thức động, trả về `[parts, dynamic_class_li]` và giữ nguyên thứ tự thuộc tính. `strip_key` sẽ bỏ qua thuộc tính `key`.

Nhập `condChain(node)` từ `@webc.site/pugc/analyze.js`: Mở rộng các nút điều kiện lồng nhau của Pug thành `[[test, block], ...]`; nhánh `else` cuối cùng sử dụng chuỗi rỗng làm biểu thức kiểm tra.

### Thời gian chạy và hằng số

- `@webc.site/pugc/rt.js` cung cấp `$tpl`, `$f`, `$n`, `$t`, `$a`, `$cls`, `$c`, `$h`, `$if`, `$each` và `$rmBlock` được sử dụng trong kết quả biên dịch.
- `$tpl(html)` trả về hàm sao chép đoạn, sau khi gọi sẽ trả về `[frag, node_li]`. `$f(node)` và `$n(node)` lần lượt đọc nút con đầu tiên và nút anh em kế tiếp. `$t(node, val)` cập nhật văn bản, `$a(el, key, val)` cập nhật thuộc tính, `$cls(...parts)` hợp nhất các tên lớp, `$c(el, val)` đặt `className`, `$h(el, html)` đặt HTML đáng tin cậy.
- `$if(anchor, branch_li)` trả về `[update, unmount]`, `update(index, arg_li)` chuyển đổi tại chỗ và tái sử dụng nhánh điều kiện, mỗi mục của `branch_li` là một hàm trả về thực thể kết xuất. `$each(anchor, itemMake, keyFn)` trả về `[update, unmount]`, `update(list, outer_li)` tái sử dụng các mục trong danh sách theo khóa, `keyFn(item, index)` khi bị bỏ qua sẽ sử dụng chỉ số. `$rmBlock(node_li, un_li)` lần lượt thực thi các hàm dọn dẹp và xóa danh sách nút.
- `@webc.site/pugc/const.js` xuất ra `ERR_PUGC_UNSUPPORTED`（50）、`ERR_PUGC_PARSE`（51）、`DEFAULT_RT_SPEC` và `VOID_TAG_SET`.
- Các mã chỉ thị biên dịch `OP_TEXT`（1）、`OP_ATTR`（2）、`OP_CLS`（3）、`OP_RAW`（4）、`OP_IF`（5）và `OP_EACH`（6）được dùng để truyền biểu diễn trung gian giữa `analyze.js` và `dom.js`.
