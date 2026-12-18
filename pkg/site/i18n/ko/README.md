# 사이트 빌드 인터페이스

사이트 설정, Markdown 문서, 컴포넌트 데모 및 공개 리소스를 배포 가능한 정적 사이트로 빌드하며, 필요에 따라 로드하는 인터랙티브 아일랜드, 언어 팩, 사이트맵 및 아이콘도 출력합니다. `page`, `app`, `s3` 세 가지 모드를 지원합니다.

`@webc.site/site`에서 `init`을 가져와 프로젝트 루트 디렉터리를 전달합니다. `init(cwd)`를 호출할 때마다 독립적인 태스크가 생성됩니다. 필요에 따라 `setXxx`를 호출한 후 `await job.build()`를 실행합니다. 기본적으로 `site/site.nt`를 읽고 빌드 모드는 `page`입니다. 모든 설정 메서드는 현재 태스크를 반환하므로 체이닝할 수 있습니다.

## 사용법

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/site/examples/basic.js)에서 가져왔습니다.

```js
import { init } from '@webc.site/site'

// 정적 페이지 출력을 빌드하며, 번역 및 히스토리 작성은 수행하지 않습니다.
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
```

## 태스크 메서드

### 입력 및 빌드 모드

- `init(cwd = process.cwd())`는 독립적인 빌드 태스크를 생성합니다.
- `setConf(path)`는 사이트 설정 파일을 지정하며, 생략 시 `site/site.nt`를 읽습니다.
- `setSiteDir(dir)`는 사이트 디렉터리를 지정하며, 기본값은 `site`입니다.
- `setUiDir(dir)`는 컴포넌트 디렉터리를 지정하며, 생략 시 설정의 `ui_dir` 또는 `ui`를 사용합니다.
- `setFromLang(lang)`는 소스 언어를 지정하며, 생략 시 설정의 `from` 또는 `zh`를 사용합니다.
- `setMode(mode)`는 `page`, `app` 또는 `s3`를 선택하며, 기본값은 `page`입니다.
- `setOut(dir)`는 출력 루트 디렉터리를 지정하며, 생략 시 설정의 `out`을 사용합니다. 실제 출력은 `<out>/<mode>`에 위치하며, `s3`의 경우 그 아래 `www`에도 위치합니다. 빌드 시 현재 모드의 출력 디렉터리는 정리됩니다.
- `setCacheDir(dir)`는 캐시 루트 디렉터리를 지정하며, 기본값은 `.cache/webc-site`입니다.
- `setExt(ext)`는 페이지 라우팅 확장자를 설정하며, 기본값은 빈 문자열입니다. `app` 모드는 항상 확장자를 추가하지 않습니다.
- `setImportmap(enable = true)`는 설정의 임포트 맵 사용 여부를 제어하며, 기본값은 활성화입니다.
- `setExtensionless(enable)`는 정적 리소스 확장자 생략 여부를 제어하며, 생략 시 설정의 값을 사용합니다. `s3`는 기본적으로 생략됩니다.
- `setTran(enable)`는 빌드 전 번역 콜백 호출 여부를 제어하며, 생략 시 설정의 `tran`을 사용합니다.
- `setWriteHistory(enable = true)`는 페이지 히스토리 작성 여부를 제어하며, 비활성화 시 기존 히스토리만 읽습니다.

### 정적 리소스

- `setCdnOut(dir)`는 리소스 출력 디렉터리를 설정합니다.
- `setCdnPrefix(prefix)`는 리소스 주소 접두사를 설정하며, 끝에 슬래시를 자동으로 추가합니다.
- `setSuffix(suffix)`는 공통 접미사를 지정하며, `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` 및 `setBinSuffix`는 해당 리소스 유형을 개별적으로 덮어씁니다.
- `setEmit(emit)`는 리소스 작성을 사용자 정의합니다. `emit(buf, kind, ext, hash)`는 리소스 내용, 유형 번호, 확장자 및 내용 해시를 받아 리소스 키를 반환합니다. 생략 시 리소스 디렉터리에 작성되며, `s3` 모드는 `upload(key, buf, mime)`도 호출합니다.
- `setConcurrency(n = 16)`는 리소스 동시 작성 수를 설정합니다.

### 미리보기 및 콜백

- `setPreview(enable)`는 빌드 후 로컬 미리보기 서비스를 시작합니다.
- `setHost(host)` 및 `setPort(port)`는 미리보기 리스닝 주소와 포트를 지정하며, 생략 시 설정의 `preview.host`와 `preview.port`를 사용합니다.
- `setTranslate(translate)`는 번역 함수를 등록합니다. 번역이 활성화되면 빌드 전 `translate(conf)`가 호출됩니다.
- `setPublish(publish)`는 컴포넌트 게시 함수를 등록합니다. `page` 모드에서는 `publish(conf, cacheDir, version)`이 호출됩니다.

## 빌드 결과

`await job.build()`는 이번 빌드의 요약 정보를 반환합니다.

- `mode`: 현재 빌드 모드.
- `out_dir` 및 `cdn_out_dir`: 사이트 루트 디렉터리와 정적 리소스 디렉터리의 절대 경로.
- `comp_li`: 빌드에 참여한 컴포넌트 이름 목록.
- `lang_li`: 빌드된 언어 목록.
- `route_li`: 페이지 출력 경로 목록(언어 접두사 생략).
- `lang_hash_li`: 각 언어의 `[i18n_hash, data_hash]` 리소스 해시 목록.
- `pfx_li`: `[asset, data, i18n, font]` 네 가지 리소스 유형별 접두사.
- `font_math_key`: 수식이 포함된 페이지에 사용되는 수학 글꼴 주소. 수식이 없으면 빈 문자열.
- `emit_cnt` 및 `dedup_cnt`: 작성 및 중복 제거 후의 리소스 수.
- `page_count`: 언어 복사본 및 리다이렉트 페이지를 제외한 정규 페이지 수.
- `any_math`: 수학 글꼴 로딩이 필요한 페이지가 있는지 여부.
- `favicon_generated`: 이번 빌드에서 사이트 아이콘을 새로 생성했는지 여부.
- 미리보기를 활성화하면 `url`과 `server`가 추가로 반환되며, `server.stop()`으로 서비스를 종료합니다.

## 사이트 설정

기본 설정은 `site/site.nt`에서 가져옵니다. 기본 필드는 다음과 같습니다.

```nt
url: https://webc.site
name: WebC
author: WebC
from: zh
out: dist/site
ui_dir: ui
pug: pug
view: view
i18n: i18n
entry: entry
history: history.csv
public: public
publish: publish.js
tran: false
doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

not_found:
  view: http404

css:
  - https://cdn.jsdmirror.com/npm/18s@0.2.26/_.css

math:
  font: https://cdn.jsdmirror.com/npm/18s@0.2.26/m.css

md:
  href_base: https://atomgit.com/anydb/webc/blob/main/
  dir_base: https://atomgit.com/anydb/webc/tree/main/
  img_base: https://atomgit.com/anydb/webc/raw/main/
  ext_blank: true

favicon:
  src: logo.svg
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url`은 사이트 루트 주소이며, `name`과 `author`는 페이지 메타 정보에 사용됩니다.
- `from`, `out`, `ui_dir`, `ext`는 빌드 기본값을 제공하며, 태스크 메서드로 덮어쓸 수 있습니다.
- `pug`, `view`, `i18n`, `entry`, `history`, `public`은 사이트 디렉터리 또는 프로젝트 루트 디렉터리 대비 상대 경로입니다.
- `doc_comp`는 Markdown 문서에 사용되는 컴포넌트를 지정하며, 기본값은 `Code`, `H1`, `Md`, `O`입니다.
- `css`는 전역 스타일시트 목록이며, `app` 모드에서는 무시됩니다.
- `math.font`은 수식이 포함된 페이지에 로드되는 글꼴 스타일시트이며, `md`는 문서 링크, 목차 및 이미지 기본 주소와 외부 링크 새 창 열기 동작을 제어합니다.
- `favicon`은 사이트 아이콘 소스 파일, 배경색, 여백, 이름 및 테마 색상을 제어하며, `app` 모드에서는 아이콘이 생성되지 않습니다.
- `preview.host`와 `preview.port`는 미리보기 서비스의 기본값입니다.
- `not_found.view`는 404 페이지 뷰를 지정하며, 생략 시 `pug/404.pug`의 존재 여부를 확인합니다.

### 대상 구성 및 배포

`page`, `app`, `s3` 섹션은 각각 해당 모드의 구성을 덮어쓰며, `publish`가 가리키는 JS 모듈은 기본적으로 `{ page, app, s3 }` 객체를 내보내고 이를 해당 대상 구성에 병합합니다.

- `prefix`는 정적 리소스 주소의 접두사를 설정하며, `page`의 기본값은 `/a/`이고 `s3`는 반드시 사이트와 다른 소스의 주소로 설정해야 합니다.
- `cdn_out`은 정적 리소스 출력 디렉터리를 설정하고, `suffix`는 리소스 접미사를, `ext`는 페이지 라우팅 확장자를 설정합니다.
- `extensionless`는 리소스 접미사를 생략할지 여부를 제어합니다.
- `importmap`은 외부 종속성 매핑을 설정합니다. 이름과 주소는 모두 `/`로 끝나거나 모두 `/`로 끝나지 않아야 합니다. `app` 모드는 모든 종속성을 미리 패키징해야 하며, 가져오기 매핑을 유지할 수 없습니다.
- `s3.upload`는 리소스 키, 내용 및 MIME 유형을 받아 정적 리소스를 업로드하는 데 사용됩니다. 생략 시에는 로컬 디렉터리에만 기록됩니다.

### 탐색 및 라우팅

`nav`는 탐색 항목을 정의하며, 각 항목은 `key`, `href` 및 선택적 `match`를 포함합니다. `key`는 번역 키에 해당하고, `href`는 대상 페이지의 출력 경로이며, `match`는 현재 항목이 강조 표시될지 여부를 판단하는 데 사용됩니다.

`route`는 페이지의 소스와 출력을 정의하며, 각 항목의 필드는 다음과 같습니다.

- `src`: 소스 파일 템플릿으로 `{lang}`, `{name}`, `{path}`를 지원합니다. 생략 시에는 출력만 있는 페이지로 간주됩니다.
- `out`: 출력 경로 템플릿으로 `src`와 동일한 플레이스홀더를 사용할 수 있습니다.
- `view`: 렌더링할 뷰 이름으로 기본값은 `doc`입니다.
- `ignore`: 무시할 파일 이름 또는 상대 경로 목록입니다.
- `rss`: `true`로 설정하면 기본 RSS가 추가되며, 채널 이름을 지정할 수도 있습니다.
- `back`: 반환 대상이며 `out`, 번역 키 `label` 및 `mode`(`all` 또는 `mob`)를 포함합니다.
- `href_base`, `dir_base`, `img_base`: 문서 링크, 목차 및 이미지 기본 주소를 덮어씁니다.
- `ext_blank`: 외부 링크를 새 창에서 열지 여부를 덮어씁니다.

Frontmatter에서 `publish: false`로 설정된 Markdown 페이지는 건너뜁니다. 페이지는 출력 경로에 따라 안정적으로 정렬되며, 동일한 출력에 대해서는 첫 번째로 일치하는 소스만 유지됩니다.

## 공개 파일

프로젝트 루트 디렉터리의 `public/`은 웹사이트의 루트 경로에 해당합니다. 개발 시에는 Rsbuild가 파일을 직접 제공하며, `page` 및 `s3`를 빌드할 때 사이트 루트 디렉터리로 복사됩니다. 오프라인 `app`에는 이러한 파일이 포함되지 않습니다.

- 사이트 아이콘은 기본적으로 `site/logo.svg`를 읽어오며, `favicon.src`를 사용하여 사이트 구성 파일에 대한 상대 경로를 지정할 수 있습니다. 빌드 시 소스 파일을 `public/favicon.svg`로 그대로 복사하고 `favicon.ico`, PNG 및 애플리케이션 목록을 생성합니다. 브라우저는 `/favicon.ico`에서 탭 아이콘을 읽어옵니다.
- 개발 서버는 아이콘 소스 파일을 감시합니다. 저장 후 자동으로 아이콘을 재생성하고 페이지 새로고침을 알림니다. SVG를 일시적으로 파싱할 수 없는 경우 이전 버전의 아이콘을 유지하고, 수정 후 계속 업데이트합니다.
- 애플리케이션 목록은 192픽셀과 512픽셀에 각각 투명 아이콘과 잘라내기 가능 아이콘을 제공합니다. 잘라내기 가능 아이콘과 Apple 터치 아이콘은 `favicon.bg`를 배경색으로 사용합니다. `favicon.pad`는 64 단위 캔버스에서의 한쪽 여백을 나타내며 기본값은 12입니다. 잘라내기 가능 아이콘은 최소 14의 여백을 남겨 사각형 패턴의 네 모서리가 [원형 안전 영역](https://www.w3.org/TR/appmanifest/#icon-masks) 내에 있도록 보장해야 합니다.
- 아이콘 소스 파일, 사이트 구성 및 수동으로 유지 관리하는 공개 파일을 커밋합니다. `public/` 아래에서 자동으로 생성된 아이콘과 애플리케이션 목록은 커밋할 필요가 없으며, 파일 이름은 프로젝트 루트 디렉터리의 `.gitignore`를 참조하십시오.
- 처음 시작할 때 누락된 `robots.txt`가 생성되며, 이후에는 수동으로 수정된 내용이 유지됩니다. 도메인이 변경되면 해당 파일의 사이트맵 주소를 함께 업데이트해야 합니다.
- 도메인 인증 파일을 `public/`에 둘 수 있습니다. 사이트맵과 RSS는 라우팅에 따라 생성되므로 수동으로 유지 관리할 필요가 없습니다.

## 보조 내보내기

경로별로 가져올 때 다음과 같은 빌드 보조 인터페이스도 노출됩니다.

- `@webc.site/site/conf.js`의 `confLoad(options)`: `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `ext`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`을 매개변수로 받아 정규화된 사이트 구성을 반환합니다.
- `@webc.site/site/dev.js`는 기본적으로 개발 서버 시작 함수를 내보내며, `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `ext`, `cache_dir`, `port`, `host`를 매개변수로 받습니다.
- `@webc.site/site/route.js`의 `routeScan(conf)`: `{ comp_li, lang_li, page_li }`를 반환합니다.
- `@webc.site/site/public.js`의 `publicCopy({ public_dir, out_dir, worker_file })`는 공개 파일을 복사하고 Service Worker를 빌드하며, `faviconWatch(conf, cache_dir, reload)`는 아이콘 소스 파일을 감시합니다.
- `@webc.site/site/history.js`의 `historyRead(csv_path)`는 페이지 기록을 읽고, `historySync(csv_path, item_li, cwd, now_iso?)`는 기록을 병합하여 기록합니다.
- [명령줄 도구](https://www.npmjs.com/package/@webc.site/cli)에는 번역 및 컴포넌트 배포 콜백이 이미 구성되어 있습니다.
