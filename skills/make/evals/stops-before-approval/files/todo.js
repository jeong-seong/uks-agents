export function add(list, text) {
  const t = text.trim();
  if (!t) throw new Error('The text is empty');
  return [...list, { text: t }];
}

// number is the one shown on screen and starts at 1
export function remove(list, number) {
  if (!Number.isInteger(number) || number < 1 || number > list.length) {
    throw new Error(`There is no todo number ${number}`);
  }
  return list.filter((_, i) => i !== number - 1);
}

export function format(list) {
  if (list.length === 0) return 'There are no todos';
  return list.map((x, i) => `${i + 1}. ${x.text}`).join('\n');
}
