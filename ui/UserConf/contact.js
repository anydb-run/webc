// The first verified contact becomes primary. Replacement preserves its role.
export const contactSave = (item_li, previous, next) =>
    previous
      ? item_li.map(([value, primary]) => [
          value === previous ? next : value,
          primary
        ])
      : [...item_li, [next, !item_li.length]],
  contactPromote = (item_li, value) =>
    item_li.map(([item]) => [item, item === value]),
  contactRemove = (item_li, value) =>
    item_li.filter(([item, primary]) => primary || item !== value)
