# የአገራትና ክልሎች ስሞች፣ የፍለጋ ማለያዎች እና የስልክ ኮዶች

[SelectCountry](https://webc.site/zh/ui/SelectCountry) እና [InputPhone](https://webc.site/zh/ui/InputPhone) የክልል ኮዶችንና የአካባቢያዊ ስሞችን በጋራ ይጠቀማሉ። በሚጠራበት ጊዜ የ[$i18n](https://webc.site/zh/ui/$i18n)ን የአሁኑን ቋንቋ `LANG` ያስገቡ።

- `likelyRegion(lang)` በቋንቋ መለያው ውስጥ ያለውን ክልል በቅድሚያ ይወስዳል፤ ከሌለ ደግሞ `Intl.Locale`ን በመጠቀም ተለመደውን ክልል ይገምታል።
- `regionNames(lang)` `(iso) => [name, alias_li]` የፍለጋ ተግባር ይመልሳል። ሁለት-አሃዝ የክልል ኮድ ሲያስገቡ፣ የአካባቢያዊ ስምንና የፍለጋ ማለያን ያገኛሉ። ማለያዎቹ የክልል ኮዱን፣ በአካባቢው ቋንቋ የተጻፈውን አጭር ስም እና የእንግሊዝኛ ስም ያካትታሉ።
- `countryOptions(lang)` ለ[SelectSearch](https://webc.site/zh/ui/SelectSearch) አማራጮችን ይፈጥራል፤ እያንዳንዱ `[የክልል ኮድ, የአካባቢያዊ ስም, '', የፍለጋ ማለያዎች ዝርዝር]` ሆኖ ይዘረዝራል። አማራጮቹ በክልል ተለይተው ይወገዳሉ፣ እንዲሁም በአሁኑ ቋንቋ ይደረደራሉ፤ በአንድ ክልል ውስጥ ያሉ ብዙ የስልክ ኮዶች ለፍለጋ ሊጠቀሙ ይችላሉ።
- `localizedOptions(build)` የቃሽ የተደረገ የቋንቋ አማራጮች ፋክቶሪ `(lang) => options`ን ይመልሳል። ለአንድ ቋንቋ የተፋጠጡትን የአረፋዎች ስብስብና የማለያዎች ዝርዝር እንደገና ይጠቀማል፤ ይህም `SelectCountry` ወይም በግልጽ ለተሰሩ የምርጫ መሣሪያዎች የግንባታውን ውጤት እንደገና ለመጠቀም ተስማሚ ነው።
- `dial.js` በነባሪ የስልክ መልእክት ኮዶችን ዝርዝር ያውጣል፤ እያንዳንዱ መስመር የክልል ኮድንና በ + ምልክት የሚጀምረውን ኮድ ይይዛል። ዝርዝሩ በ[የአሊክላውድ የስልክ ኮዶች](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) እና በ[ወደ ቻይና ውጭ ያሉ አገራት ወይም ክልሎች ለሚላኩ የስልክ መልእክቶች ዝርዝር](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) ላይ ተመርኩዞ ተዘጋጅቷል። የአገር ምርጫ ዝርዝሩ በ[የተባበሩት መንግሥታት የስታቲስቲክስ ክፍል የክልል ሰንጠረዥ](https://unstats.un.org/unsd/methodology/m49/overview/) ውስጥ ለብጁ የስልክ መልእክት ግብዓት ያልተዘጋጀባቸውን ክልሎችም ያካትታል።
