export function rub(kopecks: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(kopecks / 100);
}
export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium' }).format(date);
}
export function orderNumber(id: string) { return `GH-${id.slice(-7).toUpperCase()}`; }
export const statuses = {
  NEW: 'Новый', PROCESSING: 'В обработке', SHIPPED: 'Отправлен', DELIVERED: 'Доставлен', CANCELLED: 'Отменён',
} as const;
