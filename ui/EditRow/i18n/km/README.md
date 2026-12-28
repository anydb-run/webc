# កែសម្រួលនិងរក្សាទុកនៅលើខ្សែដើម

ខាងឆ្វេងបង្ហាញឈ្មោះ field និងតម្លៃបច្ចុប្បន្ន ចំណាប់តម្លៃទទេបង្ហាញតែឈ្មោះ field ប៉ុណ្ណោះ។ ចុចប៊ិចស្ប៉ាក់ ដើម្បីបើក form ចុច Enter ដើម្បីរក្សាទុក ឬចុច Esc ដើម្បីបោះបង់។ ការត្រួតពិនិត្យ field ត្រូវបានគ្រប់គ្រងដោយ [Input](https://webc.site/zh/ui/Input)។ នៅពេលការ submit ត្រូវបានបដិសេធ ឬមានករណីចម្អិន បង្ហាញជំនួយជើងឯកខាងលើ bot ដំណើរការ រក្សា draft ដើម្បីព្យាយាមម្តងទៀត។

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('ទីក្រុង')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('ទីក្រុងដែលរស់នៅ', 'សូមបញ្ចូលឈ្មោះទីក្រុង')
```

- `EditRow(dom, value, editor, onSaved?, render?)` ទទួល string បច្ចុប្បន្ន និង editor។ តាមលក្ខខណ្ឌលើកកើតបង្ហាញជាអក្សរ ក៏អាចបង្ហាញរូប profile ជាដើម តាមរយៈ `render(dom, value)` ដោយត្រឡប់មក function សម្រាប់សម្របសម្រាយ (បើមាន)។
- `editor(form, value)` ត្រឡប់មក `[input ទីមួយ, submit, unmount]`។ ពេល submit ហៅ `submit()` បើជោគជ័យ ត្រឡប់ string បង្ហាញថ្មី បើបដិសេធ ត្រឡប់ `null` បើមានករណីចម្អិន បង្វេញចេញផ្ទាល់។ គាំទ្រការ submit អាសុងក្រុម បរាជ័យបន្ទាប់រក្សា input ដដែល។
- `init(title, invalid?, action?)` ធ្វើបច្ចុប្បន្នភាពឈ្មោះ field ជំនួយជើងឯកបដិសេធ និងជំនួយជើងឯក icon រក្សាមាតិកាដែលកំពុងកែសម្រួល។ Bot ខាងក្រៅក៏អាចហៅ `start(button)` ដើម្បីចាប់ផ្តើមកែសម្រួល។
- បង្អស់ជោគជ័យ ហៅ `onSaved(value)`។ ហៅ `unmount()` ដើម្បីសម្របសម្រាយ form និងមាតិកាបង្ហាញ ការរក្សាទុកដែលបាន submit រួចហើយ នៅតែជូនជំនួយជើងឯកដល់អ្នកហៅ។

## ប្រើ display line និង form ដោយឯកទេស

- `editLine(dom, onEdit, pos?)` ត្រឡប់មក display line។ ហៅ `init(title, value, action)` ដើម្បីធ្វើបច្ចុប្បន្នភាពអត្ថបទ។ `leading` ខាងឆ្វេងអាច mount រូប profile `current` បង្ហាញតម្លៃបច្ចុប្បន្ន។ ប៊ិចស្ប៉ាក់ប្រើ [Pop](https://webc.site/zh/ui/Pop) ដើម្បីបង្ហាញជំនួយជើងឯកដំណើរការ ទីតាំងតាមលក្ខខណ្ឌលើកកើតនៅខាងឆ្វេង។ ចុចប៊ិចស្ប៉ាក់ ហៅ `onEdit` ចេញពី page ហៅ `unmount()`។
- `editForm(dom, editor, value, onSaved, onCancel)` mount form នៅក្នុង container ដែលបានកំណត់ ត្រឡប់មក `[init, unmount]`។ ហៅ `init(invalid)` ដើម្បីកំណត់ជំនួយជើងឯកបដិសេធ។ Editor អាចទទួល parameter ទីបី ជា bot រក្សាទុក កំណត់ `disabled` មុនពេលមាតិកាត្រូវបានរៀបចំរួច។
- ពេលកែសម្រួលតែមួយជួរស្វៀតខ្លី អាចប្រើ [InlineEdit](https://webc.site/zh/ui/InlineEdit) ផ្ទាល់។
