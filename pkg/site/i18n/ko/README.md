# 사이트 빌드 인터페이스

Markdown 문서와 컴포넌트 데모를 다국어 정적 사이트 또는 오프라인 애플리케이션으로 빌드합니다. 온라인 사이트는 사전 렌더링된 페이지, 필요 시 로드되는 상호작용 컴포넌트, 모델이 읽을 수 있는 문서 색인 및 압축된 사이트맵을 제공합니다.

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
- `setUiDir(dir)`로 컴포넌트 디렉터리를 지정하며, 기본값은 `ui`입니다.
- `setFromLang(lang)`는 소스 언어를 지정하며, 생략 시 설정의 `from` 또는 `zh`를 사용합니다.
- `setMode(mode)`는 `page`, `app` 또는 `s3`를 선택하며, 기본값은 `page`입니다.
- `setOut(dir)`은 `page`와 `app`의 출력 루트 디렉터리를 설정합니다. 빌드 전에 해당하는 `<out>/<mode>`를 정리합니다. S3 모드는 출력 디렉터리를 생성하거나 정리하지 않습니다.
- `setCacheDir(dir)`는 캐시 루트 디렉터리를 지정하며, 기본값은 `.cache/webc-site`입니다.
- `setImportmap(enable = true)`는 설정의 임포트 맵 사용 여부를 제어하며, 기본값은 활성화입니다.
- `setExtensionless(enable)`는 정적 리소스 확장자 생략 여부를 제어하며, 생략 시 설정의 값을 사용합니다. `s3`는 기본적으로 생략됩니다.
- `setTran(enable)`은 빌드 전에 번역 콜백을 호출할지 여부를 제어합니다. S3 모드는 기본적으로 번역을 건너뛰고, 다른 모드는 구성의 `tran`을 읽습니다.
- `setWriteHistory(enable = true)`은 페이지 기록 쓰기를 제어합니다. S3 모드는 항상 기록을 읽기 전용으로 처리합니다.

### 정적 리소스

- `setCdnOut(dir)`은 로컬 빌드 리소스의 출력 디렉터리를 설정합니다.
- `setCdnPrefix(prefix)`는 리소스 주소 접두사를 설정하며, 끝에 슬래시를 자동으로 추가합니다.
- `setSuffix(suffix)`는 공통 접미사를 지정하며, `setJsSuffix`, `setCssSuffix`, `setJsonSuffix`, `setWoff2Suffix`, `setSvgSuffix`, `setPngSuffix` 및 `setBinSuffix`는 해당 리소스 유형을 개별적으로 덮어씁니다.
- `setEmit(emit)`은 정적 리소스 작성을 사용자 지정합니다. 콜백은 `(buf, kind, ext, hash)`를 받고 리소스 키를 반환합니다. Markdown 키는 `.md` 접미사를 유지해야 합니다.
- `setS3Hooks(false)`를 사용하면 외부 게시기가 두 개 객체 그룹을 넘겨받아 구성에 있는 게시 콜백을 건너뜁니다.
- `setConcurrency(n = 16)`은 사용자 지정 리소스 쓰기 콜백의 동시 실행 수를 제한합니다. 내장된 메모리 및 디스크 쓰기는 직접 실행됩니다.

### 미리보기 및 콜백

- `setPreview(enable)`는 빌드 후 로컬 미리보기 서비스를 시작합니다.
- `setHost(host)` 및 `setPort(port)`는 미리보기 리스닝 주소와 포트를 지정하며, 생략 시 설정의 `preview.host`와 `preview.port`를 사용합니다.
- `setTranslate(translate)`는 번역 함수를 등록합니다. 번역이 활성화되면 빌드 전 `translate(conf)`가 호출됩니다.
- `setPublish(publish)`는 컴포넌트 게시 함수를 등록합니다. `page` 모드에서는 `publish(conf, cacheDir, version)`이 호출됩니다.

## 빌드 결과

`await job.build()`는 이번 빌드의 요약 정보를 반환합니다.

- `mode`: 현재 빌드 모드.
- `page`와 `app`은 `out_dir`와 `cdn_out_dir`를 반환합니다.
- S3 모드는 `s3: [assets, pages]`를 반환합니다. 둘 다 `Map<객체 키, [Buffer, MIME 유형]>`이며, 각각 독립 리소스 도메인과 메인 사이트에 해당합니다. 홈페이지 키는 `index.html`이고, 언어별 홈페이지 및 문서 키는 `zh`, `zh/doc/dev` 형식이며, 유형은 `text/html; charset=utf-8`입니다.
- `comp_li`: 빌드에 참여한 컴포넌트 이름 목록.
- `lang_li`：언어 메뉴 순서대로 정렬된 본 사이트의 언어 목록.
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

lang:
  default: en
  order:
    - en
    - zh
out: dist/site
tran: false
li:
  github: https://github.com/anydb-run/webc
  atomgit: https://atomgit.com/anydb/webc

doc_comp:
  - Code
  - H1
  - Md
  - O

preview:
  host: 127.0.0.1
  port: 4173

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
  bg: #ffffff
  pad: 12
  name: WebC
  short_name: WebC
  theme: #db191f
```

- `url`은 사이트 루트 주소이며, `name`과 `author`는 페이지 메타 정보에 사용됩니다.
- `from`으로 소스 언어를 지정합니다. 빌더는 해당 언어의 디렉터리에서 페이지를 찾아내고, 게시 상태를 읽어 원문 수정 시간을 기록합니다.
- `lang.default`는 방문자의 매칭 언어가 없을 때 사용할 언어를 지정하며, 기본값은 `en`이고 사이트 언어 목록에 반드시 포함되어야 합니다. 언어 접두사가 없는 페이지에 접근하면, 저장된 선택을 먼저 매칭한 뒤 브라우저 언어를 매칭하고, 마지막으로 `lang.default`를 사용합니다.
- `lang.order`는 목록 순서대로 상단 고정 언어를 지정합니다. 앞의 예시에서는 영어와 중국어(간체)를 상단 고정하고 있으며, 같은 언어는 한 번만 지정할 수 있고 비활성화된 언어는 건너뜁니다.
- 나머지 언어는 기본 내장 순서대로 배열되며, 사용자 정의 언어는 코드 기준으로 마지막에 배치됩니다. `lang.order`를 생략하면 모든 언어가 기본 내장 순서를 따릅니다. 빌더가 정렬된 `LANG_LI`를 직접 생성하며, 정렬은 `lang.default`에는 영향을 주지 않습니다.
- `out`으로 출력 루트 디렉터리를 지정합니다.
- `li` 작성 순서에 따라 상단 바 외부 링크를 구성합니다. 키 이름은 소문자로 시작하며 소문자, 숫자, 하이픈, 밑줄을 포함할 수 있고, [LinkMenu](https://webc.site/zh/ui/LinkMenu)의 아이콘 클래스명에 해당합니다. 값은 전체 HTTP 또는 HTTPS 주소여야 합니다. 비워두면 항목이 숨겨지고, 항목이 하나만 있을 경우 바로 링크가 열립니다.
- 템플릿, 사전, 진입점 및 기록은 각각 사이트 디렉터리 아래의 `pug/`, `i18n/`, `entry/`, `history.csv`에 위치합니다.
- `doc_comp`는 Markdown 문서에 사용되는 컴포넌트를 지정하며, 기본값은 `Code`, `H1`, `Md`, `O`입니다.
- `css`는 전역 스타일시트 목록이며, `app` 모드에서는 무시됩니다.
- `math.font`은 수식이 포함된 페이지에 로드되는 글꼴 스타일시트이며, `md`는 문서 링크, 목차 및 이미지 기본 주소와 외부 링크 새 창 열기 동작을 제어합니다.
- `favicon`은 사이트 아이콘 소스 파일, 배경색, 여백, 이름 및 테마 색상을 제어하며, `app` 모드에서는 아이콘이 생성되지 않습니다.
- `preview.host`와 `preview.port`는 미리보기 서비스의 기본값입니다.
- 기본적으로 내장 `pug/404.pug`와 `view/http404.js`를 사용해 404 페이지를 렌더링합니다. 로컬의 `site/pug/404.pug` 또는 `site/view/http404.js`로 덮어쓸 수 있으며, `site.nt`에서 `not_found: false`를 설정해 비활성화할 수도 있습니다.

### 대상 구성 및 배포

`page`, `app`, `s3` 섹션은 각각 해당 모드 설정을 덮어쓸 수 있으며, 사이트 디렉터리의 `publish.js`는 기본적으로 `{ page, app, s3 }` 객체를 내보내 대상 설정에 병합합니다.

- `prefix`는 정적 리소스 주소의 접두사를 설정하며, `page`의 기본값은 `/a/`이고 `s3`는 반드시 사이트와 다른 소스의 주소로 설정해야 합니다.
- `cdn_out`은 로컬 리소스 디렉터리를 설정하며 로컬 출력에만 사용됩니다. `suffix`는 리소스 접미사를 설정합니다. Markdown은 항상 `.md`를 유지합니다.
- `extensionless`는 리소스 접미사를 생략할지 여부를 제어합니다.
- `importmap`은 외부 종속성 매핑을 설정합니다. 이름과 주소는 모두 `/`로 끝나거나 모두 `/`로 끝나지 않아야 합니다. `app` 모드는 모든 종속성을 미리 패키징해야 하며, 가져오기 매핑을 유지할 수 없습니다.
- `publish.js`에서 `s3.publish(assets, pages)`를 구성합니다. 빌더는 메모리에서 전체 목록을 수집하고 게시 콜백이 완료될 때까지 기다립니다. 두 객체 그룹 모두 경로를 키로, `[Buffer, MIME 유형]`을 값으로 사용합니다. 콜백이 구성되지 않은 경우 빌드만 수행합니다.
- S3는 언어별로 HTML을 생성하고 압축합니다. 다국어 링크는 사이트맵에 기록됩니다.
- 첫 화면 그래픽은 [wait.svg](../../src/svg/wait.svg)에서 관리합니다. 빌드 시 SVG를 하나만 인라인하며, `.W:before`와 `.W:after`가 동일한 `data:` 주소를 공유하므로 추가 이미지 요청이 필요 없습니다. 두 개의 원형 링이 서로 다른 속도로 회전하여 내부 가장자리에 흐름이 느껴집니다. 그래픽을 수정하면 이를 사용하는 모든 HTML이 변경됩니다.
- 고정 진입점 `/B.js`는 먼저 import map을 등록한 뒤 병렬로 스타일과 모듈 스크립트를 불러옵니다. 모든 요청이 완료되면 `body`의 `W` 클래스를 제거합니다. 시스템에서 모션 감소를 설정하면 그래픽이 정지하고, 스크립트를 비활성화하면 정적 본문이 바로 표시됩니다.
- 배포 시 대상 유형별로 `Content-Type`을 설정합니다. 먼저 해시 리소스를 업로드합니다. 최초 연동 시 먼저 `B.js`를 작성하고, 일반 페이지와 홈 페이지를 작성합니다. 이후 배포 시 홈 페이지 이후에 `B.js`로 전환합니다. `/B.js`에 `Cache-Control: no-store`를 설정하고, CDN과 서비스 워커가 캐싱을 우회하도록 합니다.
- `webc site s3 --preview`는 메모리에서 직접 페이지와 정적 리소스를 제공하고 게시 콜백을 건너뜁니다. 루트 경로를 제외하고, 끝에 슬래시가 있는 주소는 301로 끝에 슬래시가 없는 주소로 리다이렉트되며 쿼리 매개변수는 유지됩니다.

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

페이지는 출력 경로 기준 정렬이 안정적으로 유지되며, 동일 출력에는 처음 일치하는 소스만 보존됩니다.

- 공개 모드(`page`, `app`, `s3`): 원문 헤더에 `publish: false`를 설정하면 해당 라우트 전체가 건너뛰고, 컴포넌트 카탈로그, 데모 사전, 다국어 인덱스, 출력 산출물에서 완전히 제외됩니다. 공개된 페이지에는 모든 대상 언어 번역이 준비되어 있어야 하며, 번역이 누락되었거나 비어 있거나 개별 초안으로 표시된 경우 빌드는 공개 디렉터리 정리 전에 중단되고 오류가 종합 표시됩니다. 빌드 전에 언어 팩과 사전 누락 단어도 검사합니다.
- 개발 모드(`webc dev`): `publish: false`로 표시된 페이지와 컴포넌트는 여전히 소개, 본문, 데모를 표시하고 카드와 제목에 '미공개' 태그를 붙이지만, `llms.txt`, `sitemap.xml`, RSS에는 포함되지 않습니다. 번역 누락은 기존 언어 열람에 영향을 주지 않으며, 번역되지 않은 문서 또는 블로그 언어 경로를 방문하면 404를 반환합니다.

## 다국어 색인

`site.nt`에서 `url`을 공식 사이트의 전체 주소(예: `https://webc.site`)로 설정합니다. `page`와 `s3`는 모두 메인 사이트에서 언어 인덱스와 사이트맵을 게시합니다. 개발 서버는 `page`의 경로를 사용합니다. 오프라인 앱은 `index.html`과 `app.js`만 출력합니다.

- `/llms.txt`는 언어별로 색인 진입점을 나열하며, 기본 접근 언어가 맨 처음에 배치됩니다.
- `/zh/llms.txt`는 문서, 블로그 및 컴포넌트로 그룹화하여 제목, 소개 및 Markdown 주소를 나열합니다. 다른 언어는 `zh`를 해당 언어 코드로 바꿉니다.
- `/sitemap.xml`은 검색 엔진에 제출하는 전체 색인입니다. 각 언어는 `/zh/sitemap.xml.gz`와 같은 파일에서 시작하며, 50,000개 이상의 URL 또는 압축 해제 후 50 MiB를 초과할 경우 `sitemap-2.xml.gz` 등 분할 파일을 계속 생성합니다. 배포 시에는 gzip 파일을 그대로 제공하여 재압축을 방지합니다.
- 사이트맵 각 기록에는 정규화 웹 페이지 주소만 포함되며, 사용 가능한 번역본 목록과 `lang.default`를 가리키는 `x-default`를 나열합니다. 원문에 변경 이력이 있으면 `lastmod`를 기록하고, 번역본에 독립된 수정 이력이 없으면 해당 필드를 생략합니다.

### Markdown 본문

소스 파일이 있는 페이지만 본문을 내보냅니다. 빌드 시 헤더 메타데이터가 제거되며, 리포지토리 파일과 이미지는 `md`의 기준 주소를 재사용합니다.

- `page`는 `/zh/index.md`, `/zh/doc/dev.md` 등의 파일을 직접 제공합니다. 본문 간에는 이러한 경로를 통해 서로 링크할 수 있습니다.
- S3 모드는 본문을 리소스 컬렉션에 배치하며, 키 이름은 `<hash>.md`, 유형은 `text/markdown; charset=utf-8`입니다. 빌더는 먼저 본문 주소를 결정한 다음 해당 주소를 참조하는 페이지와 인덱스를 생성합니다.
- `s3` 모드에서 본문 내 문서 간 링크는 해당 언어의 웹 페이지를 가리키도록 하여, 두 문서의 파일명이 서로 의존하는 상황을 방지합니다. 웹 페이지는 현재 버전의 Markdown 주소를 제공합니다.

웹 페이지는 `rel="describedby"`를 통해 언어 색인을 가리키고, `rel="alternate" type="text/markdown"`을 통해 본문을 가리킵니다. 페이지 또는 언어를 전환할 때 표준 주소, 언어 상호 링크, 공유 요약 및 구조화된 데이터가 동기화되어 업데이트됩니다. 404 페이지는 `noindex`로 표시됩니다.

형식은 [llms.txt 제안](https://llmstxt.org/), [사이트맵 프로토콜](https://www.sitemaps.org/protocol.html) 및 [Google 다국어 웹페이지 가이드](https://developers.google.com/search/docs/specialty/international/localized-versions)를 참조하십시오.

## 공개 파일

프로젝트 루트 디렉터리의 `public/`은 웹사이트 루트 경로에 해당합니다. 개발 시에는 Rsbuild가 파일을 제공하고, `page`는 이를 출력 디렉터리에 복사하며, S3 모드는 메인 사이트 객체 컬렉션으로 읽어옵니다. 오프라인 애플리케이션에는 이러한 파일이 포함되지 않습니다.

- 사이트 아이콘은 사이트 디렉터리의 `logo.svg`를 읽어옵니다. 로컬 빌드 시 소스 파일을 `public/favicon.svg`로 복사합니다. S3 모드는 메모리 내에서 동일 이름의 객체를 생성합니다. 두 모드 모두 `favicon.ico`, PNG 및 앱 매니페스트를 생성합니다. 브라우저는 `/favicon.ico`에서 탭 아이콘을 읽어옵니다.
- 개발 서버는 아이콘 소스 파일을 감시합니다. 저장 후 자동으로 아이콘을 재생성하고 페이지 새로고침을 알림니다. SVG를 일시적으로 파싱할 수 없는 경우 이전 버전의 아이콘을 유지하고, 수정 후 계속 업데이트합니다.
- 애플리케이션 목록은 192픽셀과 512픽셀에 각각 투명 아이콘과 잘라내기 가능 아이콘을 제공합니다. 잘라내기 가능 아이콘과 Apple 터치 아이콘은 `favicon.bg`를 배경색으로 사용합니다. `favicon.pad`는 64 단위 캔버스에서의 한쪽 여백을 나타내며 기본값은 12입니다. 잘라내기 가능 아이콘은 최소 14의 여백을 남겨 사각형 패턴의 네 모서리가 [원형 안전 영역](https://www.w3.org/TR/appmanifest/#icon-masks) 내에 있도록 보장해야 합니다.
- 아이콘 소스 파일, 사이트 구성 및 수동으로 유지 관리하는 공개 파일을 커밋합니다. `public/` 아래에서 자동으로 생성된 아이콘과 애플리케이션 목록은 커밋할 필요가 없으며, 파일 이름은 프로젝트 루트 디렉터리의 `.gitignore`를 참조하십시오.
- 처음 시작할 때 누락된 `robots.txt`가 생성되며, 이후에는 수동으로 수정된 내용이 유지됩니다. 도메인이 변경되면 해당 파일의 사이트맵 주소를 함께 업데이트해야 합니다.
- 도메인 인증 파일을 `public/`에 둘 수 있습니다. 사이트맵과 RSS는 라우팅에 따라 생성되므로 수동으로 유지 관리할 필요가 없습니다.

## 보조 내보내기

경로별로 가져올 때 다음과 같은 빌드 보조 인터페이스도 노출됩니다.

- `@webc.site/site/conf.js`의 `confLoad(options)`: 매개변수에는 `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `out`, `cdn_out`, `cdn_prefix`, `suffix`, `mode`, `extensionless`, `importmap`이 포함되며, 정규화된 사이트 구성을 반환합니다.
- `@webc.site/site/dev.js`는 기본적으로 개발 서버 시작 함수를 내보내며, 매개변수에는 `cwd`, `conf`, `site_dir`, `ui_dir`, `from_lang`, `cache_dir`, `port`, `host`가 포함됩니다.
- `@webc.site/site/route.js`의 `routeScan(conf)`: `{ comp_li, lang_li, page_li, draft_comp_li }`를 반환합니다.
- `@webc.site/site/public.js`의 `publicCopy({ public_dir, out_dir, worker_file })`는 공개 파일을 복사하고 Service Worker를 빌드하며, `faviconWatch(conf, cache_dir, reload)`는 아이콘 소스 파일을 감시합니다.
- `@webc.site/site/history.js`의 `historyRead(csv_path)`는 페이지 기록을 읽고, `historySync(csv_path, item_li, cwd, now_iso?)`는 기록을 병합하여 기록합니다.
- [명령줄 도구](https://www.npmjs.com/package/@webc.site/cli)에는 번역 및 컴포넌트 배포 콜백이 이미 구성되어 있습니다.
