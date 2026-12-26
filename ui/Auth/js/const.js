// Login methods and account states are part of the application protocol.
export const NOT_REGISTERED = -1,
  REJECTED = 0,
  ACCEPTED = 1,
  EMAIL = 1,
  SIGNUP = 2,
  RESET = 3,
  SMS = 4,
  PHONE = 5,
  // Internal actions share the login mode namespace.
  PROVIDER = 6,
  MANAGE = 7,
  EXITED = 0,
  SIGNIN = 1,
  CURRENT = 2
