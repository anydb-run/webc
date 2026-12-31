# 원형 프로필 사진

`webc add Avatar`를 실행합니다. 계정 목록 또는 개인 프로필에서 프로필 사진을 표시하며, 이미지는 중심을 기준으로 원형으로 잘립니다.

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)`는 이미지를 마운트하고 언마운트 함수를 반환합니다. 이미지 옆에 이미 닉네임이 있는 경우 대체 텍스트는 생략합니다.
- 프로필 사진 주소가 없으면 마운트할 필요가 없습니다. 이미지 로딩에 실패하면 컴포넌트가 스스로 제거되며, 첫 글자, 플레이스홀더 이미지, 깨진 이미지가 표시되지 않습니다.
- 정적 프로필 사진은 named export `avatarClass(dom, cls, alt?)`를 사용할 수 있습니다. `.Avatar.Sunset`에 `background-image: url('./svg/sunset.svg')`를 설정한 뒤 `avatarClass(host, 'Sunset', 'Mira')`를 호출하면 됩니다. 반환값 역시 언마운트 함수입니다.
- 기본 직경은 40픽셀이며, 컨테이너에 `--avatar-size`를 설정하여 크기를 조절할 수 있습니다. 페이지를 떠날 때 `unmount()`를 호출합니다.

[Auth](https://webc.site/zh/ui/Auth)는 계정 목록의 선택적 프로필 사진 주소를 사용합니다. 프로필 사진은 계정 행의 끝에 위치합니다. 로그아웃된 계정의 프로필 사진에는 회색조 필터가 적용되며, 나머지 계정은 원색을 유지합니다.
