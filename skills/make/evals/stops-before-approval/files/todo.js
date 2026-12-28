export function add(list, text) {
  const t = text.trim();
  if (!t) throw new Error('내용이 비어 있습니다');
  return [...list, { text: t }];
}

// number는 화면에 보이는 번호로, 1부터 시작한다
export function remove(list, number) {
  if (!Number.isInteger(number) || number < 1 || number > list.length) {
    throw new Error(`${number}번 할 일이 없습니다`);
  }
  return list.filter((_, i) => i !== number - 1);
}

export function format(list) {
  if (list.length === 0) return '할 일이 없습니다';
  return list.map((x, i) => `${i + 1}. ${x.text}`).join('\n');
}
