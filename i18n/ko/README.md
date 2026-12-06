# webc

Web과 Lynx를 아우르는 프레임워크 없는 함수형 컴포넌트 체계 및 빌드 툴체인.

각 컴포넌트는 독립 디렉터리에 소스 코드·스타일·다국어 용어·프리뷰 진입점을 저장합니다. 빌드 단계에서는 npm 의존성 제로, 직접 다운로드·수정 또는 온라인 URL로 `import` 가능한 네이티브 ESM 산출물을 생성할 수 있습니다.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) 기반 컴파일 시점에 `$i18n` 호출을 위치 인덱스 기반 언어 팩 접근으로 재작성하며, 언어 전환 시 페이지 리로드 없이 UI 텍스트를 인플레이스 갱신합니다.

개발 시 컴포넌트별 용어를 온디맨드 로드하고 핫 리로드를 지원합니다. 독립 배포 패키지는 컴포넌트별 해당 언어를 온디맨드 로드합니다. 전체 사이트 빌드는 언어별로 콘텐츠 해시 파일로 병합하며, 선택적으로 오브젝트 스토리지에 업로드하거나 로컬 디렉터리에 기록합니다.

## 개발 가이드

- [컴포넌트 개발 프로세스](./dev.md)：4층 재사용 아키텍처, 스캐폴드 생성, 로직 구현 및 인수 절차
- [스타일 및 시ーム리스 디자인 스펙](./styl.md)：`Lg`/`Bg`/`Btn` 기반 체계, 클래스명 충돌 방지 및 액체 글래스 스펙
- [데모 작성 및 디버깅 가이드](./demo.md)：백엔드 없는 프리뷰, 핫 리로딩 및 브라우저 인수 체크리스트
- [컴파일 타임 다국어 및 문서 스펙](./i18n.md)：키 항목 형식, `$i18n` 매크로, 동적 데이터 소스 반응형 갱신 및 번역
- [Lynx 크로스 플랫폼 디버깅 가이드](./lynx.md)：양쪽 플랫폼 프라이미티브 매핑, CSS 자동 호환 처리, SSE 핫 리로딩 및 데스크톱/실기기 프리뷰

## 설치

전역으로 명령줄 도구 설치(먼저 [Bun](https://bun.sh/) 설치 필요):

```sh
bun i -g @webc.site/cli
```

이 저장소 소스에서 개발할 때, 의존성을 설치한 후 스크립트로 빠르게 실행할 수 있습니다:

```sh
bun i
bun dev
bun test
```

## 사용

컴포넌트 생성, 데모 사이트 미리보기 시작, 2단계로 독립 컴포넌트 패키지 빌드 후 소비 프로젝트로 다운로드:

```sh
# 새 컴포넌트 스캐폴드 생성
webc new Alert

# 전체 컴포넌트 쇼케이스 사이트 프리뷰 시작 (브라우저에서 http://127.0.0.1:3000 접속)
webc dev

# 단일 컴포넌트 격리 디버깅 시작 (브라우저에서 http://127.0.0.1:3000 접속)
webc dev Copy

# Web + Lynx 양쪽 플랫폼 실시간 빌드 및 디버깅 스트림 시작
webc dev Copy --lynx

# 데스크톱 Lynxtron 창을 동시에 띄우고 핫 리로딩 활성화
webc dev Copy --desktop

# 독립적 정적 쇼케이스 사이트 빌드 및 로컬 프리뷰
webc site --preview

# 1단계: 읽기 가능하고 npm 의존성 제로인 다운로드 가능한 컴포넌트를 dist/dl에 빌드
webc dl

# 2단계: dist/dl에서 온라인 URL 참조 및 npm 배포용 2층 패키지를 dist/pub에 빌드
webc pub

# CDN 또는 로컬 디렉터리에서 npm 의존성 없이 컴포넌트 및 그 의존성을 src/ui에 다운로드(package.json 수정 없이)
webc add Copy Toast -o src/ui

# 전체 사이트 프로덕션 리소스 및 콘텐츠 해시 언어 팩 빌드
webc build --target all
```

브라우저나 프론트엔드 코드에서 온라인 URL로 2단계 빌드 산출물을 직접 import해도 됩니다:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Lynx 프리뷰 및 디버깅

`webc dev <컴포넌트명> --lynx` 실행 후, 터미널에서 Web 개발 서버와 Lynx 번들 서버가 동시에 시작됩니다:

- `http://127.0.0.1:3000` 은 해당 컴포넌트의 Web 프리뷰 페이지로, 브라우저에서 직접 열어 스타일과 인터랙션을 대조할 수 있습니다.
- `http://127.0.0.1:3001/main.lynx.bundle` 은 Lynx 네이티브 렌더링 엔진 전용 바이너리 산출물로, 일반 브라우저에서 접속하면 파일을 직접 다운로드하므로 Lynx 컨테이너로 로드하여 프리뷰해야 합니다:
  - 데스크톱 Lynxtron (SSE 채널 `/_webc_reload` 자동 갱신 지원, 호스트 엔트리는 [main.js](../../desktop/lynxtron/main.js) 참조):
    - 최초 사용 시 데스크톱 호스트 의존성을 먼저 설치합니다: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - 그 후 `webc dev Copy --desktop`를 직접 실행 (또는 저장소 내에서 `bun dev Copy --desktop` 실행) 하면 데스크톱 창이 자동으로 열립니다
    - `--lynx` 서비스가 이미 실행 중이면 수동으로 시작하여 연결할 수도 있습니다: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - 휴대폰 또는 에뮬레이터 Lynx Explorer: 터미널에 함께 출력되는 LAN 주소 `http://<LAN_IP>:3001/main.lynx.bundle`을 열기 (실기기는 `127.0.0.1` 사용 불가) 또는 LAN 주소를 QR 코드로 생성하여 스캔 후 프리뷰.
- `lynx` 타겟으로 빌드할 때, 도구 체인은 타겟에 따라 어댑터를 동적으로 로드하여 `inset` 축약형을 4쪽 포지셔닝으로 자동 전개하고 Lynx가 지원하지 않는 `-webkit-*`, Web 점진적 강화 속성 및 `:focus-within` / `::-webkit-*` 셀렉터를 제거하여 경고 제로 번들링을 달성합니다. 상세는 [Lynx 크로스 플랫폼 디버깅 가이드](./lynx.md) 참조.

## 패키지 구조

- [@webc.site/cli](../../pkg/cli/): 커맨드라인 도구, 스캐폴드·디버깅·번역·2단계 빌드·npm 다운로드 제로·전체 사이트 패킹 프로세스 통합
- [@webc.site/compile](../../pkg/compile/): `$i18n` AST(추상 구문 트리) 컴파일러, 가져오기 의존성 스캐너 및 `.nt` 언어 팩 컴파일 검증기
- [@webc.site/i18n](../../pkg/i18n/): 다국어 상태 관리, 전역 크로스 인스턴스 버스, 크로스 탭 브로드캐스트 및 양쪽 플랫폼 런타임 로더
- [@webc.site/rsbuild](../../pkg/rsbuild/): Web 및 [Lynx](https://lynxjs.org/) 빌드 구성을 통합하는 [Rsbuild](https://rsbuild.dev/) 플러그인, 타겟별 동적 어댑터 로드, Lynx CSS 호환 프로세서 및 쇼케이스 사이트 미들웨어
- [@webc.site/web](../../pkg/web/): `classList`, 네이티브 `<button>`, `AbortController` 및 패시브 리스너 기반 브라우저 노드 프라이미티브, 클립보드 및 가상 스크롤바
- [@webc.site/lynx](../../pkg/lynx/): Lynx Element PAPI 기반 양쪽 플랫폼 정렬 노드 프라이미티브 (양쪽 플랫폼 상태 클래스 매핑 포함) 및 메인-배경 이중 스레드 브리지

## 컴포넌트 디렉터리

- `ui/<모듈명>/`: 독립적으로 참조 및 다운로드 가능한 모든 1급 모듈은 [ui/](../../ui/) 하에 통합 편평 배치:
  - 순수 JS 유틸 (카멜케이스 명명, 예: [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): `_.js`와 `i18n/<언어>/README.md`만 포함, `_.styl`과 `demo/` 없음, 쇼케이스 사이트에서 설치 방법 및 문서를 직접 열람 가능
  - 기본 스타일 (`Lg`, `Bg`, `Btn`): `_.js`는 자체 `_.styl` 및 의존 기본 스타일만 가져오며 `@webc.site/web`에 의존하지 않음
  - 인터랙션 및 타이포그래피 컴포넌트 (파스칼케이스 명명): `_.js`, `_.styl`, `i18n/<언어>/README.md` 및 `demo/` 포함, 순수 함수 마운트 인터페이스 `(dom, ...args) => unmount` 내보내기
  - `i18n/<언어>/_.nt`: 단일 레벨 플랫 키-밸류 용어, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) 템플릿 보간 지원
  - `demo/`: 독립적 프리뷰 엔트리, 독립 다운로드 패키지 빌드 시 자동 무시, 순수 JS 모듈은 데모 제공 없음
- `site/`: 컴포넌트 쇼케이스 사이트 어셈블레이 레이어, [site/](../../site/) 참조, 라우팅·`/ls` 및 `/doc` 데이터 페칭 및 페이지 스켈레톤만 유지, 일반 인터랙션 및 상태는 전부 `ui/`에서 재사용

## 내장 컴포넌트

### 기본 스타일

- [Bg](../../ui/Bg/): 시ーム리스 실크 소프트 라이트 캔버스 배경
- [Btn](../../ui/Btn/): 액체 글래스 통합 버튼 체계
- [Lg](../../ui/Lg/): 액체 글래스 기반 소재 및 디자인 토큰

### 인터랙션 컴포넌트

- [Back](../../ui/Back/): 원형 퍼즈드 글래스 뒤로 버튼
- [Box](../../ui/Box/): 모달 팝업 (마스크, 닫기 버튼 및 Esc 키 닫기 지원)
- [Card](../../ui/Card/): 시ーム리스 매트 글래스 카드 및 리스트
- [Copy](../../ui/Copy/): 원클릭 복사 아이콘 버튼 컴포넌트 (툴팁 및 자동 초기화 포함)
- [I18n](../../ui/I18n/): 다국어 전환 버튼 및 가상 스크롤 선택 팝업
- [Nav](../../ui/Nav/): 투명 플로팅 스티키 내비게이션 바
- [Pop](../../ui/Pop/): 경량 글래스 모핑 플로팅 툴팁 컴포넌트
- [Scroll](../../ui/Scroll/): 경량 양쪽 플랫폼 가상 오버레이 스크롤바 컨테이너
- [Search](../../ui/Search/): 글로벌 커맨드 패널 검색 컴포넌트 (언어 전환 시 리프레시 없이 갱신 지원)
- [Select](../../ui/Select/): 액체 글래스 드롭다운 셀렉터 (동적 옵션 갱신 지원)
- [Tab](../../ui/Tab/): 탭 전환 컴포넌트 (시ーム리스 내곡 및 영속화 지원)
- [Toast](../../ui/Toast/): 스택형 경량 메시지 토스트 (정상 및 에러 상태 지원)

### 콘텐츠 타이포그래피

- [Code](../../ui/Code/): 라이트 코드 디스플레이 컨테이너 및 원클릭 복사
- [H1](../../ui/H1/): 중앙 정렬 메탈 그라디언트 타이틀 헤더
- [Md](../../ui/Md/): 경량 안전 마크다운 렌더링 컴포넌트
- [O](../../ui/O/): 블루 링 섹션 서브헤딩

### 순수 JS 유틸

- [key](../../ui/key/): 키보드 입력 상태 판별 및 접근성 트리거
- [outTap](../../ui/outTap/): 요소 외부 클릭 리스너
- [route](../../ui/route/): 경량 History API 단일 페이지 라우팅
- [rx](../../ui/rx/): 미니멀 반응형 값 컨테이너 및 파생 구독
- [scrollHide](../../ui/scrollHide/): 아래 스크롤 시 숨김, 위 스크롤 시 표시
- [store](../../ui/store/): 로컬 영속화 키-밸류 읽기/쓰기

## 테스트 및 검증

저장소 루트 디렉터리에서 `bun test` 실행 시 전체 테스트 스위트를 수행하며, 다음을 커버합니다:

- `$i18n` 컴파일 타임 리라이팅, 의존성 스캔 및 `.nt` 검증
- Web 및 Lynx 양쪽 플랫폼 헤드리스 컴포넌트 런타임 (크로스 스레드 언어 전환 및 상태 클래스 영속화 포함)
- 전체 `ui/` 컴포넌트의 Lynx `main.lynx.bundle` 경고 제로 패킹 게이트
- 2단계 배포 빌드 (`dl` -> `pub` -> `add`), CLI 플로우 및 독립적 정적 쇼케이스 사이트 빌드

## 번역 설정

`webc tran` 실행 또는 빌드 명령에 `--tran` 전달 시 [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk)로 `.nt` 용어 및 문서 번역.

저장소 루트 디렉터리 [i18n.nt](../../i18n.nt) 예시:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: 스캔 대상 번역 디렉터리 와일드카드
- `from`: 소스 언어 코드
- `to`: 대상 언어 코드 목록, 생략 시 도구 내장 전체 대상 언어로 번역

각 서브 패키지 인터페이스 설명 및 커맨드라인 전체 파라미터 목록은 [CLI 문서](../../pkg/cli/i18n/zh/README.md)를 참조.
