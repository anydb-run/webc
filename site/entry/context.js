import { COMP_LI } from '@webc.site/catalog'
import { $i18n } from '../../ui/$i18n/_.js'
import { DOC_COMP_LI, NAV_LI, SITE_AUTHOR, SITE_NAME } from '@webc.site/meta'
import { T_KEY_LI } from '../proto.js'

export default (ext) => {
  let text_li = T_KEY_LI.map(() => '')
  $i18n(
    (
      title,
      brief,
      all,
      install,
      demo,
      doc,
      back_home,
      cat_style,
      cat_js,
      cat_ui,
      cat_doc,
      home,
      nav_doc,
      ui,
      blog,
      about,
      menu,
      toc,
      rss,
      all_tag,
      back_blog,
      cat_nav,
      cat_form,
      cat_drop,
      cat_feedback,
      cat_auth,
      cat_net,
      cat_tab,
      cat_select,
      cat_edit
    ) => {
      text_li = [
        title,
        brief,
        all,
        install,
        demo,
        doc,
        back_home,
        cat_style,
        cat_js,
        cat_ui,
        cat_doc,
        home,
        nav_doc,
        ui,
        blog,
        about,
        menu,
        toc,
        rss,
        all_tag,
        back_blog,
        cat_nav,
        cat_form,
        cat_drop,
        cat_feedback,
        cat_auth,
        cat_net,
        cat_tab,
        cat_select,
        cat_edit
      ]
    }
  )
  return (lang, out) => [
    lang,
    out,
    ext,
    SITE_NAME,
    SITE_AUTHOR,
    text_li,
    NAV_LI,
    COMP_LI,
    DOC_COMP_LI
  ]
}
