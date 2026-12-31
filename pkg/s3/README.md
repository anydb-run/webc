# WebC 站点发布

新站只需要 WebC。用 `webc init` 创建的站点已包含 `dist.js` 和 `@webc.site/s3`。从源码开发时，先在同级的 `webc/` 运行 `bun i`，再用 `webc init my-site --local ./webc` 创建网站。旧站可参考 [发布入口](https://atomgit.com/anydb/webc/blob/main/dist.js)，并将 `/.webc-dist.js` 加到根目录的 `.gitignore`。

先在 `site/site.nt` 配置两个公开地址。主站和资源必须使用不同的 HTTPS 域名，均不带子路径。

```nt
url: https://example.com
s3:
  prefix: https://static.example.com/
```

在站点根目录预演。预演和正式发布共用同一份清单算法。预演只构建并输出域名、对象数和摘要，不读私有发布配置，不连接数据库或上传。

```sh
./dist.js --dry-run
```

准备两个已开通的 S3 兼容桶。在站点根目录新建 `.webc-dist.js`，也可以把这个文件软链接到站点专用的私有配置。不要把它放进 `public/` 或 `site/`。正式发布会先核对配置中的两个域名。

```js
export default {
  host: 'example.com',
  cdn: 'static.example.com',
  page: [
    'https://s3.us-east-1.amazonaws.com/example-pages',
    'us-east-1',
    Bun.env.PAGE_KEY_ID,
    Bun.env.PAGE_SECRET
  ],
  asset: [
    'https://s3.us-east-1.amazonaws.com/example-assets',
    'us-east-1',
    Bun.env.ASSET_KEY_ID,
    Bun.env.ASSET_SECRET
  ]
}
```

- `page` 和 `asset` 依次填写含桶名的 S3 接口地址、签名区域、访问密钥 ID 和密钥。接口地址末尾不加斜杠。替换示例桶名，在本机环境或持续部署平台分别注入四个变量。
- 页面桶允许写入页面对象。资源桶允许写入资源和读写 `.dist/` 下的站点快照及中断标记。首次读取不存在的对象须返回 404。若返回 403，核对该账号对桶和对象的权限。
- 域名、证书和回源需预先配置。主站把 `/` 映射到 `index.html`，把 `/zh` 映射到对象 `zh`，保留对象的内容类型。为资源域名开启主站跨域读取，禁用 `/B.js` 的缓存。建议限制外部访问 `.dist/`。
- 同一站点串行发布。发布器先写资源，首次发布先写 `B.js` 再写页面，后续更新最后切换 `B.js`。中断后重新执行会恢复可能被覆盖的页面。独立模式不删除历史对象，也不代管域名或刷新 CDN。

确认域名和预演结果后发布。默认最多并发上传 48 个对象，网络拥塞时可用 `S3_CONCURRENCY=16 ./dist.js` 降低并发。上线后检查根地址、语言首页、深层链接、资源请求和跨域响应头。

```sh
./dist.js
```

终端按清单中已复用和已上传的对象显示同步进度。上传期间原位更新最近一个成功文件，重定向到文件时保留逐项记录。首个上传成功后开始计时，至少再完成一个对象并累计一秒样本后显示预计剩余时间。

文件上传遇到临时错误时最多重试 5 次，间隔从 300 毫秒起逐次翻倍，并加入随机延迟。限流时同批任务一起等待。权限不足或请求参数错误会直接终止上传。

## 缺译时的发布行为

`./dist.js` 和 `./dist.js --dry-run` 都经过 `release()`。缺失、正文为空或标为草稿的译文使用已发布的源文，缺失词条使用源语言词条。已翻译的页面和词条保留原值。缺译按路径合并，多个缺失词条只报一次对应语言。

```text
⚠️ doc/start/init missing translations: en, ja
⚠️ site/i18n/_.nt missing translations: all except en, zh
```

源语言由 `from` 指定。`lang.default` 控制访客语言匹配，必须是站点已启用的语言。源文草稿仍排除在外。配置错误、无效词典、缺少首页或语言入口仍会停止发布。直接运行 `webc site` 仍严格检查译文。

## 自定义上传

从 WebC 的内存产物或磁盘目录生成清单。调用方选出变更项，传入写入函数，上传器负责并发、重试和取消。

```js
import { S3Client } from 'bun'
import { memoryInventory, upload } from '@webc.site/s3'

const [asset_map] = result.s3,
  file_li = memoryInventory(asset_map),
  client = new S3Client({
    endpoint: Bun.env.S3_ENDPOINT,
    region: Bun.env.S3_REGION,
    bucket: Bun.env.S3_BUCKET,
    accessKeyId: Bun.env.S3_ACCESS_KEY_ID,
    secretAccessKey: Bun.env.S3_SECRET_ACCESS_KEY
  }),
  put = (key, bytes, type) => client.write(key, bytes, { type })

await upload(put, asset_map, file_li, 16)
```

- 内存产物用 `memoryInventory(file_map)` 和 `upload(put, file_map, file_li, parallel)`。每个对象键对应 `[字节, MIME 类型, 摘要?]`。可信构建器可提供完整的 Base64 编码 SHA3-256 摘要，输入依次为 MIME 类型、零字节和文件内容。省略时由清单生成器计算。资源文件名中的短摘要不能用在此处。
- 磁盘目录用 `await diskInventory(root, type)` 和 `await diskUpload(put, root, file_li, parallel)`。由 `type(key)` 返回 MIME 类型。
- 清单按路径的 UTF-8 字节排序，每项为 `[路径, 摘要, MIME 类型]`。摘要覆盖类型和文件内容。
- `put(key, bytes, type, digest)` 写入一个对象，失败时抛出异常。凭据从构建目录外读取。并发数默认 16，范围为 1 到 128。
- 两个上传函数都可在并发数后依次传入 `uploaded(key, bytes, elapsed)`、`retrying(key, attempt, delay)` 和 `signal`。成功回调中的大小以字节计，耗时和等待时间以毫秒计。
- 临时错误最多重试 5 次。取消或失败时停止分派并中断重试等待，等正在执行的写入结束后抛出错误。已写入的对象保留。
