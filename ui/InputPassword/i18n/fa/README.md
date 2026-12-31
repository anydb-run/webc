# فیلد ورودی قابل نمایش رمز عبور

با اجرای `webc add InputPassword`، مؤلفه از برچسب شناور و فیلد ورودی بومی [Input](https://webc.site/zh/ui/Input) استفاده می‌کند. با کلیک روی نماد چشم در سمت راست، نمایش یا پنهان‌سازی رمز عبور جابه‌جا می‌شود و هم‌زمان مقدار واردشده و موقعیت نشانگر نیز حفظ می‌ماند.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('رمز عبور جدید', 'لطفاً رمز عبور جدید را وارد کنید')
```

- تابع `InputPassword(dom, value?, cls?)` به‌طور پیش‌فرض رمز عبور را پنهان می‌کند و مقدار اولیه آن خالی است. پارامتر `cls` استایل‌های [Input](https://webc.site/zh/ui/Input) مانند `Sm` و `Err` را پشتیبانی می‌کند.
- هنگام ورود به سیستم، به‌طور پیش‌فرض از `current-password` استفاده می‌شود. در هنگام ثبت‌نام یا بازنشانی رمز عبور، مقدار `input.autocomplete` را روی `new-password` قرار دهید.
- تابع `init(label, hint?)` برچسب و متن راهنمای تمرکز را یکجا به‌روزرسانی می‌کند؛ اگر راهنما حذف شود، پیام قبلی پاک می‌شود. این تابع را می‌توان درون بازخورد `$i18n` فراخوانی کرد. متن خوانده‌شده برای دکمه نمایش توسط خود مؤلفه به‌روزرسانی می‌شود.
- با تنظیم `input.disabled = true`، دکمه نمایش پنهان می‌شود. با فراخوانی `unmount()`، رمز عبور پاک و نود و شنونده‌ها حذف می‌شوند.
