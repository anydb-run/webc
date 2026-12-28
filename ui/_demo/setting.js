import {
  init,
  avatarField,
  nameField,
  emailField,
  phoneField,
  passwordField
} from '../UserConf/_.js'
import Avatar from '../Avatar/_.js'
import avatar, { imageSource } from './avatar.js'
import { sendCode, wait } from './request.js'

export const renderAvatar = (dom, url) =>
  url.startsWith('blob:') ? Avatar(dom, url) : avatar(dom, url)

export default ([load, rename, upload, email, phone, password]) =>
  init(load).push(
    avatarField(upload, renderAvatar, imageSource),
    nameField(wait(rename)),
    emailField(sendCode, ...email.map(wait)),
    phoneField(sendCode, ...phone.map(wait)),
    passwordField(wait(password))
  )
