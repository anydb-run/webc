# દેશ અને પ્રદેશના નામ, શોધ બિનામી અને ટેલિફોન ડિયાલ કોડ

[SelectCountry](https://webc.site/zh/ui/SelectCountry) અને [InputPhone](https://webc.site/zh/ui/InputPhone) પ્રદેશ કોડ અને સ્થાનિકીકૃત નામો એકસાથે વાપરે છે. કૉલ કરતી વખતે [$i18n](https://webc.site/zh/ui/$i18n) ની વર્તમાન ભાષા `LANG` પાસ કરો.

- `likelyRegion(lang)` પ્રથમ ભાષા ટૅગમાંનો પ્રદેશ લે છે, નહીંતર `Intl.Locale` વાપરીને સામાન્ય રીતે વપરાતો પ્રદેશ અનુમાનિત કરે છે.
- `regionNames(lang)` શોધ ફંક્શન `(iso) => [name, alias_li]` પાછું આપે છે. બે-અક્ષરનો પ્રદેશ કોડ પાસ કરો, તો સ્થાનિકીકૃત નામ અને શોધ બિનામી મળે છે. બિનામીમાં પ્રદેશ કોડ, સ્થાનિક ભાષાનું સંક્ષિપ્ત નામ અને અંગ્રેજી નામ સામેલ છે.
- `countryOptions(lang)` [SelectSearch](https://webc.site/zh/ui/SelectSearch) વિકલ્પો બનાવે છે, દરેક આઇટમ `[પ્રદેશ કોડ, સ્થાનિકીકૃત નામ, '', શોધ બિનામી યાદી]` છે, પ્રદેશ મુજબ ડુપ્લિકેટ દૂર કરી વર્તમાન ભાષા પ્રમાણે ક્રમબદ્ધ કરવામાં આવે છે; એક જ પ્રદેશના અનેક ડિયાલ કોડ શોધ માટે વાપરી શકાય છે.
- `localizedOptions(build)` કૅશયુક્ત ભાષા-વિકલ્પ ફેક્ટરી `(lang) => options` પાછું આપે છે. એક જ ભાષા માટે ફ્રીઝ કરેલી એરે અને બિનામી યાદીનો પુનઃઉપયોગ થાય છે, જે `SelectCountry` અથવા કસ્ટમ સિલેક્ટર દ્વારા બાંધેલા પરિણામોના પુનઃઉપયોગ માટે યોગ્ય છે.
- `dial.js` ડિફૉલ્ટ રીતે SMS ડિયાલ કોડ યાદી એક્સપોર્ટ કરે છે, દરેક પંક્તિમાં પ્રદેશ કોડ અને પ્લસ ચિહ્ન સાથે ડિયાલ કોડ હોય છે. યાદી [Alibaba Cloud ટેલિફોન કોડ](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) અને [SMS ગંતવ્ય યાદી](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) પર આધારિત છે. દેશ પસંદગી યાદીમાં [UNSD પ્રદેશ કોડ યાદી](https://unstats.un.org/unsd/methodology/m49/overview/) માં સ્વતંત્ર SMS એન્ટ્રી ધરાવતો ન હોય તેવા પ્રદેશો પણ સામેલ છે.
