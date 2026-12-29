# ජංගම දුරකථන සහ SMS පිවිසුම් ප්ලගිනය

[Auth](../Auth/) සඳහා වූ තනි ජංගම දුරකථන චැනල ප්ලගිනයක් වන අතර, අවශ්‍යතාව අනුව SMS පිවිසුම, ජංගම දුරකථන රහස්වචන පිවිසුම, පරීක්ෂණ කේත යැවීම, රහස්වචන ප්‍රතිස්ථාපනය සහ ලියාපදිංචි කැල්බැක් ඇතුළත් කරයි.

## භාවිතය

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- පරාමිති පිහිටීම අනුව සපයනු ලැබේ: `(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`.
- ජංගම දුරකථන රහස්වචන පිවිසුම සහ SMS පිවිසුම යන දෙකම එකවර සක්‍රිය කළ විට, ඉහළ තැබ් අවශ්‍යතාව අනුව [DropChoice](../DropChoice/) ගතාපුරා ලෝඩ් කර උප ක්‍රම අතර මාරුවීම සපයයි.
- එක් ක්‍රමයක් පමණක් සක්‍රිය කළ විට, `DropChoice` ගතාපුරා නොලෝඩ් වේ.
- [InputPhone](../InputPhone/) ජංගම දුරකථන ෆෝම් විවෘත කළ විට පමණක් ගතාපුරා `import` මඟින් අවශ්‍යතාව අනුව ලෝඩ් වේ.
