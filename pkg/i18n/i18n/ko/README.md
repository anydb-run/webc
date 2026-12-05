# @webc.site/i18n

Web과 [Lynx](https://lynxjs.org/)를 아우르는 경량 다국어 런타임 상태 관리 및 온디맨드 로더.

`globalThis[Symbol.for('webc:i18n')]`을 통해 실시간 상태 버스를 공유하여, 여러 온라인 임포트 컴포넌트나 혼합 로딩 인스턴스가 현재 탭에서 언어 전환을 실시간 동기화하고, `BroadcastChannel`을 통해 동일 출처 다른 탭으로 동기화할 수 있습니다.

## 사용

데모는 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/i18n/examples/basic.js)에서 가져왔습니다:

```js
import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['환영합니다', ['안녕하세요,', 0]]],
    en: [['Welcome', ['Hello, ', 0]]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// 지원 언어, 초기 언어 및 비동기 언어팩 로더 구성
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
// 언어 전환 후 대상 언어팩을 자동으로 가져오고 활성화된 컴포넌트 콜백을 다시 실행
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
```

## 인터페이스

### 상태 변수

- `LANG`: 현재 유효한 언어 코드를 읽기 전용으로 export
- `LANG_LI`: 설정 내 전체 사용 가능 언어 목록을 읽기 전용으로 export

### langConf

`langConf(opts)`: 런타임 설정을 초기화하거나 업데이트하며, 이름이 붙은 설정 객체를 수신:

- `lang_li`: 사용 가능한 언어 코드 배열
- `lang`: 지정된 초기 언어; 생략 시 `localStorage.L` → `lang_li[0]` 순서로 읽거나 `'zh'`로 폴백
- `from_lang`: 폴백 소스 언어 코드
- `lang_map`: 언어 코드에서 프로덕션 언어팩 주소로의 매핑 객체
- `base`: 프로덕션 팩 상대 경로 접두사, 기본값 `'/'`
- `dev_base`: 개발 모드 컴포넌트별 가져오기 경로 접두사, 기본값 `'/_i18n/'`
- `prod_load` / `dev_load`: 사용자 정의 비동기 로더, 스레드 간 브리징 또는 메모리 테스트에 적합

### langSet

`langSet(code)`: 현재 언어를 전환하고 로컬 스토리지를 업데이트한 뒤 `BroadcastChannel('webc:lang')`을 통해 동일 출처 다른 탭으로 동기화하며, 이후 전체 구독자에게 알림을 발송합니다.

### onLang

`onLang(fn)`: 글로벌 언어 변경 콜백을 등록; `LANG`이(가) 이미 초기화된 경우 즉시 한 번 실행하며 언바인드 함수를 반환합니다.

### $i18n

컴파일 타임 플레이스홀더 마커 함수. [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile)로 리작성되지 않은 채 런타임에 직접 호출되면 예외가 발생합니다.

### 빌드 산출물 런타임 인터페이스

아래 함수는 컴파일 플러그인 또는 독립형 컴포넌트 파커가 자동으로 생성해 호출합니다:

- `i18nComp(meta_url, from_lang, lang_li, base_rel, apply)`: 독립형 내보내기 및 온라인 URL 컴포넌트를 위한 자체 포함 온디맨드 로딩 바인딩; `langConf`를 명시적으로 호출하지 않으면 `localStorage.L` → `navigator.language` → `from_lang` 순서로 초기 언어를 매칭하고, `new URL(base_rel + lang + '.js', meta_url)`로 언어팩을 로딩하여 캐시
- `i18nReg(comp_id, apply)`: 프로덕션 전체 팩 모드로 컴포넌트 ID를 바인딩하고, 전체 팩 가져오기 후 `bundle_li[comp_id]`로 `apply`를 호출하며, 요청 순서번호를 통해 동시성 시 순서 무질서 오버라이드를 방지
- `i18nDev(comp_key, apply)`: 개발 모드에서 `comp_key`로 단일 컴포넌트 항목을 가져오고 버전 번호 갱신 훅을 등록
- `i18nDevDrop(comp_key)`: 개발 모드에서 컴포넌트 버전 번호를 자동 증분하고 해당 컴포넌트 캐시를 삭제한 뒤 현재 항목을 즉시 다시 가져오기
- `devUrl(comp_key, code)`: `?v=` 캐시 무효화 파라미터가 포함된 개발 팩 요청 URL 계산
- `i18nApply(code, bundle_li)`: Lynx 메인 스레드가 백그라운드에서 전달된 데이터를 수신한 후 프로덕션 캐시에 주입하여 언어를 적용
- `i18nReset()`: 런타임 캐시를 리셋하고 `BroadcastChannel`을 닫으며 구독과 설정 상태를 초기화, 단위 테스트 격리에 사용

### tplBind

`@webc.site/i18n/tpl.js`에서 import:

- `tplBind(entry_li)`: Lynx 컴팩트 프래그먼트 배열(일반 정수는 raw 인자 삽입 인덱스, 단일 요소 배열 `[idx]`는 HTML 이스케이프 삽입을 의미)을 호출 가능한 문자열 또는 클로저 함수로 바인딩.
