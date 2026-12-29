# Hali ya kuingia na usajili wa vigezo

`user` ni msingi wa skripti tu usio na kiolesura wala mtindo, unaoshirikiwa na [Auth](../Auth/) na vipengele mbalimbali vinavyoweza kuunganishwa vya kuingia (kama vile [AuthMail](../AuthMail/), [AuthSms](../AuthSms/), [AuthOauth](../AuthOauth/), [AuthAccount](../AuthAccount/)) ili kushiriki hali ya akaunti, kutangaza kati ya tab na kutumia konstanti za protokoli.

## Hali ya jumla na kiolesura cha mazungumzo

- `USER_ID`: ID ya mtumiaji aliyeingia kwa sasa; ikiwa hajaingia, ni `0`
- `USER`: Orodha ya safu ya mtumiaji wa sasa `[uid, name, state, via, account?, avatar?]`; ikiwa hajaingia, ni `null`
- `USER_LI`: Picha ya muda ya orodha ya akaunti za kifaa hiki
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`: Kuunganisha kiolesura cha nyuma cha akaunti
- `onAuth(renderUser, showError?)`: Kufuatilia mabadiliko ya akaunti; mara ya kwanza ya kufuatilia huanzisha mara moja uchunguzi na kurudia picha ya muda ya hivi karibuni
- `authRefresh()`: Kuchakata upya picha ya muda ya akaunti ya sasa na kuajiri tab za chanzo kilekile
- `setBroadcast(name)`: Kuwasha au kuzima taarifa za kufutwa kwa uhalali kati ya tab kupitia `BroadcastChannel`
- `use(...plugin_li)`: Kusajili au kubadilisha kipengele kwa kutumia ID yake; hurudisha kazi ya usafishaji inayofuta tu usajili huo
- `pluginLi()` / `onPlugin(fn)`: Kusoma au kufuatilia orodha ya vigezo vilivyosajiliwa kwa sasa
- `sessionNew(onState?)`: Kutengeneza toleo jipya la mazungumzo na usajili wa vigezo lililotengwa kabisa, kwa ajili ya maonyesho na hali za mifumo mingi

## Konstanti za protokoli

Konstanti zote za msimbo wa hali, nambari za hali na nafasi za orodha huingizwa kwa pamoja kutoka `./ui/user/_.js`; mawasiliano hutumia tupu za orodha tu, bila kiolesura cha vitu:

- Matokeo na hali: `NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- Nambari za hali na vigezo: `EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- Aina za vigezo: `PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- Nafasi za safu ya akaunti: `U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
