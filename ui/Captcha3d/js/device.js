// DOM strings stop at the pointer boundary. These are the two wire bits.
export const OTHER = 0,
  MOUSE = 1,
  TOUCH = 2,
  PEN = 3,
  deviceOf = (type) =>
    type === 'mouse'
      ? MOUSE
      : type === 'touch'
        ? TOUCH
        : type === 'pen'
          ? PEN
          : OTHER
